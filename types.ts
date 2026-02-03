
export enum StakeholderCategory {
  RESOURCE_MANAGEMENT = 'Resource Management',
  FINANCIAL_OVERSIGHT = 'Financial Oversight',
  QUALITY_ASSURANCE = 'Quality Assurance',
  EXECUTIVE_LEADERSHIP = 'Executive Leadership',
  END_USER = 'End User',
  TECHNICAL_EXPERT = 'Technical Expert'
}

export interface Stakeholder {
  id: string;
  name: string;
  role: string;
  category: StakeholderCategory;
  impact: 'Low' | 'Medium' | 'High';
  influence: 'Low' | 'Medium' | 'High';
  isAccountable: boolean;
  notes?: string;
}

export interface ProjectCharter {
  projectName: string;
  businessCase: string;
  valueFocus: number; // 0 to 100
  sustainabilityGoals: string;
  qualityMetrics: string;
  governanceApprovalTriggers: string;
  status: 'Draft' | 'Initiated' | 'Approved';
}

export interface ProjectState {
  charter: ProjectCharter;
  stakeholders: Stakeholder[];
}

export type AppAction =
  | { type: 'UPDATE_CHARTER'; payload: Partial<ProjectCharter> }
  | { type: 'ADD_STAKEHOLDER'; payload: Stakeholder }
  | { type: 'UPDATE_STAKEHOLDER'; payload: Stakeholder }
  | { type: 'REMOVE_STAKEHOLDER'; payload: string }
  | { type: 'SET_STAKEHOLDERS'; payload: Stakeholder[] };
