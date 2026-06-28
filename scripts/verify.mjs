import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = resolve(root, 'index.html');
const html = readFileSync(htmlPath, 'utf8');
const failures = [];

const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map((match) => match[1]);
if (!scripts.length) failures.push('index.html 中未找到内联脚本');

for (const [index, source] of scripts.entries()) {
  try {
    new Function(source);
  } catch (error) {
    failures.push(`内联脚本 #${index + 1} 语法错误：${error.message}`);
  }
}

const refs = new Set();
for (const match of html.matchAll(/assets\/[A-Za-z0-9_./%\-\u3400-\u9fff]+/g)) {
  const clean = decodeURI(match[0]).replace(/[?#].*$/, '');
  if (/\.(?:png|jpe?g|webp|svg|mp3|wav)$/i.test(clean)) refs.add(clean);
}

for (const ref of [...refs].sort()) {
  if (!existsSync(resolve(root, ref))) failures.push(`缺少资源：${ref}`);
}

const secretPatterns = [
  /sk-[A-Za-z0-9_-]{20,}/,
  /(?:api[_-]?key|secret|password)\s*[:=]\s*['"][^'"]{8,}/i,
  /C:\\Users\\/i,
];

for (const pattern of secretPatterns) {
  if (pattern.test(html)) failures.push(`命中敏感信息特征：${pattern}`);
}

if (failures.length) {
  console.error(failures.map((item) => `- ${item}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log(`校验通过：${scripts.length} 个脚本块，${refs.size} 个静态资源引用。`);
}
