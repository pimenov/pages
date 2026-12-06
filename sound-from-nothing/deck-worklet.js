// Вертушка: проигрыватель буфера с переменной скоростью, включая обратную.
// Мотор разгоняется и тормозит с заданным временем; рука задаёт скорость напрямую (скретч).
class DeckProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.L = null; this.R = null; this.len = 0;
    this.pos = 0;            // позиция в сэмплах (дробная)
    this.rate = 0;           // текущая скорость пластины, 1 = 33⅓ об/мин без питча
    this.motorOn = false;
    this.motorTarget = 1;    // целевая скорость мотора (1 + питч + подтолкнуть)
    this.brakeSec = 0.8; this.spinSec = 0.25;
    this.hand = false; this.handRate = 0; this.handSmooth = 0;
    this.tick = 0;
    this.port.onmessage = (e) => {
      const m = e.data;
      if (m.type === 'buffer') { this.L = m.L; this.R = m.R || m.L; this.len = this.L.length; this.pos = 0; }
      else if (m.type === 'motor') { this.motorOn = m.on; }
      else if (m.type === 'target') { this.motorTarget = m.value; }
      else if (m.type === 'times') { this.brakeSec = m.brake; this.spinSec = m.spin; }
      else if (m.type === 'hand') { this.hand = m.on; if (m.on) this.handSmooth = this.rate; }
      else if (m.type === 'handRate') { this.handRate = m.value; }
      else if (m.type === 'seek') { this.pos = ((m.pos % this.len) + this.len) % this.len; }
      else if (m.type === 'jump') { this.pos = (((this.pos + m.delta) % this.len) + this.len) % this.len; }
    };
  }
  sample(ch, p) {
    const n = this.len; let i = Math.floor(p); const f = p - i;
    const x0 = ch[(i - 1 + n) % n], x1 = ch[i % n], x2 = ch[(i + 1) % n], x3 = ch[(i + 2) % n];
    const c = (x2 - x0) * 0.5, v = x1 - x2, w = c + v, a = w + v + (x3 - x1) * 0.5, b = w + a;
    return ((((a * f) - b) * f + c) * f + x1);
  }
  process(_in, outputs) {
    const out = outputs[0]; const oL = out[0], oR = out[1] || out[0];
    if (!this.len) { oL.fill(0); if (oR !== oL) oR.fill(0); return true; }
    const sr = sampleRate;
    const target = this.motorOn ? this.motorTarget : 0;
    const up = 1 / Math.max(0.02, this.spinSec) / sr, down = 1 / Math.max(0.02, this.brakeSec) / sr;
    for (let i = 0; i < oL.length; i++) {
      if (this.hand) {
        // ладонь на пластинке: скорость следует за рукой, сглажено ~4 мс, чтобы не щёлкало
        this.handSmooth += (this.handRate - this.handSmooth) * 0.006;
        this.rate = this.handSmooth;
      } else if (this.rate < target) {
        this.rate = Math.min(target, this.rate + up * Math.max(1, Math.abs(target)));
      } else if (this.rate > target) {
        // торможение Technics-стиля: линейный спад за brakeSec от номинала
        this.rate = Math.max(target, this.rate - down * Math.max(1, Math.abs(this.motorTarget)));
      }
      const r = this.rate;
      if (Math.abs(r) < 1e-5) { oL[i] = 0; if (oR !== oL) oR[i] = 0; continue; }
      // на малой скорости пластина звучит глуше и тише, как у настоящего винила
      const g = Math.min(1, Math.abs(r) * 3);
      oL[i] = this.sample(this.L, this.pos) * g;
      if (oR !== oL) oR[i] = this.sample(this.R, this.pos) * g;
      this.pos += r;
      if (this.pos >= this.len) this.pos -= this.len; else if (this.pos < 0) this.pos += this.len;
    }
    if ((this.tick++ & 3) === 0) this.port.postMessage({ pos: this.pos, rate: this.rate, t: currentTime });
    return true;
  }
}
registerProcessor('sfn-deck', DeckProcessor);
