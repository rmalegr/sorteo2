export interface Participant {
  name: string;
  lastName: string;
  id: string;
  propertyNumber: string;
}

export interface ConfettiConfig {
  colors: string[];
  shapes: string[];
  animationStyles: string[];
  density: number;
  duration: number;
}
