/**
 * Sound Utility
 */

window.SoundUtils = {
    play(type) {
        // Placeholder for real audio
        // In a real app, we would load Audio objects here
        console.log(`Playing sound: ${type}`);

        if (type === 'correct') {
            this.beep(600, 100);
            setTimeout(() => this.beep(800, 150), 100);
        } else if (type === 'wrong') {
            this.beep(300, 200);
        } else if (type === 'click') {
            this.beep(400, 50);
        }
    },

    // Simple oscillator beep for feedback without assets
    beep(freq = 440, duration = 100) {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;

            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'sine';
            osc.frequency.value = freq;

            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration / 1000);

            osc.start();
            osc.stop(ctx.currentTime + duration / 1000);
        } catch (e) {
            console.error('Audio error', e);
        }
    }
};
