import React, { useState, useEffect } from 'react';
import { ExecutiveHeader } from './components/ExecutiveHeader';
import { ExecutiveSidebar } from './components/ExecutiveSidebar';
import { ExecutiveWorkspace } from './components/ExecutiveWorkspace';
import { ExecutiveActionManagement } from './components/ExecutiveActionManagement';
import { ExplorePlatform } from './components/ExplorePlatform';
import { GovernmentHierarchyDirectory } from './components/GovernmentHierarchyDirectory';
import { GovernmentChatPlatform } from './components/GovernmentChatPlatform';
import { ExecutiveCalendarView } from './components/ExecutiveCalendarView';
import { EnterpriseKnowledgeHub } from './components/EnterpriseKnowledgeHub';
import { DistrictHeatmapGrid } from './components/DistrictHeatmapGrid';
import { TamilNaduInteractiveMap } from './components/TamilNaduInteractiveMap';
import { FlagshipSchemesTracker } from './components/FlagshipSchemesTracker';
import { RevenueAnalyticsView } from './components/RevenueAnalyticsView';
import { GrievanceSlaAnalytics } from './components/GrievanceSlaAnalytics';
import { PoliceDomainView } from './components/PoliceDomainView';
import { FraudAuditDomainView } from './components/FraudAuditDomainView';
import { ChiefSecretaryCockpit } from './components/ChiefSecretaryCockpit';
import { CollectorCommandView } from './components/CollectorCommandView';
import { CopilotDrawer } from './components/CopilotDrawer';
import { AuditLogsView } from './components/admin/AuditLogsView';
import { SettingsView } from './components/admin/SettingsView';
import { AIAgentsStatusView } from './components/admin/AIAgentsStatusView';
import { RiskIntelligenceView } from './components/admin/RiskIntelligenceView';
import { UsersRolesView } from './components/admin/UsersRolesView';
import { ModalWrapper, StatCard } from './components/common';
import { useAuthStore, getRouteFromLocation } from './stores/authStore';
import {
  ExecutiveBriefing,
  MyActionsToday,
  ActionRecommendation,
  District,
  FlagshipScheme
} from './types';
import {
  TN_DEPARTMENTS,
  MASTER_DISTRICTS,
  MASTER_FLAGSHIP_SCHEMES
} from './data/governanceData';
import { Building2, Terminal } from 'lucide-react';

export const App: React.FC = () => {
  const {
    language,
    activeRole,
    currentRoute,
    setCurrentRoute,
    sidebarCollapsed
  } = useAuthStore();
  const isTa = language === 'ta';

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [copilotQuery, setCopilotQuery] = useState<string | undefined>();
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const [districts, setDistricts] = useState<District[]>(MASTER_DISTRICTS);
  const [schemes, setSchemes] = useState<FlagshipScheme[]>(MASTER_FLAGSHIP_SCHEMES);
  const [briefing, setBriefing] = useState<ExecutiveBriefing | null>(null);
  const [actionsToday] = useState<MyActionsToday | null>(null);

  // Global Cmd+K / Ctrl+K shortcut for Briefing Desk
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCopilotOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Sync pathname and hash routing on browser navigation
  useEffect(() => {
    const syncRoute = () => {
      const next = getRouteFromLocation();
      if (next !== currentRoute) {
        setCurrentRoute(next);
      }
    };

    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, [currentRoute, setCurrentRoute]);

  // Fetch initial briefing & dynamic data
  useEffect(() => {
    fetch('/api/v1/districts/')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.length > 0) setDistricts(data);
      })
      .catch(() => {});

    fetch('/api/v1/executive/flagship-schemes')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.length > 0) setSchemes(data);
      })
      .catch(() => {});

    fetch('/api/v1/executive/workspace/briefing')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data && setBriefing(data))
      .catch(() => {});
  }, []);

  const handleOpenCopilot = (prompt?: string) => {
    setCopilotQuery(prompt);
    setCopilotOpen(true);
  };

  const handleExecuteDirective = (_action: ActionRecommendation) => {
    setCopilotOpen(false);
    setCurrentRoute('action-tracker');
  };

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#17191C] flex flex-col font-sans">
      {/* 1. Sovereign Forest Left Navigation Sidebar */}
      <ExecutiveSidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onOpenCopilot={handleOpenCopilot}
      />

      {/* 2. Main Content Wrapper */}
      <div
        className={`flex-1 flex flex-col transition-all duration-200 ${
          sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'
        }`}
      >
        <ExecutiveHeader
          onToggleMobileMenu={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          onOpenCopilot={handleOpenCopilot}
        />

        {/* Dynamic Route Content */}
        <main className="ledger-main flex-1 px-4 py-5 sm:px-8 sm:py-7 max-w-[1360px] w-full mx-auto">
          {(currentRoute === 'cm-command' ||
            currentRoute === '' ||
            currentRoute === 'todays-briefing') && (
            <ExecutiveWorkspace
              briefing={briefing}
              actionsToday={actionsToday}
              onOpenCopilot={handleOpenCopilot}
            />
          )}

          {(currentRoute === 'action-tracker' ||
            currentRoute === 'my-decisions' ||
            currentRoute === 'task-assignments') && (
            <ExecutiveActionManagement
              onOpenCopilot={handleOpenCopilot}
              onOpenMessage={() => setCurrentRoute('messages')}
            />
          )}

          {currentRoute === 'explore' && <ExplorePlatform />}

          {(currentRoute === 'directory' ||
            currentRoute === 'ministers-mlas' ||
            currentRoute === 'civil-services' ||
            currentRoute === 'hierarchy' ||
            currentRoute === 'data-sync') && (
            <GovernmentHierarchyDirectory onOpenCopilot={handleOpenCopilot} />
          )}

          {(currentRoute === 'ministries' ||
            currentRoute === 'departments' ||
            currentRoute === 'sub-departments') && (
            <div className="space-y-6">
              <div className="border-b border-[#DDD7C8] pb-5">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-[#A66E1A] mb-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Secretariat Allocation Register</span>
                </div>
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#17191C] tracking-tight">
                  State Ministries & Secretariat Departments
                </h1>
                <p className="text-sm text-[#4A5159] mt-1 max-w-2xl">
                  Administrative control, annual budget allocations, expenditure velocity, and accountable Secretaries to Government.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {TN_DEPARTMENTS.map((dept) => (
                  <div
                    key={dept.code}
                    className="dossier-card rounded p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-sm text-[11px] font-mono font-semibold bg-[#EFECE3] text-[#17191C] border border-[#D8D1C2]">
                        {dept.code}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-sm text-[10px] font-mono font-semibold uppercase tracking-wider border ${
                          dept.status === 'EXCELLENT'
                            ? 'bg-[#EDF6F1] text-[#184E3B] border-[#BBD9CA]'
                            : 'bg-[#FBF4E6] text-[#8C5810] border-[#E5D2AE]'
                        }`}
                      >
                        {dept.status}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-editorial text-base font-semibold text-[#17191C]">
                        {isTa ? dept.nameTa : dept.nameEn}
                      </h3>
                      <div className="text-xs text-[#4A5159] mt-1">
                        Minister: <span className="text-[#17191C] font-medium">{dept.ministerEn}</span>
                      </div>
                      <div className="text-xs text-[#4A5159]">
                        Secretary: <span className="text-[#17191C] font-medium">{dept.secretaryEn}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3 pt-3 border-t border-[#EAE4D7] text-xs">
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-[#666E77]">Budget</div>
                        <div className="font-mono font-semibold text-[#17191C] mt-0.5">
                          ₹{dept.budgetCr.toLocaleString()} Cr
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-[#666E77]">Spend</div>
                        <div className="font-mono font-semibold text-[#184E3B] mt-0.5">
                          {dept.spendPct}%
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-[#666E77]">Open Issues</div>
                        <div className="font-mono font-semibold text-[#9F2B2B] mt-0.5">
                          {dept.openIssuesCount}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(currentRoute === 'districts' ||
            currentRoute === 'taluks' ||
            currentRoute === 'constituencies') && (
            <div className="space-y-6">
              <DistrictHeatmapGrid districts={districts} onSelectDistrict={(d) => setSelectedDistrict(d)} />
              <TamilNaduInteractiveMap districts={districts} onSelectDistrict={(d) => setSelectedDistrict(d)} />
            </div>
          )}

          {currentRoute === 'revenue' && <RevenueAnalyticsView />}

          {(currentRoute === 'expenditure' ||
            currentRoute === 'budget' ||
            currentRoute === 'cost-optimization') && <RevenueAnalyticsView />}

          {(currentRoute === 'revenue-leakage' ||
            currentRoute === 'fraud-audit' ||
            currentRoute === 'procurement' ||
            currentRoute === 'audit-findings') && <FraudAuditDomainView />}

          {currentRoute === 'schemes' && <FlagshipSchemesTracker schemes={schemes} />}

          {(currentRoute === 'projects' || currentRoute === 'infrastructure') && (
            <ChiefSecretaryCockpit />
          )}

          {(currentRoute === 'citizen-services' || currentRoute === 'grievances') && (
            <GrievanceSlaAnalytics />
          )}

          {currentRoute === 'public-safety' && <PoliceDomainView />}

          {currentRoute === 'messages' && (
            <GovernmentChatPlatform
              onOpenCopilot={handleOpenCopilot}
              onConvertTask={() => setCurrentRoute('action-tracker')}
            />
          )}

          {(currentRoute === 'calendar' || currentRoute === 'review-meetings') && (
            <ExecutiveCalendarView />
          )}

          {(currentRoute === 'knowledge' ||
            currentRoute === 'government-orders' ||
            currentRoute === 'policy-library' ||
            currentRoute === 'knowledge-search' ||
            currentRoute === 'data-sources') && (
            <EnterpriseKnowledgeHub onOpenCopilot={handleOpenCopilot} />
          )}

          {currentRoute === 'role_view' && (
            <section>
              {activeRole === 'DISTRICT_COLLECTOR' ? (
                <CollectorCommandView />
              ) : (
                <ChiefSecretaryCockpit />
              )}
            </section>
          )}

          {currentRoute === 'audit-logs' && <AuditLogsView />}
          {currentRoute === 'settings' && <SettingsView />}
          {currentRoute === 'ai-agents' && <AIAgentsStatusView />}
          {currentRoute === 'risk-intelligence' && <RiskIntelligenceView />}
          {currentRoute === 'users-roles' && <UsersRolesView />}
        </main>
      </div>

      {/* District Detail Modal */}
      {selectedDistrict && (
        <ModalWrapper
          isOpen={!!selectedDistrict}
          onClose={() => setSelectedDistrict(null)}
          title={isTa ? selectedDistrict.nameTa : selectedDistrict.nameEn}
          badge={selectedDistrict.code}
          maxWidth="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <StatCard label="Collector" value={selectedDistrict.collectorName} variant="default" />
              <StatCard
                label="Health Score"
                value={`${selectedDistrict.performanceScore.toFixed(1)} / 100`}
                variant="emerald"
              />
              <StatCard
                label="Revenue Target"
                value={`${selectedDistrict.revenueAchievementPct}%`}
                subValue="Achieved"
                variant="cyan"
              />
              <StatCard
                label="Pending Petitions"
                value={selectedDistrict.pendingGrievances}
                subValue="Overdue"
                variant="rose"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => {
                  setSelectedDistrict(null);
                  handleOpenCopilot(
                    `Analyze district ${selectedDistrict.nameEn} performance and key bottlenecks`
                  );
                }}
                className="px-4 py-2 rounded bg-[#132620] hover:bg-[#1B362D] text-[#FFFDF9] text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-[#E3B261]" />
                <span>
                  {isTa
                    ? `${selectedDistrict.nameTa} ஆய்வு`
                    : `Briefing on ${selectedDistrict.nameEn}`}
                </span>
              </button>
            </div>
          </div>
        </ModalWrapper>
      )}

      {/* Secretariat Briefing Desk Drawer */}
      <CopilotDrawer
        isOpen={copilotOpen}
        initialQuery={copilotQuery}
        onClose={() => setCopilotOpen(false)}
        onExecuteDirective={handleExecuteDirective}
      />
    </div>
  );
};
