# Checklist do Loquens

Atualizado em 15/12/2026. Marque `[x]` quando terminar.

## Trilha sonora: feito

- [x] Analisar as 20 primeiras músicas: `trilha/fichas.json` e `trilha/RESUMO.md`
- [x] Transcrever as letras com o Whisper e medir o ritmo: `trilha/LETRA_E_RITMO.md`
- [x] Sugerir cenas para as 20 músicas novas: `trilha/CENAS_NOVAS.md`
- [x] Tabela das 25 músicas do app, ligando o nome no Drive ao nome no repositório: `trilha/APP_25.md`

## Trilha sonora: a fazer

- [ ] **Decidir se as 20 primeiras músicas entram no app.** Elas (sagrado, épico, solidão etc.) não estão na pasta do Drive com as 25.

- [ ] **Faltam 5 músicas no GitHub.** Elas estão no Google Drive, mas o conector do Drive não consegue me passar arquivos de áudio desse tamanho. Envie para a pasta `trilha/` do repositório, como as outras:
  - `luis_humanoide-victorian-violin-waltz`
  - `lunarboommusic-victorian-love-waltz`
  - `pianocafe_kumi-halloween-pianonightmare-friday`
  - `leberch-serene`
  - `leberch-ambient-ambient-music`
- [ ] **Confirmar se as músicas novas têm voz.** As cenas foram escolhidas sem rodar o Whisper nelas. Se alguma tiver letra, ela deixa de servir por baixo da voz da leitura.
- [ ] **Igualar o volume das 40 faixas.** A diferença é enorme: felicidade_1 está em −10 LUFS e ternura_1 em −33 LUFS. Sugestão: normalizar todas para cerca de −20 LUFS (o app pode fazer isso ou podemos gerar cópias ajustadas).
- [ ] **Definir cortes e pontos de loop.** Exemplos: medo_1 de 0:00 a 1:40, epico_3 a partir de 0:05, tristeza_1 de 0:00 a 1:38. Os tempos estão nas fichas.
- [ ] **Juntar as 40 faixas numa só lista.** As fichas (`fichas.json`) só têm as 20 primeiras; falta acrescentar as 20 novas, se você quiser os mesmos campos para todas.
- [ ] **Climas que ainda estão fracos:**
  - horror cósmico por baixo da voz: só horror_1 (1:42, curta);
  - mistério: só misterio_1;
  - perseguição bem rápida (140 BPM ou mais): nenhuma;
  - loucura por baixo da voz: nenhuma.
- [ ] **Lista de créditos.** As faixas são do Pixabay, que não exige crédito, mas é bom ter uma tela ou arquivo com títulos e autores.

## App

- [x] App Android (Capacitor) com voz nativa e APK automático (última versão: `app-1.0.1`, compilada com sucesso em 10/12)
- [ ] **Confirmar a assinatura do APK.** Não consigo ver os segredos do GitHub. Confira em Settings → Secrets se `KEYSTORE_B64` e `KEYSTORE_PASS` existem; sem eles, o APK sai como versão de teste e não atualiza por cima.
- [ ] **Ligar a trilha ao app.** O app abre o site `loquens.bynobilis.com`, então as músicas precisam estar no site (ou dentro do APK). Falta decidir onde ficam e como o app escolhe a faixa pelo clima da cena.
- [ ] **Recursos de áudio no app:** troca suave entre faixas (crossfade), baixar a música quando a voz fala (ducking), modo "só trilha".

## Repositório

- [ ] **Levar este trabalho para a `main`.** As análises estão na branch `claude/busy-lovelace-l3dsod`. Falta abrir um pull request e fazer o merge (posso abrir o PR se você pedir).
