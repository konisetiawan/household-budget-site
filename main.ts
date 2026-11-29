import { cpSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-frontend.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const output = path.resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const caps = { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 };
const defaultPathCap = 1000;

function copyTree(name) {
  const source = path.join(here, name), destination = path.join(output, name);
  rmSync(destination, { recursive: true, force: true });
  cpSync(source, destination, { recursive: true });
}
function findRefusals() {
  const refusals = [], appDir = path.join(output, 'app');
  try {
    if (!lstatSync(appDir).isDirectory()) refusals.push('app/: not a directory');
    else {
      const stack = [''], files = new Map(), directories = new Set();
      let entries = 0, bytes = 0;
      while (stack.length) {
        const relative = stack.pop();
        for (const entry of readdirSync(path.join(appDir, relative), { withFileTypes: true })) {
          const rel = relative ? path.join(relative, entry.name) : entry.name;
          const stat = lstatSync(path.join(appDir, rel));
          entries += 1;
          if (Buffer.byteLength(rel) > defaultPathCap) refusals.push('app/' + rel + ': path exceeds the default app_path_max_bytes cap of ' + defaultPathCap);
          if (stat.isSymbolicLink() || (!stat.isDirectory() && !stat.isFile())) refusals.push('app/' + rel + ': symbolic link or special file');
          else if (stat.isDirectory()) { directories.add(rel); stack.push(rel); }
          else { bytes += stat.size; files.set(rel, stat.size); }
        }
      }
      if (entries > caps.app_max_files) refusals.push('app/: ' + entries + ' files and directories exceeds app_max_files ' + caps.app_max_files);
      if (bytes > caps.app_max_bytes) refusals.push('app/: ' + bytes + ' bytes exceeds app_max_bytes ' + caps.app_max_bytes);
      if (!files.has('index.html')) refusals.push('app/index.html: missing');
      else if (files.get('index.html') > 1048576) refusals.push('app/index.html: ' + files.get('index.html') + ' bytes exceeds the 1048576-byte page cap');
      if (directories.has('index.html')) refusals.push('app/index.html: is a directory, not the page');
    }
  } catch (error) {
    if (error && error.code === 'ENOENT') refusals.push('app/: missing directory');
    else refusals.push('app/: cannot be inspected (' + String(error) + ')');
  }
  const shotsDir = path.join(output, 'screenshots');
  try {
    if (!lstatSync(shotsDir).isDirectory()) refusals.push('screenshots/: not a directory');
    else {
      const entries = readdirSync(shotsDir, { withFileTypes: true });
      for (const entry of entries) if (entry.isSymbolicLink()) refusals.push('screenshots/' + entry.name + ': symbolic link');
      const names = entries.filter(entry => entry.isFile() && !entry.name.startsWith('.')).map(entry => entry.name).sort();
      if (!names.length) refusals.push('screenshots/: holds no image');
      if (names.length > caps.screenshots.max) refusals.push('screenshots/: ' + names.length + ' files exceeds screenshots.max ' + caps.screenshots.max);
      for (const name of names) {
        const full = path.join(shotsDir, name), size = lstatSync(full).size, data = readFileSync(full);
        if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) refusals.push('screenshots/' + name + ': invalid image filename');
        if (size > caps.screenshots.max_bytes) refusals.push('screenshots/' + name + ': ' + size + ' bytes exceeds screenshots.max_bytes ' + caps.screenshots.max_bytes);
        const png = data.length >= 8 && [137,80,78,71,13,10,26,10].every((value, index) => data[index] === value);
        const jpeg = data.length >= 3 && data[0] === 255 && data[1] === 216 && data[2] === 255;
        if (!png && !jpeg) refusals.push('screenshots/' + name + ': not PNG or JPEG');
      }
    }
  } catch (error) {
    if (error && error.code === 'ENOENT') refusals.push('screenshots/: missing directory');
    else refusals.push('screenshots/: cannot be inspected (' + String(error) + ')');
  }
  return refusals;
}
function run() {
  mkdirSync(output, { recursive: true });
  copyTree('app');
  copyTree('screenshots');
  try {
    writeFileSync(path.join(output, 'dossier.json'), buildDossier(output, caps));
  } catch (error) {
    if (error instanceof DossierError) {
      for (const refusal of findRefusals()) console.error('Refusal: ' + refusal);
      console.error(error.message);
    } else console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
run();
