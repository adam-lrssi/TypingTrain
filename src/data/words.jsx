const CITATIONS_DATA = [
  "le monde est un livre et ceux qui ne voyagent pas n'en lisent qu'une page",
  "on ne voit bien qu'avec le coeur l'essentiel est invisible pour les yeux",
  "la vie est ce qui arrive quand on est occupe a faire d'autres projets",
  "rien ne se perd rien ne se cree tout se transforme dans l'univers",
  "choisir c'est renoncer a tout le reste pour se concentrer sur l'essentiel",
  "les souvenirs sont le seul paradis dont nous ne pouvons pas etre expulses",
  "le succes c'est d'aller d'echec en echec sans perdre son enthousiasme",
  "la musique est la langue des passions et de l'ame humaine",
  "il n'y a pas de vent favorable pour celui qui ne sait pas ou il va",
  "la patience est amere mais son fruit est tres doux",
  "mieux vaut voyager plein d'espoir que d'arriver au but",
  "l'imagination est plus importante que le savoir car elle est infinie",
  "un sourire est le plus court chemin entre deux personnes",
  "la verite est rarement pure et jamais simple",
  "on passe une moitie de sa vie a attendre ceux qu'on aimera",
  "le plus grand voyageur est celui qui a su faire une fois le tour de lui meme",
  "il faut cultiver notre jardin pour trouver le bonheur interieur",
  "la simplicite est la sophistication supreme en design et en code",
  "l'experience est le nom que chacun donne a ses erreurs passees",
  "tout ce que vous pouvez imaginer est reel selon picasso"
];

// Fonction synchrone (pas besoin d'attendre l'API)
export const getRandomQuote = () => {
  const randomIndex = Math.floor(Math.random() * CITATIONS_DATA.length);
  return CITATIONS_DATA[randomIndex];
};