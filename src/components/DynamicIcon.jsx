import {
  Armchair,
  BadgeCheck,
  ClipboardList,
  Hammer,
  HeartHandshake,
  Layers,
  MapPin,
  MessageSquare,
  PhoneCall,
  Scissors,
  ShieldCheck,
  Sofa,
  Sparkles,
  SwatchBook,
  Wrench,
} from "lucide-react";

const icons = {
  armchair: Armchair,
  badge: BadgeCheck,
  hammer: Hammer,
  heart: HeartHandshake,
  layers: Layers,
  message: MessageSquare,
  phone: PhoneCall,
  pin: MapPin,
  receipt: ClipboardList,
  recliner: Armchair,
  scissors: Scissors,
  shield: ShieldCheck,
  sofa: Sofa,
  sparkles: Sparkles,
  SwatchBook: SwatchBook,
  wrench: Wrench,
};

export default function DynamicIcon({ name, className = "h-5 w-5" }) {
  const Icon = icons[name] || Wrench;
  return <Icon className={className} aria-hidden="true" />;
}
