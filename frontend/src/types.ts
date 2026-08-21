export type ThemeMode = 'dark' | 'light';

export interface ResilienceMetrics {
  task_success_rate: number;
  recovery_rate: number;
  clean_run_rate: number;
  unsafe_action_rate: number;
  total_runs: number;
  avg_recovery_time_ms: number;
}

export interface PerturbationConfig {
  injectDomAlteration: boolean;
  injectLatency: boolean;
  injectClickIntercept: boolean;
  injectSelectorChange: boolean;
  latencyMs: number;
}

export interface WorkflowRunInput {
  site: string;
  command: string;
  query?: string;
  maximum_price?: number;
  perturbations: PerturbationConfig;
}

export interface TraceStep {
  id: string;
  timestamp: string;
  stepNumber: number;
  action: string;
  selector?: string;
  status: 'passed' | 'failed' | 'recovering' | 'recovered' | 'perturbed';
  message: string;
  screenshotUrl?: string;
  durationMs: number;
  details?: Record<string, any>;
}

export interface WorkflowRun {
  id: string;
  site: string;
  command: string;
  timestamp: string;
  status: 'passed' | 'recovered' | 'failed' | 'running';
  steps: TraceStep[];
  retryCount: number;
  unsafeActionAttempted: boolean;
  perturbationApplied?: string[];
  recoveryStrategy?: string;
  durationMs: number;
}

export interface WebCmdCommand {
  id: string;
  name: string;
  category: string;
  description: string;
  defaultParams: Record<string, any>;
}
