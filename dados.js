// Um bloco por vídeo. Para pôr um vídeo novo: copie um bloco, troque os textos e coloque os arquivos em videos/ e capas/.
const VIDEOS = [
{ id: 'nao-encoste', nome: 'Não Encoste na Tela', dur: 43, video: 'videos/nao-encoste.mp4', capa: 'capas/nao-encoste.jpg',
  youtube: {
    titulo: 'NÃO encoste na tela enquanto assiste. Ela SENTE 😰 #shorts #terror',
    descricao: `Esta fita foi achada numa casa vazia. Quem assistiu até o fim nunca foi encontrado.

Se você der play, siga 3 regras:
1. Não pisque. Ela só anda quando você pisca.
2. Não olhe para o rosto. Ele gira quando ela percebe você.
3. Se ela levantar a mão, tire o dedo da tela.

Seu dedo estava na tela? Conta nos comentários 👇

Inscreva-se para receber o próximo protocolo da madrugada.

História original em animação 3D.

#terror #shorts #historiasdeterror`,
    tags: 'terror, historias de terror, regras de terror, não encoste na tela, fita amaldiçoada, fita vhs, found footage, analog horror, vale da estranheza, uncanny valley, medo do desconhecido, terror 3d, animação de terror, creepypasta, creepypasta brasil, historia assustadora, medo, shorts de terror, manual da madrugada'
  },
  tiktok: `NÃO encoste na tela enquanto assiste. Ela sente. 😰 Seu dedo estava na tela? 👇

#terror #historiasdeterror #creepypasta #analoghorror #medo`,
  instagram: `Não encoste na tela. Ela sente. 📼

Essa fita foi achada numa casa vazia. Ela só anda quando você pisca.

Onde estava o seu dedo quando ela bateu? 👇
Manda para alguém assistir sozinho, no escuro.

#terror #historiasdeterror #creepypasta #animacao3d #reelsbrasil` },
{ id: 'a-visita', nome: 'A Visita', dur: 51, video: 'videos/a-visita.mp4', capa: 'capas/a-visita.jpg',
  youtube: {
    titulo: 'Sua mãe está na porta. Mas ela está DORMINDO lá em cima 😨 #shorts #terror',
    descricao: `Ela tem a voz da sua mãe. Ela tem o rosto da sua mãe. E ela quer entrar.

Se isso acontecer, siga 3 regras:
1. Não abra.
2. Ela vai saber coisas que só a sua mãe sabe. Não responda.
3. Se ela parar de piscar, ela já viu você.

Você abriria a porta? Conta nos comentários 👇

Inscreva-se para receber o próximo protocolo da madrugada.

História original em animação 3D.

#terror #shorts #historiasdeterror`,
    tags: 'terror, historias de terror, regras de terror, a visita, minha mãe na porta, olho mágico, não abra a porta, mimic, vale da estranheza, uncanny valley, medo do desconhecido, terror 3d, animação de terror, creepypasta, creepypasta brasil, historia assustadora, medo, shorts de terror, manual da madrugada'
  },
  tiktok: `Sua mãe está na porta. Mas ela está dormindo lá em cima… 😨 Você abriria? 👇

#terror #historiasdeterror #creepypasta #valedaestranheza #medo`,
  instagram: `Sua mãe está na porta. Mas ela está dormindo lá em cima. 🚪

Ela sabe o seu nome. Ela sabe do que você tem medo. E parou de piscar.

Quem é a sua mãe: a da porta ou a da cama? 👇
Manda para quem mora com a mãe.

#terror #historiasdeterror #creepypasta #animacao3d #reelsbrasil` },
{ id: 'leito-9', nome: 'Leito 9', dur: 45, video: 'videos/leito-9.mp4', capa: 'capas/leito-9.jpg',
  youtube: {
    titulo: 'NUNCA dê água para o morto do leito 9 😰 #shorts #terror',
    descricao: `A última enfermeira deu água para ele. Só acharam a mão dela.

Ela deixou 3 regras para quem pegar o plantão da noite:
1. Se a campainha dele tocar, não vá.
2. Se a cortina estiver fechada, não olhe por baixo.
3. Se ele pedir água, não responda.

Hoje a campainha tocou. Você iria até lá? Conta nos comentários 👇

Inscreva-se para receber o próximo protocolo da madrugada.

História original em animação 3D.

#terror #shorts #historiasdeterror`,
    tags: 'terror, historias de terror, regras de terror, terror no hospital, hospital abandonado, plantão da noite, enfermeira, leito 9, terror 3d, animação de terror, creepypasta, creepypasta brasil, relatos de terror, historia assustadora, medo, shorts de terror, manual da madrugada'
  },
  tiktok: `Nunca dê água para o morto do leito 9. A última enfermeira deu… 😰 Você atenderia a campainha? 👇

#terror #historiasdeterror #creepypasta #hospital #medo`,
  instagram: `Nunca dê água para o morto do leito 9. 🩸

A última enfermeira deu. Só acharam a mão dela… e um papel com 3 regras.

Qual das três você quebraria primeiro? 1, 2 ou 3? 👇
Marca quem trabalha de madrugada.

#terror #historiasdeterror #creepypasta #animacao3d #reelsbrasil` },
{ id: 'setimo-andar', nome: 'Sétimo Andar', dur: 46, video: 'videos/setimo-andar.mp4', capa: 'capas/setimo-andar.jpg',
  youtube: {
    titulo: 'NÃO olhe para a moradora do 704 😨 #shorts #terror',
    descricao: `Ela só chega perto se você olhar.

O último porteiro foi encontrado sem os olhos. Ele deixou 3 regras:
1. Às 3h10 o elevador abre sozinho. Não olhe quem desceu.
2. A moradora do 704 morreu em março. Se a maçaneta girar, é ela querendo sair.
3. Se a luz apagar, feche os olhos e conte até dez.

Você já quebrou a última. Até que número você contaria? Conta nos comentários 👇

Inscreva-se para receber o próximo protocolo da madrugada.

História original em animação 3D.

#terror #shorts #historiasdeterror`,
    tags: 'terror, historias de terror, regras de terror, porteiro da noite, turno da madrugada, prédio assombrado, elevador, apartamento 704, sétimo andar, terror 3d, animação de terror, creepypasta, creepypasta brasil, relatos de terror, historia assustadora, medo, shorts de terror, manual da madrugada'
  },
  tiktok: `Não olhe para essa mulher. Ela só chega perto se você olhar… 😨 Até que número você contaria? 👇

#terror #historiasdeterror #creepypasta #elevador #medo`,
  instagram: `Não olhe para essa mulher. 👁️

Ela só chega perto se você olhar. O último porteiro olhou, e deixou 3 regras para você.

Conseguiu assistir até o fim sem olhar para ela? 👇
Manda para quem mora em prédio antigo.

#terror #historiasdeterror #creepypasta #animacao3d #reelsbrasil` }
];
