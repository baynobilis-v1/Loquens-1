# Checklist do Loquens

Atualizado em 17/12/2026. Marque `[x]` quando terminar.

## Trilha sonora: feito

- [x] Analisar as 20 primeiras músicas: `trilha/fichas.json` e `trilha/RESUMO.md`
- [x] Transcrever as letras com o Whisper e medir o ritmo: `trilha/LETRA_E_RITMO.md`
- [x] Sugerir cenas para as 20 músicas novas: `trilha/CENAS_NOVAS.md`
- [x] As 45 músicas do app estão no GitHub (as 20 primeiras + as 25 do Drive), todas com cenas sugeridas
- [x] Tabela das 25 músicas do Drive, ligando o nome no Drive ao nome no repositório: `trilha/APP_25.md`

## Trilha sonora: a fazer



- [ ] **Confirmar se as músicas novas têm voz.** As cenas foram escolhidas sem rodar o Whisper nelas. Se alguma tiver letra, ela deixa de servir por baixo da voz da leitura.
- [ ] **Igualar o volume das 45 faixas.** A diferença é enorme: felicidade_1 está em −10 LUFS e ternura_1 em −33 LUFS (paz_1 também é muito baixa, −29). Sugestão: normalizar todas para cerca de −20 LUFS (o app pode fazer isso ou podemos gerar cópias ajustadas).
- [ ] **Definir cortes e pontos de loop.** Exemplos: medo_1 de 0:00 a 1:40, epico_3 a partir de 0:05, tristeza_1 de 0:00 a 1:38. Os tempos estão nas fichas.
- [ ] **Juntar as 45 faixas numa só lista.** As fichas (`fichas.json`) só têm as 20 primeiras; falta acrescentar as 25 novas, se você quiser os mesmos campos para todas.
- [ ] **Climas que ainda estão fracos:**
  - horror cósmico por baixo da voz: só horror_1 (1:42, curta);
  - mistério: só misterio_1;
  - perseguição bem rápida (140 BPM ou mais): nenhuma;
  - loucura por baixo da voz: nenhuma.
- [ ] **Lista de créditos.** As faixas são do Pixabay, que não exige crédito, mas é bom ter uma tela ou arquivo com títulos e autores.

## App

- [x] App Android (Capacitor) com voz nativa e APK automático
- [x] Leitura em segundo plano e login nativo do Google (já no código; o login só entra com o segredo do Firebase)

**Para você fazer** (no seu PC, no Firebase e no GitHub; eu não tenho acesso a essas partes):

- [ ] 1. Criar a chave do app com `keytool` e guardar o arquivo `loquens.p12` e a senha em lugar seguro (sem eles não dá para atualizar o app depois)
- [ ] 2. Copiar a impressão SHA-1 da chave
- [ ] 3. No Firebase (projeto `arrodes-19044`): adicionar um app Android com o pacote `com.bynobilis.loquens` e o SHA-1, e baixar o `google-services.json`
- [ ] 4. Converter o `.p12` e o `.json` em texto (base64)
- [ ] 5. Cadastrar 3 segredos no GitHub: `KEYSTORE_B64`, `KEYSTORE_PASS` e `GOOGLE_SERVICES_B64`
- [ ] 6. Gerar o APK: Actions → APK do Loquens → Run workflow (uns 10 minutos)
- [ ] 7. Baixar `Loquens.apk` em Releases e instalar (desinstale antes a versão de teste)
- [ ] 8. Testar no celular: a leitura continua com a tela desligada? O login do Google funciona?

**Comigo:**

- [ ] Conferir em Releases se o APK saiu **oficial** (e não de teste) depois do passo 6
- [ ] Ligar a trilha ao app: onde ficam as músicas e como o app escolhe a faixa pelo clima da cena
- [ ] Recursos de áudio: troca suave entre faixas, baixar a música quando a voz fala, modo "só trilha"

## Repositório

- [ ] **Levar este trabalho para a `main`.** As análises estão na branch `claude/busy-lovelace-l3dsod`. Falta abrir um pull request e fazer o merge (posso abrir o PR se você pedir).
