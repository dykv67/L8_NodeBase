const { sortStrings } = require('./modules/sort-strings');
const { loadData } = require('./modules/load-data');
const { createDirectory, writeFile } = require('./modules/files');

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

async function exportUsers() {
  const state = loadData(USERS_URL);
  console.log('Загрузка пользователей. isLoading:', state.isLoading);
  const { data: users, isLoading, error } = await state.ready;
  console.log('isLoading:', isLoading);
  if (error) {
    throw error;
  }

  const names = sortStrings(users.map((user) => user.name));
  const usersByName = new Map();
  for (const user of users) {
    if (!usersByName.has(user.name)) {
      usersByName.set(user.name, []);
    }
    usersByName.get(user.name).push(user.email);
  }

  const emails = names.map((name) => usersByName.get(name).shift());

  await createDirectory('users');
  await Promise.all([
    writeFile('users/names.txt', names.join('\n') + '\n'),
    writeFile('users/emails.txt', emails.join('\n') + '\n'),
  ]);

  console.log(`Сохранено пользователей: ${names.length}. Файлы: users/names.txt и users/emails.txt.`);
}

if (require.main === module) {
  exportUsers().catch((error) => {
    console.error('Ошибка экспорта:', error.cause?.message ?? error.message);
    process.exitCode = 1;
  });
}

module.exports = { exportUsers };
