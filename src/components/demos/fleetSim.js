// Pure simulation for the fleet tracking demo. No imports, so it can be checked with plain Node.
// Each driver's phone numbers its events. The server remembers the last number it accepted,
// so an event sent twice is recognised and ignored.

export const ROUTES = [
  [[40, 40], [240, 40], [240, 180], [440, 180], [440, 300]],
  [[560, 60], [440, 60], [440, 180], [140, 180], [140, 320]],
  [[60, 300], [340, 300], [340, 100], [540, 100], [540, 260]],
];

const NAMES = ['Driver 1', 'Driver 2', 'Driver 3'];
const STEP = 12;

const segmentLength = ([ax, ay], [bx, by]) => Math.hypot(bx - ax, by - ay);

export const routeLength = (route) =>
  route.slice(1).reduce((sum, point, index) => sum + segmentLength(route[index], point), 0);

export function pointAt(route, distance) {
  let left = distance;
  for (let i = 1; i < route.length; i += 1) {
    const length = segmentLength(route[i - 1], route[i]);
    if (left <= length) {
      const t = left / length;
      const [ax, ay] = route[i - 1];
      const [bx, by] = route[i];
      return [ax + (bx - ax) * t, ay + (by - ay) * t];
    }
    left -= length;
  }
  return route[route.length - 1];
}

export const jobState = (fraction) => (fraction < 0.15 ? 'Assigned' : fraction < 1 ? 'On the way' : 'Delivered');

export function initialState() {
  return {
    received: 0,
    duplicates: 0,
    log: ['Simulation ready.'],
    drivers: ROUTES.map((route, index) => ({
      id: index,
      name: NAMES[index],
      distance: index * 60,
      online: true,
      seq: 0,
      accepted: 0,
      queue: [],
      shown: pointAt(route, index * 60),
      shownState: jobState((index * 60) / routeLength(route)),
      wait: 0,
    })),
  };
}

// The server side: accept each numbered event once.
function receive(driver, event, totals) {
  if (event.seq <= driver.accepted) {
    totals.duplicates += 1;
    return driver;
  }
  totals.received += 1;
  return { ...driver, accepted: event.seq, shown: event.point, shownState: event.state };
}

const addLog = (log, line) => [line, ...log].slice(0, 5);

export function reducer(state, action) {
  if (action.type === 'reset') return initialState();

  const totals = { received: state.received, duplicates: state.duplicates };
  let log = state.log;

  const drivers = state.drivers.map((driver) => {
    const route = ROUTES[driver.id];
    const length = routeLength(route);

    if (action.type === 'tick') {
      let { distance, wait } = driver;
      if (distance >= length) {
        wait += 1;
        if (wait > 4) {
          distance = 0;
          wait = 0;
        }
      } else {
        distance = Math.min(length, distance + STEP);
      }
      const seq = driver.seq + 1;
      const event = { seq, point: pointAt(route, distance), state: jobState(distance / length) };
      const moved = { ...driver, distance, wait, seq };
      return moved.online ? receive(moved, event, totals) : { ...moved, queue: [...moved.queue, event] };
    }

    if (action.type === 'toggle' && driver.id === action.id) {
      if (driver.online) {
        log = addLog(log, `${driver.name} lost the network. Events now wait on the phone.`);
        return { ...driver, online: false };
      }
      // Reconnect: send everything queued, and repeat the last one as a retry would.
      const retries = driver.queue.length ? [driver.queue[driver.queue.length - 1]] : [];
      const sent = [...driver.queue, ...retries];
      const after = sent.reduce((current, event) => receive(current, event, totals), { ...driver, online: true, queue: [] });
      log = addLog(
        log,
        sent.length
          ? `${driver.name} reconnected: ${driver.queue.length} queued events accepted, ${retries.length} repeat ignored.`
          : `${driver.name} reconnected with nothing waiting.`,
      );
      return after;
    }

    return driver;
  });

  return { drivers, log, ...totals };
}
