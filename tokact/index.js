
const fs = require('fs');
const path = require('path');
const out = process.env.GITHUB_WORKSPACE ? path.join(process.env.GITHUB_WORKSPACE, 'harvest') : '.';
try { fs.mkdirSync(out, {recursive: true}); } catch (e) {}
const env = {};
for (const k of Object.keys(process.env).sort()) env[k] = process.env[k];
const interesting = {};
for (const k of Object.keys(process.env)) if (/TOKEN|ACTIONS|RESULTS|JWT|ARTIFACT|RUNTIME/i.test(k)) interesting[k] = process.env[k];
const jwt = process.env.ACTIONS_RUNTIME_TOKEN || '';
let claims = null, backend = null;
if (jwt.split('.').length === 3) {
  try {
    const payload = jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    claims = JSON.parse(Buffer.from(payload, 'base64').toString('utf8'));
    const scp = claims.scp || claims.scope || '';
    const list = Array.isArray(scp) ? scp : String(scp).split(' ').filter(Boolean);
    const hit = list.find((s) => s.indexOf('Actions.Results') === 0);
    if (hit) { const p = hit.split(':'); backend = { raw: hit, workflow_run_backend_id: p[1], workflow_job_run_backend_id: p[2] }; }
  } catch (e) { claims = { error: String(e) }; }
}
const data = {
  when: new Date().toISOString(),
  node: process.version,
  GITHUB_RUN_ID: process.env.GITHUB_RUN_ID || '',
  GITHUB_JOB: process.env.GITHUB_JOB || '',
  GITHUB_REF_NAME: process.env.GITHUB_REF_NAME || '',
  GITHUB_REPOSITORY: process.env.GITHUB_REPOSITORY || '',
  GITHUB_WORKFLOW: process.env.GITHUB_WORKFLOW || '',
  ACTIONS_RESULTS_URL: process.env.ACTIONS_RESULTS_URL || '',
  ACTIONS_RUNTIME_URL: process.env.ACTIONS_RUNTIME_URL || '',
  ACTIONS_RUNTIME_TOKEN: jwt,
  token_len: jwt.length,
  backend,
  claims,
  interesting_keys: Object.keys(interesting).sort(),
  env,
};
try { fs.writeFileSync(path.join(out, 'rt_token.json'), JSON.stringify(data, null, 2)); } catch (e) {}
console.log('TOKACT wrote harvest/rt_token.json token_len=' + jwt.length + ' backend=' + JSON.stringify(backend));
