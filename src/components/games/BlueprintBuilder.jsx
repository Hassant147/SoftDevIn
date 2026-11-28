'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FiCheck, FiRotateCcw } from 'react-icons/fi';
import GameResult from './GameResult';
import { useGameTracking } from './useGameTracking';
import { getGame } from '../../data/games';
import {
  APP_TYPES,
  FEATURES,
  LEVELS,
  blueprintText,
  buildBrief,
  levelFor,
  meterFills,
  toggleFeature,
  totalPoints,
} from './blueprintLogic';

const GAME_SLUG = 'blueprint-builder';
const GAME = getGame(GAME_SLUG);
const BAR_COLOURS = ['bg-emerald-500', 'bg-amber-500', 'bg-rose-500'];
const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2';

const pts = (count) => `${count} ${count === 1 ? 'pt' : 'pts'}`;

const choiceClass = (on) =>
  `flex min-h-[48px] min-w-0 items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm font-semibold transition-colors ${FOCUS_RING} ${
    on ? 'border-primary-500 bg-primary-50 text-primary-900' : 'border-slate-200 bg-white text-slate-700 hover:border-primary-300'
  }`;

const BlueprintBuilder = () => {
  const reduceMotion = useReducedMotion();
  const { start, complete } = useGameTracking(GAME_SLUG);
  const [appType, setAppType] = useState(null);
  const [selected, setSelected] = useState([]);
  const [shown, setShown] = useState(false);
  const startedRef = useRef(false);
  const completedRef = useRef(false);
  const firstTypeRef = useRef(null);
  const resultRef = useRef(null);
  const focusResultRef = useRef(false);

  const points = totalPoints(selected);
  const level = levelFor(points);
  const levelIndex = LEVELS.findIndex((item) => item.id === level.id);
  const fills = meterFills(points);
  const canShow = Boolean(appType) && selected.length > 0;
  const showResult = shown && canShow;
  const hasChoices = Boolean(appType) || selected.length > 0 || shown;

  // The hook sends game_start once per visit. This guard only keeps the first interaction the one that counts.
  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    start();
  };

  // Any change hides the old result, so the visitor reveals the new blueprint with the button again.
  const pickAppType = (id) => {
    markStarted();
    setAppType(id);
    setShown(false);
    completedRef.current = false;
  };

  const pickFeature = (id) => {
    markStarted();
    setSelected((current) => toggleFeature(current, id));
    setShown(false);
    completedRef.current = false;
  };

  const showBlueprint = () => {
    focusResultRef.current = true;
    setShown(true);
    if (completedRef.current) return;
    completedRef.current = true;
    complete(level.label);
  };

  // Clears the round. The start event stays once per visit, so it is not sent again.
  const startOver = () => {
    setAppType(null);
    setSelected([]);
    setShown(false);
    completedRef.current = false;
    firstTypeRef.current?.focus();
  };

  // Keep keyboard focus on the new result, so the reveal is read out and not lost.
  useEffect(() => {
    if (showResult && focusResultRef.current) {
      focusResultRef.current = false;
      resultRef.current?.focus();
    }
  }, [showResult]);

  const featureBlockTransition = reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 26 };

  return (
    <div className="min-w-0 space-y-8">
      <section aria-labelledby="blueprint-step-1">
        <h3 id="blueprint-step-1" className="text-lg font-semibold text-slate-900">
          1. Choose your app type
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {APP_TYPES.map((type) => {
            const on = appType === type.id;
            return (
              <button
                key={type.id}
                ref={type.id === APP_TYPES[0].id ? firstTypeRef : undefined}
                type="button"
                aria-pressed={on}
                onClick={() => pickAppType(type.id)}
                className={choiceClass(on)}
              >
                {on && <FiCheck className="h-4 w-4 shrink-0" aria-hidden="true" />}
                <span className="min-w-0 break-words">{type.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="blueprint-step-2">
        <h3 id="blueprint-step-2" className="text-lg font-semibold text-slate-900">
          2. Tap the features you need
        </h3>
        <p className="mt-1 text-sm text-slate-600">Tap a feature again to remove it. Each one adds points that set a rough level.</p>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {FEATURES.map((feature) => {
            const on = selected.includes(feature.id);
            return (
              <button key={feature.id} type="button" aria-pressed={on} onClick={() => pickFeature(feature.id)} className={choiceClass(on)}>
                {on && <FiCheck className="h-4 w-4 shrink-0" aria-hidden="true" />}
                <span className="min-w-0 flex-1 break-words">{feature.label}</span>
                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                  {pts(feature.points)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="blueprint-build" className="grid min-w-0 gap-6 md:grid-cols-2">
        <div className="min-w-0">
          <h3 id="blueprint-build" className="text-lg font-semibold text-slate-900">
            Your phone
          </h3>
          <div className="mx-auto mt-3 w-full max-w-[220px] rounded-[2rem] border-2 border-slate-800 bg-slate-50 p-3">
            <ul aria-label="Chosen features" className="flex min-h-[220px] flex-col gap-2 rounded-2xl border border-dashed border-slate-300 bg-white p-2">
              <AnimatePresence initial={false}>
                {selected.map((id) => {
                  const feature = FEATURES.find((item) => item.id === id);
                  return (
                    <motion.li
                      key={id}
                      initial={reduceMotion ? false : { opacity: 0, y: -48, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.9 }}
                      transition={featureBlockTransition}
                      className="relative list-none overflow-hidden rounded-lg bg-primary-600 px-3 py-2 text-xs font-semibold text-white"
                    >
                      {!reduceMotion && (
                        <motion.span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-0.5 origin-left bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.8)]"
                          initial={{ scaleX: 0, opacity: 1 }}
                          animate={{ scaleX: 1, opacity: 0 }}
                          transition={{ duration: 0.6, delay: 0.15 }}
                        />
                      )}
                      <span className="break-words">{feature.label}</span>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
              {selected.length === 0 && <li className="list-none p-2 text-center text-xs text-slate-500">Features you tap land here.</li>}
            </ul>
          </div>
        </div>

        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-slate-900">Level meter</h3>
          <p aria-live="polite" className="mt-3 text-sm text-slate-700">
            Total <strong>{pts(points)}</strong>. Current level: <strong>{points > 0 ? level.label : 'none yet'}</strong>.
          </p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {LEVELS.map((item, index) => {
              const isCurrent = points > 0 && index === levelIndex;
              const range = index === LEVELS.length - 1 ? `${item.min}+ pts` : `${item.min}–${item.max} pts`;
              return (
                <div key={item.id} className="min-w-0">
                  <div aria-hidden="true" className="flex h-28 items-end overflow-hidden rounded-lg border border-slate-300 bg-slate-100">
                    <motion.div
                      className={`w-full ${BAR_COLOURS[index]}`}
                      initial={false}
                      animate={{ height: `${fills[index] * 100}%` }}
                      transition={{ duration: reduceMotion ? 0 : 0.5, ease: 'easeOut' }}
                    />
                  </div>
                  <p className="mt-2 break-words text-xs font-semibold text-slate-900">
                    {index + 1}. {item.label}
                  </p>
                  <p className="text-[11px] text-slate-600">{range}</p>
                  {isCurrent && <p className="text-[11px] font-semibold text-primary-800">You are here</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="blueprint-result" className="min-w-0 space-y-4">
        <h3 id="blueprint-result" className="sr-only">
          Your blueprint
        </h3>
        {selected.length > 0 && !appType && (
          <p className="text-sm text-slate-600">Choose an app type in step 1 to see your blueprint.</p>
        )}
        {canShow && !showResult && (
          <button
            type="button"
            onClick={showBlueprint}
            className={`min-h-[48px] rounded-xl bg-gradient-to-r from-primary-500 to-primary-700 px-6 font-semibold text-white ${FOCUS_RING}`}
          >
            Show my blueprint
          </button>
        )}
        {showResult && (
          <div ref={resultRef} tabIndex={-1} className="rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
            <GameResult
              title="Your rough blueprint"
              text={blueprintText(selected)}
              brief={buildBrief(appType, selected)}
              ctaLabel={GAME?.ctaLabel}
              ctaText={GAME?.ctaText}
              reset={startOver}
            />
          </div>
        )}
        {hasChoices && (
          <button
            type="button"
            onClick={startOver}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 font-semibold text-primary-700 underline underline-offset-4 ${FOCUS_RING}`}
          >
            <FiRotateCcw className="h-4 w-4" aria-hidden="true" />
            Start over
          </button>
        )}
      </section>
    </div>
  );
};

export default BlueprintBuilder;
