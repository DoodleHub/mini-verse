// Game metadata type for the landing screen
export interface GameMetadata {
  id: string;
  name: string;
  description: string;
  route: string;
  icon?: string;
}

// Game configuration type
export interface GameConfig {
  level: number;
  speed: number;
  greenZoneSize: number; // percentage of the bar (0-1)
}
