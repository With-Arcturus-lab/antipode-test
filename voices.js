  // ===== 動物ごとの鳴き声 =====
  // どの声も ド・レ・ミ・ソ・ラ の音だけを使う（2人の声が重なってもきれいに響く）
  const N = { C4: 261.63, E4: 329.63, G4: 392.0, A4: 440.0, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0,
              C6: 1046.5, D6: 1174.66, E6: 1318.51, G6: 1567.98, A6: 1760.0 };

  // ひと粒の音：f0 から f1 へすべりながら、ふわっと出て消える
  function blip(ac, out, t, o) {
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f0, t);
    osc.frequency.exponentialRampToValueAtTime(o.f1 || o.f0, t + (o.glide || 0.05));
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + o.dur);
    if (o.vib) {
      const v = ac.createOscillator(), va = ac.createGain();
      v.frequency.value = o.vib[0]; va.gain.setValueAtTime(0, t); va.gain.linearRampToValueAtTime(o.vib[1], t + o.dur * 0.6);
      v.connect(va).connect(osc.frequency); v.start(t); v.stop(t + o.dur + 0.1);
    }
    const a = o.attack || 0.012;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
    osc.connect(g).connect(out);
    osc.start(t); osc.stop(t + o.dur + 0.05);
  }
  // 空気の音（鼻を鳴らす・羽ばたく、など）
  function puff(ac, out, t, freq, q, peak, dur) {
    const n = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = n; bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = q;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(bp).connect(g).connect(out); s.start(t);
  }

  const ANIMAL_VOICE = {
    // ホンドタヌキ：おなかの太鼓みたいな、まるい「ポン、ポコッ」
    tanuki(ac, out, t) {
      [[0, N.G4, 0.38, 0.5], [0.26, N.E4, 0.26, 0.42], [0.42, N.G4, 0.3, 0.55]].forEach(([dt, f, pk, dur]) => {
        blip(ac, out, t + dt, { f0: f * 1.6, f1: f, glide: 0.035, dur, peak: pk, attack: 0.006 });
        blip(ac, out, t + dt, { type: 'triangle', f0: f * 2 * 1.4, f1: f * 2, glide: 0.03, dur: dur * 0.4, peak: pk * 0.12, attack: 0.004 });
      });
    },
    // シマエナガ：小さな体で、細かく転がる「チュリリリ、チー」
    shimaenaga(ac, out, t) {
      for (let i = 0; i < 6; i++) {
        const f = i % 2 ? N.G6 : N.A6;
        blip(ac, out, t + i * 0.055, { f0: f * 0.88, f1: f, glide: 0.025, dur: 0.07, peak: 0.13, attack: 0.004 });
      }
      blip(ac, out, t + 0.42, { f0: N.E6, f1: N.G6, f2: N.G6 * 0.97, glide: 0.06, dur: 0.38, peak: 0.12, attack: 0.01, vib: [11, 18] });
    },
    // ニホンモモンガ：ちいさく上がる「キュッ、キュッ」
    momonga(ac, out, t) {
      [[0, N.E5, N.A5], [0.2, N.G5, N.C6]].forEach(([dt, a, b]) => {
        blip(ac, out, t + dt, { f0: a, f1: b, f2: b * 0.9, glide: 0.07, dur: 0.16, peak: 0.2, attack: 0.008 });
        blip(ac, out, t + dt, { f0: a * 2, f1: b * 2, glide: 0.07, dur: 0.1, peak: 0.03, attack: 0.008 });
      });
    },
    // ヤマネ：ねむたそうな、ほそい「ピィ〜…」
    yamane(ac, out, t) {
      blip(ac, out, t, { f0: N.D6, f1: N.E6, f2: N.C6, glide: 0.12, dur: 0.95, peak: 0.12, attack: 0.08, vib: [5, 14] });
      blip(ac, out, t + 0.72, { f0: N.A5, f1: N.A5, f2: N.G5, glide: 0.05, dur: 0.55, peak: 0.05, attack: 0.05 });
      puff(ac, out, t + 0.05, 5000, 1.2, 0.025, 0.6);
    },
    // ニホンノウサギ：はずむように上がっていく「ぷっぷっぷぅ♪」
    usagi(ac, out, t) {
      [[0, N.E5, 0.09, 0.2], [0.13, N.G5, 0.09, 0.2], [0.26, N.A5, 0.34, 0.22]].forEach(([dt, f, dur, pk], i) => {
        blip(ac, out, t + dt, { f0: f * 0.8, f1: f, f2: i === 2 ? f * 1.06 : f, glide: 0.04, dur, peak: pk, attack: 0.01, vib: i === 2 ? [9, 10] : null });
        blip(ac, out, t + dt, { type: 'triangle', f0: f * 2 * 0.8, f1: f * 2, glide: 0.04, dur: dur * 0.6, peak: pk * 0.08, attack: 0.01 });
        puff(ac, out, t + dt, 2200, 2, 0.035, 0.04);
      });
    },
  };
  // 声ごとの大きさをそろえる
  const VOICE_GAIN = { tanuki: 0.8, shimaenaga: 1.6, momonga: 1.15, yamane: 1.9, usagi: 1.2 };
