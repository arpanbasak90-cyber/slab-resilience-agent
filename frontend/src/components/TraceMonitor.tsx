import React, { useState } from 'react';
import { Activity, CheckCircle, AlertTriangle, RefreshCw, XCircle, Search } from 'lucide-react';
import type { WorkflowRun } from '../types';

interface TraceMonitorProps {
  runs: WorkflowRun[];
  activeRunId?: string;
  onSelectRun: (id: string) => void;
}

export const TraceMonitor: React.FC<TraceMonitorProps> = ({ runs, activeRunId, onSelectRun }) => {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const activeRun = runs.find((r) => r.id === activeRunId) || runs[0];

  if (!activeRun) {
    return (
      <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        No workflow execution runs logged yet. Launch a test above!
      </div>
    );
  }

  const filteredSteps = activeRun.steps.filter((step) => {
    const matchesStatus = statusFilter === 'all' || step.status === statusFilter;
    const matchesSearch =
      step.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      step.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (step.selector && step.selector.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'passed':
        return (
          <span className="badge badge-online">
            <CheckCircle size={12} /> PASSED
          </span>
        );
      case 'recovered':
        return (
          <span className="badge badge-offline" style={{ background: 'var(--status-recovered-bg)', color: 'var(--status-recovered-text)' }}>
            <RefreshCw size={12} /> RECOVERED
          </span>
        );
      case 'recovering':
        return (
          <span className="badge" style={{ background: 'var(--accent-light)', color: 'var(--accent-primary)' }}>
            <RefreshCw size={12} className="spin" /> HEALING
          </span>
        );
      case 'perturbed':
        return (
          <span className="badge" style={{ background: 'var(--status-perturbed-bg)', color: 'var(--status-perturbed-text)' }}>
            <AlertTriangle size={12} /> PERTURBED
          </span>
        );
      case 'failed':
        return (
          <span className="badge" style={{ background: 'var(--status-failed-bg)', color: 'var(--status-failed-text)' }}>
            <XCircle size={12} /> FAILED
          </span>
        );
      default:
        return <span className="badge">{status}</span>;
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
      {/* Runs History Sidebar */}
      <div className="glass-card" style={{ padding: '1.25rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={16} color="var(--accent-primary)" />
          Execution Runs ({runs.length})
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '440px', overflowY: 'auto' }}>
          {runs.map((r) => (
            <div
              key={r.id}
              onClick={() => onSelectRun(r.id)}
              style={{
                padding: '0.75rem',
                borderRadius: '8px',
                border: '1px solid',
                borderColor: r.id === activeRun.id ? 'var(--accent-primary)' : 'var(--border-color)',
                background: r.id === activeRun.id ? 'var(--accent-light)' : 'var(--surface-card)',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{r.id}</span>
                {getStatusBadge(r.status)}
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {r.command}
              </p>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem', display: 'flex', justifyContent: 'space-between' }}>
                <span>{r.timestamp}</span>
                <span>{r.durationMs}ms</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Step Trace Viewer */}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Step Trace Stream — {activeRun.id}</h2>
              {getStatusBadge(activeRun.status)}
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Target: {activeRun.site}</p>
          </div>

          {/* Search & Filter bar */}
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                className="input-field"
                style={{ paddingLeft: '2rem', padding: '0.35rem 0.75rem 0.35rem 2rem', fontSize: '0.8rem' }}
                placeholder="Search steps..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="select-field"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', width: 'auto' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="passed">Passed</option>
              <option value="perturbed">Perturbed</option>
              <option value="recovering">Healing</option>
              <option value="recovered">Recovered</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>

        {/* Applied Perturbation Pills */}
        {activeRun.perturbationApplied && activeRun.perturbationApplied.length > 0 && (
          <div style={{ background: 'var(--status-perturbed-bg)', border: '1px solid var(--status-perturbed-border)', padding: '0.6rem 1rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.8rem' }}>
            <strong style={{ color: 'var(--status-perturbed-text)' }}>Synthetic Perturbations Injected:</strong>{' '}
            {activeRun.perturbationApplied.join(', ')}
            {activeRun.recoveryStrategy && (
              <div style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                💡 <strong>Recovery Strategy:</strong> {activeRun.recoveryStrategy}
              </div>
            )}
          </div>
        )}

        {/* Step Items Timeline Stream */}
        <div className="trace-log-container">
          {filteredSteps.map((step) => (
            <div key={step.id} className="trace-item">
              <span style={{ color: 'var(--text-muted)', width: '30px', fontSize: '0.75rem', fontWeight: 600 }}>
                #{step.stepNumber}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.85rem' }}>
                    {step.action}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{step.durationMs}ms</span>
                    {getStatusBadge(step.status)}
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{step.message}</p>
                {step.selector && (
                  <code style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>
                    Selector: {step.selector}
                  </code>
                )}
              </div>
            </div>
          ))}
          {filteredSteps.length === 0 && (
            <div style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              No trace steps match current filter criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
