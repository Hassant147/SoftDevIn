'use client';

import { useCallback, useRef } from 'react';
import { trackEvent } from '../AnalyticsProvider';

// Sends at most one `game_start` per visit to a game, and one `game_complete` per finished round.
// Only the game name and a short outcome label are sent, never the visitor's choices.
export function useGameTracking(game) {
    const started = useRef(false);
    const start = useCallback(() => {
        if (started.current) return;
        started.current = true;
        trackEvent('game_start', { game });
    }, [game]);
    const complete = useCallback((outcome) => {
        trackEvent('game_complete', { game, outcome: String(outcome).slice(0, 40) });
    }, [game]);
    return { start, complete };
}
