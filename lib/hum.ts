/**
 * Bourdonnement : deux notes graves presque identiques qui sonnent faux ensemble.
 * Généré dans le navigateur (Web Audio), aucun fichier son.
 */
export class Hum {
  private ctx?: AudioContext;
  private gain?: GainNode;

  private ensure() {
    if (this.ctx) return;
    const ctx = new AudioContext();
    const gain = ctx.createGain();
    gain.gain.value = 0;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    filter.connect(gain).connect(ctx.destination);
    for (const [f, g] of [[55, 0.5], [56.4, 0.5], [110, 0.18], [112.9, 0.14]] as const) {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      const og = ctx.createGain();
      og.gain.value = g;
      o.connect(og).connect(filter);
      o.start();
    }
    this.ctx = ctx;
    this.gain = gain;
  }

  /** Allume ou coupe le son. Coupure nette, comme dans le script. */
  set(on: boolean) {
    if (!on && !this.ctx) return;
    this.ensure();
    const ctx = this.ctx!;
    const gain = this.gain!;
    if (ctx.state === "suspended") void ctx.resume();
    const t = ctx.currentTime;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setValueAtTime(gain.gain.value, t);
    if (on) gain.gain.linearRampToValueAtTime(0.09, t + 1.2);
    else gain.gain.linearRampToValueAtTime(0, t + 0.04);
  }

  close() {
    void this.ctx?.close();
    this.ctx = undefined;
  }
}
