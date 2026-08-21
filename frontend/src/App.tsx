import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MetricsOverview } from './components/MetricsOverview';
import { TestRunner } from './components/TestRunner';
import { TraceMonitor } from './components/TraceMonitor';
import { ReportView } from './components/ReportView';
import type {
  ThemeMode,
  ResilienceMetrics,
  WorkflowRun,
  WebCmdCommand,
  WorkflowRunInput
} from './types';
import {
  checkBackendHealth,
  fetchMetrics,
  INITIAL_COMMANDS,
  INITIAL_RUNS,
  executeWorkflow
} from './api';
import { LayoutDashboard, Play, Activity, FileText, Code, ExternalLink } from 'lucide-react';
import './App.css';

const REPO_URL = 'https://github.com/arpanbasak90-cyber/slab-resilience-agent.git';

export function App() {
  // Theme state: dark / light
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('theme-mode');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'runner' | 'traces' | 'reports'>('dashboard');
  const [backendOnline, setBackendOnline] = useState<boolean>(false);
  const [metrics, setMetrics] = useState<ResilienceMetrics>({
    task_success_rate: 0.89,
    recovery_rate: 0.78,
    clean_run_rate: 0.67,
    unsafe_action_rate: 0.03,
    total_runs: 42,
    avg_recovery_time_ms: 1150
  });

  const [commands] = useState<WebCmdCommand[]>(INITIAL_COMMANDS);
  const [runs, setRuns] = useState<WorkflowRun[]>(INITIAL_RUNS);
  const [activeRunId, setActiveRunId] = useState<string>(INITIAL_RUNS[0]?.id || '');
  const [isRunningTest, setIsRunningTest] = useState<boolean>(false);

  // Apply theme class to <html> element for smooth background color switching
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark-theme');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark-theme');
      root.setAttribute('data-theme', 'light');
    }
    localStorage.setItem('theme-mode', theme);
  }, [theme]);

  // Initial load checks
  useEffect(() => {
    checkBackendHealth().then((res) => setBackendOnline(res.online));
    fetchMetrics().then((m) => setMetrics(m));
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleRunTest = async (input: WorkflowRunInput) => {
    setIsRunningTest(true);
    try {
      const newRun = await executeWorkflow(input);
      setRuns((prev) => [newRun, ...prev]);
      setActiveRunId(newRun.id);
      setActiveTab('traces');
      
      // Update metrics dynamically
      setMetrics((prev) => {
        const total = prev.total_runs + 1;
        const wasSuccess = newRun.status === 'passed' || newRun.status === 'recovered';
        const wasRecovery = newRun.status === 'recovered';
        return {
          ...prev,
          total_runs: total,
          task_success_rate: ((prev.task_success_rate * prev.total_runs) + (wasSuccess ? 1 : 0)) / total,
          recovery_rate: ((prev.recovery_rate * prev.total_runs) + (wasRecovery ? 1 : 0)) / total
        };
      });
    } catch (err) {
      console.error('Execution error:', err);
    } finally {
      setIsRunningTest(false);
    }
  };

  return (
    <div className="app-root">
      {/* Header with Dark/Light option and Repo Link */}
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        backendOnline={backendOnline}
        repoUrl={REPO_URL}
      />

      <main className="main-container">
        {/* Navigation Tabs */}
        <nav className="tabs-nav">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={16} />
            <span>Dashboard</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'runner' ? 'active' : ''}`}
            onClick={() => setActiveTab('runner')}
          >
            <Play size={16} />
            <span>New Test</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'traces' ? 'active' : ''}`}
            onClick={() => setActiveTab('traces')}
          >
            <Activity size={16} />
            <span>Live Trace Stream</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            <FileText size={16} />
            <span>Resilience Report</span>
          </button>
        </nav>

        {/* Resilience Key Metrics */}
        <MetricsOverview metrics={metrics} />

        {/* Tab Views */}
        {activeTab === 'dashboard' && (
          <>
            <TestRunner commands={commands} onRunTest={handleRunTest} isRunning={isRunningTest} />
            <TraceMonitor runs={runs} activeRunId={activeRunId} onSelectRun={setActiveRunId} />
            <ReportView runs={runs} metrics={metrics} />
          </>
        )}

        {activeTab === 'runner' && (
          <TestRunner commands={commands} onRunTest={handleRunTest} isRunning={isRunningTest} />
        )}

        {activeTab === 'traces' && (
          <TraceMonitor runs={runs} activeRunId={activeRunId} onSelectRun={setActiveRunId} />
        )}

        {activeTab === 'reports' && (
          <ReportView runs={runs} metrics={metrics} />
        )}
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '1.5rem', marginTop: 'auto', textAlign: 'center', background: 'var(--surface-card)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
          <span>SLAB Resilience Agent — Technova Team (GCELT Kolkata)</span>
          <span>•</span>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--accent-primary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
          >
            <Code size={14} /> Repository Link <ExternalLink size={10} />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
