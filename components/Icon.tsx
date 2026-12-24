import { Factory, Building2, Salad, Dumbbell, Pill, Truck, ShieldCheck, Award, Headphones, RotateCcw, Calendar, HeartHandshake, Globe2, Stethoscope, FlaskConical, Syringe, Target, Compass, Users, Leaf, type LucideIcon } from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  factory: Factory, building: Building2, salad: Salad, dumbbell: Dumbbell, pill: Pill, truck: Truck, shield: ShieldCheck, award: Award,
  headphones: Headphones, rotate: RotateCcw, calendar: Calendar, heart: HeartHandshake, globe: Globe2, stethoscope: Stethoscope,
  flask: FlaskConical, syringe: Syringe, target: Target, compass: Compass, users: Users, leaf: Leaf,
}

export default function Icon({ name, size = 22, color }: { name: string; size?: number; color?: string }) {
  const I = ICONS[name?.trim().toLowerCase()] || ShieldCheck
  return <I size={size} color={color} aria-hidden />
}
