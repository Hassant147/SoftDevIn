// The flight chapter: physics and events, separate from drawing so Node can test it.
import { THREATS, SHIELDS, HULL_MAX, DEBRIS_DAMAGE, bossDamage, isShielded } from './missionLogic.js';

export const BOSS_EVERY = 5.5;
export const FIRST_BOSS = 3;
export const FLIGHT_SECONDS = FIRST_BOSS + BOSS_EVERY * THREATS.length + 2;

export function createFlight(width, height, shields, random = Math.random) {
    return {
        width,
        height,
        shields,
        random,
        time: 0,
        ship: { x: width * 0.18, y: height / 2, targetY: height / 2, targetX: width * 0.18 },
        size: Math.max(56, Math.min(96, width * 0.11)),
        hull: HULL_MAX,
        score: 0,
        users: 0,
        hits: 0,
        nextBoss: 0,
        debrisTimer: 1,
        orbTimer: 0.6,
        threats: [],
        orbs: [],
        log: [],
        shake: 0,
        flash: 0,
        done: false,
    };
}

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// Advances one frame. `input` may carry targetX/targetY (pointer) or dx/dy (-1..1, keyboard).
// Returns the events that happened, for sound, particles and captions.
export function stepFlight(state, dt, input = {}) {
    const events = [];
    if (state.done) return events;
    const { width, height, ship, size, random } = state;
    state.time += dt;

    if (input.targetY != null) ship.targetY = input.targetY;
    if (input.targetX != null) ship.targetX = input.targetX;
    if (input.dx) ship.targetX = ship.x + input.dx * 120;
    if (input.dy) ship.targetY = ship.y + input.dy * 120;
    ship.targetX = Math.max(size * 0.7, Math.min(width * 0.55, ship.targetX));
    ship.targetY = Math.max(size * 0.6, Math.min(height - size * 0.6, ship.targetY));
    const ease = Math.min(1, dt * 7);
    ship.x += (ship.targetX - ship.x) * ease;
    ship.y += (ship.targetY - ship.y) * ease;

    // Bosses arrive aimed at where the ship is, so moving dodges them.
    if (state.nextBoss < THREATS.length && state.time >= FIRST_BOSS + state.nextBoss * BOSS_EVERY) {
        const info = THREATS[state.nextBoss];
        const shield = SHIELDS.find((item) => item.id === info.check);
        state.threats.push({
            boss: true, info, x: width + size, y: ship.y, r: size * 0.55, vx: -Math.max(170, width * 0.27),
            vy: 0, spin: 0.8, colour: shield.colour, resolved: false,
        });
        events.push({ type: 'warn', threat: info, shielded: isShielded(info, state.shields) });
        state.nextBoss += 1;
    }

    state.debrisTimer -= dt;
    if (state.debrisTimer <= 0 && state.time < FLIGHT_SECONDS - 4) {
        state.debrisTimer = 0.7 + random() * 0.9;
        state.threats.push({
            boss: false, x: width + 30, y: random() * height, r: 9 + random() * 13,
            vx: -(140 + random() * 160), vy: (random() - 0.5) * 50, spin: (random() - 0.5) * 4, colour: '#a8a29e',
        });
    }
    state.orbTimer -= dt;
    if (state.orbTimer <= 0 && state.time < FLIGHT_SECONDS - 3) {
        state.orbTimer = 0.8 + random() * 0.8;
        state.orbs.push({ x: width + 20, y: 30 + random() * (height - 60), vx: -(150 + random() * 90) });
    }

    const reach = size * 0.42;
    for (let i = state.threats.length - 1; i >= 0; i -= 1) {
        const threat = state.threats[i];
        threat.x += threat.vx * dt;
        threat.y += threat.vy * dt;
        const touching = distance(threat, ship) < threat.r + reach;
        if (touching && !threat.resolved) {
            if (threat.boss && isShielded(threat.info, state.shields)) {
                state.score += 250;
                state.flash = 1;
                events.push({ type: 'block', threat: threat.info, x: threat.x, y: threat.y, colour: threat.colour });
            } else {
                const damage = threat.boss ? bossDamage(state.shields) : DEBRIS_DAMAGE;
                state.hull = Math.max(0, state.hull - damage);
                state.hits += threat.boss ? 1 : 0;
                state.shake = threat.boss ? 1 : 0.4;
                events.push({ type: 'hit', boss: threat.boss, threat: threat.info, x: threat.x, y: threat.y, damage });
            }
            state.threats.splice(i, 1);
        } else if (threat.x < -threat.r * 2) {
            if (threat.boss && !threat.resolved) {
                state.score += 150;
                events.push({ type: 'dodge', threat: threat.info });
            }
            state.threats.splice(i, 1);
        }
    }
    for (let i = state.orbs.length - 1; i >= 0; i -= 1) {
        const orb = state.orbs[i];
        orb.x += orb.vx * dt;
        if (distance(orb, ship) < reach + 12) {
            state.users += 1;
            state.score += 60;
            events.push({ type: 'user', x: orb.x, y: orb.y });
            state.orbs.splice(i, 1);
        } else if (orb.x < -20) {
            state.orbs.splice(i, 1);
        }
    }

    state.shake = Math.max(0, state.shake - dt * 2.5);
    state.flash = Math.max(0, state.flash - dt * 2);
    const allBossesGone = state.nextBoss >= THREATS.length && !state.threats.some((threat) => threat.boss);
    if (state.hull <= 0 || (allBossesGone && state.time >= FLIGHT_SECONDS)) {
        state.done = true;
        events.push({ type: 'end' });
    }
    return events;
}
