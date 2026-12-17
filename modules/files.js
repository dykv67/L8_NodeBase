const fs = require('node:fs');
const asyncFs = require('node:fs/promises');
const { resolve, join } = require('node:path');

const PROJECT_ROOT = resolve(__dirname, '..');
const serviceEntries = new Set([
  'modules',
  'os',
  'package.json',
  'package-lock.json',
  'nodemon.json',
  'README.md',
  'index.js',
  'config.js',
  'use.js',
  'hash.js',
  'fs-demo.js',
]);

function filePath(path) {
  return resolve(PROJECT_ROOT, path);
}

function removeNoise(text) {
  return text.replace(/\p{Nd}/gu, '').toLowerCase();
}

function isServiceEntry(name, atRoot) {
  return name.startsWith('.') || name === 'node_modules' || (atRoot && serviceEntries.has(name));
}

function writeFileSync(path, content) {
  fs.writeFileSync(filePath(path), content, 'utf8');
}

function readFileSync(path) {
  return fs.readFileSync(filePath(path), 'utf8');
}

function updateFileSync(path, content) {
  writeFileSync(path, content);
}

function clearFileSync(path) {
  writeFileSync(path, '');
}

function cleanFileSync(path) {
  writeFileSync(path, removeNoise(readFileSync(path)));
}

function copyFileSync(source, destination) {
  fs.copyFileSync(filePath(source), filePath(destination));
}

function createDirectorySync(path) {
  fs.mkdirSync(filePath(path), { recursive: true });
}

function removeDirectorySync(path) {
  fs.rmSync(filePath(path), { recursive: true, force: true });
}

function listFilesSync(root = PROJECT_ROOT) {
  const files = [];

  const base = filePath(root);

  function walk(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (isServiceEntry(entry.name, directory === base)) continue;

      const path = join(directory, entry.name);
      if (entry.isDirectory()) walk(path);
      else files.push(path);
    }
  }

  walk(base);
  return files.sort();
}

function clearProjectSync(root = PROJECT_ROOT) {
  const base = filePath(root);

  function walk(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (isServiceEntry(entry.name, directory === base)) continue;

      const path = join(directory, entry.name);
      if (entry.isDirectory()) {
        walk(path);
        if (fs.readdirSync(path).length === 0) fs.rmdirSync(path);
      } else {
        fs.unlinkSync(path);
      }
    }
  }

  walk(base);
}

function writeFile(path, content) {
  return asyncFs.writeFile(filePath(path), content, 'utf8');
}

function readFile(path) {
  return asyncFs.readFile(filePath(path), 'utf8');
}

function updateFile(path, content) {
  return writeFile(path, content);
}

function clearFile(path) {
  return writeFile(path, '');
}

async function cleanFile(path) {
  await writeFile(path, removeNoise(await readFile(path)));
}

function copyFile(source, destination) {
  return asyncFs.copyFile(filePath(source), filePath(destination));
}

function createDirectory(path) {
  return asyncFs.mkdir(filePath(path), { recursive: true });
}

function removeDirectory(path) {
  return asyncFs.rm(filePath(path), { recursive: true, force: true });
}

async function listFiles(root = PROJECT_ROOT) {
  const files = [];

  const base = filePath(root);

  async function walk(directory) {
    const entries = await asyncFs.readdir(directory, { withFileTypes: true });
    for (const entry of entries) {
      if (isServiceEntry(entry.name, directory === base)) continue;

      const path = join(directory, entry.name);
      if (entry.isDirectory()) await walk(path);
      else files.push(path);
    }
  }

  await walk(base);
  return files.sort();
}

async function clearProject(root = PROJECT_ROOT) {
  const base = filePath(root);

  async function walk(directory) {
    const entries = await asyncFs.readdir(directory, { withFileTypes: true });
    for (const entry of entries) {
      if (isServiceEntry(entry.name, directory === base)) continue;

      const path = join(directory, entry.name);
      if (entry.isDirectory()) {
        await walk(path);
        if ((await asyncFs.readdir(path)).length === 0) await asyncFs.rmdir(path);
      } else {
        await asyncFs.unlink(path);
      }
    }
  }

  await walk(base);
}

module.exports = {
  writeFileSync,
  readFileSync,
  updateFileSync,
  clearFileSync,
  cleanFileSync,
  copyFileSync,
  createDirectorySync,
  removeDirectorySync,
  listFilesSync,
  clearProjectSync,
  writeFile,
  readFile,
  updateFile,
  clearFile,
  cleanFile,
  copyFile,
  createDirectory,
  removeDirectory,
  listFiles,
  clearProject,
};
