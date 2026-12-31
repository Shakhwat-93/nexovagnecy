'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Database,
  ExternalLink,
  FolderKanban,
  Inbox,
  Layers,
  ListChecks,
  Lock,
  LogOut,
  MessageSquareQuote,
  Package,
  Plus,
  RefreshCw,
  Save,
  Settings,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { CmsBackendMode, CmsDatabase, CmsTabName } from '@/lib/cms/types';
import NexovaLogo from '@/components/ui/NexovaLogo';

interface TabMeta {
  id: CmsTabName;
  label: string;
  description: string;
  icon: typeof Settings;
  fields: Array<{ key: string; label: string; type?: 'text' | 'textarea' | 'select'; options?: string[] }>;
}

const TAB_CONFIG: TabMeta[] = [
  {
    id: 'site_settings',
    label: 'Site & Hero Settings',
    description: 'Edit brand copy, hero headlines, showreel media URL, contact links, and SEO metadata.',
    icon: Settings,
    fields: [
      { key: 'key', label: 'Key' },
      { key: 'value', label: 'Value', type: 'textarea' },
      { key: 'group', label: 'Group' },
      { key: 'description', label: 'Notes' },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    description: 'Manage the 4 orbiting 3D service cards and their deliverables (separate items with |).',
    icon: Layers,
    fields: [
      { key: 'order', label: 'Order' },
      { key: 'badge', label: 'Badge (e.g. 01 · MOTION)' },
      { key: 'title', label: 'Service Title' },
      { key: 'tagline', label: 'Short Tagline' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'deliverables', label: 'Deliverables (separate with |)', type: 'textarea' },
      { key: 'active', label: 'Active', type: 'select', options: ['true', 'false'] },
    ],
  },
  {
    id: 'projects',
    label: 'Work / Portfolio',
    description: 'Replace placeholder projects with real Motion Video, Website, SaaS, and Digital work.',
    icon: FolderKanban,
    fields: [
      { key: 'order', label: 'Order' },
      { key: 'title', label: 'Project Title' },
      { key: 'category', label: 'Category', type: 'select', options: ['Motion Video', 'Website', 'SaaS', 'Digital'] },
      { key: 'summary', label: 'Summary', type: 'textarea' },
      { key: 'thumbnail_url', label: 'Thumbnail URL (/media/... or https://...)' },
      { key: 'video_url', label: 'Optional Video URL (MP4)' },
      { key: 'live_url', label: 'Optional Live URL' },
      { key: 'tags', label: 'Tags (separate with |)' },
      { key: 'is_placeholder', label: 'Placeholder Badge', type: 'select', options: ['true', 'false'] },
      { key: 'active', label: 'Active', type: 'select', options: ['true', 'false'] },
    ],
  },
  {
    id: 'process_steps',
    label: 'Process Steps',
    description: 'Edit the 4-step scroll timeline (Discover → Design → Build & Animate → Launch).',
    icon: ListChecks,
    fields: [
      { key: 'order', label: 'Order' },
      { key: 'step_number', label: 'Step Number (01–04)' },
      { key: 'title', label: 'Step Title' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'deliverable_note', label: 'Deliverable Tag' },
    ],
  },
  {
    id: 'why_nexova',
    label: 'Why Nexova (Bento)',
    description: 'Edit the frosted-glass bento grid cards showcasing studio strengths.',
    icon: Sparkles,
    fields: [
      { key: 'order', label: 'Order' },
      { key: 'accent_label', label: 'Eyebrow Label' },
      { key: 'title', label: 'Card Title' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'icon', label: 'Icon', type: 'select', options: ['Sparkles', 'Film', 'Globe', 'Zap', 'ShieldCheck', 'Layers'] },
      { key: 'span', label: 'Grid Span', type: 'select', options: ['normal', 'wide'] },
    ],
  },
  {
    id: 'packages',
    label: 'Packages & Pricing',
    description: 'Update placeholder prices, billing notes, and included checklists (separate with |).',
    icon: Package,
    fields: [
      { key: 'order', label: 'Order' },
      { key: 'name', label: 'Package Name' },
      { key: 'subtitle', label: 'Subtitle' },
      { key: 'price_placeholder', label: 'Price Display (e.g. $1,200 or Custom)' },
      { key: 'billing_note', label: 'Billing Note' },
      { key: 'features', label: 'Checklist Features (separate with |)', type: 'textarea' },
      { key: 'cta_label', label: 'CTA Button Label' },
      { key: 'highlighted', label: 'Highlight Card', type: 'select', options: ['false', 'true'] },
      { key: 'active', label: 'Active', type: 'select', options: ['true', 'false'] },
    ],
  },
  {
    id: 'testimonials',
    label: 'Testimonials',
    description: 'Replace placeholder slots with real client quotes. Toggle active=false to hide any slot.',
    icon: MessageSquareQuote,
    fields: [
      { key: 'order', label: 'Order' },
      { key: 'quote', label: 'Client Quote', type: 'textarea' },
      { key: 'author_name', label: 'Client Name' },
      { key: 'author_role', label: 'Role / Title' },
      { key: 'company', label: 'Company' },
      { key: 'is_placeholder', label: 'Placeholder Badge', type: 'select', options: ['true', 'false'] },
      { key: 'active', label: 'Active', type: 'select', options: ['true', 'false'] },
    ],
  },
  {
    id: 'inquiries',
    label: 'Inquiries Inbox',
    description: 'Leads submitted via the website Contact Form — automatically appended to Google Sheets.',
    icon: Inbox,
    fields: [
      { key: 'created_at', label: 'Submitted At' },
      { key: 'name', label: 'Client Name' },
      { key: 'email', label: 'Email' },
      { key: 'service', label: 'Service' },
      { key: 'budget', label: 'Budget' },
      { key: 'message', label: 'Project Message', type: 'textarea' },
      { key: 'status', label: 'Status', type: 'select', options: ['New', 'Contacted', 'Closed'] },
    ],
  },
];

export default function AdminDashboard() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<CmsTabName>('site_settings');
  const [cmsData, setCmsData] = useState<CmsDatabase | null>(null);
  const [mode, setMode] = useState<CmsBackendMode>('local-json');
  const [sheetId, setSheetId] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const fetchCms = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/content', { cache: 'no-store' });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) throw new Error('Failed to load CMS data');
      const json = await res.json();
      setCmsData(json.data);
      setMode(json.mode);
      setSheetId(json.sheetId);
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/admin/auth');
        const json = await res.json();
        setAuthenticated(Boolean(json.authenticated));
        if (json.authenticated) {
          await fetchCms();
        }
      } finally {
        setAuthChecked(true);
      }
    })();
  }, [fetchCms]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const json = await res.json();
        setAuthError(json.error || 'Invalid password');
        return;
      }
      setAuthenticated(true);
      setPassword('');
      await fetchCms();
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setCmsData(null);
  };

  const updateRowField = (tab: CmsTabName, rowIndex: number, key: string, value: string) => {
    setCmsData((prev) => {
      if (!prev) return prev;
      const list = [...(prev[tab] as unknown as Record<string, string>[])];
      list[rowIndex] = { ...list[rowIndex], [key]: value };
      return { ...prev, [tab]: list };
    });
  };

  const addNewRow = (tab: CmsTabName) => {
    const config = TAB_CONFIG.find((t) => t.id === tab);
    if (!config) return;
    setCmsData((prev) => {
      if (!prev) return prev;
      const list = [...(prev[tab] as unknown as Record<string, string>[])];
      const next: Record<string, string> = {
        id: `${tab.slice(0, 4)}-${Date.now().toString(36)}`,
      };
      config.fields.forEach((f) => {
        if (f.key === 'order') next[f.key] = String(list.length + 1);
        else if (f.key === 'active') next[f.key] = 'true';
        else if (f.key === 'is_placeholder') next[f.key] = 'false';
        else if (f.key === 'highlighted') next[f.key] = 'false';
        else if (f.key === 'span') next[f.key] = 'normal';
        else if (f.key === 'icon') next[f.key] = 'Sparkles';
        else if (f.key === 'category') next[f.key] = 'Website';
        else if (f.key === 'status') next[f.key] = 'New';
        else next[f.key] = '';
      });
      return { ...prev, [tab]: [...list, next] };
    });
  };

  const deleteRow = (tab: CmsTabName, rowIndex: number) => {
    setCmsData((prev) => {
      if (!prev) return prev;
      const list = [...(prev[tab] as unknown as Record<string, string>[])];
      list.splice(rowIndex, 1);
      return { ...prev, [tab]: list };
    });
  };

  const handleSaveTab = async () => {
    if (!cmsData) return;
    setSaving(true);
    try {
      const rows = cmsData[activeTab] as unknown as Record<string, string>[];
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tab: activeTab, rows }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Save failed');
      showToast(
        'success',
        `Saved "${activeTab}" & refreshed live site (${json.mode === 'local-json' ? 'Local JSON mirror' : 'Google Sheets synced'}).`
      );
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-base)]">
        <div className="glass-panel rounded-2xl px-8 py-6 text-sm font-medium text-[var(--color-text-muted)]">
          Checking studio session…
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-base)] studio-grid-bg px-4">
        <div className="glass-panel-strong w-full max-w-md rounded-3xl p-8 md:p-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-2xl btn-nova-primary flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-violet-hero)]">
                Nexova Studio CMS
              </p>
              <h1 className="font-display text-2xl font-bold text-[var(--color-text-main)]">
                Admin Sign In
              </h1>
            </div>
          </div>

          <p className="text-sm text-[var(--color-text-muted)] mb-6">
            Manage all website sections, portfolio projects, pricing, and client inquiries backed by Google Sheets.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-2"
              >
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter studio admin password"
                className="w-full rounded-xl bg-[var(--color-surface)] border border-[var(--color-glass-border-strong)] px-4 py-3 text-sm text-[var(--color-text-main)] focus:border-[var(--color-violet-hero)]"
              />
            </div>

            {authError ? (
              <p className="text-xs font-medium text-[var(--color-danger)] bg-[var(--color-danger-bg)] rounded-lg px-3 py-2">
                {authError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full btn-nova-primary rounded-xl py-3.5 text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? 'Signing in…' : 'Open Admin Dashboard'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[var(--color-glass-border)] flex items-center justify-between text-xs text-[var(--color-text-muted)]">
            <Link href="/" className="hover:text-[var(--color-violet-hero)] transition-colors">
              ← Back to Nexova Website
            </Link>
            <span>Google Sheets CMS</span>
          </div>
        </div>
      </div>
    );
  }

  const currentTabMeta = TAB_CONFIG.find((t) => t.id === activeTab)!;
  const currentRows = (cmsData?.[activeTab] ?? []) as unknown as Record<string, string>[];
  const sheetUrl = sheetId ? `https://docs.google.com/spreadsheets/d/${sheetId}/edit` : '';

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-main)] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-[var(--color-glass-border)] bg-[var(--color-surface)] p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <NexovaLogo size="sm" />
              <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)] font-semibold mt-1.5">
                Google Sheets CMS
              </p>
            </div>
            <Link
              href="/"
              className="text-xs font-semibold px-3 py-1.5 rounded-full btn-nova-glass flex items-center gap-1"
            >
              Live Site <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          {/* Connection Status */}
          <div className="rounded-2xl p-3.5 mb-6 bg-[var(--color-surface)] border border-[var(--color-glass-border)]">
            <div className="flex items-center gap-2 text-xs font-semibold mb-1">
              <Database className="w-3.5 h-3.5 text-[var(--color-violet-hero)]" />
              <span>
                {mode === 'local-json'
                  ? 'Local Mirror (Sheets Ready)'
                  : mode === 'apps-script'
                    ? 'Google Sheets Live (Apps Script)'
                    : 'Google Sheets Live (API v4)'}
              </span>
            </div>
            {sheetUrl ? (
              <a
                href={sheetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-[var(--color-violet-hero)] hover:underline inline-flex items-center gap-1"
              >
                Open Nexova Google Sheet <ExternalLink className="w-3 h-3" />
              </a>
            ) : null}
          </div>

          <nav className="space-y-1" aria-label="CMS Collections">
            {TAB_CONFIG.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const count = cmsData ? (cmsData[tab.id] as unknown[]).length : 0;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'btn-nova-primary text-white'
                      : 'text-[var(--color-text-main)] hover:bg-[var(--color-violet-subtle)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[var(--color-surface)] text-[var(--color-text-muted)]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 mt-6 border-t border-[var(--color-glass-border)] flex items-center justify-between">
          <button
            type="button"
            onClick={fetchCms}
            className="text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-violet-hero)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Reload
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="text-xs font-semibold text-[var(--color-danger)] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Editor */}
      <main className="flex-1 p-5 md:p-8 lg:p-10 max-w-6xl w-full mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-violet-hero)] mb-1">
              Sheet Tab · {activeTab}
            </p>
            <h1 className="font-display text-3xl font-bold text-[var(--color-text-main)]">
              {currentTabMeta.label}
            </h1>
            <p className="text-sm text-[var(--color-text-muted)] mt-1">
              {currentTabMeta.description}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {activeTab !== 'site_settings' && activeTab !== 'inquiries' ? (
              <button
                type="button"
                onClick={() => addNewRow(activeTab)}
                className="btn-nova-glass px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[var(--color-violet-hero)]" />
                Add Row
              </button>
            ) : null}
            <button
              type="button"
              onClick={handleSaveTab}
              disabled={saving || loading}
              className="btn-nova-primary px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving…' : 'Save & Publish'}
            </button>
          </div>
        </div>

        {toast ? (
          <div
            role="status"
            className={`mb-6 rounded-2xl px-4 py-3 text-sm font-medium flex items-center gap-2.5 ${
              toast.type === 'success'
                ? 'bg-[var(--color-success-bg)] text-[var(--color-success)]'
                : 'bg-[var(--color-danger-bg)] text-[var(--color-danger)]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {toast.text}
          </div>
        ) : null}

        {loading && !cmsData ? (
          <div className="glass-panel rounded-2xl p-12 text-center text-sm text-[var(--color-text-muted)]">
            Loading Google Sheet data…
          </div>
        ) : activeTab === 'site_settings' ? (
          <div className="glass-panel-strong rounded-3xl p-6 space-y-5">
            {currentRows.map((row, idx) => (
              <div
                key={row.key || idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 pb-5 border-b border-[var(--color-glass-border)] last:border-b-0 last:pb-0"
              >
                <div className="md:col-span-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-violet-deep)]">
                    {row.key}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{row.description}</p>
                </div>
                <div className="md:col-span-8">
                  {(row.value || '').length > 70 ? (
                    <textarea
                      rows={2}
                      value={row.value || ''}
                      onChange={(e) => updateRowField('site_settings', idx, 'value', e.target.value)}
                      className="w-full rounded-xl bg-[var(--color-surface)] border border-[var(--color-glass-border-strong)] px-3.5 py-2.5 text-sm text-[var(--color-text-main)]"
                    />
                  ) : (
                    <input
                      type="text"
                      value={row.value || ''}
                      onChange={(e) => updateRowField('site_settings', idx, 'value', e.target.value)}
                      className="w-full rounded-xl bg-[var(--color-surface)] border border-[var(--color-glass-border-strong)] px-3.5 py-2.5 text-sm text-[var(--color-text-main)]"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : currentRows.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center">
            <p className="text-sm text-[var(--color-text-muted)]">
              No records in <strong>{activeTab}</strong> yet.
              {activeTab === 'inquiries'
                ? ' New submissions from the website Contact Form will appear here automatically.'
                : ' Click "Add Row" above to create one.'}
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {currentRows.map((row, idx) => (
              <div
                key={row.id || idx}
                className="glass-panel-strong rounded-3xl p-6 relative"
              >
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--color-glass-border)]">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-violet-hero)]">
                    #{idx + 1} · {row.title || row.name || row.author_name || row.id || 'Item'}
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteRow(activeTab, idx)}
                    className="text-xs font-semibold text-[var(--color-danger)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentTabMeta.fields.map((field) => (
                    <div
                      key={field.key}
                      className={field.type === 'textarea' ? 'md:col-span-2' : ''}
                    >
                      <label className="block text-xs font-semibold text-[var(--color-text-muted)] mb-1.5">
                        {field.label}
                      </label>
                      {field.type === 'textarea' ? (
                        <textarea
                          rows={2}
                          value={row[field.key] || ''}
                          onChange={(e) => updateRowField(activeTab, idx, field.key, e.target.value)}
                          className="w-full rounded-xl bg-[var(--color-surface)] border border-[var(--color-glass-border-strong)] px-3.5 py-2 text-sm text-[var(--color-text-main)]"
                        />
                      ) : field.type === 'select' ? (
                        <select
                          value={row[field.key] || field.options?.[0] || ''}
                          onChange={(e) => updateRowField(activeTab, idx, field.key, e.target.value)}
                          className="w-full rounded-xl bg-[var(--color-surface)] border border-[var(--color-glass-border-strong)] px-3.5 py-2 text-sm text-[var(--color-text-main)]"
                        >
                          {field.options?.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          value={row[field.key] || ''}
                          onChange={(e) => updateRowField(activeTab, idx, field.key, e.target.value)}
                          className="w-full rounded-xl bg-[var(--color-surface)] border border-[var(--color-glass-border-strong)] px-3.5 py-2 text-sm text-[var(--color-text-main)]"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
