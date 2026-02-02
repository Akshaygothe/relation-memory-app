export type InteractionIntensity = 'low' | 'medium' | 'high';

export interface Interaction {
  id: string;
  personId: string;
  note: string;
  intensity: InteractionIntensity;
  createdAt: number;
}
