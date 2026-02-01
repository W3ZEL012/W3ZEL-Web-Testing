
export type AppScene = 'REVEAL' | 'BOOTING' | 'LAUNCH' | 'HUB';

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
