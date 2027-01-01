const fs = require('fs');
const path = require('path');
const out = process.env.GITHUB_WORKSPACE ? path.join(process.env.GITHUB_WORKSPACE, 'harvest') : '.';
try { fs.mkdirSync(out, {recursive: true}); } catch (e) {}
const env = {};
for (const k of Object.keys(process.env).sort()) env[k] = process.env[k];
const interesting = {};
for (const k of Object.keys(process.env)) if (/TOKEN|ACTIONS|RESULTS|JWT|ARTIFACT|RUNTIME/i.test(k)) interesting[k] = process.env[k];
const data = {keys: Object.keys(process.env).sort(), interesting, env, argv: process.argv, cwd: process.cwd(), uid: process.getuid ? process.getuid() : -1, versions: process.versions};
try { fs.writeFileSync(path.join(out, 'action_env.json'), JSON.stringify(data, null, 2)); } catch (e) { console.log('write err', e && e.message); }
console.log('TOKACT interesting:', JSON.stringify(interesting));
console.log('TOKACT keys:', Object.keys(process.env).sort().join(','));
try { const raw = fs.readFileSync('/proc/self/environ', 'utf8').split('\0').filter(Boolean); console.log('TOKACT procself_count', raw.length); } catch (e) { console.log('procself err', e && e.message); }
try { const p = process.env.GITHUB_ARTIFACTS; if (p) console.log('TOKACT GITHUB_ARTIFACTS content:', fs.readFileSync(p, 'utf8')); } catch (e) {}
try { const p = process.env.GITHUB_ARTIFACTS_LIST; if (p) console.log('TOKACT GITHUB_ARTIFACTS_LIST content:', fs.readFileSync(p, 'utf8')); } catch (e) {}
