// Pure rules for the Blueprint Builder game. No imports and no JSX, so Node can test it.
// Levels are rough guides only. A proposal sets the real scope.

export const MAX_BRIEF = 400;

export const APP_TYPES = [
  { id: 'mobile', label: 'Mobile app' },
  { id: 'web', label: 'Web platform' },
  { id: 'store', label: 'Online store' },
  { id: 'internal', label: 'Internal tool' },
];

export const FEATURES = [
  { id: 'accounts', label: 'Login and accounts', points: 1 },
  { id: 'payments', label: 'Payments', points: 2 },
  { id: 'notifications', label: 'Notifications and reminders', points: 1 },
  { id: 'ai-documents', label: 'AI assistant over your documents', points: 3 },
  { id: 'live-map', label: 'Live map or tracking', points: 3 },
  { id: 'admin', label: 'Admin dashboard', points: 2 },
  { id: 'offline', label: 'Offline mode', points: 3 },
  { id: 'import', label: 'Import from spreadsheets', points: 2 },
  { id: 'languages', label: 'Multiple languages', points: 2 },
  { id: 'analytics', label: 'Analytics dashboard', points: 2 },
  { id: 'integrations', label: 'Integrations with other systems', points: 3 },
];

// Each level starts at `min` points. `max` is the top of its band, used for the meter.
export const LEVELS = [
  { id: 'medium', label: 'Medium', min: 0, max: 5, timeframe: '8–12 weeks' },
  { id: 'advanced', label: 'Advanced', min: 6, max: 11, timeframe: '3–6 months' },
  { id: 'expert', label: 'Expert', min: 12, max: 17, timeframe: '4–6 months or more' },
];

const FEATURE_POINTS = new Map(FEATURES.map((feature) => [feature.id, feature.points]));
const APP_LABELS = new Map(APP_TYPES.map((appType) => [appType.id, appType.label]));

// Keeps only known feature ids, each once, in the order they were picked.
export function uniqueKnown(ids) {
  if (!Array.isArray(ids)) return [];
  return [...new Set(ids)].filter((id) => FEATURE_POINTS.has(id));
}

// Adds the feature if it is missing, removes it if it is already picked. Unknown ids change nothing.
export function toggleFeature(selectedIds, featureId) {
  const current = uniqueKnown(selectedIds);
  if (!FEATURE_POINTS.has(featureId)) return current;
  return current.includes(featureId) ? current.filter((id) => id !== featureId) : [...current, featureId];
}

export function totalPoints(selectedIds) {
  return uniqueKnown(selectedIds).reduce((sum, id) => sum + FEATURE_POINTS.get(id), 0);
}

// Returns the level for a point total. Negative, missing or non-number totals count as zero.
export function levelFor(points) {
  const total = Number.isFinite(points) && points > 0 ? Math.floor(points) : 0;
  let result = LEVELS[0];
  for (const level of LEVELS) {
    if (total >= level.min) result = level;
  }
  return result;
}

// Fill amount (0 to 1) for each of the three level bars. A bar stays empty until its level is reached.
export function meterFills(points) {
  const total = Number.isFinite(points) && points > 0 ? Math.floor(points) : 0;
  return LEVELS.map((level) => {
    if (total === 0 || total < level.min) return 0;
    const size = level.max - level.min + 1;
    return Math.min(1, (total - level.min + 1) / size);
  });
}

export function featureNames(selectedIds) {
  return uniqueKnown(selectedIds).map((id) => FEATURES.find((feature) => feature.id === id).label);
}

// Plain-English summary of the visitor's choices. Empty until an app type and a feature are picked.
// Semicolons separate the features, because some feature names already contain "and".
export function buildBrief(appTypeId, selectedIds) {
  const appLabel = APP_LABELS.get(appTypeId);
  const names = featureNames(selectedIds);
  if (!appLabel || names.length === 0) return '';
  const level = levelFor(totalPoints(selectedIds));
  const text = `${appLabel}, with ${names.join('; ')}. Level ${level.label}. Rough timeframe ${level.timeframe}, delivered in stages. Rough guide only.`;
  return text.length > MAX_BRIEF ? `${text.slice(0, MAX_BRIEF - 3)}...` : text;
}

// Body text for the result panel. It always says these are rough guides.
export function blueprintText(selectedIds) {
  const points = totalPoints(selectedIds);
  const level = levelFor(points);
  return `Your features add up to ${points} points, which is ${level.label} level. Rough timeframe: ${level.timeframe}, delivered in stages. These are rough guides. A proposal sets the real scope.`;
}
