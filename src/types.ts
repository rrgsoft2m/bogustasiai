export type AppMode = 'mobile' | 'telegram';

export type MobileRoute =
  | 'onboarding'
  | 'home'
  | 'trees'
  | 'analysis'
  | 'branch-map'
  | 'history'
  | 'profile';

export type TelegramRoute = 'tg-home' | 'tg-branch-map';

export type AnalysisPurpose = 'pruning' | 'grafting';

export type BranchStatus = 'preserve' | 'inspect' | 'priority';

export interface BranchAnnotation {
  id: string;
  status: BranchStatus;
  title: string;
  description: string;
  goal: string;
  /** SVG path inside viewBox="0 0 300 400" */
  path: string;
  focusX: number;
  focusY: number;
  reviewed?: boolean;
}

export interface TreeRecord {
  id: string;
  name: string;
  speciesEstimate: string;
  ageEstimate: string;
  confidenceLabel: string;
  imageUrl: string;
  anglePhotos: {
    label: string;
    imageUrl: string;
    summaryNote: string;
  }[];
  purpose: AnalysisPurpose;
  analyzedDate: string;
  statusLabel: string;
  statusTone: 'warning' | 'success';
  singleBranchReason: string;
  branches: BranchAnnotation[];
  lastReviewedAt?: string;
}

export interface HistoryEntry {
  id: string;
  treeId: string;
  treeName: string;
  branchId: string;
  purpose: AnalysisPurpose;
  actionTitle: string;
  note: string;
  dateLabel: string;
  imageUrl: string;
}

export interface WeatherContext {
  city: string;
  temperature: string;
  sunDirection: string;
  dateLabel: string;
}

export interface CareNotification {
  id: string;
  title: string;
  detail: string;
  timeLabel: string;
  read: boolean;
  targetRoute: MobileRoute;
}
