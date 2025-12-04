export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  aspectRatio: string;
  createdAt: number;
}

export type AspectRatio = '1:1' | '3:4' | '4:3' | '16:9' | '9:16';

export interface GenerationConfig {
  prompt: string;
  aspectRatio: AspectRatio;
  referenceImage?: string | null;
}

export interface LoadingState {
  status: 'idle' | 'generating' | 'success' | 'error';
  message?: string;
}

export type ViewMode = 'login' | 'register' | 'app' | 'premium';
