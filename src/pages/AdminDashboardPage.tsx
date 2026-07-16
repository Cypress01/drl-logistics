 import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import {
  Truck,
  LogOut,
  Search,
  RefreshCw,
  Inbox,
  ChevronDown,
  Phone,
  Mail,
  Building2,
  MessageSquare,
  Calendar,
  Users,
  TrendingUp,
  Clock,
  X,
} from 'lucide-react';

interface Lead {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  service_type: string | null;
  message: string | null;
  created_at: string;
}

interface AdminDashboardPageProps {
  onLogout: () => void;
}

const SERVICE_FILTERS = [
  'All',
  'Final Mile & Same-Day Delivery',
  'Scheduled Route & Distribution',
  'Specialty & White-Glove Logistics',
  'Medical, Government & Secure Delivery',
  'Other / Not Sure',
];

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function isToday(dateStr: string) {
  const d = new Date(dateStr);
  const now = new Date();
  return d.toDateString() === now.toDateString();
}

function isThisWeek(dateStr: string) {
  const d = new Date(dateStr);
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  return d >= weekAgo;
}

export default function AdminDashboardPage({ onLogout }: AdminDashboardPageProps) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [serviceFilter, setServiceFilter] = useState('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchLeads = async (silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    setError('');
    try {
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setLeads(data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load leads.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const filtered = leads.filter((l) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q) ||
      (l.company ?? '').toLowerCase().includes(q);
    const matchesService =
      serviceFilter === 'All' || l.service_type === serviceFilter;
    return matchesSearch && matchesService;
  });

  const todayCount = leads.filter((l) => isToday(l.created_at)).length;
  const weekCount = leads.filter((l) => isThisWeek(l.created_at)).length;

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-ctx-deep via-ctx-navy to-ctx-mid overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-0 left-1/4 w-[700px] h-[400px] bg-ctx-blue rounded-full opacity-[0.07] blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-ctx-blue rounded-full opacity-[0.05] blur-[120px] pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-ctx-blue to-ctx-bright flex items-center justify-center shadow-[0_4px_20px_rgba(38,99,255,0.4)]">
              <Truck className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-white tracking-tight leading-none">
                DRL Admin
              </h1>
              <p className="text-white/40 text-xs font-medium mt-0.5">Lead Management Portal</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all text-sm font-semibold"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total Leads', value: leads.length, icon: Users, color: 'from-ctx-blue to-ctx-bright' },
            { label: "Today's Leads", value: todayCount, icon: Clock, color: 'from-emerald-500 to-teal-500' },
            { label: 'This Week', value: weekCount, icon: TrendingUp, color: 'from-violet-500 to-purple-500' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div
              key={label}
              className="relative bg-white/[0.05] border border-white/10 rounded-2xl p-5 overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${color} rounded-full opacity-10 blur-2xl -translate-y-4 translate-x-4`} />
              <div className={`inline-flex w-9 h-9 rounded-lg bg-gradient-to-br ${color} items-center justify-center mb-3`}>
                <Icon className="w-4 h-4 text-white" strokeWidth={2} />
              </div>
              <div className="text-3xl font-extrabold text-white mb-0.5">{value}</div>
              <div className="text-white/50 text-xs font-semibold uppercase tracking-wide">{label}</div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search by name, email, or company…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/[0.07] border border-white/10 text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-ctx-blue focus:border-transparent transition-all text-sm"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="relative">
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="h-11 pl-4 pr-9 rounded-xl bg-white/[0.07] border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-ctx-blue focus:border-transparent transition-all text-sm appearance-none cursor-pointer min-w-[200px]"
            >
              {SERVICE_FILTERS.map((s) => (
                <option key={s} value={s} className="bg-ctx-deep text-white">
                  {s}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
          </div>
          <button
            onClick={() => fetchLeads(true)}
            disabled={refreshing}
            className="h-11 px-4 rounded-xl bg-white/[0.07] border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-all flex items-center gap-2 text-sm font-medium disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 text-white/40">
            <RefreshCw className="w-8 h-8 animate-spin mb-4" />
            <p className="text-sm">Loading leads…</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-32">
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center max-w-md">
              {error}
            </div>
            <button
              onClick={() => fetchLeads()}
              className="mt-4 px-5 py-2 rounded-xl bg-ctx-blue text-white text-sm font-bold hover:bg-ctx-accent transition-all"
            >
              Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-white/40">
            <Inbox className="w-12 h-12 mb-4 opacity-40" />
            <p className="text-base font-semibold mb-1">
              {leads.length === 0 ? 'No leads yet' : 'No results found'}
            </p>
            <p className="text-sm text-white/30">
              {leads.length === 0
                ? 'Quote requests will appear here.'
                : 'Try adjusting your search or filter.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((lead) => {
              const isExpanded = expandedId === lead.id;
              return (
                <div
                  key={lead.id}
                  className="bg-white/[0.05] border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all"
                >
                  {/* Lead row */}
                  <button
                    className="w-full px-6 py-5 flex items-start sm:items-center justify-between gap-4 text-left"
                    onClick={() => setExpandedId(isExpanded ? null : lead.id)}
                  >
                    <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
                      {/* Avatar */}
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-ctx-blue/30 to-ctx-bright/20 border border-ctx-blue/20 flex items-center justify-center text-white font-bold text-sm">
                        {lead.name.charAt(0).toUpperCase()}
                      </div>
                      {/* Main info */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-0.5">
                          <span className="text-white font-semibold text-sm truncate">
                            {lead.name}
                          </span>
                          {lead.company && (
                            <span className="text-white/40 text-xs">· {lead.company}</span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-white/40">
                          <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            {lead.email}
                          </span>
                          {lead.phone && (
                            <span className="flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              {lead.phone}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    {/* Right side */}
                    <div className="flex-shrink-0 flex items-center gap-3">
                      {lead.service_type && (
                        <span className="hidden lg:inline-flex px-2.5 py-1 rounded-lg bg-ctx-blue/10 border border-ctx-blue/20 text-ctx-blue text-[11px] font-semibold max-w-[160px] truncate">
                          {lead.service_type}
                        </span>
                      )}
                      <div className="text-right">
                        <div className="text-white/30 text-xs flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {timeAgo(lead.created_at)}
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-white/30 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </div>
                  </button>

                  {/* Expanded details */}
                  {isExpanded && (
                    <div className="px-6 pb-6 border-t border-white/[0.06] pt-5 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <p className="text-white/40 text-[11px] font-semibold uppercase tracking-wider">
                            Full Name
                          </p>
                          <p className="text-white text-sm font-medium">{lead.name}</p>
                        </div>
                        {lead.company && (
                          <div className="space-y-1">
                            <p className="text-white/40 text-[11px] font-semibold uppercase tracking-wider flex items-center gap-1">
                              <Building2 className="w-3 h-3" /> Company
                            </p>
                            <p className="text-white text-sm font-medium">{lead.company}</p>
                          </div>
                        )}
                        <div className="space-y-1">
                          <p className="text-white/40 text-[11px] font-semibold uppercase tracking-wider flex items-center gap-1">
                            <Mail className="w-3 h-3" /> Email
                          </p>
                          <a
                            href={`mailto:${lead.email}`}
                            className="text-ctx-blue text-sm font-medium hover:underline"
                          >
                            {lead.email}
                          </a>
                        </div>
                        {lead.phone && (
                          <div className="space-y-1">
                            <p className="text-white/40 text-[11px] font-semibold uppercase tracking-wider flex items-center gap-1">
                              <Phone className="w-3 h-3" /> Phone
                            </p>
                            <a
                              href={`tel:${lead.phone}`}
                              className="text-ctx-blue text-sm font-medium hover:underline"
                            >
                              {lead.phone}
                            </a>
                          </div>
                        )}
                        {lead.service_type && (
                          <div className="space-y-1">
                            <p className="text-white/40 text-[11px] font-semibold uppercase tracking-wider">
                              Service Type
                            </p>
                            <p className="text-white text-sm font-medium">{lead.service_type}</p>
                          </div>
                        )}
                        <div className="space-y-1">
                          <p className="text-white/40 text-[11px] font-semibold uppercase tracking-wider flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> Submitted
                          </p>
                          <p className="text-white/70 text-sm">{formatDate(lead.created_at)}</p>
                        </div>
                      </div>

                      {lead.message && (
                        <div className="space-y-1.5">
                          <p className="text-white/40 text-[11px] font-semibold uppercase tracking-wider flex items-center gap-1">
                            <MessageSquare className="w-3 h-3" /> Message
                          </p>
                          <p className="text-white/70 text-sm leading-relaxed bg-white/[0.04] border border-white/[0.06] rounded-xl px-4 py-3">
                            {lead.message}
                          </p>
                        </div>
                      )}

                      {/* Quick actions */}
                      <div className="flex gap-3 pt-1">
                        <a
                          href={`mailto:${lead.email}`}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-ctx-blue text-white text-xs font-bold hover:bg-ctx-accent transition-all"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          Email Lead
                        </a>
                        {lead.phone && (
                          <a
                            href={`tel:${lead.phone}`}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.08] border border-white/10 text-white/70 text-xs font-bold hover:bg-white/[0.12] hover:text-white transition-all"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            Call Lead
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Footer */}
        {filtered.length > 0 && (
          <p className="text-center text-white/20 text-xs mt-8">
            Showing {filtered.length} of {leads.length} lead{leads.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>
    </div>
  );
}
