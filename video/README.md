# Anúncio "Plano Prato Leve" (Remotion)

- `out/Plano_Prato_Leve_anuncio.mp4` — vídeo final (1080x1920, 30fps, H.264, 57s, SFX sem música, sem voz)
- `out/roteiro_narracao.txt` — roteiro com tempos para gravar a narração
- `src/timeline.json` — cenas, legendas (palavra-chave entre `*`) e eventos de SFX

Refazer:
```
npm i
python3 make_sfx.py            # gera public/sfx.wav a partir do timeline.json
npx remotion render src/index.ts Anuncio out/raw.mp4
```
Para incluir a narração gravada, adicione `<Audio src={staticFile('voz.mp3')} />` em `src/Main.tsx`.
