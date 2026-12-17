const fs = require('node:fs');
const os = require('node:os');
const { join } = require('node:path');
const files = require('./modules/files');

function demoSync(root) {
  const folder = join(root, 'sync');
  const file = join(folder, 'source.txt');
  const copy = join(folder, 'copy.txt');
  files.createDirectorySync(folder);
  files.writeFileSync(file, 'Первая запись');
  files.updateFileSync(file, 'ПРИМЕР 123');
  files.cleanFileSync(file);
  files.copyFileSync(file, copy);
  console.log('Синхронно, текст копии:', files.readFileSync(copy));
  console.log('Синхронно, файлы:', files.listFilesSync(root));
  files.clearFileSync(file);
  console.log('Синхронно, размер очищенного текста:', files.readFileSync(file).length);
  files.removeDirectorySync(folder);
  files.writeFileSync(join(root, 'data.json'), '{"demo":true}');
  files.clearProjectSync(root);
  console.log('Синхронно, после очистки:', files.listFilesSync(root));
}

async function demoAsync(root) {
  const folder = join(root, 'async');
  const file = join(folder, 'source.txt');
  const copy = join(folder, 'copy.txt');
  await files.createDirectory(folder);
  await files.writeFile(file, 'Первая запись');
  await files.updateFile(file, 'ПРИМЕР 456');
  await files.cleanFile(file);
  await files.copyFile(file, copy);
  console.log('Асинхронно, текст копии:', await files.readFile(copy));
  console.log('Асинхронно, файлы:', await files.listFiles(root));
  await files.clearFile(file);
  console.log('Асинхронно, размер очищенного текста:', (await files.readFile(file)).length);
  await files.removeDirectory(folder);
  await files.writeFile(join(root, 'data.rtf'), '{\\rtf1 Demo}');
  await files.clearProject(root);
  console.log('Асинхронно, после очистки:', await files.listFiles(root));
}

async function main() {
  const root = fs.mkdtempSync(join(os.tmpdir(), 'l8-nodebase-'));
  const config = join(root, '.env');
  try {
    files.writeFileSync(config, 'MODE=admin');
    demoSync(root);
    await demoAsync(root);
    console.log('Служебный файл остался:', fs.existsSync(config));
  } finally {
    await files.removeDirectory(root);
  }
}

main().catch((error) => {
  console.error('Ошибка файловой демонстрации:', error.message);
  process.exitCode = 1;
});
