// Story, rules and scoring for Mission: Launch. No imports and no JSX, so Node can test it.

// App features the player can bolt on. `points` sets the level.
export const MODULES = [
    { id: 'accounts', label: 'Login and accounts', points: 1 },
    { id: 'payments', label: 'Payments', points: 2 },
    { id: 'ai-documents', label: 'AI assistant over your documents', points: 3 },
    { id: 'live-map', label: 'Live map or tracking', points: 3 },
    { id: 'admin', label: 'Admin dashboard', points: 2 },
    { id: 'offline', label: 'Offline mode', points: 3 },
    { id: 'notifications', label: 'Notifications and reminders', points: 1 },
    { id: 'analytics', label: 'Analytics dashboard', points: 2 },
];

export const MODULE_IDS = MODULES.map((module) => module.id);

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

export const SHIELDS = [
    { id: 'tests', name: 'Test Shield', real: 'Automated tests', colour: '#34d399' },
    { id: 'backup', name: 'Memory Vault', real: 'Database backup', colour: '#60a5fa' },
    { id: 'security', name: 'Cipher Field', real: 'Security scan', colour: '#f472b6' },
    { id: 'load', name: 'Load Armour', real: 'Load test', colour: '#fbbf24' },
    { id: 'monitoring', name: 'Watchtower', real: 'Monitoring and alerts', colour: '#22d3ee' },
    { id: 'staged', name: 'Slow Burn', real: 'Staged rollout', colour: '#a78bfa' },
    { id: 'rollback', name: 'Time Reverser', real: 'Rollback plan', colour: '#fb7185' },
];

export const SHIELD_SLOTS = 4;

export function toggleShield(selected, id) {
    if (!SHIELDS.some((shield) => shield.id === id)) return selected;
    if (selected.includes(id)) return selected.filter((item) => item !== id);
    return selected.length >= SHIELD_SLOTS ? selected : [...selected, id];
}

// The six launch threats, in the order they arrive. `check` names the shield that stops each one.
export const THREATS = [
    { id: 'login-bug', name: 'Login Wraith', label: 'Login bug after release', check: 'tests' },
    { id: 'migration', name: 'Migration Maelstrom', label: 'Database migration fails halfway', check: 'backup' },
    { id: 'api-key', name: 'Leaked Key Comet', label: 'API key found in public code', check: 'security' },
    { id: 'checkout', name: 'Lunch-Rush Swarm', label: 'Slow checkout at lunchtime traffic', check: 'load' },
    { id: 'silent-errors', name: 'Silent Shadow', label: 'Errors nobody sees until users report them', check: 'monitoring' },
    { id: 'new-feature', name: 'Feature Meteor', label: 'A fault in a new feature hits everyone', check: 'staged' },
];

export const HULL_MAX = 100;
export const BOSS_DAMAGE = 24;
export const DEBRIS_DAMAGE = 6;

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
    flawless: { title: 'Flawless launch', line: 'Not a scratch. The first users are already waving from the surface.' },
    scratched: { title: 'Landed, with scratches', line: 'We made it. A few dents that a calmer launch would have avoided.' },
    emergency: { title: 'Emergency landing', line: 'We are down and smoking, but alive. This is why crews rehearse the bad day first.' },
};

export function grade({ score, hull }) {
    const total = score + Math.max(0, hull) * 10;
    if (total >= 2300) return 'S';
    if (total >= 1700) return 'A';
    if (total >= 1100) return 'B';
    return 'C';
}

export const MAX_BRIEF = 400;

// Only the visitor's game choices, for the quote form. No personal data.
export function missionBrief(modules, shields) {
    const parts = featureNames(modules).join('; ') || 'no modules yet';
    const level = levelFor(totalPoints(modules));
    const checks = SHIELDS.filter((shield) => shields.includes(shield.id)).map((shield) => shield.real).join(', ') || 'none';
    return `From Mission: Launch. App features: ${parts}. Level ${level.label} (rough guide ${level.timeframe}). Launch checks chosen: ${checks}.`.slice(0, MAX_BRIEF);
}

export const SCRIPT = {
    intro: [
        'Captain. You found me. I am NOVA, the ship’s mind.',
        'Your idea has been sitting in a notebook for months. Tonight we turn it into a ship.',
        'Out there is Planet Users. Between us and them: everything that goes wrong on launch day.',
    ],
    build: [
        'First, the hull. Every feature you bolt on adds power, and weight. Choose what your app truly needs.',
    ],
    shields: [
        'Good ship. Now the shields. We only have power for four, so choose like a real team with a real deadline.',
    ],
    flight: 'Steer with your mouse, finger or arrow keys. Grab the glowing users. Dodge what your shields cannot stop.',
};
