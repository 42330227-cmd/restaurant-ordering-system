const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const api = process.env.API_ORIGIN;
if (api && (!api.startsWith('https://') || new URL(api).origin !== api)) {
  throw new Error('API_ORIGIN must be an HTTPS origin without a trailing slash.');
}
execFileSync(process.execPath, [require.resolve('react-scripts/scripts/build')], {
  stdio: 'inherit',
  env: {...process.env, GENERATE_SOURCEMAP:'false', REACT_APP_MENU_ONLY:api ? 'false' : 'true'}
});
const proxy = api ? '/api/*  ' + api + '/api/:splat  200!\n' : '';
fs.writeFileSync('build/_redirects', proxy + '/*  /index.html  200\n');
