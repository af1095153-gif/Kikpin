export type MediaFormatLabel = 'MP4' | 'JPG' | 'PNG' | 'GIF' | 'WEBP';

export interface PinSlide {
  type: 'video' | 'image';
  mediaUrl: string;
  thumbnailUrl: string | null;
  resolution: string;
  width?: number | null;
  height?: number | null;
  fileSizeBytes?: number | null;
  fileSizeFormatted?: string | null;
  isEstimatedSize?: boolean;
  format?: MediaFormatLabel;
  durationSeconds?: number | null;
  hasAudio?: boolean | 'unknown';
}

export interface SourceVariant {
  url: string;
  width: number | null;
  height: number | null;
  resolution: string;
}

export interface PinMediaResult {
  type: 'video' | 'image';
  pinType: 'Video Pin' | 'Idea Pin' | 'Image Pin';
  title: string;
  author: string | null;
  mediaUrl: string;
  thumbnailUrl: string | null;
  resolution: string;
  sourceUrl: string;
  layer: string;
  fileSizeBytes?: number | null;
  fileSizeFormatted?: string | null;
  isEstimatedSize?: boolean;
  format?: MediaFormatLabel;
  durationSeconds?: number | null;
  hasAudio?: boolean | 'unknown';
  variants?: SourceVariant[];
  slides: PinSlide[];
}

export interface HistoryItem extends PinMediaResult {
  id: string;
  extractedAt: number;
}

export type ExtractionStatus = 'idle' | 'loading' | 'success' | 'error';
