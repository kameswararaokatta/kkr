import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config();
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  checkRateLimit,
  sendContactEmails,
  validateContactPayload,
} from './lib/contactMailer.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

// Explicitly allowed static files / folders (NEVER expose .env, server.js, lib/, api/, package.json)
const ALLOWED_ROOT_FILES = new Set([
  'index.html',
  'styles.css',
  'script.js',
  'robots.txt',
  'sitemap.xml',
  'google74b1a92694de19b7.html',
]);
const ALLOWED_PREFIXES = ['public/'];

function urlHasVersion(rawUrl) {
  return typeof rawUrl === 'string' && /[?&]v=[^&]+/.test(rawUrl);
}

function sendJson(res, status, data) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(payload);
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

async function readJsonBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

async function handleContactPost(req, res) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return sendJson(res, 429, {
      ok: false,
      error: `Too many messages sent. Please wait ${rate.retryAfterSec} seconds before trying again.`,
    });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    if (err.message === 'PAYLOAD_TOO_LARGE') {
      return sendJson(res, 413, { ok: false, error: 'Request payload is too large.' });
    }
    return sendJson(res, 400, { ok: false, error: 'Invalid JSON request body.' });
  }

  const validation = validateContactPayload(body);
  if (!validation.ok) {
    return sendJson(res, validation.status, { ok: false, error: validation.error });
  }

  try {
    const result = await sendContactEmails(validation.data);
    return sendJson(res, 200, {
      ok: true,
      autoReplySent: result.autoReplySent,
      message: 'Message sent!',
    });
  } catch (err) {
    console.error('[contact-error]', err instanceof Error ? err.message : err);
    return sendJson(res, 502, {
      ok: false,
      error:
        'Unable to send email right now. Please try again shortly or email kameswararaokatta@gmail.com directly.',
    });
  }
}

async function serveStatic(req, res, pathname) {
  let relPath = decodeURIComponent(pathname).replace(/^\/+/, '');
  if (relPath === '') relPath = 'index.html';
  if (relPath === 'favicon.ico') relPath = 'public/favicon.ico';

  // Normalize and prevent directory traversal
  const normalized = path.posix.normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const allowed =
    ALLOWED_ROOT_FILES.has(normalized) ||
    ALLOWED_PREFIXES.some((prefix) => normalized.startsWith(prefix));

  if (!allowed) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }

  const absPath = path.join(__dirname, normalized);
  if (!absPath.startsWith(__dirname)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  try {
    const data = await fs.readFile(absPath);
    const ext = path.extname(absPath).toLowerCase();
    let cacheControl = 'public, max-age=0, must-revalidate';
    if (
      normalized.startsWith('public/images/') ||
      normalized.startsWith('public/logos/') ||
      normalized === 'public/profile.webp' ||
      normalized.startsWith('public/favicon') ||
      normalized === 'public/apple-touch-icon.png'
    ) {
      cacheControl = 'public, max-age=31536000, immutable';
    } else if (normalized === 'styles.css' || normalized === 'script.js') {
      cacheControl = urlHasVersion(req.url)
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=3600, must-revalidate';
    } else if (normalized.startsWith('public/certificates/') || normalized.startsWith('public/papers/')) {
      cacheControl = 'public, max-age=2592000, must-revalidate';
    }
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (url.pathname === '/api/contact') {
    if (req.method === 'POST') {
      await handleContactPost(req, res);
      return;
    }
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Allow': 'POST, OPTIONS',
      });
      res.end();
      return;
    }
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method not allowed');
    return;
  }

  await serveStatic(req, res, url.pathname);
});

server.listen(PORT, HOST, () => {
  const mode = process.env.BREVO_SMTP_KEY
    ? 'Brevo SMTP (Nodemailer)'
    : process.env.BREVO_API_KEY
      ? 'Brevo REST API'
      : 'UNCONFIGURED';
  console.log(`Portfolio server running at http://${HOST}:${PORT}/ [Email mode: ${mode}]`);
});
