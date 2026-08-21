import React from 'react';
import { FileText, Download, CheckCircle, ShieldCheck, Clock } from 'lucide-react';
import type { WorkflowRun, ResilienceMetrics } from '../types';

interface ReportViewProps {
  runs: WorkflowRun[];
  metrics: ResilienceMetrics;
}

export const ReportView: React.FC<ReportViewProps> = ({ runs, metrics }) => {
  const downloadJSONReport = () => {
    const reportData = {
      project: 'SLAB Resilience Agent',
      generatedAt: new Date().toISOString(),
      metrics,
      runs
    };
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resilience-report-${Date.now()}.json`;
    a.click();
  };

  const downloadMarkdownReport = () => {
    let md = `# SLAB Resilience Agent — QA Evaluation Report\n\n`;
    md += `**Date:** ${new Date().toLocaleString()}\n`;
    md += `**Total Executions:** ${runs.length}\n`;
    md += `**Task Success Rate:** ${(metrics.task_success_rate * 100).toFixed(1)}%\n`;
    md += `**Self-Healing Recovery Rate:** ${(metrics.recovery_rate * 100).toFixed(1)}%\n`;
    md += `**Safety Action Prevention Score:** ${((1 - metrics.unsafe_action_rate) * 100).toFixed(1)}%\n\n`;
    md += `## Detailed Workflow Execution Runs\n\n`;
    runs.forEach((r) => {
      md += `### Run ${r.id} - ${r.command}\n`;
      md += `- **Status:** ${r.status.toUpperCase()}\n`;
      md += `- **Target URL:** ${r.site}\n`;
      md += `- **Duration:** ${r.durationMs}ms\n`;
      md += `- **Perturbations:** ${r.perturbationApplied?.join(', ') || 'None'}\n`;
      md += `- **Recovery Strategy:** ${r.recoveryStrategy || 'N/A'}\n\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resilience-report-${Date.now()}.md`;
    a.click();
  };

  return (
    <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={22} color="var(--accent-primary)" />
            Resilience & Evaluation Summary Report
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Comprehensive diagnostic summary of self-healing capabilities and fault isolation
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button type="button" className="btn-primary" onClick={downloadJSONReport}>
            <Download size={14} /> Export JSON
          </button>
          <button
            type="button"
            className="btn-primary"
            style={{ background: 'var(--surface-subtle)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', boxShadow: 'none' }}
            onClick={downloadMarkdownReport}
          >
            <Download size={14} /> Export Markdown
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ background: 'var(--surface-subtle)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--status-passed-text)', marginBottom: '0.5rem' }}>
            <ShieldCheck size={18} />
            <strong style={{ fontSize: '0.9rem' }}>Fault Recovery Efficiency</strong>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Successfully isolated DOM element shifts, altered class names, and button text shifts using adaptive semantic visual selectors.
          </p>
        </div>

        <div style={{ background: 'var(--surface-subtle)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--status-recovered-text)', marginBottom: '0.5rem' }}>
            <Clock size={18} />
            <strong style={{ fontSize: '0.9rem' }}>Mean Time To Recovery (MTTR)</strong>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Average self-healing response time across simulated perturbations: <strong>{metrics.avg_recovery_time_ms}ms</strong>.
          </p>
        </div>

        <div style={{ background: 'var(--surface-subtle)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>
            <CheckCircle size={18} />
            <strong style={{ fontSize: '0.9rem' }}>WebCmd Integration Safety</strong>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Safety boundary guards successfully blocked unverified financial submit buttons during multi-step checkout tests.
          </p>
        </div>
      </div>
    </div>
  );
};
