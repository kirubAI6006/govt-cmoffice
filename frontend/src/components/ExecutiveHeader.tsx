import React, { useState, useEffect, useRef } from 'react';
import { useAuthStore } from '../stores/authStore';
import { UserRole } from '../types';
import {
  Bell,
  Search,
  ChevronDown,
  ChevronRight,
  Check,
  Menu,
  AlertTriangle,
  ArrowRight,
  Globe
} from 'lucide-react';
import { GOVERNANCE_ISSUES_MASTER } from '../data/governanceData';

interface ExecutiveHeaderProps {
  onToggleMobileMenu: () => void;
  onOpenCopilot: (query?: string) => void;
}

const ROUTE_META: Record<string, { sectionEn: string; titleEn: string; sectionTa: string; titleTa: string }> = {
  '': { sectionEn: 'Executive Office', titleEn: 'CM Dispatch Desk', sectionTa: 'தலைமை அலுவலகம்', titleTa: 'முதல்வர் கட்டளை மையம்' },
  'cm-command': { sectionEn: 'Executive Office', titleEn: 'CM Dispatch Desk', sectionTa: 'தலைமை அலுவலகம்', titleTa: 'முதல்வர் கட்டளை மையம்' },
  'todays-briefing': { sectionEn: 'Executive Office', titleEn: 'Morning Gazette', sectionTa: 'தலைமை அலுவலகம்', titleTa: 'இன்றைய சுருக்கம்' },
  'my-decisions': { sectionEn: 'Executive Office', titleEn: 'My Decisions', sectionTa: 'தலைமை அலுவலகம்', titleTa: 'எனது முடிவுகள்' },
  'action-tracker': { sectionEn: 'Executive Office', titleEn: 'Action Directives', sectionTa: 'தலைமை அலுவலகம்', titleTa: 'செயல்பாட்டு கண்காணிப்பு' },
  'task-assignments': { sectionEn: 'People', titleEn: 'Task Assignments', sectionTa: 'நிர்வாகம்', titleTa: 'பணி ஒதுக்கீடுகள்' },
  calendar: { sectionEn: 'Executive Office', titleEn: 'Meetings & Calendar', sectionTa: 'தலைமை அலுவலகம்', titleTa: 'கூட்டங்கள் & நாள்காட்டி' },
  'review-meetings': { sectionEn: 'People', titleEn: 'Review Meetings', sectionTa: 'நிர்வாகம்', titleTa: 'ஆய்வுக் கூட்டங்கள்' },
  ministries: { sectionEn: 'Government', titleEn: 'Ministries', sectionTa: 'அரசு', titleTa: 'அமைச்சரவை' },
  departments: { sectionEn: 'Government', titleEn: 'Departments', sectionTa: 'அரசு', titleTa: 'அரசுத் துறைகள்' },
  'sub-departments': { sectionEn: 'Government', titleEn: 'Sub-Departments', sectionTa: 'அரசு', titleTa: 'துணைத் துறைகள்' },
  districts: { sectionEn: 'Government', titleEn: 'Districts', sectionTa: 'அரசு', titleTa: 'மாவட்டங்கள்' },
  taluks: { sectionEn: 'Government', titleEn: 'Taluks & Blocks', sectionTa: 'அரசு', titleTa: 'வட்டங்கள்' },
  constituencies: { sectionEn: 'Government', titleEn: 'Constituencies', sectionTa: 'அரசு', titleTa: 'தொகுதிகள்' },
  hierarchy: { sectionEn: 'Government', titleEn: 'Hierarchy', sectionTa: 'அரசு', titleTa: 'அரசு படிநிலை' },
  directory: { sectionEn: 'People', titleEn: 'Government Directory', sectionTa: 'மக்கள்', titleTa: 'அரசு அடைவு' },
  'ministers-mlas': { sectionEn: 'People', titleEn: 'Ministers & MLAs', sectionTa: 'மக்கள்', titleTa: 'அமைச்சர்கள் & எம்.எல்.ஏக்கள்' },
  'civil-services': { sectionEn: 'People', titleEn: 'IAS / IPS / IFS / IRS', sectionTa: 'மக்கள்', titleTa: 'அகில இந்திய பணிகள்' },
  messages: { sectionEn: 'Collaboration', titleEn: 'Secretariat Dispatches', sectionTa: 'ஒத்துழைப்பு', titleTa: 'செய்தித் தளம்' },
  revenue: { sectionEn: 'Finance', titleEn: 'Revenue Ledger', sectionTa: 'நிதி', titleTa: 'வருவாய் நுண்ணறிவு' },
  expenditure: { sectionEn: 'Finance', titleEn: 'Expenditure', sectionTa: 'நிதி', titleTa: 'செலவினங்கள்' },
  budget: { sectionEn: 'Finance', titleEn: 'Budget Utilization', sectionTa: 'நிதி', titleTa: 'நிதிப் பயன்பாடு' },
  'revenue-leakage': { sectionEn: 'Finance', titleEn: 'Revenue Leakage', sectionTa: 'நிதி', titleTa: 'வருவாய் கசிவு' },
  procurement: { sectionEn: 'Finance', titleEn: 'Procurement & Tenders', sectionTa: 'நிதி', titleTa: 'ஒப்பந்தப் புள்ளிகள்' },
  'audit-findings': { sectionEn: 'Finance', titleEn: 'Audit Findings', sectionTa: 'நிதி', titleTa: 'தணிக்கை முடிவுகள்' },
  projects: { sectionEn: 'Delivery', titleEn: 'Projects', sectionTa: 'திட்டங்கள்', titleTa: 'முக்கியத் திட்டங்கள்' },
  schemes: { sectionEn: 'Delivery', titleEn: 'Flagship Schemes', sectionTa: 'திட்டங்கள்', titleTa: 'அரசு நலத்திட்டங்கள்' },
  infrastructure: { sectionEn: 'Delivery', titleEn: 'Infrastructure', sectionTa: 'திட்டங்கள்', titleTa: 'உட்கட்டமைப்பு' },
  'citizen-services': { sectionEn: 'Delivery', titleEn: 'Citizen Services', sectionTa: 'மக்கள் சேவை', titleTa: 'மக்கள் சேவைகள்' },
  'public-safety': { sectionEn: 'Delivery', titleEn: 'Public Safety', sectionTa: 'பாதுகாப்பு', titleTa: 'பொது பாதுகாப்பு' },
  grievances: { sectionEn: 'Delivery', titleEn: 'Grievances (1100)', sectionTa: 'மக்கள் சேவை', titleTa: 'குறைகள் (1100)' },
  explore: { sectionEn: 'Platform', titleEn: 'Module Index', sectionTa: 'தளம்', titleTa: 'அனைத்து தொகுதிகள்' },
  'government-orders': { sectionEn: 'Archive', titleEn: 'Government Orders', sectionTa: 'களஞ்சியம்', titleTa: 'அரசாணைகள்' },
  'policy-library': { sectionEn: 'Archive', titleEn: 'Policy Library', sectionTa: 'களஞ்சியம்', titleTa: 'கொள்கை நூலகம்' },
  'knowledge-search': { sectionEn: 'Archive', titleEn: 'Archive Search', sectionTa: 'களஞ்சியம்', titleTa: 'அறிவுசார் தேடல்' },
  'audit-logs': { sectionEn: 'Administration', titleEn: 'Audit Logs', sectionTa: 'நிர்வாகம்', titleTa: 'தணிக்கை பதிவுகள்' },
  settings: { sectionEn: 'Administration', titleEn: 'Settings', sectionTa: 'நிர்வாகம்', titleTa: 'அமைப்புகள்' }
};

export const ExecutiveHeader: React.FC<ExecutiveHeaderProps> = ({
  onToggleMobileMenu,
  onOpenCopilot
}) => {
  const {
    language,
    setLanguage,
    activeRole,
    setActiveRole,
    currentRoute,
    setCurrentRoute
  } = useAuthStore();
  const isTa = language === 'ta';

  const [searchQuery, setSearchQuery] = useState('');
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
      if (roleRef.current && !roleRef.current.contains(event.target as Node)) {
        setRoleDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const rolesList: { role: UserRole; monogram: string; shortEn: string; labelEn: string; labelTa: string; subEn: string }[] = [
    { role: 'CHIEF_MINISTER', monogram: 'CM', shortEn: 'Chief Minister', labelEn: "Hon'ble Chief Minister", labelTa: 'மாண்புமிகு முதலமைச்சர்', subEn: 'Head of Government' },
    { role: 'CHIEF_SECRETARY', monogram: 'CS', shortEn: 'Chief Secretary', labelEn: 'Chief Secretary', labelTa: 'தலைமைச் செயலாளர்', subEn: 'Dr. M. Sai Kumar, IAS' },
    { role: 'DISTRICT_COLLECTOR', monogram: 'DC', shortEn: 'Collector · CBE', labelEn: 'District Collector (Coimbatore)', labelTa: 'மாவட்ட ஆட்சியர் (கோவை)', subEn: 'Thiru Pavankumar G Giriyappanavar, IAS' },
    { role: 'DEPARTMENT_SECRETARY', monogram: 'FS', shortEn: 'Finance Sec.', labelEn: 'Finance Secretary', labelTa: 'நிதிச் செயலாளர்', subEn: 'T. Udhayachandran, IAS' }
  ];

  const activeRoleInfo = rolesList.find((r) => r.role === activeRole) || rolesList[0];
  const meta = ROUTE_META[currentRoute] || ROUTE_META['cm-command'];
  const criticalIssues = GOVERNANCE_ISSUES_MASTER.filter((i) => i.severity === 'CRITICAL');

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenCopilot(searchQuery.trim() || undefined);
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-30 h-14 w-full bg-[#FFFDF9] border-b border-[#E5DFD3] px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* LEFT: Breadcrumb only */}
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          onClick={onToggleMobileMenu}
          className="lg:hidden p-1.5 rounded text-[#4A5159] hover:text-[#17191C] hover:bg-[#EFECE3] transition-colors cursor-pointer"
          title="Toggle Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs min-w-0">
          <span className="text-[#787F87] truncate">
            {isTa ? meta.sectionTa : meta.sectionEn}
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-[#C5BDA9] shrink-0" />
          <span className="font-semibold text-[#17191C] truncate">
            {isTa ? meta.titleTa : meta.titleEn}
          </span>
        </nav>
      </div>

      {/* CENTER: Quiet Command Search */}
      <form onSubmit={handleGlobalSearch} className="flex-1 max-w-sm">
        <div className="relative flex items-center">
          <Search className="w-3.5 h-3.5 text-[#787F87] absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isTa ? 'தேடல் அல்லது ஆய்வு...' : 'Search or ask Briefing Desk...'}
            className="w-full pl-8 pr-11 py-1.5 rounded-md bg-[#F4F1EA] border border-transparent hover:border-[#DDD6C7] focus:bg-[#FFFDF9] focus:border-[#132620] text-xs text-[#17191C] placeholder-[#787F87] focus:outline-none transition-colors"
          />
          <button
            type="button"
            onClick={() => onOpenCopilot(searchQuery.trim() || undefined)}
            title={isTa ? 'ஆய்வு மேசை (Ctrl+K)' : 'Open Briefing Desk (Ctrl+K)'}
            className="absolute right-2 px-1.5 py-0.5 rounded bg-[#EAE5D9] hover:bg-[#DDD6C7] text-[10px] font-mono text-[#4A5159] transition-colors cursor-pointer"
          >
            ⌘K
          </button>
        </div>
      </form>

      {/* RIGHT: Alerts + Profile Menu (only 2 controls) */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Alerts Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className={`relative inline-flex items-center gap-1.5 px-2 py-1.5 rounded-md transition-colors cursor-pointer ${
              notificationsOpen
                ? 'bg-[#EFECE3] text-[#17191C]'
                : 'text-[#5A626A] hover:text-[#17191C] hover:bg-[#F4F1EA]'
            }`}
            title={isTa ? 'முக்கிய அறிவிப்புகள்' : 'Critical Escalations'}
          >
            <Bell className="w-4 h-4" />
            {criticalIssues.length > 0 && (
              <span className="text-[11px] font-mono font-semibold text-[#9F2B2B]">
                {criticalIssues.length}
              </span>
            )}
          </button>

          {notificationsOpen && (
            <div className="absolute right-[-2.5rem] sm:right-0 mt-2 w-[calc(100vw-1.5rem)] max-w-sm sm:w-96 rounded-md bg-[#FFFDF9] border border-[#C5BDA9] shadow-xl overflow-hidden z-50">
              <div className="px-4 py-3 bg-[#FAF7F0] border-b border-[#DDD7C8] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#9F2B2B]" />
                  <span className="text-[11px] font-mono font-semibold text-[#17191C] uppercase tracking-[0.08em]">
                    {isTa ? 'அவசர முடிவுகள் தேவை' : 'Critical Escalations'}
                  </span>
                </div>
                <span className="px-1.5 py-0.5 rounded-sm bg-[#FCF0F0] border border-[#E5BABA] text-[#9F2B2B] font-mono text-[10px] font-semibold">
                  {criticalIssues.length} Open
                </span>
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-[#EAE4D7]">
                {criticalIssues.map((issue) => (
                  <button
                    key={issue.id}
                    onClick={() => {
                      setCurrentRoute('action-tracker');
                      setNotificationsOpen(false);
                    }}
                    className="w-full text-left py-3 px-4 hover:bg-[#FAF7F0] cursor-pointer transition-colors space-y-1"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-[#9F2B2B] truncate max-w-[200px]">
                        {issue.district} · {issue.category}
                      </span>
                      <span className="text-[10px] text-[#666E77] font-mono">
                        {issue.financialImpactCr ? `₹${issue.financialImpactCr} Cr` : 'Urgent'}
                      </span>
                    </div>
                    <p className="text-xs text-[#17191C] font-medium line-clamp-2">
                      {isTa ? issue.titleTa : issue.titleEn}
                    </p>
                  </button>
                ))}
              </div>

              <div className="p-2.5 bg-[#FAF7F0] border-t border-[#DDD7C8]">
                <button
                  onClick={() => {
                    setCurrentRoute('action-tracker');
                    setNotificationsOpen(false);
                  }}
                  className="w-full py-2 rounded bg-[#132620] hover:bg-[#1B362D] text-[#FFFDF9] text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{isTa ? 'அனைத்து செயல்பாடுகளையும் காண்க' : 'Open Action Directives'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Clean Single-Line Profile & Preferences Menu */}
        <div className="relative" ref={roleRef}>
          <button
            onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
            className={`flex items-center gap-2 pl-1 pr-2 py-1 rounded-md transition-colors cursor-pointer ${
              roleDropdownOpen ? 'bg-[#EFECE3]' : 'hover:bg-[#F4F1EA]'
            }`}
          >
            <span className="w-6 h-6 rounded bg-[#132620] text-[#E3B261] font-mono text-[10px] font-semibold flex items-center justify-center shrink-0">
              {activeRoleInfo.monogram}
            </span>
            <span className="hidden sm:inline text-xs font-medium text-[#17191C] truncate max-w-[120px]">
              {isTa ? activeRoleInfo.labelTa : activeRoleInfo.shortEn}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-[#787F87] shrink-0" />
          </button>

          {roleDropdownOpen && (
            <div className="absolute right-0 mt-2 w-[calc(100vw-1.5rem)] max-w-xs sm:w-72 rounded-md bg-[#FFFDF9] border border-[#C5BDA9] shadow-xl overflow-hidden z-50">
              {/* Language Switcher tucked neatly inside menu */}
              <div className="px-4 py-2.5 bg-[#FAF7F0] border-b border-[#DDD7C8] flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold text-[#666E77] uppercase tracking-[0.1em]">
                  <Globe className="w-3 h-3" />
                  <span>{isTa ? 'மொழி' : 'Language'}</span>
                </span>
                <div className="flex items-center rounded bg-[#EFECE3] border border-[#D8D1C2] p-0.5 text-[11px]">
                  <button
                    onClick={() => setLanguage('en')}
                    className={`px-2 py-0.5 rounded-sm cursor-pointer ${
                      language === 'en'
                        ? 'bg-[#FFFDF9] text-[#17191C] font-semibold shadow-xs'
                        : 'text-[#666E77]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => setLanguage('ta')}
                    className={`px-2 py-0.5 rounded-sm cursor-pointer ${
                      language === 'ta'
                        ? 'bg-[#FFFDF9] text-[#17191C] font-semibold shadow-xs'
                        : 'text-[#666E77]'
                    }`}
                  >
                    தமிழ்
                  </button>
                </div>
              </div>

              {/* Authority Role Switcher */}
              <div className="px-4 pt-2.5 pb-1 text-[10px] font-mono font-semibold text-[#666E77] uppercase tracking-[0.1em]">
                {isTa ? 'அதிகாரப் பார்வை' : 'Authority Perspective'}
              </div>
              <div className="divide-y divide-[#F0ECE1]">
                {rolesList.map((item) => {
                  const selected = activeRole === item.role;
                  return (
                    <button
                      key={item.role}
                      onClick={() => {
                        setActiveRole(item.role);
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#F6F4EE] border-l-2 border-l-[#A66E1A]'
                          : 'hover:bg-[#FAF7F0] border-l-2 border-l-transparent'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded font-mono text-[10px] font-semibold flex items-center justify-center shrink-0 ${
                          selected
                            ? 'bg-[#132620] text-[#E3B261]'
                            : 'bg-[#EFECE3] text-[#4A5159]'
                        }`}
                      >
                        {item.monogram}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-[#17191C] truncate">
                          {isTa ? item.labelTa : item.labelEn}
                        </div>
                        <div className="text-[11px] text-[#666E77] truncate">{item.subEn}</div>
                      </div>
                      {selected && <Check className="w-4 h-4 text-[#184E3B] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
