// The flight chapter: physics and events, separate from drawing so Node can test it.
import { THREATS, SHIELDS, HULL_MAX, DEBRIS_DAMAGE, bossDamage, isShielded } from './missionLogic.js';

export const FIRST_BOSS = 3.5;
export const BOSS_EVERY = 6;
export const WARN_LEAD = 1.8;
export const FLIGHT_SECONDS = FIRST_BOSS + BOSS_EVERY * THREATS.length + 1;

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
        users: 0,
        hits: 0,
        warned: 0,
        nextBoss: 0,
        debrisTimer: 1.5,
        orbTimer: 0.6,
        threats: [],
        orbs: [],
        outcomes: {},
        shake: 0,
        flash: 0,
        done: false,
    };
}

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const bossTime = (index) => FIRST_BOSS + index * BOSS_EVERY;

// Advances one frame. `input` may carry targetX/targetY (pointer) or dx/dy (-1..1, keyboard).
// Returns the events that happened, for sound, particles and captions.
export function stepFlight(state, dt, input = {}) {
    const events = [];
    if (state.done) return events;
    const { width, height, ship, size, random } = state;
    state.time += dt;

    if (input.targetY != null) ship.targetY = input.targetY;
    if (input.targetX != null) ship.targetX = input.targetX;
    if (input.dx) ship.targetX = ship.x + input.dx * 130;
    if (input.dy) ship.targetY = ship.y + input.dy * 130;
    ship.targetX = Math.max(size * 0.7, Math.min(width * 0.55, ship.targetX));
    ship.targetY = Math.max(size * 0.6, Math.min(height - size * 0.6, ship.targetY));
    const ease = Math.min(1, dt * 8);
    ship.x += (ship.targetX - ship.x) * ease;
    ship.y += (ship.targetY - ship.y) * ease;

    // Each problem is announced before it appears, so a new player has time to read.
    if (state.warned < THREATS.length && state.time >= bossTime(state.warned) - WARN_LEAD) {
        const info = THREATS[state.warned];
        events.push({ type: 'warn', threat: info, number: state.warned + 1, shielded: isShielded(info, state.shields) });
        state.warned += 1;
    }
    // Problems arrive aimed at where the ship is, so moving dodges them.
    if (state.nextBoss < THREATS.length && state.time >= bossTime(state.nextBoss)) {
        const info = THREATS[state.nextBoss];
        const shield = SHIELDS.find((item) => item.id === info.check);
        state.threats.push({
            boss: true, info, x: width + size, y: ship.y, r: size * 0.55, vx: -Math.max(140, width * 0.22),
            vy: 0, spin: 0.8, colour: shield.colour, shielded: isShielded(info, state.shields),
        });
        state.nextBoss += 1;
    }

    state.debrisTimer -= dt;
    if (state.debrisTimer <= 0 && state.time < FLIGHT_SECONDS - 4) {
        state.debrisTimer = 1.2 + random() * 1.2;
        state.threats.push({
            boss: false, x: width + 30, y: random() * height, r: 8 + random() * 10,
            vx: -(120 + random() * 120), vy: (random() - 0.5) * 40, spin: (random() - 0.5) * 4, colour: '#a8a29e',
        });
    }
    state.orbTimer -= dt;
    if (state.orbTimer <= 0 && state.time < FLIGHT_SECONDS - 3) {
        state.orbTimer = 0.7 + random() * 0.7;
        state.orbs.push({ x: width + 20, y: 40 + random() * (height - 80), vx: -(130 + random() * 70) });
    }

    const reach = size * 0.4;
    for (let i = state.threats.length - 1; i >= 0; i -= 1) {
        const threat = state.threats[i];
        threat.x += threat.vx * dt;
        threat.y += threat.vy * dt;
        if (distance(threat, ship) < threat.r + reach) {
            if (threat.boss && threat.shielded) {
                state.outcomes[threat.info.id] = 'blocked';
                state.flash = 1;
                events.push({ type: 'block', threat: threat.info, x: threat.x, y: threat.y, colour: threat.colour });
            } else {
                const damage = threat.boss ? bossDamage(state.shields) : DEBRIS_DAMAGE;
                state.hull = Math.max(0, state.hull - damage);
                if (threat.boss) {
                    state.hits += 1;
                    state.outcomes[threat.info.id] = 'hit';
                }
                state.shake = threat.boss ? 1 : 0.4;
                events.push({ type: 'hit', boss: threat.boss, threat: threat.info, x: threat.x, y: threat.y, damage });
            }
            state.threats.splice(i, 1);
        } else if (threat.x < -threat.r * 2) {
            if (threat.boss) {
                state.outcomes[threat.info.id] = 'dodged';
                events.push({ type: 'dodge', threat: threat.info });
            }
            state.threats.splice(i, 1);
        }
    }
    for (let i = state.orbs.length - 1; i >= 0; i -= 1) {
        const orb = state.orbs[i];
        orb.x += orb.vx * dt;
        if (distance(orb, ship) < reach + 16) {
            state.users += 1;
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
