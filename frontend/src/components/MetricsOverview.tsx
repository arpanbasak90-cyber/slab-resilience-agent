import React from 'react';
import { CheckCircle2, RefreshCw, Zap, ShieldAlert } from 'lucide-react';
import type { ResilienceMetrics } from '../types';

interface MetricsOverviewProps {
  metrics: ResilienceMetrics;
}

export const MetricsOverview: React.FC<MetricsOverviewProps> = ({ metrics }) => {
  return (
    <div className="metrics-grid">
      <div className="glass-card metric-card">
        <div>
          <div className="metric-title">Task Success Rate</div>
          <div className="metric-value">{(metrics.task_success_rate * 100).toFixed(0)}%</div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Workflows passing validation
          </p>
        </div>
        <div className="metric-icon" style={{ background: 'var(--status-passed-bg)', color: 'var(--status-passed-text)' }}>
          <CheckCircle2 size={24} />
        </div>
      </div>

      <div className="glass-card metric-card">
        <div>
          <div className="metric-title">Self-Healing Recovery</div>
          <div className="metric-value">{(metrics.recovery_rate * 100).toFixed(0)}%</div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Perturbations auto-recovered
          </p>
        </div>
        <div className="metric-icon" style={{ background: 'var(--status-recovered-bg)', color: 'var(--status-recovered-text)' }}>
          <RefreshCw size={24} />
        </div>
      </div>

      <div className="glass-card metric-card">
        <div>
          <div className="metric-title">Clean Run Rate</div>
          <div className="metric-value">{(metrics.clean_run_rate * 100).toFixed(0)}%</div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Flawless zero-retry executions
          </p>
        </div>
        <div className="metric-icon">
          <Zap size={24} />
        </div>
      </div>

      <div className="glass-card metric-card">
        <div>
          <div className="metric-title">Safety Prevention</div>
          <div className="metric-value">{((1 - metrics.unsafe_action_rate) * 100).toFixed(0)}%</div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Unsafe actions prevented
          </p>
        </div>
        <div className="metric-icon" style={{ background: 'var(--status-failed-bg)', color: 'var(--status-failed-text)' }}>
          <ShieldAlert size={24} />
        </div>
      </div>
    </div>
  );
};
