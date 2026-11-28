// Tiny synthesised effects, so there are no audio files to download. Sound is off until the player turns it on.
const TONES = {
    click: [[520, 0.05, 'triangle']],
    module: [[440, 0.07, 'sine'], [660, 0.09, 'sine']],
    launch: [[110, 0.5, 'sawtooth'], [220, 0.4, 'sawtooth']],
    block: [[700, 0.08, 'square'], [1050, 0.12, 'square']],
    hit: [[120, 0.25, 'sawtooth'], [70, 0.3, 'square']],
    user: [[880, 0.06, 'sine'], [1320, 0.08, 'sine']],
    warn: [[330, 0.12, 'square'], [330, 0.12, 'square']],
    win: [[523, 0.12, 'triangle'], [659, 0.12, 'triangle'], [784, 0.12, 'triangle'], [1047, 0.3, 'triangle']],
};

export function createSound() {
    let context = null;
    return {
        enable() {
            const Audio = window.AudioContext || window.webkitAudioContext;
            if (!context && Audio) context = new Audio();
            context?.resume();
        },
        play(name) {
            if (!context) return;
            let at = context.currentTime;
            (TONES[name] || []).forEach(([frequency, length, type]) => {
                const osc = context.createOscillator();
                const gain = context.createGain();
                osc.type = type;
                osc.frequency.value = frequency;
                gain.gain.setValueAtTime(0.05, at);
                gain.gain.exponentialRampToValueAtTime(0.001, at + length);
                osc.connect(gain).connect(context.destination);
                osc.start(at);
                osc.stop(at + length);
                at += length * 0.75;
            });
        },
        close() {
            context?.close();
            context = null;
        },
    };
}
