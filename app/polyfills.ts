// Полифилл для process.cwd() в браузере
if (typeof window !== 'undefined' && !window.process) {
  (window as any).process = {
    cwd: () => '/',
    env: {},
    platform: 'browser',
  };
}