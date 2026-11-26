// The locally installed server always reads live files. Browser installation is for Pages.
if (location.protocol === 'https:' && location.hostname.endsWith('.github.io') &&
    'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./service-worker.js', { updateViaCache: 'none' })
    .catch(error => console.warn('Atlante offline', error));
}
