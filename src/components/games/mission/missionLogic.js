// Words, rules and scoring for Mission: Launch. No imports and no JSX, so Node can test it.
// Written for people with no technical background: say what something does, not what it is called.

// Things the player's app can do. `points` sets the size of the app.
export const MODULES = [
    { id: 'accounts', label: 'Sign-in', help: 'People log in and save their things', points: 1 },
    { id: 'payments', label: 'Payments', help: 'Customers pay you in the app', points: 2 },
    { id: 'notifications', label: 'Reminders', help: 'Messages that bring people back', points: 1 },
    { id: 'admin', label: 'Control panel', help: 'You manage users and content', points: 2 },
    { id: 'ai-documents', label: 'AI helper', help: 'Answers questions from your files', points: 3 },
    { id: 'live-map', label: 'Live map', help: 'See things move, like deliveries', points: 3 },
    { id: 'offline', label: 'Works offline', help: 'Keeps working without internet', points: 3 },
    { id: 'analytics', label: 'Reports', help: 'Charts showing how you are doing', points: 2 },
];

export const MODULE_IDS = MODULES.map((module) => module.id);
export const EXAMPLE_MODULES = ['accounts', 'payments', 'notifications'];

// Rough guides that match the project levels on the Examples page.
export const LEVELS = [
    { label: 'Medium', min: 0, timeframe: '8–12 weeks' },
    { label: 'Advanced', min: 6, timeframe: '3–6 months' },
    { label: 'Expert', min: 12, timeframe: '4–6 months or more' },
];

export function toggleFeature(selected, id) {
    if (!MODULE_IDS.includes(id)) return selected;
    return selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id];
}

export const totalPoints = (selected) =>
    MODULES.reduce((sum, module) => sum + (selected.includes(module.id) ? module.points : 0), 0);

export const levelFor = (points) => LEVELS.reduce((found, level) => (points >= level.min ? level : found), LEVELS[0]);

const featureNames = (selected) => MODULES.filter((module) => selected.includes(module.id)).map((module) => module.label);

// Protections. `real` is the industry name, shown small and sent with the enquiry.
export const SHIELDS = [
    { id: 'tests', name: 'Test it first', stops: 'Stops: sign-in breaking', real: 'Automated tests', colour: '#34d399' },
    { id: 'backup', name: 'Keep a backup', stops: 'Stops: losing data', real: 'Database backup', colour: '#60a5fa' },
    { id: 'security', name: 'Security check', stops: 'Stops: hackers getting in', real: 'Security scan', colour: '#f472b6' },
    { id: 'load', name: 'Crowd practice', stops: 'Stops: slowing when busy', real: 'Load test', colour: '#fbbf24' },
    { id: 'monitoring', name: 'Alarm system', stops: 'Stops: hidden errors', real: 'Monitoring and alerts', colour: '#22d3ee' },
    { id: 'staged', name: 'Release slowly', stops: 'Stops: bad new features', real: 'Staged rollout', colour: '#a78bfa' },
    { id: 'rollback', name: 'Undo button', stops: 'Halves damage from any hit', real: 'Rollback plan', colour: '#fb7185' },
];

export const SHIELD_SLOTS = 4;
export const EXAMPLE_SHIELDS = ['tests', 'backup', 'security', 'load'];

export function toggleShield(selected, id) {
    if (!SHIELDS.some((shield) => shield.id === id)) return selected;
    if (selected.includes(id)) return selected.filter((item) => item !== id);
    return selected.length >= SHIELD_SLOTS ? selected : [...selected, id];
}

// The six launch-day problems, in the order they arrive. `check` names the protection that stops each one.
export const THREATS = [
    { id: 'login-bug', name: 'Sign-in breaks', check: 'tests' },
    { id: 'migration', name: 'Data gets lost', check: 'backup' },
    { id: 'api-key', name: 'Hacker attack', check: 'security' },
    { id: 'checkout', name: 'Too many visitors', check: 'load' },
    { id: 'silent-errors', name: 'Hidden errors', check: 'monitoring' },
    { id: 'new-feature', name: 'Bad new feature', check: 'staged' },
];

export const HULL_MAX = 100;
export const BOSS_DAMAGE = 22;
export const DEBRIS_DAMAGE = 4;

export function bossDamage(shields) {
    return shields.includes('rollback') ? Math.round(BOSS_DAMAGE / 2) : BOSS_DAMAGE;
}

export function isShielded(threat, shields) {
    return shields.includes(threat.check);
}

// Ending shown in the story, from what happened in flight.
export function endingFor({ hull, hits }) {
    if (hull <= 0) return 'emergency';
    if (hits === 0 && hull >= 80) return 'flawless';
    return 'scratched';
}

export const ENDINGS = {
    flawless: { title: 'Perfect launch!', line: 'Nothing got through. Your first users are waving from below.' },
    scratched: { title: 'You made it!', line: 'Your app is live, with a few bumps a calmer launch would avoid.' },
    emergency: { title: 'Rough landing', line: 'You are down but in one piece. That is why teams prepare for bad days first.' },
};

export function starsFor({ hull, hits }) {
    if (hull <= 0) return 1;
    if (hits === 0 && hull >= 70) return 3;
    return hits <= 2 ? 2 : 1;
}

// Problem names grouped by what happened, for the results screen.
export function summarise(outcomes) {
    const named = (kind) => THREATS.filter((threat) => outcomes[threat.id] === kind).map((threat) => threat.name);
    return { blocked: named('blocked'), dodged: named('dodged'), hit: named('hit') };
}

export const MAX_BRIEF = 400;

// Only the visitor's game choices, for the quote form. No personal data.
export function missionBrief(modules, shields) {
    const parts = featureNames(modules).join('; ') || 'nothing chosen yet';
    const level = levelFor(totalPoints(modules));
    const checks = SHIELDS.filter((shield) => shields.includes(shield.id)).map((shield) => shield.real).join(', ') || 'none';
    return `From Mission: Launch. App features: ${parts}. Size ${level.label} (rough guide ${level.timeframe}). Launch checks chosen: ${checks}.`.slice(0, MAX_BRIEF);
}

export const STEPS = ['Choose', 'Protect', 'Fly', 'Result'];

export const HOW_TO = [
    { title: 'Choose', text: 'Pick what your app should do. Each choice adds a part to your spaceship.' },
    { title: 'Protect', text: 'Pick up to 4 protections against things that go wrong on launch day.' },
    { title: 'Fly', text: 'Steer to your first users. Protections stop some problems; dodge the rest.' },
];
