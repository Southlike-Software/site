# VSL da Southlike (vídeo da /demonstracao)

O vídeo é código: [Remotion](https://www.remotion.dev) (React → MP4). Roteiro,
narração, legendas, animações, trilha e efeitos saem daqui. Projeto separado do
site (dependências próprias, fora do build da Vercel); o resultado vai para
`../public/vsl/` e `../src/assets/vsl/`, que o site usa.

## Rodar

```sh
cd video
bun install
bun run narration   # voz: ElevenLabs se houver ELEVENLABS_API_KEY em video/.env, senão Piper (rascunho local)
bun run music       # trilha e efeitos, sintetizados (segue os tempos da narração)
bun run render      # MP4 1080p e 720p em ../public/vsl, pôster e meta.json em ../src/assets/vsl
bun run studio      # editor visual no navegador, para ajustar cenas
bun scripts/stills.ts --cues   # quadros soltos em out/stills, para revisar sem renderizar tudo
```

Sempre nesta ordem quando o texto muda: narração → música → render.

## Onde mexer

| O quê | Arquivo |
| --- | --- |
| Texto da narração e legendas | `src/data/narration.ts` (`text` = legenda, `say` = fala) |
| Conversa da demonstração e o que o sistema registra | `src/data/demo.ts` |
| Roteiros de venda mostrados no vídeo (**placeholders**) | `src/data/sales-scripts.ts` |
| Capítulos da página | `scripts/meta.ts` |
| Cenas | `src/scenes/*.tsx` |
| Cores e fontes (as do site) | `src/theme.ts` |

Cada animação marca o tempo por uma palavra da fala (`cue("trecho", "palavra")`
em `src/timing.ts`): troque a voz ou o texto, regenere a narração e tudo
acompanha. Se uma palavra usada como marca sumir do texto, o render avisa.

## Voz

- **ElevenLabs** (final): `ELEVENLABS_API_KEY` em `video/.env` (já no
  `.gitignore`; só para renderizar, não vai para a Vercel). Voz padrão: Eric
  (pronta, verificada em pt-BR, modelo `eleven_multilingual_v2`). Outra voz:
  `ELEVENLABS_VOICE_ID`. Vozes da biblioteca (as brasileiras) só funcionam em
  plano pago, e **uso comercial do áudio exige plano pago** na hora de gerar.
  Os MP3 ficam em cache em `.cache/tts`; apague a pasta para gerar de novo.
- **Piper** (rascunho, `--piper`): voz local `pt_BR-faber-medium` em
  `~/.cache/southlike-vsl`. Só para testar o fluxo: a voz foi treinada a partir
  de um modelo de licença não comercial.

## Licenças

- Remotion: grátis para pessoa física e empresa com até 3 funcionários; acima
  disso, licença de empresa (remotion.pro).
- Trilha e efeitos: sintetizados em `scripts/music.ts`, sem amostras de terceiros.
- Fontes Mona Sans e Geist Mono: OFL, as mesmas do site.

## Fatos

Loja, cliente, produtos, preços e roteiros são fictícios, e o vídeo diz isso na
tela. Nada sobre clientes, resultados ou números da Southlike.
