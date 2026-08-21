import React, { useState } from 'react';
import { Play, Bug, Sliders, Globe, Terminal } from 'lucide-react';
import type { WebCmdCommand, WorkflowRunInput } from '../types';

interface TestRunnerProps {
  commands: WebCmdCommand[];
  onRunTest: (input: WorkflowRunInput) => void;
  isRunning: boolean;
}

export const TestRunner: React.FC<TestRunnerProps> = ({ commands, onRunTest, isRunning }) => {
  const [site, setSite] = useState('https://slab-demo-store.vercel.app');
  const [selectedCommandId, setSelectedCommandId] = useState(commands[0]?.id || 'search-store-item');
  const [query, setQuery] = useState('Wireless Noise-Canceling Headphones');
  const [maxPrice, setMaxPrice] = useState(200);

  // Fault Perturbation injection toggles
  const [injectDomAlteration, setInjectDomAlteration] = useState(true);
  const [injectLatency, setInjectLatency] = useState(false);
  const [injectClickIntercept, setInjectClickIntercept] = useState(false);
  const [latencyMs, setLatencyMs] = useState(1200);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const commandObj = commands.find((c) => c.id === selectedCommandId);
    onRunTest({
      site,
      command: commandObj ? commandObj.name : selectedCommandId,
      query,
      maximum_price: maxPrice,
      perturbations: {
        injectDomAlteration,
        injectLatency,
        injectClickIntercept,
        injectSelectorChange: injectDomAlteration,
        latencyMs
      }
    });
  };

  return (
    <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <Terminal size={20} color="var(--accent-primary)" />
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Resilience Test Launcher</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
          {/* Target Website */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              Target Website URL
            </label>
            <div style={{ position: 'relative' }}>
              <Globe size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="url"
                className="input-field"
                style={{ paddingLeft: '2.5rem' }}
                value={site}
                onChange={(e) => setSite(e.target.value)}
                placeholder="https://example.com"
                required
              />
            </div>
            <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                className="tab-btn"
                style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}
                onClick={() => setSite('https://slab-demo-store.vercel.app')}
              >
                Demo Store Preset
              </button>
              <button
                type="button"
                className="tab-btn"
                style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}
                onClick={() => setSite('https://slab-demo-store.vercel.app/login')}
              >
                Login Preset
              </button>
            </div>
          </div>

          {/* WebCmd Command Selection */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              Browser Automation Workflow (webcmd)
            </label>
            <select
              className="select-field"
              value={selectedCommandId}
              onChange={(e) => setSelectedCommandId(e.target.value)}
            >
              {commands.map((cmd) => (
                <option key={cmd.id} value={cmd.id}>
                  [{cmd.category}] {cmd.name}
                </option>
              ))}
            </select>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
              {commands.find((c) => c.id === selectedCommandId)?.description}
            </p>
          </div>
        </div>

        {/* Dynamic Query Inputs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              Search Query Parameter
            </label>
            <input
              type="text"
              className="input-field"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              Max Price Limit ($)
            </label>
            <input
              type="number"
              className="input-field"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Fault Injection Panel */}
        <div style={{ background: 'var(--surface-subtle)', borderRadius: '12px', padding: '1.25rem', border: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <Bug size={16} color="var(--status-perturbed-text)" />
            <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>Fault & Perturbation Injector</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>Simulate real-world website breakage</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={injectDomAlteration}
                onChange={(e) => setInjectDomAlteration(e.target.checked)}
              />
              <span>DOM ID & Selector Shift</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={injectLatency}
                onChange={(e) => setInjectLatency(e.target.checked)}
              />
              <span>Network / Element Delay Spike</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={injectClickIntercept}
                onChange={(e) => setInjectClickIntercept(e.target.checked)}
              />
              <span>Modal / Click Intercept</span>
            </label>
          </div>

          {injectLatency && (
            <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Sliders size={14} color="var(--text-muted)" />
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Injected Latency: {latencyMs}ms</span>
              <input
                type="range"
                min="500"
                max="5000"
                step="250"
                value={latencyMs}
                onChange={(e) => setLatencyMs(Number(e.target.value))}
                style={{ flex: 1 }}
              />
            </div>
          )}
        </div>

        {/* Action Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn-primary" disabled={isRunning}>
            <Play size={16} />
            <span>{isRunning ? 'Executing Resilience Test...' : 'Run Resilience Test'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
