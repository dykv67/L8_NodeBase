const bcrypt = require('bcrypt');
const { performance } = require('node:perf_hooks');

const SALT_ROUNDS = 10;
const passwords = Array.from({ length: 13 }, (_, index) => `Lab8-demo-${index + 1}!`);

async function hashPasswords() {
  const start = performance.now();

  await Promise.all(passwords.map(async (password, index) => {
    const startedAt = performance.now();
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const elapsed = performance.now() - startedAt;
    console.log(`Пароль №${index + 1}: ${elapsed.toFixed(1)} мс, хэш ${hash}`);
  }));

  console.log(`Общее время: ${(performance.now() - start).toFixed(1)} мс.`);
  console.log(
    'Вывод: bcrypt выполняет вычисления в рабочем пуле libuv. ' +
    'По умолчанию в пуле четыре потока. Измеренное время включает ожидание в очереди ' +
    'и вычисление хэша. На результат влияют нагрузка на процессор и число раундов.'
  );
}

if (require.main === module) {
  hashPasswords().catch((error) => {
    console.error('Ошибка bcrypt:', error.message);
    process.exitCode = 1;
  });
}

module.exports = { hashPasswords };
