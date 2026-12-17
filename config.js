const { existsSync } = require('node:fs');
const { join } = require('node:path');
const dotenv = require('dotenv');

function loadStudentConfig() {
  const localFile = join(__dirname, '.env');
  const path = existsSync(localFile) ? localFile : join(__dirname, '.env.example');
  const result = dotenv.config({ path, quiet: true });
  if (result.error) {
    throw result.error;
  }
}

function loadRuntimeMode(profile) {
  const profiles = {
    development: '.env.development',
    production: '.env.production',
    domain: '.env.domain',
  };

  if (!Object.hasOwn(profiles, profile)) {
    throw new Error(`Неизвестный профиль запуска: ${profile}`);
  }

  // У профиля и у доступа к ОС свои значения MODE.
  const runtime = {};
  const result = dotenv.config({
    path: join(__dirname, profiles[profile]),
    processEnv: runtime,
    quiet: true,
  });
  if (result.error) {
    throw result.error;
  }

  return runtime.MODE;
}

module.exports = { loadStudentConfig, loadRuntimeMode };
