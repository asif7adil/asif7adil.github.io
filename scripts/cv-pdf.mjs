// Prints the finished /cv/ page to dist/files/Asif-Adil-CV.pdf with Chrome.
// Runs after every build. If Chrome is not available, the copy already in
// public/files is used, so a deploy never fails because of the PDF.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';

const out = 'dist/files/Asif-Adil-CV.pdf';
if (/^cv_pdf_automatic:\s*false/m.test(readFileSync('content/profile/profile.yaml', 'utf8'))) {
  console.log('CV PDF: using your uploaded file.'); process.exit(existsSync(out) ? 0 : 1);
}
const chrome = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find((p) => p && existsSync(p));
if (!chrome) { console.warn('CV PDF: Chrome not found, keeping the saved copy.'); process.exit(existsSync(out) ? 0 : 1); }

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp' };
const server = createServer((q, s) => {
  let f = join('dist', decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith('/')) f += 'index.html';
  if (!f.startsWith('dist') || !existsSync(f)) { s.writeHead(404).end(); return; }
  s.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }).end(readFileSync(f));
}).listen(0, '127.0.0.1', () => {
  mkdirSync('dist/files', { recursive: true });
  const before = existsSync(out) ? statSync(out).mtimeMs : 0;
  const tmp = mkdtempSync(join(tmpdir(), 'cv-'));
  const p = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', `--user-data-dir=${tmp}`, '--no-pdf-header-footer', `--print-to-pdf=${process.cwd()}/${out}`, `http://127.0.0.1:${server.address().port}/cv/`], { stdio: 'ignore' });
  const started = Date.now();
  const done = () => existsSync(out) && statSync(out).mtimeMs > before && readFileSync(out).subarray(-8).includes('%%EOF');
  const t = setInterval(() => {
    if (!done() && Date.now() - started < 45000 && p.exitCode === null) return;
    clearInterval(t); p.kill(); server.close(); server.closeAllConnections();
    console.log(done() ? `CV PDF: ${Math.round(statSync(out).size / 1024)} KB written.` : 'CV PDF: printing failed, keeping the saved copy.');
    setTimeout(() => { rmSync(tmp, { recursive: true, force: true, maxRetries: 3 }); process.exit(existsSync(out) ? 0 : 1); }, 300);
  }, 200);
});
