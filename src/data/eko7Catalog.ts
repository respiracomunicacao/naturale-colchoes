export type Eko7CategorySlug =
  | 'acessorio'
  | 'box-e-cama'
  | 'cabeceira'
  | 'cadeira-e-poltrona'
  | 'calcados'
  | 'colchao'
  | 'colchonete'
  | 'linha-fitness'
  | 'linha-intima'
  | 'linha-pet'
  | 'linha-textil'
  | 'puff'
  | 'travesseiro';

export interface Eko7Category {
  slug: Eko7CategorySlug;
  label: string;
  featuredImage: string;
  icon:
    | 'bed'
    | 'box'
    | 'headboard'
    | 'pillow'
    | 'chair'
    | 'sparkles'
    | 'shirt'
    | 'mat'
    | 'circle'
    | 'paw'
    | 'footprints'
    | 'activity'
    | 'heart'
    | 'grid';
}

export interface Eko7Product {
  id: string;
  name: string;
  category: Eko7CategorySlug;
  categoryLabel: string;
  image: string;
  description: string;
  highlights: string[];
  sizes?: string[];
}

export const EKO7_CATEGORIES: Eko7Category[] = [
  { slug: 'colchao', label: 'Colchão', featuredImage: './images/eko7/colchao-vienna.png', icon: 'bed' },
  { slug: 'acessorio', label: 'Acessório', featuredImage: './images/eko7/slim-hug.png', icon: 'sparkles' },
  { slug: 'box-e-cama', label: 'Box e Cama', featuredImage: './images/eko7/cama-grecia.jpg', icon: 'box' },
  { slug: 'cabeceira', label: 'Cabeceira', featuredImage: './images/eko7/cabeceira-olimpia.jpg', icon: 'headboard' },
  { slug: 'cadeira-e-poltrona', label: 'Cadeira e Poltrona', featuredImage: './images/eko7/poltrona-eko7.jpg', icon: 'chair' },
  { slug: 'calcados', label: 'Calçados', featuredImage: './images/eko7/chinelo-nuvem.jpg', icon: 'footprints' },
  { slug: 'colchonete', label: 'Colchonete', featuredImage: './images/eko7/colchonete-nomade.jpg', icon: 'mat' },
  { slug: 'linha-fitness', label: 'Linha Fitness', featuredImage: './images/eko7/top-fitness-nadador.jpg', icon: 'activity' },
  { slug: 'linha-intima', label: 'Linha Íntima', featuredImage: './images/eko7/sutia.jpg', icon: 'heart' },
  { slug: 'linha-pet', label: 'Linha Pet', featuredImage: './images/eko7/dreams-pet-slim.jpg', icon: 'paw' },
  { slug: 'linha-textil', label: 'Linha Têxtil', featuredImage: './images/eko7/edredom-percal-300.jpg', icon: 'shirt' },
  { slug: 'puff', label: 'Puff', featuredImage: './images/eko7/puff-eko7.jpg', icon: 'circle' },
  { slug: 'travesseiro', label: 'Travesseiro', featuredImage: './images/eko7/travesseiro-viscoelastico.png', icon: 'pillow' },
];

const MATTRESS_SIZES = [
  'Solteiro',
  'Solteirão / Viúva',
  'Casal Padrão',
  'Queen',
  'King',
  'Medidas Especiais sob Consulta',
];

const BEDDING_SIZES = ['Solteiro', 'Meio Casal', 'Casal', 'Queen', 'King'];

export const EKO7_PRODUCTS: Eko7Product[] = [
  // ==========================================
  // 1. COLCHÃO (15 PRODUTOS OFICIAIS EKO'7)
  // ==========================================
  {
    id: 'colchao-vienna',
    name: 'Colchão Vienna',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/colchao-vienna.png',
    description:
      'Estrutura de 20 cm de altura com duas camadas de espuma para suporte e adaptação, revestimento superior em malha, lateral em linho bege e sistema de tecnologia quântica Eko\'7.',
    highlights: [
      'Altura de 20 cm com duas camadas de espuma',
      'Revestimento superior em malha e lateral em linho bege',
      'Sistema de tecnologia quântica Eko\'7',
      'Disponível em medidas de Solteiro a King',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'colchao-serie-ouro-premium-pillow',
    name: 'Colchão Série Ouro Premium Pillow',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/colchao-serie-ouro-premium-pillow.jpg',
    description:
      'Tecnologias modernas de conforto e ergonomia da linha Série Ouro com pillow top e revestimento em tecido Bouclé texturizado, felpudo e de toque agradável.',
    highlights: [
      'Linha Série Ouro com Pillow Top',
      'Revestimento em tecido Bouclé texturizado e aconchegante',
      'Sistema de densidade progressiva Eko\'7',
      'Tecnologias terapêuticas Eko\'7 sob consulta',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'manta-quantica',
    name: 'Manta Quântica',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/manta-quantica.jpg',
    description:
      'Tecnologia Premium Eko\'7 revestida em tecido Jacquard luxuoso e resistente, com energia quântica ativada por controle remoto para transformar o descanso diário.',
    highlights: [
      'Revestimento em tecido Jacquard luxuoso e resistente',
      'Tecnologia quântica ativada por controle remoto',
      'Sobrecolchão prático e adaptável sobre o colchão',
      'Padrão de qualidade e ergonomia Eko\'7',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'conjunto-cama-articulada-flexibed-roma',
    name: 'Conjunto Cama Articulada FlexiBed Roma',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/flexibed-roma.jpg',
    description:
      'Cama articulada motorizada da linha FlexiBed que permite ajustar o colchão em diferentes posições para máxima ergonomia, conforto e independência, com cabeceira e base modelo Roma.',
    highlights: [
      'Articulação motorizada em diferentes posições',
      'Base e cabeceira modelo Roma da linha FlexiBed',
      'Mais ergonomia, conforto e independência no descanso',
      'Compatível com as tecnologias terapêuticas Eko\'7',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'conjunto-cama-articulada-flexibed-gran-jaguar',
    name: 'Conjunto Cama Articulada FlexiBed Gran Jaguar',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/flexibed-gran-jaguar.jpg',
    description:
      'Cama articulada da linha FlexiBed com ajuste individual de posições e design contemporâneo no modelo Gran Jaguar, unindo tecnologia e sofisticação.',
    highlights: [
      'Ajuste individual das posições de descanso',
      'Design contemporâneo no modelo Gran Jaguar',
      'Estrutura articulada motorizada linha FlexiBed',
      'Tecnologias terapêuticas Eko\'7 sob consulta',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'colchao-unico',
    name: 'Colchão Único',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/colchao-unico.jpg',
    description:
      'Design moderno selecionável em cinco opções de revestimento, tampo superior em malha resistente e durável e o conjunto de tecnologias Eko\'7 para o alinhamento da coluna.',
    highlights: [
      'Cinco opções de revestimento selecionáveis',
      'Tampo superior em malha resistente e durável',
      'Sistema ergonômico de espumas Eko\'7',
      'Tecnologias Eko\'7 para suporte e bem-estar',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'colchao-serie-ouro-premium',
    name: 'Colchão Série Ouro Premium',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/colchao-serie-ouro-premium.jpg',
    description:
      'Versão sem pillow top da consagrada linha Série Ouro, com foco em ergonomia avançada, suporte ortopédico e revestimento em tecido Bouclé texturizado e aconchegante.',
    highlights: [
      'Versão sem pillow top da Linha Série Ouro',
      'Revestimento em tecido Bouclé texturizado e aconchegante',
      'Ergonomia avançada com suporte ortopédico',
      'Tecnologias terapêuticas Eko\'7 integradas',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'colchao-pangeia',
    name: 'Colchão Pangeia',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/colchao-pangeia.jpg',
    description:
      'Colchão ergonômico sustentável produzido com matérias-primas naturais e recicláveis: revestimento externo em linho, etiquetas em algodão e tampo produzido com fio PET reciclado.',
    highlights: [
      'Conceito sustentável com matérias-primas naturais e recicláveis',
      'Revestimento externo em linho e etiquetas em algodão',
      'Tampo produzido com fio de garrafa PET reciclado',
      'Respirável com auxílio à regulação térmica e ergonomia correta',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'colchao-news',
    name: 'Colchão News',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/colchao-news.jpg',
    description:
      'Revestimento em malha de toque suave, macio e alta resistência combinado às tecnologias exclusivas Eko\'7 para noites confortáveis e reparadoras.',
    highlights: [
      'Revestimento em malha de toque suave e macio',
      'Alta resistência e durabilidade no uso diário',
      'Estrutura ergonômica com espumas de produção própria',
      'Tecnologias exclusivas Eko\'7 integradas',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'colchao-seven',
    name: 'Colchão Seven',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/colchao-seven.jpg',
    description:
      'Combina tecnologia, conforto e qualidade em cada detalhe para acolher o corpo com equilíbrio entre suporte ortopédico e bem-estar contínuo.',
    highlights: [
      'Equilíbrio entre suporte ergonômico e conforto acolhedor',
      'Camadas de alta performance Eko\'7',
      'Tecnologias terapêuticas integradas (magnetos e infravermelho longo)',
      'Acabamento premium pensado para o bem-estar contínuo',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'colchao-lunar',
    name: 'Colchão Lunar',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/colchao-lunar.jpg',
    description:
      'Estrutura de espumas em sistema de densidade progressiva que se molda aos pontos de pressão do corpo, entregando equilíbrio entre conforto, resiliência e alinhamento postural.',
    highlights: [
      'Sistema de espumas com densidade progressiva',
      'Adaptação ergonômica aos pontos de pressão corporal',
      'Equilíbrio ideal entre conforto e resiliência',
      'Tecnologias de descanso Eko\'7',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'colchao-baby',
    name: 'Colchão Baby',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/colchao-baby.jpg',
    description:
      'Colchão infantil e para berço com revestimento superior em malha macia e respirável para regulação térmica, perfilado terapêutico NanoEX® antialérgico e disponibilidade na versão antirrefluxo.',
    highlights: [
      'Desenvolvido especialmente para bebês e crianças',
      'Revestimento superior em malha macia e respirável',
      'Perfilado terapêutico NanoEX® impermeável e antialérgico',
      'Disponível na versão com sistema antirrefluxo',
    ],
    sizes: ['Berço Padrão / Americano (consulte medidas)', 'Versão Antirrefluxo sob Consulta'],
  },
  {
    id: 'colchao-diamante',
    name: 'Colchão Diamante',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/colchao-diamante.jpg',
    description:
      'Modelo topo de linha da Eko\'7 ("o melhor colchão da sua vida"), combinando alta performance ortopédica, conforto extremo, sofisticação estética e as tecnologias mais avançadas do sono.',
    highlights: [
      'Modelo topo de linha e altíssimo padrão Eko\'7',
      'Alta performance ortopédica e suporte para a coluna',
      'Conforto extremo com texturas suaves e acabamento nobre',
      'Compatível com todas as tecnologias terapêuticas Eko\'7',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'colchao-renova',
    name: 'Colchão Renova',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/colchao-renova.png',
    description:
      'Reúne conforto, suporte ortopédico e tecnologias exclusivas Eko\'7 em uma versão mais acessível, ideal para proporcionar noites restauradoras com excelente custo-benefício.',
    highlights: [
      'Versão mais acessível com padrão de qualidade Eko\'7',
      'Reúne conforto, suporte postural e tecnologias exclusivas',
      'Espumas de fabricação própria de alta durabilidade',
      'Excelente custo-benefício para noites restauradoras',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'conjunto-cama-articulada-flexibed-lisboa',
    name: 'Conjunto Cama Articulada FlexiBed Lisboa',
    category: 'colchao',
    categoryLabel: 'Colchão',
    image: './images/eko7/flexibed-lisboa.jpg',
    description:
      'Cama articulada da linha FlexiBed com ajuste individual dos colchões em diferentes posições e design elegante da base Lisboa.',
    highlights: [
      'Ajuste individual dos colchões em múltiplas posições',
      'Design da base Lisboa integrada à linha FlexiBed',
      'Conforto ergonômico para dormir, ler ou relaxar',
      'Tecnologias terapêuticas Eko\'7 sob consulta',
    ],
    sizes: MATTRESS_SIZES,
  },

  // ==========================================
  // 2. BOX E CAMA (10 PRODUTOS OFICIAIS EKO'7)
  // ==========================================
  {
    id: 'cama-grecia',
    name: 'Cama Grécia',
    category: 'box-e-cama',
    categoryLabel: 'Box e Cama',
    image: './images/eko7/cama-grecia.jpg',
    description:
      'Inspirada nas curvas da arquitetura grega, a Cama Grécia combina formas suaves, acabamento refinado e design acolhedor para compor o dormitório.',
    highlights: [
      'Inspirada nas curvas da arquitetura grega',
      'Formas suaves e design acolhedor',
      'Estrutura projetada para os colchões Eko\'7',
      'Opções de cores e revestimentos sob consulta',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'conjuntos-bicama',
    name: 'Conjuntos Bicama',
    category: 'box-e-cama',
    categoryLabel: 'Box e Cama',
    image: './images/eko7/conjuntos-bicama.jpg',
    description:
      'Box bicama prático e funcional com colchões de características impermeáveis, disponível em versões com baú ou cama auxiliar elevada para otimizar espaço.',
    highlights: [
      'Box bicama prático para otimização de espaço',
      'Colchões com características impermeáveis',
      'Disponível em versões com baú ou cama auxiliar elevada',
      'Acabamento estofado coordenado com a linha Eko\'7',
    ],
    sizes: ['Solteiro (consulte versões com baú ou auxiliar elevada)'],
  },
  {
    id: 'cama-roma',
    name: 'Cama Roma',
    category: 'box-e-cama',
    categoryLabel: 'Box e Cama',
    image: './images/eko7/cama-roma.jpg',
    description:
      'Estilo clássico e elegante revestido em linho sustentável, resistente e com possibilidade de escolha de cor para harmonizar com o ambiente.',
    highlights: [
      'Estilo clássico e elegante',
      'Revestimento em linho sustentável e resistente',
      'Escolha de cor personalizada sob consulta',
      'Sustentação estável para colchões Eko\'7',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'cama-lisboa',
    name: 'Cama Lisboa',
    category: 'box-e-cama',
    categoryLabel: 'Box e Cama',
    image: './images/eko7/cama-lisboa.jpg',
    description:
      'Estrutura moderna em MDF projetada para aumentar a durabilidade do colchão, com visual contemporâneo e opções de cores de revestimento.',
    highlights: [
      'Estrutura moderna em MDF de alta resistência',
      'Projetada para aumentar a durabilidade do colchão',
      'Opções de cores de revestimento sob consulta',
      'Acabamento limpo e sofisticado',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'cama-gran-jaguar',
    name: 'Cama Gran Jaguar',
    category: 'box-e-cama',
    categoryLabel: 'Box e Cama',
    image: './images/eko7/cama-gran-jaguar.jpg',
    description:
      'Linhas arrojadas e contemporâneas que protegem e valorizam o colchão, com variação de cores de revestimento para compor suítes sofisticadas.',
    highlights: [
      'Linhas arrojadas e design contemporâneo',
      'Estrutura pensada para proteger o colchão',
      'Variação de cores de revestimento sob consulta',
      'Presença marcante para o dormitório',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'box-slim',
    name: 'Box Slim',
    category: 'box-e-cama',
    categoryLabel: 'Box e Cama',
    image: './images/eko7/box-slim.jpg',
    description:
      'Caixaria de espessura mais baixa que transmite leveza visual ao dormitório, combinada a pés de madeira e firmeza adequada para o colchão.',
    highlights: [
      'Caixaria de perfil baixo que transmite leveza visual',
      'Pés de madeira com acabamento elegante',
      'Base firme e estável para colchões Eko\'7',
      'Opções de cores sob consulta',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'box-classico',
    name: 'Box Clássico',
    category: 'box-e-cama',
    categoryLabel: 'Box e Cama',
    image: './images/eko7/box-classico.jpg',
    description:
      'Design moderno, fácil mobilidade e alta resistência, fabricado com espuma de produção própria Eko\'7 e revestimentos que coordenam com os colchões da marca.',
    highlights: [
      'Design moderno com fácil mobilidade',
      'Espuma de produção própria Eko\'7',
      'Alta resistência estrutural',
      'Opções de cores e tecidos coordenados',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'box-bau-1',
    name: 'Box Baú (Modelo Moderno)',
    category: 'box-e-cama',
    categoryLabel: 'Box e Cama',
    image: './images/eko7/box-bau-moderno.jpg',
    description:
      'Solução inteligente de otimização de espaço com armazenamento discreto sob o colchão e design moderno, ideal para guardar roupas de cama e enxoval.',
    highlights: [
      'Otimização de espaço com armazenamento discreto sob o colchão',
      'Design moderno coordenado aos colchões Eko\'7',
      'Praticidade na organização diária do dormitório',
      'Consulte opções de tamanhos e revestimentos',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'box-bau',
    name: 'Box Baú (Multilâminas e Madeira Maciça)',
    category: 'box-e-cama',
    categoryLabel: 'Box e Cama',
    image: './images/eko7/box-bau-madeira.jpg',
    description:
      'Totalmente revestido com o tecido superior, fabricado em multilâminas e madeira tratada com estrutura em madeira maciça para máxima durabilidade e espaço interno.',
    highlights: [
      'Totalmente revestido com o tecido superior',
      'Fabricado em multilâminas e madeira tratada',
      'Estrutura reforçada em madeira maciça',
      'Amplo espaço interno para organização',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'bau-de-peseira',
    name: 'Baú de Peseira',
    category: 'box-e-cama',
    categoryLabel: 'Box e Cama',
    image: './images/eko7/bau-de-peseira.jpg',
    description:
      'Baú funcional posicionado aos pés da cama para auxiliar na organização do quarto, com escolha de cor de revestimento harmonizada ao conjunto.',
    highlights: [
      'Baú funcional para os pés da cama',
      'Escolha de cor de revestimento sob consulta',
      'Organização prática de mantas e enxoval',
      'Design harmonizado com a linha Box e Cabeceiras Eko\'7',
    ],
  },

  // ==========================================
  // 3. CABECEIRA (4 PRODUTOS OFICIAIS EKO'7)
  // ==========================================
  {
    id: 'cabeceira-modular-olimpia',
    name: 'Cabeceira Modular Olímpia',
    category: 'cabeceira',
    categoryLabel: 'Cabeceira',
    image: './images/eko7/cabeceira-olimpia.jpg',
    description:
      'Cabeceira modular personalizável que permite escolher tecido e cor, fabricada com espuma própria Eko\'7 para aliar aconchego estético e conforto ao encostar.',
    highlights: [
      'Sistema modular personalizável',
      'Permite escolher tecido e cor sob consulta',
      'Fabricada com espuma própria Eko\'7',
      'Visual imponente e acolhedor para o quarto',
    ],
    sizes: ['Casal', 'Queen', 'King', 'Sob Medida'],
  },
  {
    id: 'cabeceira-roma',
    name: 'Cabeceira Roma',
    category: 'cabeceira',
    categoryLabel: 'Cabeceira',
    image: './images/eko7/cabeceira-roma.jpg',
    description:
      'Estilo clássico e elegante revestido em linho sustentável, resistente e personalizável na cor para compor o conjunto com a Cama Roma ou Box Eko\'7.',
    highlights: [
      'Estilo clássico e atemporal',
      'Revestimento em linho sustentável e resistente',
      'Personalizável na cor sob consulta',
      'Acabamento coordenado com a linha de camas Eko\'7',
    ],
    sizes: ['Solteiro', 'Casal', 'Queen', 'King'],
  },
  {
    id: 'cabeceira-cincinnati',
    name: 'Cabeceira Cincinnati',
    category: 'cabeceira',
    categoryLabel: 'Cabeceira',
    image: './images/eko7/cabeceira-cincinnati.jpg',
    description:
      'Linhas modernas e delicadas que valorizam a decoração do dormitório, produzida com espuma própria Eko\'7 e revestimento personalizável.',
    highlights: [
      'Linhas modernas e delicadas',
      'Produzida com espuma própria Eko\'7',
      'Opções de revestimento e cores personalizáveis',
      'Conforto estofado para apoio de leitura',
    ],
    sizes: ['Casal', 'Queen', 'King'],
  },
  {
    id: 'cabeceira-rio',
    name: 'Cabeceira Rio',
    category: 'cabeceira',
    categoryLabel: 'Cabeceira',
    image: './images/eko7/cabeceira-rio.jpg',
    description:
      'Visual clean e versátil que se adapta facilmente a diferentes estilos de quarto, fabricada com espuma própria Eko\'7 e opções variadas de revestimento.',
    highlights: [
      'Visual clean e versátil',
      'Espuma própria Eko\'7 para apoio confortável',
      'Opções de tecidos e cores sob consulta',
      'Acabamento elegante e contemporâneo',
    ],
    sizes: ['Casal', 'Queen', 'King'],
  },

  // ==========================================
  // 4. CADEIRA E POLTRONA (4 PRODUTOS OFICIAIS EKO'7)
  // ==========================================
  {
    id: 'poltrona',
    name: 'Poltrona',
    category: 'cadeira-e-poltrona',
    categoryLabel: 'Cadeira e Poltrona',
    image: './images/eko7/poltrona-eko7.jpg',
    description:
      'Poltrona de descanso desenvolvida com camadas multilâminas de espuma própria Eko\'7 de densidade equilibrada. Disponível sob consulta com diferenciais como porta-copos, entrada USB, reclinação e sistema de elevação auxiliar.',
    highlights: [
      'Camadas multilâminas de espuma própria Eko\'7',
      'Densidade equilibrada projetada para o relaxamento',
      'Opções com porta-copos, entrada USB, reclinação e elevação auxiliar sob consulta',
      'Opções de cores e revestimentos sob encomenda',
    ],
  },
  {
    id: 'cadeira-diretor',
    name: 'Cadeira Diretor',
    category: 'cadeira-e-poltrona',
    categoryLabel: 'Cadeira e Poltrona',
    image: './images/eko7/cadeira-diretor.png',
    description:
      'Acabamento refinado em couríssimo com base giratória e apoios de braço cromados, oferecendo regulagem de altura, inclinação de tronco e ajuste de braços com espuma própria Eko\'7.',
    highlights: [
      'Acabamento em couríssimo de fácil conservação',
      'Base giratória e apoios de braço cromados',
      'Regulagem de altura, inclinação de tronco e ajuste de braços',
      'Espuma própria Eko\'7 para postura ativa no trabalho',
    ],
  },
  {
    id: 'cadeira-presidente',
    name: 'Cadeira Presidente',
    category: 'cadeira-e-poltrona',
    categoryLabel: 'Cadeira e Poltrona',
    image: './images/eko7/cadeira-presidente.png',
    description:
      'Versão premium impermeável em couríssimo com sistema de massagem integrado, base giratória e apoios de braço cromados, além de regulagem de altura, inclinação de tronco e braços.',
    highlights: [
      'Versão premium impermeável em couríssimo com massagem',
      'Base giratória e apoios de braço cromados',
      'Regulagem de altura, inclinação de tronco e ajuste de braços',
      'Ergonomia avançada com tecnologias terapêuticas Eko\'7',
    ],
  },
  {
    id: 'cadeira-secretaria',
    name: 'Cadeira Secretaria',
    category: 'cadeira-e-poltrona',
    categoryLabel: 'Cadeira e Poltrona',
    image: './images/eko7/cadeira-secretaria.jpg',
    description:
      'Cadeira ergonômica funcional com espuma própria Eko\'7, base giratória, regulagem de altura, inclinação de tronco e ajuste de braços para o dia a dia de trabalho ou estudo.',
    highlights: [
      'Espuma de produção própria Eko\'7',
      'Base giratória funcional e compacta',
      'Regulagem de altura e inclinação de tronco',
      'Ajuste de braços para maior ergonomia diária',
    ],
  },

  // ==========================================
  // 5. CALÇADOS (4 PRODUTOS OFICIAIS EKO'7)
  // ==========================================
  {
    id: 'chinelo-nuvem',
    name: 'Chinelo Nuvem',
    category: 'calcados',
    categoryLabel: 'Calçados',
    image: './images/eko7/chinelo-nuvem.jpg',
    description:
      'Chinelo ultramacio com design anatômico ergonômico desenvolvido para oferecer leveza, conforto ao caminhar e bem-estar para os pés no uso diário.',
    highlights: [
      'Sensação macia e leve a cada passo',
      'Design anatômico ergonômico',
      'Conforto prolongado para o dia a dia',
      'Consulte numerações e cores disponíveis',
    ],
  },
  {
    id: 'tenis-fn1',
    name: 'Tênis FN1',
    category: 'calcados',
    categoryLabel: 'Calçados',
    image: './images/eko7/tenis-fn1.jpg',
    description:
      'Tênis esportivo e casual da linha Eko\'7 projetado para unir conforto anatômico, leveza e tecnologias de bem-estar para caminhadas e rotina diária.',
    highlights: [
      'Design moderno para uso esportivo e casual',
      'Conforto anatômico para caminhadas e dia a dia',
      'Tecnologias de bem-estar Eko\'7',
      'Consulte grade de numerações disponível',
    ],
  },
  {
    id: 'chinelo-masculino',
    name: 'Chinelo Masculino',
    category: 'calcados',
    categoryLabel: 'Calçados',
    image: './images/eko7/chinelo-masculino.jpg',
    description:
      'Chinelo masculino ergonômico com solado anatômico e tecnologias de bem-estar Eko\'7 (magnetos e infravermelho longo), proporcionando conforto e descanso para os pés.',
    highlights: [
      'Solado anatômico resistente para uso diário',
      'Tecnologias de bem-estar Eko\'7 integradas',
      'Conforto e descanso para os pés',
      'Consulte numerações disponíveis',
    ],
  },
  {
    id: 'chinelo-feminino',
    name: 'Chinelo Feminino',
    category: 'calcados',
    categoryLabel: 'Calçados',
    image: './images/eko7/chinelo-feminino.jpg',
    description:
      'Chinelo feminino anatômico que alia leveza, estilo delicado e tecnologias terapêuticas Eko\'7 (magnetos e infravermelho longo) para o bem-estar diário dos pés.',
    highlights: [
      'Design feminino anatômico e confortável',
      'Tecnologias de bem-estar Eko\'7 integradas',
      'Leveza e praticidade para o cotidiano',
      'Consulte numerações e cores disponíveis',
    ],
  },

  // ==========================================
  // 6. COLCHONETE (2 PRODUTOS OFICIAIS EKO'7)
  // ==========================================
  {
    id: 'colchonete-nomade',
    name: 'Colchonete Nômade',
    category: 'colchonete',
    categoryLabel: 'Colchonete',
    image: './images/eko7/colchonete-nomade.jpg',
    description:
      'Colchonete portátil ideal para viagens, lazer e aventuras, confeccionado em espuma D28 com perfilado e tecnologias de magnetos e infravermelho longo Eko\'7.',
    highlights: [
      'Portátil e prático para viagens e momentos de aventura',
      'Espuma D28 com perfilado terapêutico',
      'Equipado com magnetos e infravermelho longo',
      'Fácil de enrolar, transportar e higienizar',
    ],
  },
  {
    id: 'colchonete-equilibrium',
    name: 'Colchonete Equilibrium',
    category: 'colchonete',
    categoryLabel: 'Colchonete',
    image: './images/eko7/colchonete-equilibrium.jpg',
    description:
      'Desenvolvido para práticas de alongamento, yoga e meditação, com espuma aglomerada firme de 3 cm que entrega estabilidade e conforto articular.',
    highlights: [
      'Ideal para alongamento, yoga e meditação',
      'Espuma aglomerada firme com 3 cm de espessura',
      'Estabilidade postural e apoio confortável',
      'Fácil higienização após as práticas',
    ],
  },

  // ==========================================
  // 7. LINHA FITNESS (17 PRODUTOS OFICIAIS EKO'7 — FIO EMANA®)
  // ==========================================
  {
    id: 'top-fitness-nadador',
    name: 'Top Fitness Nadador',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/top-fitness-nadador.jpg',
    description:
      'Top esportivo com recorte nadador desenvolvido com o fio inteligente Emana®, cujos minerais bioativos emitem infravermelho longo para mais conforto térmico, bem-estar e performance nos treinos.',
    highlights: [
      'Confeccionado com Fio Emana® (infravermelho longo)',
      'Recorte nadador para liberdade de movimentos',
      'Estimula a microcirculação e auxilia na recuperação muscular',
      'Propriedades permanentes mesmo após lavagens',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'bermuda-feminina',
    name: 'Bermuda Feminina',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/bermuda-feminina.jpg',
    description:
      'Bermuda feminina com comprimento alongado, tecido leve, respirável e alta sustentação com Fio Emana®, ideal para atividades físicas auxiliando na firmeza, redução da fadiga e recuperação muscular.',
    highlights: [
      'Comprimento alongado com alta sustentação e conforto',
      'Tecido leve e respirável com Fio Emana®',
      'Auxilia na redução da fadiga e recuperação muscular',
      'Propriedades bioativas permanentes após lavagens',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'bermuda-masculina',
    name: 'Bermuda Masculina',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/bermuda-masculina.jpg',
    description:
      'Bermuda masculina esportiva desenvolvida com o fio inteligente Emana® (infravermelho longo), proporcionando conforto, respirabilidade e apoio à recuperação muscular durante e após os treinos.',
    highlights: [
      'Tecnologia Fio Emana® com minerais bioativos',
      'Conforto térmico e respirabilidade para treinos',
      'Auxilia na redução da fadiga muscular',
      'Propriedades preservadas mesmo após lavagens',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'top-fitness-tradicional',
    name: 'Top Fitness Tradicional',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/top-fitness-tradicional.jpg',
    description:
      'Top esportivo de modelagem tradicional desenvolvido com Fio Emana® (infravermelho longo), garantindo sustentação confortável e termorregulação corporal nas atividades físicas.',
    highlights: [
      'Modelagem tradicional de ótimo caimento e sustentação',
      'Fio inteligente Emana® com infravermelho longo',
      'Conforto térmico e toque suave na pele',
      'Tecnologia permanente no DNA do fio',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'legging-feminina-lisa',
    name: 'Legging Feminina Lisa',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/legging-feminina-lisa.jpg',
    description:
      'Legging lisa versátil confeccionada com Fio Emana®, oferecendo toque suave, modelagem confortável e benefícios do infravermelho longo para microcirculação, elasticidade da pele e treinos.',
    highlights: [
      'Tecnologia Fio Emana® com minerais bioativos',
      'Estimula a microcirculação e melhora a elasticidade da pele',
      'Auxilia na redução da fadiga e recuperação muscular',
      'Visual liso versátil para academia e dia a dia',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'blusa-manga-longa',
    name: 'Blusa Manga Longa',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/blusa-manga-longa.jpg',
    description:
      'Blusa esportiva de manga longa em tecido com Fio Emana®, combinando leveza, conforto térmico e os benefícios dos raios infravermelhos longos durante exercícios ou uso diário.',
    highlights: [
      'Confeccionada com Fio Emana® (infravermelho longo)',
      'Conforto térmico com alta respirabilidade',
      'Toque macio e excelente liberdade de movimento',
      'Benefícios mantidos após diversas lavagens',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'blusa-unissex-34',
    name: 'Blusa Unissex 3/4',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/blusa-unissex-34.jpg',
    description:
      'Modelagem unissex com manga 3/4 produzida com o fio inteligente Emana®, oferecendo praticidade, respirabilidade e bem-estar para atividades físicas leves ou rotina cotidiana.',
    highlights: [
      'Modelagem unissex versátil com manga 3/4',
      'Fio inteligente Emana® com infravermelho longo',
      'Tecido leve, respirável e de toque agradável',
      'Propriedades permanentes nas lavagens',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'legging-feminina',
    name: 'Legging Feminina',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/legging-feminina.jpg',
    description:
      'Legging feminina da Linha Fitness Eko\'7 desenvolvida com Fio Emana®, unindo sustentação, conforto ergonômico e ação do infravermelho longo para melhor desempenho e recuperação muscular.',
    highlights: [
      'Fio inteligente Emana® com minerais bioativos',
      'Modelagem anatômica com ótima sustentação',
      'Estimula a microcirculação e reduz a fadiga muscular',
      'Alta durabilidade e elasticidade',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'macacao-manga-curta',
    name: 'Macacão Manga Curta',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/macacao-manga-curta.jpg',
    description:
      'Peça única esportiva de manga curta confeccionada com Fio Emana®, oferecendo modelagem ajustada, praticidade, respirabilidade e ação contínua do infravermelho longo.',
    highlights: [
      'Peça única modeladora com manga curta',
      'Tecnologia Fio Emana® em toda a peça',
      'Liberdade de movimentos com sustentação confortável',
      'Auxilia na performance e recuperação pós-treino',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'macacao-manga-longa',
    name: 'Macacão Manga Longa',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/macacao-manga-longa.jpg',
    description:
      'Macacão esportivo de manga longa com Fio Emana®, proporcionando cobertura completa, conforto térmico equilibrado e os benefícios bioativos do infravermelho longo em todo o corpo.',
    highlights: [
      'Cobertura completa com tecnologia Fio Emana®',
      'Conforto térmico e elasticidade para treinos e yoga',
      'Auxilia na circulação e redução da fadiga muscular',
      'Propriedades permanentes no tecido',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'macaquinho-eko7',
    name: 'Macaquinho Eko\'7',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/macaquinho-eko7.jpg',
    description:
      'Macaquinho esportivo em peça única modeladora com tecnologia de infravermelho longo do Fio Emana®, unindo praticidade, ventilação e sustentação para treinos intensos ou leves.',
    highlights: [
      'Peça única prática e modeladora',
      'Desenvolvido com Fio inteligente Emana®',
      'Conforto, ventilação e apoio à recuperação muscular',
      'Propriedades bioativas duradouras após lavagens',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'macaquinho-manga-longa-shorts',
    name: 'Macaquinho Manga Longa Shorts',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/macaquinho-manga-longa-shorts.jpg',
    description:
      'Macaquinho que combina manga longa com comprimento shorts em tecido com Fio Emana®, ideal para treinos funcionais, pilates e atividades físicas com máxima mobilidade.',
    highlights: [
      'Design moderno combinando manga longa e shorts',
      'Tecnologia Fio Emana® com infravermelho longo',
      'Excelente mobilidade e conforto térmico',
      'Auxilia na recuperação muscular pós-treino',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'regata-feminina',
    name: 'Regata Feminina',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/regata-feminina.jpg',
    description:
      'Regata feminina leve e respirável confeccionada com Fio Emana®, oferecendo frescor, caimento confortável e os benefícios do infravermelho longo durante os exercícios.',
    highlights: [
      'Tecido leve, respirável e confortável',
      'Tecnologia Fio Emana® com minerais bioativos',
      'Liberdade de movimentos para treinos e caminhadas',
      'Propriedades mantidas após lavagens',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'regata-feminina-fitness',
    name: 'Regata Feminina Fitness',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/regata-feminina-fitness.jpg',
    description:
      'Regata esportiva feminina desenvolvida com Fio Emana®, aliando modelagem anatômica para práticas esportivas, toque suave e tecnologia de infravermelho longo.',
    highlights: [
      'Modelagem fitness confortável para treinos',
      'Fio inteligente Emana® com infravermelho longo',
      'Toque macio e excelente respirabilidade',
      'Alta durabilidade mesmo após inúmeras lavagens',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'regata-masculina',
    name: 'Regata Masculina',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/regata-masculina.jpg',
    description:
      'Regata masculina leve, respirável e tecnológica confeccionada com Fio Emana®, desenvolvida para proporcionar conforto térmico e alta performance nos treinos.',
    highlights: [
      'Modelagem masculina leve e respirável',
      'Tecnologia Fio Emana® com infravermelho longo',
      'Conforto térmico e redução da fadiga muscular',
      'Propriedades do fio preservadas após lavagens',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'shorts-feminino',
    name: 'Shorts Feminino',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/shorts-feminino.jpg',
    description:
      'Shorts feminino projetado para sustentar e modelar durante os treinos, unindo liberdade de movimentos aos benefícios dos minerais bioativos do Fio Emana®.',
    highlights: [
      'Sustentação e modelagem confortável para treinos',
      'Confeccionado com Fio inteligente Emana®',
      'Estimula a microcirculação e ajuda na recuperação muscular',
      'Leveza e respirabilidade para qualquer atividade',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },
  {
    id: 'shorts-saia',
    name: 'Shorts Saia',
    category: 'linha-fitness',
    categoryLabel: 'Linha Fitness',
    image: './images/eko7/shorts-saia.jpg',
    description:
      'Shorts-saia esportivo que une a praticidade e a segurança do short interno ao visual versátil da saia, produzido com Fio Emana® para conforto em academia ou esportes ao ar livre.',
    highlights: [
      'Conforto do short interno com a versatilidade da saia',
      'Tecnologia Fio Emana® com infravermelho longo',
      'Ideal para academia, corrida e esportes ao ar livre',
      'Propriedades permanentes mesmo após lavagens',
    ],
    sizes: ['Consulte grade de tamanhos (P ao GG)'],
  },

  // ==========================================
  // 8. LINHA ÍNTIMA (2 PRODUTOS OFICIAIS EKO'7)
  // ==========================================
  {
    id: 'calcinha',
    name: 'Calcinha',
    category: 'linha-intima',
    categoryLabel: 'Linha Íntima',
    image: './images/eko7/calcinha.jpg',
    description:
      'Peça íntima confortável em tecido macio com tecnologias de magnetos e infravermelho longo Eko\'7, voltada ao autocuidado, circulação local e alívio de desconfortos do período menstrual. Contraindicada para portadores de marcapasso.',
    highlights: [
      'Tecido macio com foco em conforto e autocuidado',
      'Tecnologias de magnetos e infravermelho longo integradas',
      'Auxilia na circulação local e bem-estar diário',
      'Disponível em cores neutras (preto e bege) — contraindicação: marcapasso',
    ],
    sizes: ['P', 'M', 'G', 'GG', 'EXG (consulte disponibilidade)'],
  },
  {
    id: 'sutia',
    name: 'Sutiã',
    category: 'linha-intima',
    categoryLabel: 'Linha Íntima',
    image: './images/eko7/sutia.jpg',
    description:
      'Sutiã desenvolvido em tecido macio com sustentação confortável e tecnologias de magnetos e infravermelho longo Eko\'7 para o bem-estar no uso diário. Contraindicado para portadores de marcapasso.',
    highlights: [
      'Sustentação confortável em tecido macio e agradável',
      'Tecnologias de magnetos e infravermelho longo integradas',
      'Desenvolvido para o autocuidado e conforto diário',
      'Cores neutras disponíveis — contraindicação: marcapasso',
    ],
    sizes: ['P', 'M', 'G', 'GG', 'EXG (consulte disponibilidade)'],
  },

  // ==========================================
  // 9. LINHA PET (3 PRODUTOS OFICIAIS EKO'7)
  // ==========================================
  {
    id: 'dreams-pet-modelo-slim',
    name: 'Dreams Pet Modelo Slim',
    category: 'linha-pet',
    categoryLabel: 'Linha Pet',
    image: './images/eko7/dreams-pet-slim.jpg',
    description:
      'Cama para pets desenvolvida com enchimento em espuma de alto padrão Eko\'7, oferecendo descanso ergonômico, conforto térmico e facilidade de higienização para cães e gatos.',
    highlights: [
      'Enchimento em espuma de alto padrão Eko\'7',
      'Conforto ergonômico para o descanso dos pets',
      'Fácil higienização no dia a dia',
      'Consulte tamanhos e cores disponíveis',
    ],
    sizes: ['Consulte medidas disponíveis (P, M, G)'],
  },
  {
    id: 'puff-pet',
    name: 'Puff Pet',
    category: 'linha-pet',
    categoryLabel: 'Linha Pet',
    image: './images/eko7/puff-pet.jpg',
    description:
      'Puff aconchegante desenvolvido especialmente para o descanso dos animais de estimação, com preenchimento em espuma de qualidade Eko\'7 e toque macio.',
    highlights: [
      'Conforto acolhedor pensado para cães e gatos',
      'Preenchimento com espumas de padrão Eko\'7',
      'Design prático que harmoniza com a casa',
      'Consulte tamanhos e cores disponíveis',
    ],
    sizes: ['Consulte medidas disponíveis'],
  },
  {
    id: 'dreams-pet-modelo-plus',
    name: 'Dreams Pet Modelo Plus',
    category: 'linha-pet',
    categoryLabel: 'Linha Pet',
    image: './images/eko7/dreams-pet-plus.jpg',
    description:
      'Versão Plus da linha Dreams Pet com laterais estofadas e estrutura acolhedora em espuma de alto padrão Eko\'7, oferecendo ainda mais conforto e apoio para o descanso do seu pet.',
    highlights: [
      'Laterais estofadas acolhedoras para apoio do pet',
      'Espuma de alto padrão de fabricação Eko\'7',
      'Conforto e isolamento térmico do chão',
      'Consulte tamanhos e revestimentos disponíveis',
    ],
    sizes: ['Consulte medidas disponíveis (P, M, G)'],
  },

  // ==========================================
  // 10. LINHA TÊXTIL (17 PRODUTOS OFICIAIS EKO'7)
  // ==========================================
  {
    id: 'edredom-percal-acetinado-300-fios',
    name: 'Edredom Percal Acetinado - 300 fios',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/edredom-percal-300.jpg',
    description:
      'Edredom em percal acetinado 300 fios 100% algodão, oferecendo toque extra macio acetinado, respirabilidade para termorregulação corporal e alta durabilidade.',
    highlights: [
      'Percal Acetinado 300 fios 100% algodão',
      'Toque extra macio e acabamento acetinado',
      'Excelente respirabilidade e alta durabilidade',
      'Disponível de Solteiro a King',
    ],
    sizes: BEDDING_SIZES,
  },
  {
    id: 'jogo-de-lencol-percal-acetinado-300-fios',
    name: 'Jogo de Lençol Percal Acetinado - 300 fios',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/jogo-de-lencol-percal-acetinado-300-fios.jpg',
    description:
      'Jogo de lençol confeccionado em percal acetinado 300 fios com toque extra macio, frescor e alta durabilidade para complementar a cama com sofisticação.',
    highlights: [
      'Percal Acetinado 300 fios de toque extra macio',
      'Alta durabilidade e excelente acabamento',
      'Sensação fresca e confortável ao deitar',
      'Disponível em diversas medidas de cama',
    ],
    sizes: BEDDING_SIZES,
  },
  {
    id: 'protetor-de-colchao',
    name: 'Protetor de colchão',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/protetor-de-colchao.jpg',
    description:
      'Protetor impermeável projetado para evitar a passagem de umidade e líquidos, o acúmulo de poeira e a proliferação de ácaros, preservando a higiene e durabilidade do colchão.',
    highlights: [
      'Impermeável contra líquidos e umidade',
      'Evita acúmulo de poeira e proliferação de ácaros',
      'Preserva a higiene e prolonga a vida útil do colchão',
      'Prático de vestir e higienizar',
    ],
    sizes: MATTRESS_SIZES,
  },
  {
    id: 'capa-protetora-de-travesseiro',
    name: 'Capa protetora de travesseiro',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/capa-protetora-de-travesseiro.jpg',
    description:
      'Confeccionada em 100% poliéster com tecnologia malha gel, possui película impermeável e respirável que protege o travesseiro contra líquidos, poeira e ácaros.',
    highlights: [
      '100% poliéster com tecnologia malha gel',
      'Película impermeável e respirável',
      'Proteção eficiente contra poeira e ácaros',
      'Mantém o travesseiro sempre limpo e conservado',
    ],
  },
  {
    id: 'coberdrom',
    name: 'Coberdrom',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/coberdrom.jpg',
    description:
      'Produto dupla face que une o aconchego de um cobertor felpudo em tecido Sherpa de um lado e a maciez de um edredom do outro, ideal para noites mais frias.',
    highlights: [
      'Dupla face: um lado em tecido Sherpa felpudo e outro em edredom',
      'Excelente isolamento térmico para dias frios',
      'Toque macio e aconchegante',
      'Consulte cores e tamanhos disponíveis',
    ],
    sizes: ['Casal', 'Queen', 'King'],
  },
  {
    id: 'jogo-de-toalhas',
    name: 'Jogo de Toalhas',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/jogo-de-toalhas.jpg',
    description:
      'Jogo de toalhas 100% algodão desenvolvido para proporcionar alta maciez, excelente poder de absorção e durabilidade no pós-banho.',
    highlights: [
      'Composição 100% algodão',
      'Alta maciez e excelente absorção',
      'Qualidade e durabilidade da Linha Têxtil Eko\'7',
      'Consulte opções de cores disponíveis',
    ],
  },
  {
    id: 'roupao',
    name: 'Roupão',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/roupao.jpg',
    description:
      'Disponível em dois modelos, o Roupão Eko\'7 é quentinho, aconchegante, fácil de lavar e possui rápida secagem para o máximo conforto no pós-banho e descanso em casa.',
    highlights: [
      'Disponível em dois modelos',
      'Quentinho e aconchegante para o pós-banho',
      'Fácil de lavar e com secagem rápida',
      'Consulte tamanhos e cores disponíveis',
    ],
  },
  {
    id: 'almofadas-versatile',
    name: 'Almofadas Versatile',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/almofadas-versatile.jpg',
    description:
      'Desenvolvidas sob conceito ecológico com foco na eliminação total de resíduos, combinando estética acolhedora e harmonia visual com os colchões Eko\'7.',
    highlights: [
      'Conceito ecológico com eliminação de resíduos',
      'Harmoniza perfeitamente com os colchões Eko\'7',
      'Toque confortável e acabamento cuidadoso',
      'Consulte cores e combinações disponíveis',
    ],
  },
  {
    id: 'edredom',
    name: 'Edredom',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/edredom.jpg',
    description:
      'Edredom 100% algodão macio, poroso e respirável, favorecendo a termorregulação corporal para noites confortáveis em qualquer estação.',
    highlights: [
      'Composição 100% algodão macio',
      'Tecido poroso e respirável',
      'Favorece a termorregulação corporal durante o sono',
      'Disponível em diversas medidas',
    ],
    sizes: BEDDING_SIZES,
  },
  {
    id: 'jogo-de-cama-classic',
    name: 'Jogo de cama Classic',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/jogo-de-cama-classic.jpg',
    description:
      'Coleção em cores neutras atemporais com composição 100% algodão, unindo maciez, respirabilidade e facilidade para compor a decoração do dormitório.',
    highlights: [
      'Coleção em cores neutras e atemporais',
      'Composição 100% algodão',
      'Toque macio e respirável',
      'Disponível de Solteiro a King',
    ],
    sizes: BEDDING_SIZES,
  },
  {
    id: 'almofadas-decorativas',
    name: 'Almofadas Decorativas',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/almofadas-decorativas.jpg',
    description:
      'Kit de almofadas decorativas confeccionado em tecido 100% poliéster e preenchido com espumas de fabricação própria Eko\'7 para maior conforto e durabilidade.',
    highlights: [
      'Tecido 100% poliéster de ótimo acabamento',
      'Preenchimento com espumas de fabricação própria Eko\'7',
      'Ideal para compor camas e ambientes de estar',
      'Consulte cores disponíveis',
    ],
  },
  {
    id: 'jogo-de-cama-dubai',
    name: 'Jogo de cama Dubai',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/jogo-de-cama-dubai.jpg',
    description:
      'Estampas inspiradas na arquitetura contemporânea de Dubai em cartela sofisticada de cores terrosas, proporcionando aconchego e elegância ao quarto.',
    highlights: [
      'Estampas inspiradas na arquitetura de Dubai',
      'Cartela sofisticada de cores terrosas',
      'Toque macio e excelente acabamento',
      'Disponível em tamanhos Casal, Queen e King',
    ],
    sizes: ['Casal', 'Queen', 'King'],
  },
  {
    id: 'jogo-de-cama-garden',
    name: 'Jogo de cama Garden',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/jogo-de-cama-garden.jpg',
    description:
      'Estampas florais suaves produzidas com Fio Penteado, trazendo delicadeza, frescor e toque macio para o dormitório.',
    highlights: [
      'Estampas florais suaves e acolhedoras',
      'Produzido com Fio Penteado',
      'Toque suave e excelente durabilidade',
      'Disponível em tamanhos Casal, Queen e King',
    ],
    sizes: ['Casal', 'Queen', 'King'],
  },
  {
    id: 'jogo-de-cama-majestic',
    name: 'Jogo de cama Majestic',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/jogo-de-cama-majestic.jpg',
    description:
      'Linha refinada em tons neutros produzida com Fio Penteado, pensada para vestir a cama com elegância, maciez e conforto duradouro.',
    highlights: [
      'Linha refinada em tons neutros',
      'Produzido com Fio Penteado',
      'Toque extremamente suave e agradável',
      'Disponível em tamanhos Casal, Queen e King',
    ],
    sizes: ['Casal', 'Queen', 'King'],
  },
  {
    id: 'manta-em-plush',
    name: 'Manta em Plush',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/manta-em-plush.jpg',
    description:
      'Confeccionada em tecido 100% poliéster de toque aveludado e aconchegante, com fácil higienização e rápida secagem para uso na cama ou no sofá.',
    highlights: [
      'Tecido 100% poliéster de toque aveludado',
      'Fácil higienização e rápida secagem',
      'Leve, macia e quentinha',
      'Consulte medidas e cores disponíveis',
    ],
  },
  {
    id: 'jogo-de-cama-estocolmo',
    name: 'Jogo de cama Estocolmo',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/jogo-de-cama-estocolmo.jpg',
    description:
      'Design elegante em cores neutras produzido com Fio Penteado, unindo visual minimalista, maciez e qualidade para o descanso diário.',
    highlights: [
      'Design elegante em cores neutras',
      'Produzido com Fio Penteado',
      'Maciez e durabilidade para o uso diário',
      'Disponível em tamanhos Casal, Queen e King',
    ],
    sizes: ['Casal', 'Queen', 'King'],
  },
  {
    id: 'kit-colcha',
    name: 'Kit Colcha',
    category: 'linha-textil',
    categoryLabel: 'Linha Têxtil',
    image: './images/eko7/kit-colcha.jpg',
    description:
      'Composto por 03 peças (01 colcha e 02 porta-fronhas), com opção de adicionar almofadas coordenadas para completar a composição da cama.',
    highlights: [
      'Composto por 03 peças (01 colcha e 02 porta-fronhas)',
      'Opção de adicionar almofadas coordenadas sob consulta',
      'Caimento elegante e praticidade no dia a dia',
      'Disponível em tamanhos Casal, Queen e King',
    ],
    sizes: ['Casal', 'Queen', 'King'],
  },

  // ==========================================
  // 11. PUFF (1 PRODUTO OFICIAL EKO'7)
  // ==========================================
  {
    id: 'puff-eko7',
    name: 'Puff Eko\'7',
    category: 'puff',
    categoryLabel: 'Puff',
    image: './images/eko7/puff-eko7.jpg',
    description:
      'Fabricado 100% em espuma de produção própria Eko\'7 com revestimento em veludo removível, disponível nos tamanhos P, M e G nas cores Azul e Bege.',
    highlights: [
      '100% espuma de produção própria Eko\'7',
      'Revestimento em veludo com capa removível',
      'Disponível nos tamanhos P, M e G',
      'Cores disponíveis: Azul e Bege',
    ],
    sizes: ['P', 'M', 'G'],
  },

  // ==========================================
  // 12. TRAVESSEIRO (3 PRODUTOS OFICIAIS EKO'7)
  // ==========================================
  {
    id: 'travesseiro-viscoelastico-adulto',
    name: 'Travesseiro Viscoelástico Adulto',
    category: 'travesseiro',
    categoryLabel: 'Travesseiro',
    image: './images/eko7/travesseiro-viscoelastico.png',
    description:
      'Formato anatômico ergonômico produzido em espuma viscoelástica de poliuretano de produção própria Eko\'7, oferecendo alta resistência, resiliência e alinhamento cervical.',
    highlights: [
      'Formato anatômico ergonômico para apoio cervical',
      'Espuma viscoelástica de poliuretano de produção própria Eko\'7',
      'Alta resistência e excelente resiliência',
      'Conforto que se adapta aos contornos de cabeça e pescoço',
    ],
  },
  {
    id: 'travesseiro-soft',
    name: 'Travesseiro Soft',
    category: 'travesseiro',
    categoryLabel: 'Travesseiro',
    image: './images/eko7/travesseiro-soft.jpg',
    description:
      'Apresenta corpo mais alto que cede com suavidade mantendo o encaixe perfeito do pescoço, fabricado em espuma Confort de produção própria Eko\'7.',
    highlights: [
      'Corpo mais alto que cede com suavidade',
      'Mantém o encaixe ergonômico perfeito do pescoço',
      'Fabricado em espuma Confort própria Eko\'7',
      'Toque macio e agradável para noites relaxantes',
    ],
  },
  {
    id: 'travesseiro-de-corpo-hugging',
    name: 'Travesseiro de Corpo Hugging',
    category: 'travesseiro',
    categoryLabel: 'Travesseiro',
    image: './images/eko7/travesseiro-hugging.jpg',
    description:
      'Travesseiro de corpo projetado para apoio lateral e alinhamento ergonômico durante o sono, preenchido 100% com espuma de produção própria Eko\'7.',
    highlights: [
      'Apoio lateral completo para abraçar ao dormir',
      'Auxilia no alinhamento ergonômico da coluna',
      'Preenchido 100% com espuma própria Eko\'7',
      'Conforto prolongado sem perder sustentação',
    ],
  },

  // ==========================================
  // 13. ACESSÓRIO (14 PRODUTOS OFICIAIS EKO'7)
  // ==========================================
  {
    id: 'slim-hug',
    name: 'Slim Hug',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/slim-hug.png',
    description:
      'Apoio compacto e versátil projetado para abraçar ou posicionar entre os joelhos ao dormir de lado, contribuindo para o alinhamento ergonômico da postura.',
    highlights: [
      'Apoio compacto e versátil',
      'Ideal para abraçar ou posicionar entre os joelhos ao dormir de lado',
      'Auxilia no alinhamento postural da lombar e quadril',
      'Espuma confortável de padrão Eko\'7',
    ],
  },
  {
    id: 'garrafa-eko7',
    name: 'Garrafa Eko\'7',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/garrafa-eko7.jpg',
    description:
      'Garrafa de vidro ergonômica com detalhes protetores em silicone, equipada com Corretor Magnético (ímãs de neodímio) e Infravermelho para auxiliar no alinhamento das moléculas e neutralização do pH da água.',
    highlights: [
      'Garrafa de vidro com proteção ergonômica em silicone',
      'Corretor Magnético e Infravermelho integrados',
      'Auxilia no alinhamento molecular e neutralização do pH da água',
      'Prática para acompanhar sua hidratação diária',
    ],
  },
  {
    id: 'suporte-multiconforto',
    name: 'Suporte Multiconforto',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/suporte-multiconforto.jpg',
    description:
      'Encosto em formato de cunha desenvolvido para manter a postura confortável ao ler, assistir TV ou elevar as pernas. Disponível nas versões Simples e Premium (com massagem e energia quântica).',
    highlights: [
      'Formato ergonômico em cunha para apoio das costas ou pernas',
      'Disponível nas versões Simples e Premium (com massagem e quântica)',
      'Ideal para leitura, descanso e auxílio ao conforto circulatório',
      'Espuma de produção própria Eko\'7',
    ],
  },
  {
    id: 'pulseiras',
    name: 'Pulseiras',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/pulseiras.jpg',
    description:
      'Pulseiras desenvolvidas com tecnologias de magnetismo e infravermelho longo Eko\'7, disponíveis em várias cores para acompanhar a rotina diária.',
    highlights: [
      'Tecnologias de magnetismo e infravermelho longo integradas',
      'Disponível em diversas cores',
      'Leve, prática e confortável para uso contínuo',
      'Contraindicação: portadores de marcapasso',
    ],
  },
  {
    id: 'palmilha',
    name: 'Palmilha',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/palmilha.jpg',
    description:
      'Palmilha perfurada respirável equipada com pequenos ímãs e tecnologia de infravermelho longo, adaptável a calçados fechados para conforto ao caminhar.',
    highlights: [
      'Design perfurado para maior respirabilidade dos pés',
      'Equipada com magnetos e infravermelho longo',
      'Conforto prático para uso em calçados fechados',
      'Consulte tamanhos disponíveis',
    ],
  },
  {
    id: 'office-protect',
    name: 'Office Protect',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/office-protect.jpg',
    description:
      'Assento e encosto ergonômico fabricado em espuma própria Eko\'7 e tecido respirável, ideal para cadeiras de escritório ou uso no carro durante longos períodos sentado.',
    highlights: [
      'Assento/encosto ergonômico para escritório ou carro',
      'Fabricado com espuma própria Eko\'7',
      'Revestimento em tecido respirável',
      'Mais conforto postural para longas jornadas sentado',
    ],
  },
  {
    id: 'mascara-de-magnetos',
    name: 'Máscara de Magnetos',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/mascara-de-magnetos.jpg',
    description:
      'Máscara de dormir confeccionada em plush macio e respirável para bloqueio confortável da claridade, aliada à tecnologia de magnetos Eko\'7.',
    highlights: [
      'Tecido plush macio e respirável',
      'Bloqueio confortável de luz para o descanso',
      'Tecnologia de magnetos Eko\'7 integrada',
      'Ideal para casa e viagens',
    ],
  },
  {
    id: 'imantador-de-liquidos',
    name: 'Imantador de Líquidos',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/imantador-de-liquidos.jpg',
    description:
      'Dispositivo de uso externo equipado com 05 pastilhas de ímãs que atuam no campo magnético da água em jarras, garrafas e recipientes.',
    highlights: [
      'Dispositivo de uso externo prático',
      'Equipado com 05 pastilhas de ímãs',
      'Atua no campo magnético da água',
      'Compatível com diferentes recipientes no dia a dia',
    ],
  },
  {
    id: 'drive-eko7',
    name: 'Drive Eko7',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/drive-eko7.jpg',
    description:
      'Encosto e assento ergonômico em tecido respirável ideal para quem passa longas horas dirigindo ou sentado, oferecendo conforto e suporte postural.',
    highlights: [
      'Encosto/assento ergonômico automotivo',
      'Revestimento em tecido respirável',
      'Ideal para longas horas dirigindo ou viajando',
      'Conforto postural com padrão de qualidade Eko\'7',
    ],
  },
  {
    id: 'colar-de-magnetos',
    name: 'Colar de Magnetos',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/colar-de-magnetos.jpg',
    description:
      'Colar desenvolvido para proporcionar conforto cervical durante o uso prolongado de computador, direção ou prática de esportes.',
    highlights: [
      'Focado no conforto da região cervical',
      'Indicado para rotina de computador, direção e esportes',
      'Tecnologia de magnetos Eko\'7',
      'Contraindicação: portadores de marcapasso',
    ],
  },
  {
    id: 'cinta-de-compressao',
    name: 'Cinta de Compressão',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/cinta-de-compressao.jpg',
    description:
      'Cinta destinada a comprimir confortavelmente e auxiliar no alinhamento postural durante as atividades diárias.',
    highlights: [
      'Auxilia na compressão e no alinhamento postural',
      'Conforto ergonômico para o uso cotidiano',
      'Qualidade e tecnologia de bem-estar Eko\'7',
      'Consulte tamanhos disponíveis',
    ],
  },
  {
    id: 'almofada-de-viagem',
    name: 'Almofada de Viagem',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/almofada-de-viagem.jpg',
    description:
      'Apoio ergonômico de pescoço para viagens longas, produzido com espuma própria Eko\'7 e tecnologia terapêutica inserida para maior relaxamento.',
    highlights: [
      'Apoio confortável para pescoço em viagens longas',
      'Produzida com espuma de fabricação própria Eko\'7',
      'Tecnologia Eko\'7 inserida para bem-estar',
      'Leve e fácil de transportar',
    ],
  },
  {
    id: 'adesivo-de-magneto',
    name: 'Adesivo de Magneto',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/adesivo-de-magneto.jpg',
    description:
      'Acessório prático e reutilizável com tecnologia de magnetos embutidos para aplicação local voltada ao bem-estar. Não é tratamento médico; contraindicado para portadores de marcapasso.',
    highlights: [
      'Magnetos embutidos com aplicação local prática',
      'Reutilizável no dia a dia',
      'Acessório de bem-estar Eko\'7 (não substitui tratamento médico)',
      'Contraindicado para portadores de marcapasso',
    ],
  },
  {
    id: 'almofada-de-suporte',
    name: 'Almofada de Suporte',
    category: 'acessorio',
    categoryLabel: 'Acessório',
    image: './images/eko7/almofada-de-suporte.jpg',
    description:
      'Fabricada em tecido plush leve, macio e aveludado com enchimento em espuma de produção própria Eko\'7, destinada a oferecer apoio anatômico, reduzir pressão local e colaborar no relaxamento muscular.',
    highlights: [
      'Tecido plush macio, leve e aveludado que permite transpiração natural',
      'Enchimento em espuma de alto padrão Eko\'7',
      'Reduz a pressão local e auxilia no relaxamento muscular',
      'Conforto térmico e apoio anatômico versátil',
    ],
  },
];
