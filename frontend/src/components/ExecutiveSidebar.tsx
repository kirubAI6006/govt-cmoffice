import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import {
  LayoutDashboard,
  CheckCircle2,
  Calendar,
  MessagesSquare,
  Building2,
  MapPin,
  Users,
  Award,
  IndianRupee,
  ShieldAlert,
  Hammer,
  Activity,
  Shield,
  BookOpen,
  Compass,
  Settings,
  Lock,
  Flame,
  Terminal,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronUp,
  ChevronDown,
  X
} from 'lucide-react';

interface NavItem {
  id: string;
  route: string;
  matchRoutes?: string[];
  labelEn: string;
  labelTa: string;
  icon: React.ComponentType<{ className?: string }>;
  count?: number;
  critical?: boolean;
}

interface NavGroup {
  id: string;
  labelEn: string;
  labelTa: string;
  items: NavItem[];
}

interface ExecutiveSidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenCopilot: (query?: string) => void;
}

export const ExecutiveSidebar: React.FC<ExecutiveSidebarProps> = ({
  mobileOpen,
  onCloseMobile,
  onOpenCopilot
}) => {
  const {
    language,
    currentRoute,
    setCurrentRoute,
    sidebarCollapsed,
    toggleSidebar
  } = useAuthStore();
  const isTa = language === 'ta';

  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen, onCloseMobile]);

  const NAV_GROUPS: NavGroup[] = [
    {
      id: 'executive',
      labelEn: 'Executive Desk',
      labelTa: 'தலைமை அலுவலகம்',
      items: [
        {
          id: 'cm-command',
          route: 'cm-command',
          matchRoutes: ['', 'cm-command', 'todays-briefing'],
          labelEn: 'Dispatch Desk',
          labelTa: 'முதல்வர் கட்டளை மையம்',
          icon: LayoutDashboard,
          count: 15,
          critical: true
        },
        {
          id: 'action-tracker',
          route: 'action-tracker',
          matchRoutes: ['action-tracker', 'my-decisions', 'task-assignments'],
          labelEn: 'Action Directives',
          labelTa: 'செயல்பாட்டு கண்காணிப்பு',
          icon: CheckCircle2,
          count: 3,
          critical: true
        },
        {
          id: 'calendar',
          route: 'calendar',
          matchRoutes: ['calendar', 'review-meetings'],
          labelEn: 'Calendar & Reviews',
          labelTa: 'கூட்டங்கள் & நாள்காட்டி',
          icon: Calendar
        },
        {
          id: 'messages',
          route: 'messages',
          matchRoutes: ['messages'],
          labelEn: 'Dispatches',
          labelTa: 'செய்தித் தளம்',
          icon: MessagesSquare,
          count: 3
        }
      ]
    },
    {
      id: 'state',
      labelEn: 'State & Governance',
      labelTa: 'அரசு & நிர்வாகம்',
      items: [
        {
          id: 'departments',
          route: 'departments',
          matchRoutes: ['ministries', 'departments', 'sub-departments'],
          labelEn: 'Ministries & Depts',
          labelTa: 'அமைச்சரவை & துறைகள்',
          icon: Building2
        },
        {
          id: 'districts',
          route: 'districts',
          matchRoutes: ['districts', 'taluks', 'constituencies'],
          labelEn: 'Districts',
          labelTa: 'மாவட்டங்கள்',
          icon: MapPin,
          count: 38
        },
        {
          id: 'directory',
          route: 'directory',
          matchRoutes: ['directory', 'ministers-mlas', 'civil-services', 'hierarchy', 'data-sync'],
          labelEn: 'Officer Directory',
          labelTa: 'அரசு அதிகாரிகள் அடைவு',
          icon: Users
        },
        {
          id: 'schemes',
          route: 'schemes',
          matchRoutes: ['schemes'],
          labelEn: 'Flagship Schemes',
          labelTa: 'அரசு நலத்திட்டங்கள்',
          icon: Award
        }
      ]
    },
    {
      id: 'finance-delivery',
      labelEn: 'Finance & Delivery',
      labelTa: 'நிதி & மக்கள் சேவை',
      items: [
        {
          id: 'revenue',
          route: 'revenue',
          matchRoutes: ['revenue', 'expenditure', 'budget', 'cost-optimization'],
          labelEn: 'Revenue & Budget',
          labelTa: 'வருவாய் & நிதி',
          icon: IndianRupee
        },
        {
          id: 'revenue-leakage',
          route: 'revenue-leakage',
          matchRoutes: ['revenue-leakage', 'fraud-audit', 'procurement', 'audit-findings'],
          labelEn: 'Audits & Leakage',
          labelTa: 'தணிக்கை & கசிவு',
          icon: ShieldAlert,
          count: 4,
          critical: true
        },
        {
          id: 'projects',
          route: 'projects',
          matchRoutes: ['projects', 'infrastructure'],
          labelEn: 'Projects & Infra',
          labelTa: 'திட்டங்கள் & உட்கட்டமைப்பு',
          icon: Hammer
        },
        {
          id: 'grievances',
          route: 'grievances',
          matchRoutes: ['grievances', 'citizen-services'],
          labelEn: 'Grievances (1100)',
          labelTa: 'மக்கள் குறைகள் (1100)',
          icon: Activity
        },
        {
          id: 'public-safety',
          route: 'public-safety',
          matchRoutes: ['public-safety'],
          labelEn: 'Public Safety',
          labelTa: 'பொது பாதுகாப்பு',
          icon: Shield
        }
      ]
    },
    {
      id: 'archive',
      labelEn: 'Archive',
      labelTa: 'களஞ்சியம்',
      items: [
        {
          id: 'government-orders',
          route: 'government-orders',
          matchRoutes: ['knowledge', 'government-orders', 'policy-library', 'knowledge-search', 'data-sources'],
          labelEn: 'Knowledge & G.O.s',
          labelTa: 'அரசாணைகள் & கொள்கை',
          icon: BookOpen
        },
        {
          id: 'explore',
          route: 'explore',
          matchRoutes: ['explore'],
          labelEn: 'All Modules',
          labelTa: 'அனைத்து தொகுதிகள்',
          icon: Compass
        }
      ]
    }
  ];

  const ADMIN_ITEMS: NavItem[] = [
    { id: 'users-roles', route: 'users-roles', labelEn: 'Users & Roles', labelTa: 'பயனர்கள்', icon: Users },
    { id: 'risk-intelligence', route: 'risk-intelligence', labelEn: 'Risk Assessment', labelTa: 'இடர் பகுப்பாய்வு', icon: Flame },
    { id: 'ai-agents', route: 'ai-agents', labelEn: 'System Monitors', labelTa: 'கணினி முகவர்கள்', icon: Terminal },
    { id: 'audit-logs', route: 'audit-logs', labelEn: 'Audit Logs', labelTa: 'தணிக்கை பதிவுகள்', icon: Lock },
    { id: 'settings', route: 'settings', labelEn: 'Settings', labelTa: 'அமைப்புகள்', icon: Settings }
  ];

  const isAdminRouteActive = ADMIN_ITEMS.some((item) => item.route === currentRoute);

  const handleNavClick = (route: string) => {
    setCurrentRoute(route);
    if (mobileOpen) onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-[#17191C]/50 lg:hidden transition-opacity"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-[#11221C] text-[#DCE5E0] border-r border-[#1E372E] transition-all duration-200 ease-out ${
          sidebarCollapsed ? 'w-16' : 'w-64 max-w-[85vw]'
        } ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top Crest & Collapse Control */}
        <div className="h-14 flex items-center justify-between px-3.5 border-b border-[#1D352C] shrink-0">
          <button
            onClick={() => handleNavClick('cm-command')}
            className="flex items-center gap-2.5 text-left overflow-hidden cursor-pointer group"
          >
            <svg
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7 shrink-0 text-[#D4A048]"
              aria-hidden="true"
            >
              {/* Minimalist architectural Gopuram silhouette */}
              <path
                d="M14 3.5V6M11.5 6H16.5M10.5 6L9.5 10.5H18.5L17.5 6M8.5 10.5L7.5 15.5H20.5L19.5 10.5M6.5 15.5L5.5 21.5H22.5L21.5 15.5M4 21.5H24M12 21.5V17.5H16V21.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {!sidebarCollapsed && (
              <div className="truncate">
                <div className="font-editorial text-[15px] font-semibold text-[#FFFDF9] leading-tight tracking-tight truncate">
                  {isTa ? 'தலைமைச் செயலகம்' : 'Fort St. George'}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#C8A96B] truncate">
                  {isTa ? 'தமிழ்நாடு அரசு' : 'Tamil Nadu CMO'}
                </div>
              </div>
            )}
          </button>

          {mobileOpen && (
            <button
              onClick={onCloseMobile}
              title="Close menu"
              className="lg:hidden p-1.5 rounded text-[#8FA89E] hover:text-[#FFFDF9] hover:bg-[#1B342B] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {!sidebarCollapsed && (
            <button
              onClick={toggleSidebar}
              title="Collapse sidebar"
              className="hidden lg:flex items-center justify-center w-7 h-7 rounded text-[#7F9A8F] hover:text-[#FFFDF9] hover:bg-[#1B342B] transition-colors cursor-pointer"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Expand Button when Collapsed */}
        {sidebarCollapsed && (
          <div className="hidden lg:flex justify-center py-2 border-b border-[#1D352C]">
            <button
              onClick={toggleSidebar}
              title="Expand sidebar"
              className="w-8 h-8 rounded flex items-center justify-center text-[#8FA89E] hover:text-[#FFFDF9] hover:bg-[#1B342B] transition-colors cursor-pointer"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Streamlined Primary Navigation */}
        <nav
          aria-label="Primary Governance Navigation"
          className="flex-1 overflow-y-auto px-2.5 py-4 space-y-5 no-scrollbar"
        >
          {NAV_GROUPS.map((group) => (
            <div key={group.id} className="space-y-1">
              {!sidebarCollapsed ? (
                <div className="px-2.5 pb-1 text-[10px] font-mono font-semibold uppercase tracking-[0.12em] text-[#6E8A7F]">
                  {isTa ? group.labelTa : group.labelEn}
                </div>
              ) : (
                <div className="mx-2 my-1 h-px bg-[#1E372E]" />
              )}

              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = item.matchRoutes
                    ? item.matchRoutes.includes(currentRoute)
                    : currentRoute === item.route;
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.route)}
                      title={isTa ? item.labelTa : item.labelEn}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[13px] transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#1B362D] text-[#FFFDF9] font-medium'
                          : 'text-[#A9BCB4] hover:bg-[#162C24] hover:text-[#F4F1EA] font-normal'
                      } ${sidebarCollapsed ? 'justify-center px-0' : ''}`}
                    >
                      {isActive && !sidebarCollapsed && (
                        <span
                          className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-[#D4A048]"
                          aria-hidden="true"
                        />
                      )}

                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[#E3B261]' : 'text-[#738F84]'
                        }`}
                      />

                      {!sidebarCollapsed && (
                        <>
                          <span className="truncate flex-1 text-left">
                            {isTa ? item.labelTa : item.labelEn}
                          </span>
                          {item.count !== undefined && (
                            <span
                              className={`text-[11px] font-mono tabular-nums ${
                                item.critical
                                  ? 'text-[#E8A5A5] font-semibold'
                                  : isActive
                                  ? 'text-[#D8C59B]'
                                  : 'text-[#718B80]'
                              }`}
                            >
                              {item.count}
                            </span>
                          )}
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Pinned Bottom Rail: Briefing Desk + Collapsible Administration */}
        <div className="border-t border-[#1D352C] bg-[#0E1D18] p-2.5 space-y-1 shrink-0">
          {/* Expandable Admin Submenu */}
          {(adminOpen || isAdminRouteActive) && !sidebarCollapsed && (
            <div className="pb-1.5 mb-1.5 border-b border-[#1D352C] space-y-0.5">
              {ADMIN_ITEMS.map((item) => {
                const isActive = currentRoute === item.route;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.route)}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-xs transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1B362D] text-[#FFFDF9] font-medium'
                        : 'text-[#8FA69D] hover:bg-[#162C24] hover:text-[#F4F1EA]'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#E3B261]' : 'text-[#6A857A]'}`} />
                    <span className="truncate">{isTa ? item.labelTa : item.labelEn}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Briefing Desk Quick Action */}
          <button
            onClick={() => {
              onOpenCopilot();
              if (mobileOpen) onCloseMobile();
            }}
            title={isTa ? 'முதல்வர் ஆய்வு மேசை (Ctrl+K)' : 'Briefing Desk (Ctrl+K)'}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs font-medium text-[#E9DFC8] bg-[#172F27] hover:bg-[#1E3C32] border border-[#27493D] transition-colors cursor-pointer ${
              sidebarCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-[#E3B261] shrink-0" />
            {!sidebarCollapsed && (
              <>
                <span className="flex-1 text-left truncate">
                  {isTa ? 'ஆய்வு மேசை' : 'Briefing Desk'}
                </span>
                <kbd className="font-mono text-[10px] text-[#9EB5AC]">⌘K</kbd>
              </>
            )}
          </button>

          {/* Administration Toggle */}
          <button
            onClick={() => {
              if (sidebarCollapsed) {
                handleNavClick('settings');
              } else {
                setAdminOpen((prev) => !prev);
              }
            }}
            title={isTa ? 'நிர்வாக அமைப்புகள்' : 'Administration'}
            className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs text-[#8FA69D] hover:text-[#F4F1EA] hover:bg-[#162C24] transition-colors cursor-pointer ${
              sidebarCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <Settings className="w-3.5 h-3.5 text-[#6E8A7F] shrink-0" />
            {!sidebarCollapsed && (
              <>
                <span className="flex-1 text-left truncate">
                  {isTa ? 'நிர்வாக அமைப்புகள்' : 'Administration'}
                </span>
                {adminOpen || isAdminRouteActive ? (
                  <ChevronDown className="w-3.5 h-3.5 text-[#6E8A7F]" />
                ) : (
                  <ChevronUp className="w-3.5 h-3.5 text-[#6E8A7F]" />
                )}
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
};
