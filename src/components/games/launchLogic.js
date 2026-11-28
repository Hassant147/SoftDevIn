// Pure rules for the Launch Day game. No imports and no JSX, so Node can test this file directly.
//
// Rules in short:
// - A caught incident is fixed within two steps and costs nothing.
// - An uncaught incident adds an outage of 5 minutes (2 with a Rollback plan).
// - An uncaught incident affects 100% of users, or 10% with a Staged rollout.
// - Without Monitoring and alerts, the launch adds 5 minutes of silent errors, once.
// - Score = incidents caught out of six.

export const CHECKS = [
  { id: 'tests', label: 'Automated tests', note: 'Run the test suite on every release candidate.' },
  { id: 'backup', label: 'Database backup', note: 'Copy the data before any schema change.' },
  { id: 'security', label: 'Security scan', note: 'Look for exposed keys and weak dependencies.' },
  { id: 'monitoring', label: 'Monitoring and alerts', note: 'Get told the moment errors start.' },
  { id: 'rollback', label: 'Rollback plan', note: 'A tested way back to the last working version.' },
  { id: 'staged', label: 'Staged rollout', note: 'Release to a small share of users first.' },
  { id: 'load', label: 'Load test', note: 'Check the system under busy-hour traffic.' },
  { id: 'notes', label: 'Release notes for support staff', note: 'Tell support what changed and what to watch.' },
];

// Fixed order. Each incident names the check that would catch it.
export const INCIDENTS = [
  { id: 'login-bug', label: 'Login bug after release', check: 'tests' },
  { id: 'migration', label: 'Database migration fails halfway', check: 'backup' },
  { id: 'api-key', label: 'API key found in public code', check: 'security' },
  { id: 'checkout', label: 'Slow checkout at lunchtime traffic', check: 'load' },
  { id: 'silent-errors', label: 'Errors nobody sees until users report them', check: 'monitoring' },
  { id: 'new-feature', label: 'A fault in a new feature hits everyone', check: 'staged' },
];

export const COUNTDOWN_START = 3;
export const CAUGHT_FIX_STEPS = 2;
export const OUTAGE_MINUTES = 5;
export const OUTAGE_MINUTES_WITH_ROLLBACK = 2;
export const FULL_SHARE_PCT = 100;
export const STAGED_SHARE_PCT = 10;
export const SILENT_ERROR_MINUTES = 5;
export const MAX_BRIEF_LENGTH = 400;

const CHECK_IDS = CHECKS.map((check) => check.id);

export function checkLabel(id) {
  const check = CHECKS.find((item) => item.id === id);
  return check ? check.label : '';
}

// Keeps only known check ids, removes duplicates, and lists them in the order of CHECKS.
export function normalizeChecks(ids) {
  const list = Array.isArray(ids) ? ids : [];
  return CHECK_IDS.filter((id) => list.includes(id));
}

// Flips one check on or off. Unknown ids change nothing. Never mutates the input.
export function toggleCheck(selected, id) {
  const current = normalizeChecks(selected);
  if (!CHECK_IDS.includes(id)) return current;
  return current.includes(id) ? current.filter((item) => item !== id) : normalizeChecks([...current, id]);
}

// Countdown step: 3, 2, 1, then 0 means "launch now". Stays at 0 once there.
export function nextCountdown(count) {
  return count > 1 ? count - 1 : 0;
}

export function resolveIncident(incident, selected) {
  const chosen = normalizeChecks(selected);
  if (chosen.includes(incident.check)) {
    return { caught: true, outageMinutes: 0, sharePct: 0, fixSteps: CAUGHT_FIX_STEPS };
  }
  return {
    caught: false,
    outageMinutes: chosen.includes('rollback') ? OUTAGE_MINUTES_WITH_ROLLBACK : OUTAGE_MINUTES,
    sharePct: chosen.includes('staged') ? STAGED_SHARE_PCT : FULL_SHARE_PCT,
    fixSteps: 0,
  };
}

// Plays the six fixed incidents in order. The same choices always give the same result.
// totalOutageMinutes includes silent-error minutes. sharePct is the worst share hit by any missed incident.
export function runLaunch(selected) {
  const chosen = normalizeChecks(selected);
  const outcomes = INCIDENTS.map((incident) => ({ incident, ...resolveIncident(incident, chosen) }));
  const missed = outcomes.filter((outcome) => !outcome.caught);
  const silentMinutes = chosen.includes('monitoring') ? 0 : SILENT_ERROR_MINUTES;
  const incidentMinutes = missed.reduce((sum, outcome) => sum + outcome.outageMinutes, 0);
  return {
    outcomes,
    totalCount: outcomes.length,
    caughtCount: outcomes.length - missed.length,
    missedLabels: missed.map((outcome) => outcome.incident.label),
    silentMinutes,
    totalOutageMinutes: incidentMinutes + silentMinutes,
    sharePct: missed.reduce((worst, outcome) => Math.max(worst, outcome.sharePct), 0),
    succeeded: missed.length === 0,
  };
}

export function describeResult(run) {
  const title = run.succeeded ? 'Launched' : 'Launched with problems';
  const silent = run.silentMinutes > 0 ? ` That includes ${run.silentMinutes} minutes of errors nobody saw.` : '';
  const text =
    `You caught ${run.caughtCount} of ${run.totalCount} incidents. ` +
    `Total outage: ${run.totalOutageMinutes} minutes.${silent} ` +
    `Share of users affected: ${run.sharePct}%.`;
  return { title, text };
}

// The visitor's choices as plain text, for the quote form. Never more than MAX_BRIEF_LENGTH characters.
export function buildBrief(selected, missedLabels) {
  const chosen = normalizeChecks(selected).map(checkLabel);
  const chosenText = chosen.length ? chosen.join(', ') : 'none';
  const missedText = missedLabels.length ? missedLabels.join(', ') : 'none';
  const text = `A release with checks: ${chosenText}. Missed: ${missedText}. Wants a safer launch plan.`;
  return text.slice(0, MAX_BRIEF_LENGTH);
}
