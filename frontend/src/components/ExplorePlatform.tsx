import React, { useState, useMemo } from 'react';
import { useAuthStore } from '../stores/authStore';
import { ALL_DASHBOARDS_CATALOG } from '../data/governanceData';
import { PageHeader } from './common';
import {
  Compass,
  Search,
  Grid,
  List,
  ArrowRight,
  Terminal,
  LayoutDashboard,
  CheckCircle2,
  Calendar,
  Building2,
  Layers,
  MapPin,
  Share2,
  IndianRupee,
  TrendingUp,
  ShieldAlert,
  Briefcase,
  Award,
  Hammer,
  HeartHandshake,
  Shield,
  Users,
  MessagesSquare,
  BookOpen,
  RefreshCw,
  Lock,
  Scale,
  FileCheck2,
  Activity,
  FileText
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Sparkles: FileText,
  FileCheck2,
  Bot: Terminal,
  Calendar,
  CheckCircle2,
  Building2,
  Layers,
  MapPin,
  Share2,
  IndianRupee,
  TrendingUp,
  ShieldAlert,
  Briefcase,
  Award,
  Hammer,
  HeartHandshake,
  Shield,
  Users,
  MessagesSquare,
  BookOpen,
  RefreshCw,
  Lock,
  Scale,
  Activity,
  FileText
};

export const ExplorePlatform: React.FC = () => {
  const { language, setCurrentRoute } = useAuthStore();
  const isTa = language === 'ta';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('All users');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const ROLE_FILTERS = [
    'All users',
    'Chief Minister',
    'Minister',
    'Principal Secretary',
    'District Collector',
    'Police',
    'Finance',
    'Department Officer',
    'Citizen'
  ];

  const CATEGORIES = [
    'ALL',
    'EXECUTIVE OFFICE',
    'GOVERNMENT INTELLIGENCE',
    'PERFORMANCE & FINANCE',
    'DELIVERY MONITORING',
    'PEOPLE & COLLABORATION',
    'INTELLIGENCE & KNOWLEDGE',
    'ADMINISTRATION'
  ];

  const filteredItems = useMemo(() => {
    return ALL_DASHBOARDS_CATALOG.filter((item) => {
      if (
        selectedRole !== 'All users' &&
        !item.roles.includes(selectedRole as any) &&
        !item.roles.includes('All users')
      ) {
        return false;
      }
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle =
          item.titleEn.toLowerCase().includes(q) || item.titleTa.toLowerCase().includes(q);
        const matchDesc =
          item.descriptionEn.toLowerCase().includes(q) ||
          item.descriptionTa.toLowerCase().includes(q);
        const matchAi = item.aiCapabilityEn.toLowerCase().includes(q);
        return matchTitle || matchDesc || matchAi;
      }
      return true;
    });
  }, [searchQuery, selectedRole, selectedCategory]);

  return (
    <div className="space-y-6 pb-12">
      <PageHeader
        badgeText={isTa ? 'முழுமையான தளம் அட்டவணை' : 'Secretariat Module Index'}
        title={isTa ? 'அனைத்து டாஷ்போர்டுகள் & அரசு தொகுதிகள்' : 'Platform Directory & Governance Modules'}
        subtitle={
          isTa
            ? 'தலைமை நிர்வாகப் பக்கங்கள், துறைகள், நிதி தணிக்கை மற்றும் மக்கள் சேவை தொகுதிகள்.'
            : 'Structured index of all executive desks, departmental ledgers, fiscal oversight tools, and citizen delivery monitors.'
        }
        icon={Compass}
        actions={
          <div className="flex items-center border border-[#DDD7C8] rounded bg-[#FFFDF9] divide-x divide-[#DDD7C8] text-xs">
            <div className="px-3.5 py-2">
              <div className="text-[10px] uppercase tracking-wider text-[#666E77]">Total</div>
              <div className="font-mono font-semibold text-[#17191C]">{ALL_DASHBOARDS_CATALOG.length}</div>
            </div>
            <div className="px-3.5 py-2">
              <div className="text-[10px] uppercase tracking-wider text-[#666E77]">Showing</div>
              <div className="font-mono font-semibold text-[#184E3B]">{filteredItems.length}</div>
            </div>
          </div>
        }
      />

      {/* Filter Toolbar */}
      <div className="bg-[#FFFDF9] border border-[#DDD7C8] rounded p-4 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative w-full md:w-96">
            <Search className="w-3.5 h-3.5 text-[#666E77] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isTa ? 'தொகுதிகளைத் தேடு...' : 'Search modules, domains, capabilities...'}
              className="w-full pl-8 pr-3 py-1.5 rounded bg-[#F6F4EE] border border-[#D8D1C2] text-xs text-[#17191C] placeholder-[#666E77] focus:outline-none focus:bg-[#FFFDF9] focus:border-[#132620]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              aria-label="Filter by role"
              className="bg-[#F6F4EE] border border-[#D8D1C2] rounded px-2.5 py-1.5 text-xs text-[#17191C]"
            >
              {ROLE_FILTERS.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>

            <div className="flex items-center rounded bg-[#EFECE3] border border-[#D8D1C2] p-0.5">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-sm cursor-pointer ${
                  viewMode === 'grid' ? 'bg-[#FFFDF9] text-[#17191C]' : 'text-[#666E77]'
                }`}
                title="Grid view"
              >
                <Grid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-sm cursor-pointer ${
                  viewMode === 'list' ? 'bg-[#FFFDF9] text-[#17191C]' : 'text-[#666E77]'
                }`}
                title="List view"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex overflow-x-auto no-scrollbar gap-1 pt-2 border-t border-[#EAE4D7]">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded-sm text-[11px] font-medium shrink-0 cursor-pointer transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#132620] text-[#FFFDF9]'
                  : 'text-[#4A5159] hover:text-[#17191C] hover:bg-[#EFECE3]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Catalogue Items */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => {
            const Icon = ICON_MAP[item.iconName] || LayoutDashboard;
            return (
              <div
                key={item.id}
                className="bg-[#FFFDF9] border border-[#DDD7C8] hover:border-[#B9B09C] rounded p-5 flex flex-col justify-between transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#A66E1A] font-semibold">
                      {item.category}
                    </span>
                    <Icon className="w-4 h-4 text-[#4A5159]" />
                  </div>

                  <div>
                    <h3 className="font-editorial text-base font-semibold text-[#17191C]">
                      {isTa ? item.titleTa : item.titleEn}
                    </h3>
                    <p className="text-xs text-[#4A5159] mt-1 leading-relaxed">
                      {isTa ? item.descriptionTa : item.descriptionEn}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.kpis.slice(0, 3).map((kpi, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-sm bg-[#F6F4EE] border border-[#EAE4D7] text-[10px] font-mono text-[#4A5159]"
                      >
                        {kpi}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3.5 mt-4 border-t border-[#EAE4D7] flex items-center justify-between">
                  <span className="text-[11px] text-[#666E77] truncate max-w-[180px]">
                    {item.roles.slice(0, 2).join(', ')}
                  </span>
                  <button
                    onClick={() => setCurrentRoute(item.route)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#132620] hover:text-[#A66E1A] transition-colors cursor-pointer"
                  >
                    <span>{isTa ? 'திற' : 'Open'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-[#FFFDF9] border border-[#DDD7C8] rounded divide-y divide-[#EAE4D7]">
          {filteredItems.map((item) => {
            const Icon = ICON_MAP[item.iconName] || LayoutDashboard;
            return (
              <div
                key={item.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAF7F0] transition-colors"
              >
                <div className="flex items-start gap-3">
                  <Icon className="w-4 h-4 text-[#A66E1A] mt-0.5 shrink-0" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-editorial text-sm font-semibold text-[#17191C]">
                        {isTa ? item.titleTa : item.titleEn}
                      </h3>
                      <span className="text-[10px] font-mono uppercase text-[#666E77]">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#4A5159] mt-0.5">
                      {isTa ? item.descriptionTa : item.descriptionEn}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setCurrentRoute(item.route)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#132620] hover:bg-[#1B362D] text-[#FFFDF9] text-xs font-medium shrink-0 cursor-pointer"
                >
                  <span>{isTa ? 'திற' : 'Open Module'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
