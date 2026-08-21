import React from 'react';
import { Shield, Sun, Moon, ExternalLink, Activity, Code } from 'lucide-react';
import type { ThemeMode } from '../types';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  backendOnline: boolean;
  repoUrl: string;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  backendOnline,
  repoUrl
}) => {
  return (
    <header className="header-bar">
      <div className="logo-group">
        <div className="logo-icon">
          <Shield size={24} />
        </div>
        <div className="title-text">
          <h1>SLAB Resilience Agent</h1>
          <p>Browser QA & Self-Healing Automation Tester</p>
        </div>
      </div>

      <div className="header-right">
        {/* Backend Health Badge */}
        <div className={`badge ${backendOnline ? 'badge-online' : 'badge-offline'}`}>
          <Activity size={14} />
          {backendOnline ? 'Backend Online' : 'Backend Standby (Simulated)'}
        </div>

        {/* GitHub Repo Link Badge */}
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="repo-link"
          title="Target GitHub Repository"
        >
          <Code size={16} />
          <span>arpanbasak90-cyber/slab-resilience-agent</span>
          <ExternalLink size={12} />
        </a>

        {/* Theme Switcher */}
        <div className="theme-switch" onClick={onToggleTheme} role="button" tabIndex={0}>
          <button
            type="button"
            className={`theme-switch-btn ${theme === 'light' ? 'active' : ''}`}
            onClick={(e) => { e.stopPropagation(); if (theme !== 'light') onToggleTheme(); }}
          >
            <Sun size={14} />
            <span>Light</span>
          </button>
          <button
            type="button"
            className={`theme-switch-btn ${theme === 'dark' ? 'active' : ''}`}
            onClick={(e) => { e.stopPropagation(); if (theme !== 'dark') onToggleTheme(); }}
          >
            <Moon size={14} />
            <span>Dark</span>
          </button>
        </div>
      </div>
    </header>
  );
};
