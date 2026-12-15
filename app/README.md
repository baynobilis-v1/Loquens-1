# App Android do Loquens

O app abre `https://loquens.bynobilis.com` dentro de um app Android (Capacitor), com a voz nativa do aparelho.

- O APK é montado pelo GitHub Actions (`.github/workflows/apk.yml`) a cada mudança nesta pasta, ou manualmente em **Actions → APK do Loquens → Run workflow**.
- O arquivo sai em **Releases** e também como artefato da execução.
- Com os segredos `KEYSTORE_B64` e `KEYSTORE_PASS` configurados, o APK sai **assinado (oficial)** e as próximas versões instalam por cima. Sem eles, sai um APK **de teste**.
- Nunca coloque a chave de assinatura nos arquivos do repositório.
