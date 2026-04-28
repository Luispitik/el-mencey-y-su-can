export type ProblemId =
  | 'displasia'
  | 'hernia-discal'
  | 'amputacion'
  | 'paralisis-trasera'
  | 'rotura-ligamento'
  | 'postoperatorio'
  | 'edad-avanzada'
  | 'suelos-resbaladizos'
  | 'heridas-arrastre';

export type Problem = {
  id: ProblemId;
  label: string;
};

export const problems: Problem[] = [
  { id: 'displasia', label: 'Displasia de cadera o codo' },
  { id: 'hernia-discal', label: 'Hernia discal' },
  { id: 'amputacion', label: 'Amputación' },
  { id: 'paralisis-trasera', label: 'Parálisis trasera' },
  { id: 'rotura-ligamento', label: 'Rotura de ligamento' },
  { id: 'postoperatorio', label: 'Postoperatorio' },
  { id: 'edad-avanzada', label: 'Edad avanzada / artrosis' },
  { id: 'suelos-resbaladizos', label: 'Suelos resbaladizos' },
  { id: 'heridas-arrastre', label: 'Heridas por arrastre' },
];

export type Product = {
  id: string;
  name: string;
  family: 'Ortomascotas' | 'Su Can';
  summary: string;
  features: string[];
  image: string;
  imageAlt: string;
  problems: ProblemId[];
};

export const products: Product[] = [
  {
    id: 'silla-ruedas-trasera',
    name: 'Silla de ruedas trasera',
    family: 'Ortomascotas',
    summary:
      'Para perros con pérdida de movilidad en el tren trasero. Marco ligero, ajuste milimétrico y ruedas adaptadas al peso real.',
    features: [
      'Marco de aluminio aeronáutico',
      'Ajuste por modelo del cuerpo',
      'Ruedas adaptadas al peso real',
      'Seguimiento sin coste el primer año',
    ],
    image: '/imgs_videos/lateral.jpg',
    imageAlt: 'Perro con silla de ruedas trasera fabricada por El Mencey',
    problems: [
      'displasia',
      'hernia-discal',
      'paralisis-trasera',
      'postoperatorio',
      'edad-avanzada',
    ],
  },
  {
    id: 'protesis-pata',
    name: 'Prótesis de pata',
    family: 'Ortomascotas',
    summary:
      'Extremidad artificial a medida con materiales que imitan el movimiento natural y forrado interno antirozaduras.',
    features: [
      'Termoplástico flexible certificado médico',
      'Forrado interno antirozaduras',
      'Reemplazos por crecimiento sin recompra',
      'Validación con tu veterinario',
    ],
    image: '/imgs_videos/IMG_20230422_124804.jpg',
    imageAlt: 'Prótesis de pata con bota antideslizante azul',
    problems: ['amputacion'],
  },
  {
    id: 'ortesis-articulada',
    name: 'Órtesis / férula articulada',
    family: 'Ortomascotas',
    summary:
      'Férula a medida para estabilizar articulaciones lesionadas o postoperadas sin restar movilidad natural.',
    features: [
      'Diseño anatómico por molde',
      'Articulación ajustable',
      'Ligera y transpirable',
      'Compatible con rehabilitación',
    ],
    image: '/imgs_videos/pla-gato4.jpg',
    imageAlt: 'Órtesis articulada El Mencey para perros',
    problems: ['rotura-ligamento', 'displasia', 'postoperatorio'],
  },
  {
    id: 'arnes-soporte',
    name: 'Arnés de soporte',
    family: 'Su Can',
    summary:
      'Arnés con asas reforzadas para que tú puedas ayudarle a levantarse, subir escaleras o entrar al coche sin lesionarte.',
    features: [
      'Asas ergonómicas reforzadas',
      'Distribución de peso anatómica',
      'Materiales transpirables',
      'Tallas a medida según peso y morfología',
    ],
    image: '/imgs_videos/20210707_200030.jpg',
    imageAlt: 'Perro con arnés de soporte para ayuda al cuidador',
    problems: ['edad-avanzada', 'postoperatorio'],
  },
  {
    id: 'protectores-botas',
    name: 'Protectores y botas',
    family: 'Su Can',
    summary:
      'Suela antideslizante y cierre seguro. Evita heridas por arrastre y protege articulaciones durante la rehabilitación.',
    features: [
      'Suela antideslizante para suelos lisos',
      'Cierre seguro que no se sale',
      'Recambios disponibles por unidad',
      'Envíos a todas las islas en 48-72h',
    ],
    image: '/imgs_videos/SAVE_20200328_090304.jpg',
    imageAlt: 'Protectores y botas para perros El Mencey y Su Can',
    problems: ['suelos-resbaladizos', 'heridas-arrastre', 'postoperatorio'],
  },
  {
    id: 'protector-articular',
    name: 'Protector articular',
    family: 'Su Can',
    summary:
      'Protector elástico para zonas con rozadura, postoperatorio leve o protección en paseos largos en monte.',
    features: [
      'Tejido elástico de alta resistencia',
      'Cierre por velcro reforzado',
      'No restringe el movimiento',
      'Lavable y reutilizable',
    ],
    image: '/imgs_videos/20210508_183533.jpg',
    imageAlt: 'Protector articular azul El Mencey',
    problems: ['suelos-resbaladizos', 'heridas-arrastre', 'postoperatorio'],
  },
];

export function filterProducts(
  selected: ProblemId[]
): Product[] {
  if (selected.length === 0) return products;
  return products.filter((p) =>
    p.problems.some((tag) => selected.includes(tag))
  );
}
