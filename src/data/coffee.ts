import type { LucideIcon } from 'lucide-react';
import {
  Sprout,
  Moon,
  Ship,
  Globe2,
  Coffee,
  Beaker,
  Trophy,
  Leaf,
  Droplets,
  Mountain,
  Gauge,
  Thermometer,
  Zap,
  Palette,
} from 'lucide-react';

export type TimelineEntry = {
  year: string;
  title: string;
  region: string;
  description: string;
  icon: LucideIcon;
};

export const timeline: TimelineEntry[] = [
  {
    year: 'c. 850',
    title: 'El descubrimiento en Etiopía',
    region: 'Reino de Kaffa',
    description:
      'El pastor Kaldi observa una extraña energía en sus cabras tras comer los frutos rojos de un arbusto desconocido en las montañas de Kaffa. Nace la primera interacción humana documentada con el café.',
    icon: Sprout,
  },
  {
    year: 's. XV',
    title: 'Primer cultivo en Yemen',
    region: 'Península Arábiga',
    description:
      'Los sufís de Yemen son los primeros en tostar y hervir los granos para mantenerse despiertos durante sus rezos nocturnos. El puerto de Moca convierte al café en producto de comercio internacional.',
    icon: Moon,
  },
  {
    year: 's. XVII',
    title: 'La expansión mundial',
    region: 'Venecia · Londres · Viena',
    description:
      'Los mercaderes venecianos introducen el café en Europa. Se multiplican los café houses: centros de debate intelectual, finanzas y política. Lloyd\u2019s of London nace en una cafetería.',
    icon: Ship,
  },
  {
    year: '1727',
    title: 'Llegada al Nuevo Mundo',
    region: 'Brasil',
    description:
      'El sargento Francisco de Melo Palheta trae semillas desde la Guayana Francesa a Brasil. Inicia la gran era cafetalera latinoamericana que definiría la economía del continente.',
    icon: Globe2,
  },
  {
    year: '1818',
    title: 'La primera espresso',
    region: 'Turín, Italia',
    description:
      'Se patenta en Italia una máquina de vapor para preparar café rápidamente. La máquina de espresso revoluciona el consumo masivo y redefine la cafetería urbana europea.',
    icon: Coffee,
  },
  {
    year: '1908',
    title: 'El filtro de papel',
    region: 'Dresde, Alemania',
    description:
      'Melitta Bentz perfora un cazo y usa papel secante de su hijo escolar para filtrar los posos. Nace el filtrado limpio que permite apreciar notas delicadas del grano.',
    icon: Beaker,
  },
  {
    year: '1970s',
    title: 'La era de especialidad',
    region: 'California, EE. UU.',
    description:
      'Erna Knutsen acuña el término «specialty coffee». Alfred Peet revitaliza el tostado oscuro artesanal. La segunda ola globaliza el espresso y el latte a gran escala.',
    icon: Trophy,
  },
  {
    year: 'Hoy',
    title: 'Trazabilidad de finca a taza',
    region: 'Global',
    description:
      'El café se trata como vino: origen único, micro-lotes, perfiles fermentativos y relaciones directas con productores. Sostenibilidad regenerativa y trazabilidad total.',
    icon: Leaf,
  },
];

export type BeanProfile = {
  id: 'arabica' | 'robusta';
  name: string;
  scientific: string;
  altitude: string;
  caffeine: string;
  acidity: string;
  body: string;
  flavorNotes: string[];
  growthPct: number;
  caffeinePct: number;
  altitudeScore: number;
  acidityScore: number;
  bodyScore: number;
  accent: string;
  icon: LucideIcon;
  description: string;
};

export const beans: BeanProfile[] = [
  {
    id: 'arabica',
    name: 'Arábica',
    scientific: 'Coffea arabica',
    altitude: '900 – 2,000 m',
    caffeine: '1.2 – 1.5 %',
    acidity: 'Alta y brillante',
    body: 'Medio · sedoso',
    flavorNotes: ['Frutas rojas', 'Cítricos', 'Chocolate', 'Floral', 'Caramelo'],
    growthPct: 62,
    caffeinePct: 38,
    altitudeScore: 92,
    acidityScore: 88,
    bodyScore: 64,
    accent: '#34F5C5',
    icon: Droplets,
    description:
      'Especie delicada y aromática, nativa de las tierras altas de Etiopía. Representa casi dos tercios del café mundial y es la base del café de especialidad por su complejidad de cata.',
  },
  {
    id: 'robusta',
    name: 'Robusta',
    scientific: 'Coffea canephora',
    altitude: '0 – 800 m',
    caffeine: '2.2 – 2.7 %',
    acidity: 'Baja',
    body: 'Pesado · cremoso',
    flavorNotes: ['Cacao', 'Madera', 'Tierra', 'Cereal', 'Frutos secos'],
    growthPct: 38,
    caffeinePct: 62,
    altitudeScore: 38,
    acidityScore: 34,
    bodyScore: 90,
    accent: '#22D3EE',
    icon: Zap,
    description:
      'Especie resistente a plagas y altitudes bajas. Doble cafeína que la Arábica, aporta cuerpo y crema persistente al espresso. Esencial en blendes italianos y café soluble.',
  },
];

export type Region = {
  id: string;
  name: string;
  country: string;
  altitude: string;
  process: string;
  notes: string[];
  description: string;
  icon: LucideIcon;
};

export const regions: Region[] = [
  {
    id: 'yirgacheffe',
    name: 'Yirgacheffe',
    country: 'Etiopía',
    altitude: '1,700 – 2,200 m',
    process: 'Lavado y natural',
    notes: ['Jazmín', 'Bergamota', 'Melocotón'],
    description:
      'Cuna genética del café. Suelos volcánicos fértiles y altitud extrema producen tazas florales casi teiformes, con acidez cítrica y aroma a té negro.',
    icon: Leaf,
  },
  {
    id: 'antigua',
    name: 'Antigua',
    country: 'Guatemala',
    altitude: '1,500 – 1,700 m',
    process: 'Lavado',
    notes: ['Cacao', 'Nuez tostada', 'Especias'],
    description:
      'El Volcán de Fuego enriquece el suelo con ceniza pumítica. Microclima de día cálido y noche fría densifica el grano: perfil achocolatado con final a especias.',
    icon: Mountain,
  },
  {
    id: 'tarrazu',
    name: 'Tarrazú',
    country: 'Costa Rica',
    altitude: '1,200 – 1,900 m',
    process: 'Lavado · Honey',
    notes: ['Albaricoque', 'Miel', 'Cítricos'],
    description:
      'La denominación Tarrazú es sinónimo de café Strictly Hard Bean. La altitud y la fermentación honey producen una acidez vibrante y dulzor a miel limpia.',
    icon: Gauge,
  },
  {
    id: 'kona',
    name: 'Kona',
    country: 'Hawái, EE. UU.',
    altitude: '150 – 750 m',
    process: 'Lavado',
    notes: ['Mantequilla', 'Caramelo', 'Nuez'],
    description:
      'Cultivado en las laderas del volcán Hualālai. Mañanas soleadas y tardes lluviosas sobre suelo volcánico dan una taza suave, baja en acidez y cremosa.',
    icon: Droplets,
  },
  {
    id: 'sumatra',
    name: 'Mandheling',
    country: 'Sumatra, Indonesia',
    altitude: '900 – 1,500 m',
    process: 'Semi-lavado · Giling Basah',
    notes: ['Cedro', 'Tierra', 'Tabaco'],
    description:
      'El método húmedo indonesio reduce la acidez pero intensifica cuerpo y carácter herbáceo. Suelos tropicales volcánicos aportan profundidad terrosa única.',
    icon: Thermometer,
  },
  {
    id: 'cerrado',
    name: 'Cerrado Mineiro',
    country: 'Brasil',
    altitude: '900 – 1,200 m',
    process: 'Natural y despulpado',
    notes: ['Chocolate', 'Almendra', 'Caramelo'],
    description:
      'La mayor región productora del mundo. Clima seco y altitud uniforme permiten procesos secos consistentes: taza dulce, de bajo cuerpo y baja acidez.',
    icon: Palette,
  },
];

export type BeanMetric = {
  label: string;
  value: string;
  sub: string;
};

export const beanMetrics: BeanMetric[] = [
  { label: 'Humedad', value: '11.2%', sub: 'Óptima para tostado' },
  { label: 'Densidad', value: '0.74 g/mL', sub: 'SHB duro · alta altitud' },
  { label: 'Azúcares', value: '9.4° Bx', sub: 'Brix pre-fermentación' },
  { label: 'Defectos', value: '0.8 / 300g', sub: 'Especialidad SCA 84+' },
];

export type TerroirFactor = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export const terroirFactors: TerroirFactor[] = [
  {
    icon: Mountain,
    title: 'Altitud',
    text: 'A mayor altura el grano madura más lento y acumula más azúcares y ácidos complejos.',
  },
  {
    icon: Droplets,
    title: 'Precipitación',
    text: 'Entre 1,200 y 2,000 mm anuales bien distribuidos definen la floración y la cosecha.',
  },
  {
    icon: Thermometer,
    title: 'Temperatura',
    text: '16–24 °C sin heladas. El choque térmico entre día y noche densifica el grano.',
  },
  {
    icon: Globe2,
    title: 'Suelo',
    text: 'Suelos volcánicos con buen drenaje y pH 5.5–6.5 favorecen la acidez brillante.',
  },
];

export const navSections = [
  { id: 'origen', label: 'Origen' },
  { id: 'historia', label: 'Historia' },
  { id: 'granos', label: 'Granos' },
  { id: 'mapa', label: 'Mapa' },
] as const;

export type SectionId = (typeof navSections)[number]['id'];
