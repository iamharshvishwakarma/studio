import {
  Award,
  BookOpen,
  Bot,
  BrainCircuit,
  ChefHat,
  Code,
  Layers3,
  MonitorPlay,
  Rocket,
  Sparkles,
  Type,
  Users,
  LucideProps,
} from 'lucide-react';
import type { IconName } from '@/lib/data';

const iconMap = {
  Award,
  BookOpen,
  Bot,
  BrainCircuit,
  ChefHat,
  Code,
  Layers3,
  MonitorPlay,
  Rocket,
  Sparkles,
  Type,
  Users,
};

interface IconProps extends LucideProps {
  name: IconName;
}

export function Icon({ name, ...props }: IconProps) {
  const LucideIcon = iconMap[name];
  if (!LucideIcon) {
    return null;
  }
  return <LucideIcon {...props} />;
}
