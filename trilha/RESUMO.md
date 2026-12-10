# Resumo da trilha do Loquens

São 20 faixas analisadas, com duração, BPM, tom, voz, instrumentos, curva de intensidade, clima, uso por baixo da voz, loop e cenas.

> **O que ficou de fora:** a rede do ambiente bloqueou o download dos modelos do **Whisper** (openaipublic.azureedge.net) e dos modelos de clima, instrumento e voz do **Essentia** (essentia.upf.edu). Por isso:
> - **nenhuma letra foi transcrita**. Os campos `letra` e `letra_pt` estão vazios (`null`). Nas faixas com título litúrgico, o texto *provável* está em `letra_provavel` e `letra_provavel_pt`, deduzido do título e não do áudio;
> - voz e instrumentos foram identificados pela leitura dos espectrogramas (vibrato, formantes, ataques) e por medidas do librosa e do Essentia (BPM, tom, volume, bandas de frequência). São estimativas **prováveis**, não certezas.
> Se você liberar esses dois endereços no ambiente, eu rodo o Whisper e preencho as letras.

**Legenda:** 🎙️ serve por baixo da voz da leitura · 🎧 só no modo "só trilha" · 🔁 faz loop bom

## Correções de clima

| Arquivo | Sugestão inicial | Resultado |
|---|---|---|
| epico_1 | épico | ✅ confirmado: épico / sagrado |
| epico_2 | épico | ✅ confirmado: épico / esperança |
| epico_3 | épico | ✏️ corrigido: ação / épico |
| epico_4 | épico | ✏️ corrigido: sagrado / épico |
| epico_5 | épico | ✏️ corrigido: sagrado / épico |
| loucura_1 | loucura | ✏️ corrigido: tensão / loucura |
| loucura_2 | loucura | ✅ confirmado: loucura / horror cósmico |
| medo_1 | medo | ✅ confirmado: medo / tensão |
| medo_2 | medo | ✅ confirmado: medo / mistério |
| medo_3 | medo | ✏️ corrigido: mistério / medo |
| sagrado_1 | sagrado | ✅ confirmado: sagrado / calma |
| sagrado_2 | sagrado | ✏️ corrigido: calma / sagrado |
| sagrado_3 | sagrado | ✅ confirmado: sagrado / tristeza |
| sagrado_4 | sagrado | ✅ confirmado: sagrado / calma |
| sagrado_5 | sagrado | ✅ confirmado: sagrado / calma |
| sagrado_6 | sagrado | ✅ confirmado: sagrado / mistério |
| solidao_1 | solidão | ✅ confirmado: solidão / tristeza |
| solidao_2 | solidão | ✅ confirmado: solidão / calma |
| tensao_1 | tensão | ✅ confirmado: tensão / mistério |
| tristeza_1 | tristeza | ✅ confirmado: tristeza / solidão |

## epico_1 · Sacred Cinematic Choir 🎧
*fluxsound* · `epico_1__sacred-cinematic-choir__fluxsound.mp3`

- **Duração:** 2:10 · **Ritmo:** sem BPM fixo, livre (sem pulso marcado)
- **Tom:** Dó menor
- **Clima:** épico (secundário: sagrado)
- **Voz:** coral sem palavras + voz solista aguda com vibrato e glissandos (aprox. 0:25 e 1:43)
- **Instrumentos:** coral, voz solista, cordas, metais graves (provável), drones/pads
- **Intensidade:**
  - 0:00: começa cheio de imediato, sem introdução
  - 0:00–0:55: parede de coral e cordas, volume alto e constante
  - 0:55–1:05: respiro: queda forte de volume
  - 1:14: corte curto e reentrada súbita
  - 1:15–1:55: pico, a parte mais densa (voz solista por cima em 1:43)
  - 2:00–2:10: some em fade
- **Por baixo da voz:** não · **Loop bom:** não
- **Cenas:**
  - revelação divina: o protagonista enxerga uma divindade
  - consagração ou avanço de Sequência bem-sucedido
  - clímax de batalha contra um ser de alta Sequência
- **Obs.:** Muito alta e comprimida (LUFS −11): é a mais alta do conjunto. Sem pulso de bateria. Só serve para o modo "só trilha".

## epico_2 · Divine Horizon 🎧
*megis-music* · `epico_2__divine-horizon__megis-music.mp3`

- **Duração:** 3:39 · **Ritmo:** 132 BPM, 4/4 (pode ser sentido em meio tempo, 66)
- **Tom:** Fá maior
- **Clima:** épico (secundário: esperança)
- **Voz:** sem voz clara; pode haver um pad de coral ao fundo
- **Instrumentos:** orquestra (cordas), metais, piano na introdução, percussão orquestral, pads
- **Intensidade:**
  - 0:00–0:35: introdução suave
  - 0:35–1:30: crescimento gradual
  - 1:30: corte curto e retomada
  - 1:33–2:30: tema cheio com percussão
  - 2:32–2:38: pausa quase em silêncio
  - 2:38–3:10: pico (entra de repente, cerca de +20 dB)
  - 3:12–3:20: nova pausa e retorno curto
  - 3:20–3:38: final que vai sumindo
- **Por baixo da voz:** não · **Loop bom:** não
- **Cenas:**
  - amanhecer depois de uma noite de horror sobrevivida
  - vitória conquistada a duras penas e reencontro com aliados
  - vista de uma cidade ou catedral ao longe
- **Obs.:** Faixa heroica em tom maior, a mais esperançosa do conjunto. Tem cortes e reentradas bruscas (2:32 e 3:12).

## epico_3 · Noctis Triumphus 🎧 🔁
*g_parry0* · `epico_3__noctis-triumphus__g_parry0.mp3`

- **Duração:** 3:02 · **Ritmo:** 120 BPM, 4/4
- **Tom:** Fá menor
- **Clima:** ação (secundário: épico)
- **Voz:** coral (provável, a partir de 1:30); sílabas latinas não transcritas
- **Texto provável:** Título em latim, "Noctis Triumphus" ("Triunfo da Noite"). Pode ser só o nome da faixa.
  - *Tradução:* Triunfo da Noite
- **Instrumentos:** percussão (tambores, ostinato), cordas em ostinato, metais, coral
- **Intensidade:**
  - 0:00–0:05: entrada rápida
  - 0:05–0:55: ostinato de cordas e percussão em volume médio
  - 0:57: sobe um degrau
  - 1:00–2:00: pico, mais denso
  - 2:00–2:40: recua para o nível médio
  - 2:40–2:58: segundo pico
  - 3:00–3:02: termina mais curto, sem fade longo
- **Por baixo da voz:** não · **Loop bom:** sim
- **Cenas:**
  - perseguição pelos telhados ou na névoa
  - luta contra um Beyonder inimigo
  - corrida contra o tempo para impedir um ritual
- **Obs.:** A única faixa de ação com pulso firme. Começo e fim têm harmonia muito parecida (correlação 0,96): faz um bom loop se o trecho começar em 0:05.

## epico_4 · Lux Aeterna 🎧
*valerystarfell* · `epico_4__lux-aeterna__valerystarfell.mp3`

- **Duração:** 3:55 · **Ritmo:** 100 BPM, 4/4
- **Tom:** Mi♭ menor
- **Clima:** sagrado (secundário: épico)
- **Voz:** coral (as faixas de formante cantado são fortes); letra não transcrita
- **Texto provável:** "Lux aeterna luceat eis, Domine, cum sanctis tuis in aeternum, quia pius es. Requiem aeternam dona eis, Domine, et lux perpetua luceat eis." (Communio da Missa de Réquiem). Isto é deduzido do título; não foi confirmado ouvindo.
  - *Tradução:* "Que a luz eterna brilhe para eles, Senhor, com os teus santos para sempre, porque és piedoso. Dá-lhes o descanso eterno, Senhor, e que a luz perpétua brilhe para eles."
- **Instrumentos:** coral, cordas, percussão, pads/drones, sinos (provável)
- **Intensidade:**
  - 0:00–0:18: introdução com pad e coral suave
  - 0:18: a percussão entra de repente (+25 dB em 1 s)
  - 0:20–2:00: crescimento lento
  - 2:00–2:45: platô, a parte mais forte
  - 2:45–3:10: respiro
  - 3:15–3:45: retorno forte
  - 3:50–3:55: corte com fade curto
- **Por baixo da voz:** não · **Loop bom:** não
- **Cenas:**
  - funeral de um Beyonder ou de alguém da igreja
  - vigília numa catedral da Deusa da Noite Eterna
  - momento de luto que vira determinação
- **Obs.:** Coral solene com pulso. O salto em 0:18 é brusco; ele só pode ficar por baixo da voz se cortar a faixa até os primeiros 0:18 e repetir esse trecho.

## epico_5 · Epic Gregorian Choir 🎧
*vjgalaxy* · `epico_5__epic-gregorian-choir__vjgalaxy.mp3`

- **Duração:** 2:11 · **Ritmo:** sem BPM fixo, livre (canto, sem pulso)
- **Tom:** Fá menor (modal)
- **Clima:** sagrado (secundário: épico)
- **Voz:** coral masculino em estilo gregoriano, com melismas (aprox. 1:05); uma voz aguda com vibrato aparece por volta de 1:44
- **Instrumentos:** coral, pads, cordas graves, percussão leve (impactos)
- **Intensidade:**
  - 0:00–0:12: o coral começa forte
  - 0:13–0:17: queda quase até o silêncio
  - 0:18–0:40: o coral volta, médio
  - 0:40–1:05: pico, com linhas de canto subindo
  - 1:05–1:50: alto e estável
  - 1:50–2:05: ainda alto
  - 2:05–2:10: some
- **Por baixo da voz:** não · **Loop bom:** não
- **Cenas:**
  - entrada numa catedral durante a missa
  - procissão ou ritual da Igreja
  - revelação de um segredo da igreja
- **Obs.:** A voz domina a faixa (76% da energia na faixa da voz). A letra não foi transcrita porque o Whisper estava bloqueado; o texto parece latim ou pseudo-latim.

## loucura_1 · Thriller 🎙️ 🔁
*atlasaudio* · `loucura_1__thriller__atlasaudio.mp3`

- **Duração:** 1:51 · **Ritmo:** 78 BPM, ternário (3/4 ou 6/8), pulso muito regular
- **Tom:** Lá menor (ambíguo com Ré menor)
- **Clima:** tensão (secundário: loucura)
- **Voz:** sem voz
- **Instrumentos:** drone grave/sub, sintetizador e pads, cordas sustentadas (provável), pulso grave
- **Intensidade:**
  - 0:00–0:06: só um drone baixo
  - 0:06: o baixo entra de repente (+18 dB)
  - 0:18: entra a camada aguda
  - 0:50–1:05: fica mais brilhante (pico de tensão)
  - 1:05–1:45: constante
  - 1:45: corte abrupto para um nível baixo
  - 1:46–1:50: fade
- **Por baixo da voz:** sim · **Loop bom:** sim
- **Cenas:**
  - investigação de um caso estranho no bairro pobre
  - espera nervosa antes de um encontro secreto
  - alguém percebe que está sendo seguido
- **Obs.:** Correção: soa mais como tensão do que como loucura, porque é estável e hipnótica, quase uma valsa sombria. Depois de 0:07 o volume fica constante (±1 dB): ótima para tocar por baixo da voz. O loop fica bom usando o trecho de 0:07 a 1:45.

## loucura_2 · Horror Distorted 🎧
*haruudu* · `loucura_2__horror-distorted__haruudu.mp3`

- **Duração:** 1:12 · **Ritmo:** sem BPM fixo, livre
- **Tom:** sem centro tonal claro (o detector oscila entre Dó maior e Dó menor)
- **Clima:** loucura (secundário: horror cósmico)
- **Voz:** sem voz
- **Instrumentos:** ruído distorcido, drones graves/sub, impactos, risers (crescendos de ruído)
- **Intensidade:**
  - 0:00–0:12: primeira onda de ruído crescendo
  - 0:13–0:16: queda
  - 0:17: estouro súbito (+32 dB)
  - 0:28 / 0:38 / 0:47 / 0:50: novos estouros a cada 10 s, aproximadamente
  - 0:55–1:10: ondas mais curtas e rápidas
  - 1:10–1:12: corta
- **Por baixo da voz:** não · **Loop bom:** não
- **Cenas:**
  - perda de controle: o protagonista começa a enlouquecer
  - contato com um conhecimento proibido
  - transformação em monstro (Beyonder fora de controle)
- **Obs.:** O clima de loucura está confirmado. As ondas de ruído com estouros a cada 10 s, aproximadamente, a tornam imprópria para tocar por baixo da voz. É curta (1:12) e não faz loop.

## medo_1 · Echoes of Fear 🎧
*epicmotionsounds* · `medo_1__echoes-of-fear__epicmotionsounds.mp3`

- **Duração:** 3:15 · **Ritmo:** 120 BPM, 4/4 (o pulso aparece na segunda metade)
- **Tom:** Dó menor
- **Clima:** medo (secundário: tensão)
- **Voz:** sem voz clara
- **Instrumentos:** drones, notas sustentadas de cordas/sintetizador, whooshes e risers, impactos, percussão em ostinato (a partir de 1:42)
- **Intensidade:**
  - 0:00–1:40: atmosfera sombria com ondas de ruído (ecos) a cada 10 s, aproximadamente, em volume médio
  - 1:41: impacto forte (+17 dB)
  - 1:42–2:32: pulso de percussão, a tensão cresce
  - 2:33–2:37: silêncio (pausa dramática)
  - 2:38: volta forte (+22 dB)
  - 2:38–3:15: pico até o fim
  - 3:15: termina sem fade longo
- **Por baixo da voz:** não · **Loop bom:** não
- **Cenas:**
  - caminhar sozinho pela névoa sabendo que algo está ali
  - descoberta de um corpo ou de uma cena de ritual
  - criatura se aproximando (o impacto de 1:41 marca a aparição)
- **Obs.:** Os primeiros 1:40 sozinhos dariam uma ótima trilha de medo por baixo da voz. A segunda metade é de "só trilha". O app pode cortar a faixa em dois trechos.

## medo_2 · Horror Creepy 🎧
*leberch* · `medo_2__horror-creepy__leberch.mp3`

- **Duração:** 1:47 · **Ritmo:** sem BPM fixo, irregular (~108 detectado, confiança baixa)
- **Tom:** pouco tonal/cromático (o detector dá Fá maior com confiança baixa)
- **Clima:** medo (secundário: mistério)
- **Voz:** sem voz
- **Instrumentos:** piano (notas soltas, graves e médias), cordas sustentadas, pads
- **Intensidade:**
  - 0:00–0:55: notas de piano esparsas com sustentação, volume médio
  - 0:23 / 0:31 / 0:52: acordes de piano mais fortes (pequenos sustos, +12 a +17 dB)
  - 0:55–1:13: a parte mais cheia
  - 1:15–1:45: fica mais vazia e baixa, com notas isoladas
  - 1:45–1:47: some
- **Por baixo da voz:** não · **Loop bom:** não
- **Cenas:**
  - casa abandonada ou mansão vitoriana à noite
  - leitura de um diário perturbador
  - sala de autópsia ou necrotério
- **Obs.:** Os acordes de piano mais fortes funcionam como pequenos sustos. A partir de 1:15 fica bem mais calma e poderia tocar por baixo da voz. Começo e fim são muito diferentes, então não faz loop.

## medo_3 · Halloween Horror BGM 🎧
*pianocafe_kumi* · `medo_3__halloween-horror-bgm__pianocafe_kumi.mp3`

- **Duração:** 0:52 · **Ritmo:** 95 BPM, 4/4
- **Tom:** Dó♯ (ambíguo entre maior e menor)
- **Clima:** mistério (secundário: medo)
- **Voz:** sem voz
- **Instrumentos:** teclas brilhantes (caixinha de música, celesta ou cravo; provável), piano, cordas/pads
- **Intensidade:**
  - 0:00–0:10: figura repetida em notas agudas e rápidas
  - 0:10: entra uma segunda camada
  - 0:20–0:40: mais cheia e brilhante (pico)
  - 0:40: corte abrupto: sobra só um drone grave
  - 0:41–0:52: drone baixo até o fim
- **Por baixo da voz:** não · **Loop bom:** não
- **Cenas:**
  - loja de antiguidades ou objeto amaldiçoado
  - boneca, autômato ou caixinha de música que toca sozinha
  - festa ou circo com algo errado por trás
- **Obs.:** Correção: soa mais como mistério ou assombração lúdica do que como medo, e é a mais "leve" do grupo. É curta (52 s) e o corte em 0:40 atrapalha o loop. Usando só o trecho 0:00–0:40, o loop pode funcionar.

## sagrado_1 · Ambient Sacred 🎙️ 🔁
*poshpony* · `sagrado_1__ambient-sacred__poshpony.mp3`

- **Duração:** 4:20 · **Ritmo:** sem BPM fixo, livre (ambiente)
- **Tom:** Dó menor
- **Clima:** sagrado (secundário: calma)
- **Voz:** vozes/coral sem palavras em ondas suaves (faixas de formante a 2–3 kHz, por exemplo em 0:51)
- **Instrumentos:** pads, coral sem palavras, drone grave, sinos ou efeitos suaves (provável)
- **Intensidade:**
  - 0:00–0:10: fade-in curto
  - 0:10–4:15: ondas suaves e constantes, sem pico real (variação de ±3 dB)
  - 4:15–4:20: some
- **Por baixo da voz:** sim · **Loop bom:** sim
- **Cenas:**
  - oração silenciosa numa capela vazia
  - meditação ou ritual de Ascensão em calma
  - sonho com um lugar sagrado
- **Obs.:** É a melhor faixa sagrada para tocar por baixo da voz: longa (4:20), sem picos e grave. O coral é só textura, sem palavras. Faz loop com crossfade de 3 a 5 s.

## sagrado_2 · Divine Reverie 🎙️
*godsfavoritearts* · `sagrado_2__divine-reverie__godsfavoritearts.mp3`

- **Duração:** 2:00 · **Ritmo:** 120 BPM, ternário (3/4, valsa lenta)
- **Tom:** Mi menor (ou Sol maior)
- **Clima:** calma (secundário: sagrado)
- **Voz:** sem voz
- **Instrumentos:** piano/harpa em arpejos, drone grave, pads, celesta ou caixinha de música no final
- **Intensidade:**
  - 0:00–1:30: arpejos constantes em volume estável
  - 1:30–1:37: cai
  - 1:38–2:00: final só com notas de celesta ou caixinha de música, muito baixo
- **Por baixo da voz:** sim · **Loop bom:** não
- **Cenas:**
  - amanhecer tranquilo numa casa simples
  - lembrança da família
  - descanso depois de um capítulo difícil
- **Obs.:** É etérea e mais calma do que sagrada. O trecho 0:00–1:30 faz um loop bom. O final com celesta pode servir como transição.

## sagrado_3 · Echoes of the Sacred 🎧
*fonollosa* · `sagrado_3__echoes-of-the-sacred__fonollosa.mp3`

- **Duração:** 2:11 · **Ritmo:** 120 BPM, 4/4 (pulso suave)
- **Tom:** Si menor
- **Clima:** sagrado (secundário: tristeza)
- **Voz:** voz feminina solista sem palavras (vocalise de soprano, vibrato nítido em 0:26 e 1:44)
- **Instrumentos:** voz feminina, pads, cordas suaves
- **Intensidade:**
  - 0:00–0:04: silêncio e entrada
  - 0:04–0:10: entra a voz (+20 dB)
  - 0:10–1:55: frases que sobem e descem; picos por volta de 0:45, 1:28 e 1:45
  - 1:55–2:10: fade até o silêncio
- **Por baixo da voz:** não · **Loop bom:** não
- **Cenas:**
  - luto ou funeral íntimo
  - aparição de um anjo ou de uma presença divina benevolente
  - despedida de alguém que morreu
- **Obs.:** É bonita, mas a voz solista competiria com a voz da leitura. Fica melhor no modo "só trilha".

## sagrado_4 · Church Choir Organ 🎙️ 🔁
*leberch* · `sagrado_4__church-choir-organ__leberch.mp3`

- **Duração:** 0:58 · **Ritmo:** sem BPM fixo, livre (acordes sustentados)
- **Tom:** Lá♭ maior
- **Clima:** sagrado (secundário: calma)
- **Voz:** coral sem palavras (provável), misturado ao órgão
- **Instrumentos:** órgão de tubos, coral
- **Intensidade:**
  - 0:00–0:01: entrada rápida
  - 0:01–0:57: totalmente constante, sem picos (variação de 2 dB)
  - 0:57–0:58: corte com fade curto
- **Por baixo da voz:** sim · **Loop bom:** sim
- **Cenas:**
  - entrada numa igreja (Igreja do Deus do Vapor e da Maquinaria, ou da Noite Eterna)
  - missa ou cerimônia de batismo
  - conversa com um bispo ou diácono
- **Obs.:** Curta (58 s), mas perfeitamente estável e com início e fim na mesma harmonia (correlação 0,94): é o loop mais fácil do conjunto. O coral se mistura ao órgão e funciona como um pad.

## sagrado_5 · Gregorian Regina Caeli 🎧
*nickpanek* · `sagrado_5__gregorian-regina-caeli__nickpanek.mp3`

- **Duração:** 3:18 · **Ritmo:** sem BPM fixo, livre (cantochão)
- **Tom:** Sol menor (modal)
- **Clima:** sagrado (secundário: calma)
- **Voz:** canto gregoriano com letra em latim: voz solista no início e coral a partir de 0:45, sobre um drone
- **Texto provável:** "Regina caeli, laetare, alleluia. Quia quem meruisti portare, alleluia. Resurrexit, sicut dixit, alleluia. Ora pro nobis Deum, alleluia." (antífona mariana do tempo pascal). Deduzido do título.
  - *Tradução:* "Rainha do céu, alegrai-vos, aleluia. Porque aquele que merecestes trazer em vosso seio, aleluia, ressuscitou como disse, aleluia. Rogai a Deus por nós, aleluia."
- **Instrumentos:** voz/coral, drone ou órgão grave, pads
- **Intensidade:**
  - 0:00–0:45: voz solista em frases curtas, com silêncios entre elas
  - 0:45: entram o coral e o drone (+20 dB)
  - 1:25–1:50: pico
  - 2:00: queda súbita
  - 2:05–2:50: retorno em ondas
  - 2:50–3:05: respiro
  - 3:05–3:15: último trecho forte
  - 3:15–3:18: corte
- **Por baixo da voz:** não · **Loop bom:** não
- **Cenas:**
  - ritual ou oração da Igreja numa capela
  - festa religiosa (Páscoa)
  - momento de esperança depois de uma morte
- **Obs.:** Tem letra em latim e por isso não serve para tocar por baixo da voz. A letra não foi transcrita (Whisper bloqueado).

## sagrado_6 · Hallelujah Gregorian 🎙️ 🔁
*meditativetiger* · `sagrado_6__hallelujah-gregorian__meditativetiger.mp3`

- **Duração:** 2:19 · **Ritmo:** sem BPM fixo, livre
- **Tom:** Fá♯ maior
- **Clima:** sagrado (secundário: mistério)
- **Voz:** provável canto masculino muito reverberado, afundado num drone (formantes fracos, vogais quase indistinguíveis)
- **Texto provável:** "Alleluia" (repetido), deduzido do título. Não confirmado.
  - *Tradução:* "Aleluia" (louvai a Deus)
- **Instrumentos:** drone grave, canto masculino (provável), pads, reverberação de catedral
- **Intensidade:**
  - 0:00–0:15: fade-in
  - 0:15–2:10: nível constante, de −18 a −20 dB
  - 2:10–2:19: some
- **Por baixo da voz:** sim · **Loop bom:** sim
- **Cenas:**
  - explorar as catacumbas ou cripta de uma igreja
  - biblioteca ou arquivo secreto da Igreja
  - sonho com um templo antigo
- **Obs.:** O canto é tão reverberado que funciona como textura. Por isso marquei que serve por baixo da voz, mas teste: se alguma palavra ficar audível, baixe o volume. É grave e escura, com clima de templo subterrâneo. Faz um bom loop (o timbre do início e do fim é muito parecido).

## solidao_1 · Lonely 🎙️
*the_mountain* · `solidao_1__lonely__the_mountain.mp3`

- **Duração:** 2:04 · **Ritmo:** 81 BPM, 4/4 (o detector dá 163, o dobro)
- **Tom:** Lá maior (ou Fá♯ menor)
- **Clima:** solidão (secundário: tristeza)
- **Voz:** sem voz
- **Instrumentos:** piano, cordas/pads, baixo suave
- **Intensidade:**
  - 0:00–0:05: entra
  - 0:05–1:35: constante e baixo, por volta de −24 dB
  - 1:35–2:00: fica mais baixo e vazio
  - 2:00–2:04: some
- **Por baixo da voz:** sim · **Loop bom:** não
- **Cenas:**
  - o protagonista sozinho no quarto alugado, à noite
  - caminhada solitária por Backlund
  - reflexão depois de perder alguém
- **Obs.:** Suave e baixa (LUFS −22). Funciona por baixo da voz. O começo e o fim têm densidades diferentes, então o loop precisa de um crossfade longo.

## solidao_2 · Alone 🎙️
*tomomi_kato* · `solidao_2__alone__tomomi_kato.mp3`

- **Duração:** 5:08 · **Ritmo:** 66 BPM, livre/rubato (o detector dá 132)
- **Tom:** Mi♭ maior
- **Clima:** solidão (secundário: calma)
- **Voz:** sem voz
- **Instrumentos:** piano solo
- **Intensidade:**
  - 0:00–1:55: frases curtas de piano com pausas, baixo
  - 2:00–2:30: primeiro pico expressivo
  - 3:15–3:25: segundo pico
  - 4:15–4:40: terceiro pico
  - 4:50–5:08: some
- **Por baixo da voz:** sim · **Loop bom:** não
- **Cenas:**
  - noite de insônia escrevendo no diário
  - chuva na janela, esperando notícias
  - pausa entre arcos: o protagonista arrumando a vida
- **Obs.:** Piano solo, longo (5:08) e baixo. Os picos são de expressão, não sustos, então funciona por baixo da voz. Em tom maior, soa mais nostálgica e calma do que desesperada.

## tensao_1 · Seize Them 🎙️ 🔁
*helamangile* · `tensao_1__seize-them__helamangile.mp3`

- **Duração:** 9:12 · **Ritmo:** 96 BPM, 4/4 (binário)
- **Tom:** pouco tonal (drone; Lá menor/Fá)
- **Clima:** tensão (secundário: mistério)
- **Voz:** textura com formantes no início (0:20–1:30) que pode ser coro sintético; vibrato por volta de 4:20
- **Instrumentos:** drones graves/sub, pads sintéticos, pulso grave, coro sintético ou cordas (provável)
- **Intensidade:**
  - 0:00–0:12: fade-in
  - 0:12–3:20: nível constante, por volta de −25 dB
  - 3:25: primeiro pico leve
  - 5:05–5:20: pico (−17 dB)
  - 6:10: pico curto
  - 8:20–8:35: último pico
  - 8:40–9:12: fade final
- **Por baixo da voz:** sim · **Loop bom:** sim
- **Cenas:**
  - espionagem ou tocaia numa rua de Backlund
  - infiltração numa organização secreta (Ordem da Aurora, Escola de Pensamento da Rosa)
  - investigação metódica de pistas
- **Obs.:** Longa (9:12) e constante: é a melhor faixa de tensão por baixo da voz. Os picos são graduais. Começo e fim têm timbre parecido, então faz loop.

## tristeza_1 · Cinematic Sad Piano 🎙️ 🔁
*ludosoundx* · `tristeza_1__cinematic-sad-piano__ludosoundx.mp3`

- **Duração:** 1:45 · **Ritmo:** 98 BPM, 4/4
- **Tom:** Lá menor (progressão com Fá maior)
- **Clima:** tristeza (secundário: solidão)
- **Voz:** sem voz
- **Instrumentos:** piano, cordas/pads (a partir de 0:38)
- **Intensidade:**
  - 0:00–0:38: piano sozinho
  - 0:38: entram as cordas e o som fica mais cheio, sem salto de volume
  - 0:38–1:38: estável (variação de ±2 dB)
  - 1:38–1:45: fade
- **Por baixo da voz:** sim · **Loop bom:** sim
- **Cenas:**
  - funeral de um companheiro
  - carta de despedida
  - memória de alguém que morreu
- **Obs.:** É muito estável (dinâmica de 3,7 dB), o que a deixa perfeita para tocar por baixo da voz. O loop fica bom cortando o fade final (usar 0:00–1:38).

## Mapa rápido: o que toca por baixo da voz

- **tensão:** loucura_1, tensao_1
- **sagrado:** sagrado_1, sagrado_4, sagrado_6
- **calma:** sagrado_2
- **solidão:** solidao_1, solidao_2
- **tristeza:** tristeza_1
- Trechos que podem ser cortados para tocar por baixo da voz: **medo_1** (0:00–1:40), **medo_2** (1:15–1:45) e **epico_4** (0:00–0:18, em loop)

## Climas que ainda faltam (para baixar)

1. **Mistério** (prioridade). Não há nenhuma faixa feita para isso; só tensao_1 e medo_3 chegam perto. Falta o clima de investigação vitoriana: cordas em pizzicato, relógio, cravo, contrabaixo, piano grave em staccato. Procure *"victorian mystery"*, *"detective"* ou *"noir investigation"*.
2. **Horror cósmico.** loucura_2 é ruído e medo_1 é horror de trailer. Falta um drone longo, imenso, sem pulso e com sons "impossíveis", para tocar por baixo da voz. Procure *"cosmic horror ambient"*, *"lovecraftian drone"* ou *"dark ambient abyss"*.
3. **Calma neutra.** Só existe calma com cara de igreja (sagrado_1, sagrado_2, sagrado_4). Falta uma calma do cotidiano: Backlund, café, casa, rua com chuva leve. Procure *"victorian ambient"*, *"gentle piano rain"* ou *"cozy music box"*.
4. **Ação.** Só epico_3 funciona. Falta perseguição com percussão rápida (140 BPM ou mais), além de faixas de luta mais curtas. Procure *"chase orchestral"* ou *"dark action percussion"*.
5. **Medo e loucura por baixo da voz.** As faixas de medo e loucura têm sustos ou ondas fortes. Falta um medo baixo e contínuo (cordas dissonantes, respiração, sussurro sem palavras). Procure *"horror ambience underscore"* ou *"creepy drone loop"*.
6. **Esperança suave.** epico_2 é heroica e alta demais. Falta uma esperança baixinha (piano e cordas em tom maior) para tocar por baixo da voz. Procure *"hopeful piano strings"* ou *"uplifting ambient"*.
7. **Tristeza.** Só tristeza_1 é de fato triste (sagrado_3 e solidao_1 ajudam). Vale ter mais uma ou duas, de preferência com violoncelo.
