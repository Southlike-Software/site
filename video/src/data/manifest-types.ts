export interface ManifestWord {
  text: string;
  /** Segundos desde o começo do trecho. */
  start: number;
  end: number;
  /** Índice da frase dentro do trecho. */
  sentence: number;
}

export interface ManifestSegment {
  id: string;
  file: string;
  duration: number;
  pauseAfter: number;
  words: ManifestWord[];
}

export interface Manifest {
  provider: "piper" | "elevenlabs";
  voice: string;
  segments: ManifestSegment[];
}
