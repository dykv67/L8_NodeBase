const { loadStudentConfig, loadRuntimeMode } = require('./config');
const { printOsInfoIfAllowed, hasMoreThanFourGb } = require('./os');
const { hashPasswords } = require('./hash');
const { exportUsers } = require('./use');

async function main() {
  loadStudentConfig();
  const runtimeMode = loadRuntimeMode(process.argv[2] ?? 'development');
  const { FIRST_NAME, LAST_NAME, GROUP, LIST_NUMBER, MODE } = process.env;

  console.log('Имя:', FIRST_NAME || 'не указано');
  console.log('Фамилия:', LAST_NAME || 'не указана');
  console.log('Группа:', GROUP || 'не указана');
  console.log('Номер по списку:', LIST_NUMBER || 'не указан');
  console.log('Режим работы приложения:', runtimeMode);
  console.log('Режим доступа к ОС:', MODE);
  printOsInfoIfAllowed();
  console.log('Свободно больше 4 ГиБ:', hasMoreThanFourGb() ? 'да' : 'нет');

  await hashPasswords();
  await exportUsers();
}

main().catch((error) => {
  console.error('Ошибка:', error.cause?.message ?? error.message);
  process.exitCode = 1;
});
