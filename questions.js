// ✏️ EDITA AQUI: nomes das categorias, perguntas (q) e respostas (a).
// Cada categoria tem 5 perguntas, da mais fácil (200) à mais difícil (1000).
const VALUES = [200, 400, 600, 800, 1000];

const CATEGORIES = [
  { name: "Datas e acontecimentos", clues: [
    { q: "Este objeto culinário ficou celebre por ter sido usado como rolo de cabelo pelo João Pedro.",  a: "O que é uma batedeira?" },
    { q: "Este evento histórico desalojou a família Paulo Jorge em 1983.",  a: "O que foram as cheias de Torres Vedras?" },
    { q: "Neste bonito dia de verão, nasceu o segundo neto da família.", a: "O que é 7 de agosto de 2000?" },
    { q: "Neste dia de 1973, celebramos o aniversário de casamento da Manuela e do Jorge.",  a: "O que é 30 de novembro?" },
    { q: "Neste dia, o Bernardo e a Catarina mudaram-se para a Dinamarca.",  a: "O que é 3 de maio de 2024?" } ]},
  { name: "Lugares", clues: [
    { q: "Estas ilhas paradisíacas no Oceano Índico receberam a Lua-de-mel dos queridos.",  a: "O que são as Seychelles?" },
    { q: "Desta cidade da Beira Alta, origina parte da família Tenreiro da Cruz.",  a: "O que é Tondela?" },
    { q: "Esta unidade hoteleira empregou um membro da família e foi destino de noite de núpcias de um dos presentes.",  a: "O que é o Hotel Santa Cruz?" },
    { q: "Esta instituição pública, emprega um dos presentes há mais de 40 anos.", a: "O que são os Bombeiros Voluntários de Linda-a-Pastora?" },
    { q: "Este bairro de Londres foi o primeiro sítio onde a Viviana viveu no Reino Unido.",  a: "O que é Loughton?" } ]},
  { name: "Pessoas", clues: [
    { q: "Esta pessoa foi cuidadora e tratadora do Parque do Choupal.",  a: "Quem é a Manuela Jorge?" },
    { q: "Estas duas pessoas estudaram farmaceutica.",  a: "Quem são a Beatriz e a Marta?" },
    { q: "Estes dois partidos políticos poderam contar com a ajuda de um dos presentes em duas eleições com quase 3 decadas de distância.",  a: "O que são o PSD e os Unidos?" },
    { q: "O pai desta pessoa nasceu na República Democrática Alemã.",  a: "Quem é o Gonçalo?" },
    { q: "Esta pessoa namorou com o irmão de um concorrente da Operação Triunfo.", a: "Quem é a Viviana?" } ]},
  { name: "Desporto", clues: [
    { q: "Esta modalidade desportiva tem como praticantes os dois membros mais novos da família.",  a: "O que é o basket?" },
    { q: "Esta equipa que partilha parte do seu nome com um clube de Lisboa, contou com o Bernardo nos seus quadros durante duas temporadas.",  a: "Quem é o Sporting Clube do Livramento?" },
    { q: "Este clube de futebol do concelho de Torres Vedras, foi o último a contar com os serviços de Emanuel Azevedo.",  a: "O que é o Fonte Grada?" },
    { q: "Esta equipa da margem sul contou com um dos presentes como seu atleta numa modalidade de raquetes.",  a: "O que é o Torrense?" },
    { q: "Esta equipa do distrito do Porto cobiçou os talentos de António Jorge nos anos 70.", a: "Quem é o Salgueiros?" } ]},
  { name: "Aniverários", clues: [
    { q: "Neste dia de primavera, não só acabou a 2ª Guerra Mundial, como nasceu o nosso patriarca.",  a: "O que é 8 de maio de 1945?" },
    { q: "Esta pessoa partilha o número do seu dia de aniversário com o número da camisola de Michael Jordan e LeBron James.",  a: "Quem é o João Maria?" },
    { q: "Apesar dos seus 1983 anos de diferença, estas duas pessoas celebraram o seu aniversário no mesmo dia.",  a: "Quem são o Emanuel e Jesus Cristo?" },
    { q: "10 anos depois da queda das Torres Gémeas, a família celebrava o nascimento desta pessoa.",  a: "Quem é a Maria Teresa?" },
    { q: "Esta data tanto é o dia de aniverário de um dos presentes, como uma música de Sam the Kid.", a: "O que é 16 de dezembro?" } ]},
];
