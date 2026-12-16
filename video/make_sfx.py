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

def tone(freqs, dur, decay, amp=0.4):
    n = int(SR * dur); t = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * fr * t) for fr in freqs) / len(freqs) * np.exp(-t * decay) * amp

def thud():
    n = int(SR * 0.25); t = np.arange(n) / SR
    f = 160 * np.exp(-t * 12) + 45
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 16) + rng.standard_normal(n) * np.exp(-t * 60) * 0.3) * 0.9

def tick():
    return tone([2200], 0.04, 120, 0.35)

def steps():
    out = np.zeros(int(SR * 0.8))
    for k in range(4):
        s = tone([120, 90], 0.08, 50, 0.5) + rng.standard_normal(int(SR * 0.08)) * np.exp(-np.arange(int(SR * 0.08)) / SR * 80) * 0.2
        i = int(k * 0.2 * SR); out[i:i + len(s)] += s
    return out

snd = {'pop': pop(), 'whoosh': whoosh(), 'swipe': whoosh() * 0.6, 'thud': thud(), 'tick': tick(), 'steps': steps(),
       'ding': np.concatenate([tone([1318, 2637], 0.08, 20, 0.35), tone([1760, 3520], 0.5, 9, 0.35)])}
# whoosh automático em cada troca de cena
for sc in tl['scenes'][1:]:
    tl['sfx'].append({'t': max(0, sc['start'] - 0.15), 'type': 'whoosh'})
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
