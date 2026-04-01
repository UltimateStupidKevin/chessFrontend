export type EngineScorePerspective = 'white';

export interface EnginePingResponse {
  ok: boolean;
  engineName: string;
}

export interface EngineAnalyseRequest {
  fen: string;

  movetimeMs?: number;

  depth?: number;

  multiPv?: number;
}

export interface EngineAnalyseLine {
  rank: number;
  depth: number;

  scoreCp: number | null;

  mate: number | null;

  pv: string[];
}

export interface EngineAnalyseResponse {
  bestMoveUci: string;
  scorePerspective: EngineScorePerspective;
  lines: EngineAnalyseLine[];
}
