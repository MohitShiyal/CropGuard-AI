import type { LucideIcon } from 'lucide-react'
import { Leaf, ShieldCheck, AlertTriangle, ShieldAlert, Flame } from 'lucide-react'

export type RiskLevel = 'low' | 'moderate' | 'high' | 'critical'

export type RiskConfig = {
  level: RiskLevel
  label: string
  /** Short symbol/label so we never rely on color alone */
  symbol: string
  icon: LucideIcon
  /** Tailwind classes bound to design tokens */
  solid: string
  soft: string
  ring: string
  text: string
  dot: string
  description: string
}

export const RISK: Record<RiskLevel, RiskConfig> = {
  low: {
    level: 'low',
    label: 'Low Risk',
    symbol: '1 / 4',
    icon: ShieldCheck,
    solid: 'bg-risk-low text-risk-low-foreground',
    soft: 'bg-risk-low-soft text-risk-low',
    ring: 'ring-risk-low/30',
    text: 'text-risk-low',
    dot: 'bg-risk-low',
    description: 'Your crop looks healthy. Keep watching and follow normal care.',
  },
  moderate: {
    level: 'moderate',
    label: 'Moderate Risk',
    symbol: '2 / 4',
    icon: AlertTriangle,
    solid: 'bg-risk-moderate text-risk-moderate-foreground',
    soft: 'bg-risk-moderate-soft text-risk-moderate',
    ring: 'ring-risk-moderate/40',
    text: 'text-risk-moderate-foreground',
    dot: 'bg-risk-moderate',
    description: 'Early signs found. Act soon to stop the problem from spreading.',
  },
  high: {
    level: 'high',
    label: 'High Risk',
    symbol: '3 / 4',
    icon: ShieldAlert,
    solid: 'bg-risk-high text-risk-high-foreground',
    soft: 'bg-risk-high-soft text-risk-high',
    ring: 'ring-risk-high/40',
    text: 'text-risk-high',
    dot: 'bg-risk-high',
    description: 'The disease is spreading. Treat your crop today to save it.',
  },
  critical: {
    level: 'critical',
    label: 'Critical Risk',
    symbol: '4 / 4',
    icon: Flame,
    solid: 'bg-risk-critical text-risk-critical-foreground',
    soft: 'bg-risk-critical-soft text-risk-critical',
    ring: 'ring-risk-critical/40',
    text: 'text-risk-critical',
    dot: 'bg-risk-critical',
    description: 'Severe damage. Take strong action now and remove affected plants.',
  },
}

export type Scan = {
  id: string
  crop: string
  disease: string
  healthy: boolean
  confidence: number
  risk: RiskLevel
  riskScore: number
  severity: string
  affectedArea: number
  image: string
  createdAt: number
  actions: string[]
  prevention: string[]
}

/** Possible outcomes the mock "AI" can return for a new scan. */
const OUTCOMES: Omit<Scan, 'id' | 'createdAt' | 'image'>[] = [
  {
    crop: 'Tomato',
    disease: 'Early Blight',
    healthy: false,
    confidence: 92,
    risk: 'high',
    riskScore: 74,
    severity: 'Spreading on lower leaves',
    affectedArea: 28,
    actions: [
      'Remove and burn the spotted lower leaves today.',
      'Spray a copper-based fungicide in the evening.',
      'Water at the roots only — keep leaves dry.',
    ],
    prevention: [
      'Leave more space between plants for airflow.',
      'Add mulch to stop soil splashing onto leaves.',
      'Rotate crops next season — avoid tomato in the same spot.',
    ],
  },
  {
    crop: 'Wheat',
    disease: 'Leaf Rust',
    healthy: false,
    confidence: 88,
    risk: 'moderate',
    riskScore: 46,
    severity: 'Few orange spots on leaves',
    affectedArea: 12,
    actions: [
      'Check the field again in 2 days for new spots.',
      'Apply a recommended fungicide if spots increase.',
      'Avoid adding extra nitrogen fertilizer right now.',
    ],
    prevention: [
      'Use rust-resistant wheat varieties next season.',
      'Sow at the right time to avoid humid periods.',
      'Clear leftover crop stubble from the field.',
    ],
  },
  {
    crop: 'Tomato',
    disease: 'Healthy',
    healthy: true,
    confidence: 96,
    risk: 'low',
    riskScore: 8,
    severity: 'No disease detected',
    affectedArea: 0,
    actions: [
      'No treatment needed — your crop looks healthy.',
      'Keep watering on a regular schedule.',
      'Scan again in a week to stay safe.',
    ],
    prevention: [
      'Keep checking leaves for early spots.',
      'Remove weeds around the plants.',
      'Water in the morning so leaves dry by night.',
    ],
  },
  {
    crop: 'Potato',
    disease: 'Late Blight',
    healthy: false,
    confidence: 90,
    risk: 'critical',
    riskScore: 91,
    severity: 'Large dark patches, fast spread',
    affectedArea: 54,
    actions: [
      'Remove badly affected plants and destroy them away from the field.',
      'Spray a systemic fungicide immediately.',
      'Stop overhead watering until the crop recovers.',
    ],
    prevention: [
      'Plant certified disease-free seed potatoes.',
      'Earth up soil to protect tubers.',
      'Never store or plant infected tubers.',
    ],
  },
]

export function makeSampleScan(image: string): Scan {
  const outcome = OUTCOMES[Math.floor(Math.random() * OUTCOMES.length)]
  return {
    ...outcome,
    id: `scan_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    createdAt: Date.now(),
    image,
  }
}

/** Seed history so the app never looks empty on first open. */
export const SEED_HISTORY: Scan[] = [
  {
    ...OUTCOMES[0],
    id: 'seed_1',
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
    image: '/images/leaf-tomato.png',
  },
  {
    ...OUTCOMES[1],
    id: 'seed_2',
    createdAt: Date.now() - 1000 * 60 * 60 * 26,
    image: '/images/leaf-wheat.png',
  },
  {
    ...OUTCOMES[2],
    id: 'seed_3',
    createdAt: Date.now() - 1000 * 60 * 60 * 50,
    image: '/images/leaf-healthy.png',
  },
]

/** Deterministic samples for the landing-page interactive scanner. */
export type DemoSample = {
  key: string
  label: string
  image: string
  scan: Scan
}

export const DEMO_SAMPLES: DemoSample[] = [
  {
    key: 'tomato',
    label: 'Tomato leaf',
    image: '/images/leaf-tomato.png',
    scan: { ...OUTCOMES[0], id: 'demo_tomato', createdAt: Date.now(), image: '/images/leaf-tomato.png' },
  },
  {
    key: 'wheat',
    label: 'Wheat blade',
    image: '/images/leaf-wheat.png',
    scan: { ...OUTCOMES[1], id: 'demo_wheat', createdAt: Date.now(), image: '/images/leaf-wheat.png' },
  },
  {
    key: 'healthy',
    label: 'Healthy crop',
    image: '/images/leaf-healthy.png',
    scan: { ...OUTCOMES[2], id: 'demo_healthy', createdAt: Date.now(), image: '/images/leaf-healthy.png' },
  },
]

export const CROP_TIPS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Leaf,
    title: 'Scan weekly',
    body: 'A quick weekly scan catches most diseases before they spread.',
  },
  {
    icon: ShieldCheck,
    title: 'Water at the roots',
    body: 'Wet leaves invite fungus. Water the soil, not the leaves.',
  },
  {
    icon: AlertTriangle,
    title: 'Remove sick leaves',
    body: 'Take off spotted leaves early to protect the healthy ones.',
  },
]

export const ANALYSIS_STAGES = [
  'Checking Image',
  'Identifying Crop',
  'Detecting Disease',
  'Assessing Risk',
] as const

export function formatDateTime(ts: number): string {
  const d = new Date(ts)
  const now = Date.now()
  const diff = now - ts
  const day = 1000 * 60 * 60 * 24
  const time = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
  if (diff < day && d.getDate() === new Date(now).getDate()) return `Today, ${time}`
  if (diff < 2 * day) return `Yesterday, ${time}`
  return `${d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}, ${time}`
}
