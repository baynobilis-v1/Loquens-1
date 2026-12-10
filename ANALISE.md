# Análise da trilha sonora do Loquens

O Loquens é um app de leitura imersiva (estilo *Lord of the Mysteries* e *Circle of Inevitability*: horror cósmico, mistério vitoriano, igrejas e divindades). A pasta `trilha/` tem 20 músicas do Pixabay que vão tocar por baixo da leitura e mudar conforme o clima da cena.

O nome de cada arquivo segue o padrão `clima_n__titulo__autor.mp3`. O clima no começo é só uma **sugestão inicial**, feita sem ouvir as músicas. Confirme ou corrija.

## O que fazer

1. Instale o que precisar (por exemplo: `pip install librosa openai-whisper` e, se conseguir, `essentia-tensorflow` com modelos de clima, instrumentos e voz). Se algum pacote ou modelo não puder ser baixado por causa da rede, siga com o que funcionar e diga o que ficou de fora.
2. Para **cada** faixa, descubra:
   - duração;
   - BPM aproximado e compasso (por exemplo, valsa 3/4);
   - tom e modo (maior ou menor);
   - se tem voz e de que tipo (canto com letra, coral sem palavras, canto gregoriano);
   - **letra transcrita** (Whisper), no idioma original e traduzida para o português. Se for latim, diga qual texto litúrgico parece ser;
   - instrumentos prováveis (piano, cordas, coral, órgão, caixinha de música, percussão, sintetizador, drones);
   - curva de intensidade: como começa, onde cresce, onde estão os picos, se termina sumindo. Indique os tempos (por exemplo, "pico em 1:40");
   - clima principal e secundário, entre: calma, mistério, tensão, ação, medo, loucura, solidão, tristeza, sagrado, épico, horror cósmico, esperança;
   - se serve para tocar **por baixo da voz da leitura** (instrumental e sem picos bruscos) ou só para o modo "só trilha";
   - se faz um loop bom (o fim emenda bem com o começo).
3. Sugira **2 ou 3 cenas** em que cada faixa encaixa, pensando em *Lord of the Mysteries* e *Circle of Inevitability* (por exemplo: funeral, perseguição na névoa, ritual, entrada numa igreja, revelação divina, perda de controle).
4. No final, diga quais climas ainda estão sem música boa, para eu baixar mais.

## Saída

- `trilha/fichas.json`: uma lista com um objeto por faixa, com os campos `arquivo`, `titulo`, `autor`, `duracao`, `bpm`, `tom`, `voz`, `letra`, `letra_pt`, `instrumentos`, `intensidade` (lista de trechos com tempo e descrição), `clima`, `clima_secundario`, `sob_a_voz` (true ou false), `loop_bom` (true ou false), `cenas` e `observacoes`.
- `trilha/RESUMO.md`: um resumo em português, faixa por faixa, fácil de ler no celular, e no fim a lista dos climas que faltam.

Faça o commit dos dois arquivos na branch da sessão.
