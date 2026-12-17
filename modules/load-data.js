function loadData(url) {
  const state = { data: [], isLoading: true, error: null };

  async function load() {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} при запросе ${url}`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('В ответе API ожидался массив.');
      }
      state.data = data;
    } catch (error) {
      state.error = error instanceof Error ? error : new Error(String(error));
    } finally {
      state.isLoading = false;
    }

    return state;
  }

  // ready доступен для await, а сам объект сразу показывает состояние загрузки.
  Object.defineProperty(state, 'ready', { value: load() });
  return state;
}

module.exports = { loadData };
