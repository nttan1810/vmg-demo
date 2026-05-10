import { Market, LeadSource } from './lead';

export interface DashboardMetric {
  label: string;
  value: number | string;
  icon: string;
  trend?: {
    value: string;
    direction: 'up' | 'down';
  };
  subtitle?: string;
}

export interface ChartDataPoint {
  date: string;
  value: number;
}

export interface SourceDistribution {
  source: LeadSource;
  percentage: number;
  count: number;
}

export interface PipelineStage {
  stage: 'new' | 'consulting' | 'deposit' | 'signed';
  label: string;
  count: number;
  percentage: number;
}

export interface StaffPerformance {
  id: string;
  name: string;
  avatar?: string;
  leadsHandled: number;
  contractsSigned: number;
  conversionRate: number;
  bestMarket: Market;
  trend: 'up' | 'down';
}

export interface DashboardData {
  metrics: {
    totalLeads: DashboardMetric;
    newLeads24h: DashboardMetric;
    conversionRate: DashboardMetric;
    newContracts: DashboardMetric;
  };
  growthChart: ChartDataPoint[];
  sourceDistribution: SourceDistribution[];
  pipeline: PipelineStage[];
  staffRankings: StaffPerformance[];
}
