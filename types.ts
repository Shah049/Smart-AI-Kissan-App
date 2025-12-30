
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  DISEASE_DETECTION = 'DISEASE_DETECTION',
  IRRIGATION = 'IRRIGATION',
  CHATBOT = 'CHATBOT'
}

export interface CropData {
  name: string;
  yield: number;
  health: number;
  lastUpdate: string;
}

export interface DiseaseAnalysis {
  disease: string;
  confidence: number;
  symptoms: string[];
  solutions: string[];
  prevention: string[];
}

export interface IrrigationPlan {
  status: string;
  nextWatering: string;
  amount: string;
  reason: string;
}
