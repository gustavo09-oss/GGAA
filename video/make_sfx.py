"""Gera public/sfx.wav (pop + whoosh sintetizados) a partir de src/timeline.json."""
import json, wave, numpy as np, os
here = os.path.dirname(os.path.abspath(__file__))
tl = json.load(open(os.path.join(here, 'src/timeline.json')))
SR = 48000
out = np.zeros(int(SR * tl['duration']) + SR)
rng = np.random.default_rng(7)

def pop():
    n = int(SR * 0.09); t = np.arange(n) / SR
    f = 900 * np.exp(-t * 28) + 250
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 45) * 0.55

def whoosh():
    n = int(SR * 0.32); t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    # filtro passa-banda móvel simples: média móvel com janela variável -> aproximado por 2 passes
    k = np.linspace(40, 6, n).astype(int)
    cs = np.cumsum(np.concatenate([[0], noise]))
    sm = np.array([(cs[i + 1] - cs[max(0, i + 1 - k[i])]) / k[i] for i in range(n)])
    env = np.sin(np.pi * t / t[-1]) ** 2
    return sm * env * 0.9

snd = {'pop': pop(), 'whoosh': whoosh()}
for e in tl['sfx']:
    s = snd[e['type']]; i = int(e['t'] * SR)
    out[i:i + len(s)] += s
out = out[: int(SR * tl['duration'])]
out = out / max(1e-9, np.abs(out).max()) * 0.8
os.makedirs(os.path.join(here, 'public'), exist_ok=True)
with wave.open(os.path.join(here, 'public/sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((out * 32767).astype('<i2').tobytes())
print('ok', len(tl['sfx']), 'eventos')
