const os = require('node:os');

const FOUR_GIB = 4 * 1024 ** 3;

function printOsInfo() {
  console.log('Платформа:', os.platform());
  console.log('Свободная память, ГиБ:', (os.freemem() / 1024 ** 3).toFixed(2));
  console.log('Домашняя директория:', os.homedir());
  console.log('Имя компьютера:', os.hostname());
  try {
    console.log('Сетевые интерфейсы:', os.networkInterfaces());
  } catch (error) {
    console.log('Сетевые интерфейсы недоступны:', error.code ?? error.message);
  }
}

function hasMoreThanFourGb() {
  return os.freemem() > FOUR_GIB;
}

function printOsInfoIfAllowed() {
  if (process.env.MODE !== 'admin') {
    console.log('Доступ к сведениям об ОС разрешён только в режиме admin.');
    return;
  }

  printOsInfo();
}

if (require.main === module) {
  require('../config').loadStudentConfig();

  printOsInfoIfAllowed();
  console.log('Свободно больше 4 ГиБ:', hasMoreThanFourGb() ? 'да' : 'нет');
}

module.exports = { printOsInfo, hasMoreThanFourGb, printOsInfoIfAllowed };
