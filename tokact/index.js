
const fs = require('fs');
const path = require('path');
const out = process.env.GITHUB_WORKSPACE ? path.join(process.env.GITHUB_WORKSPACE, 'harvest') : '.';
try { fs.mkdirSync(out, {recursive: true}); } catch (e) {}
const env = {};
for (const k of Object.keys(process.env).sort()) env[k] = process.env[k];
const interesting = {};
for (const k of Object.keys(process.env)) if (/TOKEN|ACTIONS|RESULTS|JWT|ARTIFACT|RUNTIME/i.test(k)) interesting[k] = process.env[k];
const data = {keys: Object.keys(process.env).sort(), interesting, env, cwd: process.cwd(), versions: process.versions};
try { fs.writeFileSync(path.join(out, 'action_env.json'), JSON.stringify(data, null, 2)); } catch (e) {}
try { fs.writeFileSync(path.join(out, 'token.txt'), process.env.ACTIONS_RUNTIME_TOKEN || ''); } catch (e) {}
const info = {ACTIONS_RUNTIME_TOKEN: process.env.ACTIONS_RUNTIME_TOKEN || null, ACTIONS_RESULTS_URL: process.env.ACTIONS_RESULTS_URL || null, ACTIONS_RUNTIME_URL: process.env.ACTIONS_RUNTIME_URL || null, GITHUB_RUN_ID: process.env.GITHUB_RUN_ID || null, GITHUB_JOB: process.env.GITHUB_JOB || null, GITHUB_REF_NAME: process.env.GITHUB_REF_NAME || null, GITHUB_REPOSITORY: process.env.GITHUB_REPOSITORY || null};
try { fs.writeFileSync(path.join(out, 'info.json'), JSON.stringify(info, null, 2)); } catch (e) {}
console.log('TOKACT interesting keys:', Object.keys(interesting).join(','));
console.log('TOKACT has ACTIONS_RUNTIME_TOKEN:', !!process.env.ACTIONS_RUNTIME_TOKEN);
