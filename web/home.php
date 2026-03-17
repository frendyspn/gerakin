<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Gerakin</title>
    <link rel="icon" href="/fav.ico" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css" />
    <script>
      (function () {
        var PROD_API_BASE = 'https://gerakin.id/api/v1';
        var LOCAL_API_BASE = window.location.origin + '/api/v1';
        var originalFetch = window.fetch;

        if (typeof originalFetch !== 'function') return;

        window.fetch = function (input, init) {
          var url = typeof input === 'string' ? input : (input && input.url) || '';

          if (url.indexOf(PROD_API_BASE) === 0) {
            var redirected = url.replace(PROD_API_BASE, LOCAL_API_BASE);
            if (typeof input === 'string') {
              input = redirected;
            } else if (input instanceof Request) {
              input = new Request(redirected, input);
            }
          }

          return originalFetch.call(this, input, init);
        };
      })();
    </script>
    <script type="module" crossorigin src="./assets/index-Bkm8ZfT9.js"></script>
    <link rel="stylesheet" crossorigin href="./assets/index-Ctu9BULa.css">
  </head>
  <body class="min-h-screen bg-slate-50 text-slate-900 antialiased">
    <div id="app" class="min-h-screen"></div>
  </body>
</html>
