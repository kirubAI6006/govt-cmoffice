import React, { useState, useMemo } from 'react';
import { useAuthStore } from '../stores/authStore';
import {
  ExecutiveBriefing,
  MyActionsToday,
  ActionItemTriage
} from '../types';
import {
  GOVERNANCE_ISSUES_MASTER,
  GovernanceIssue
} from '../data/governanceData';
import { ModalWrapper, StatusBadge } from './common';
import {
  ArrowRight,
  FileText,
  Search,
  LayoutGrid,
  TableProperties,
  Terminal,
  ArrowUpRight
} from 'lucide-react';

interface ExecutiveWorkspaceProps {
  briefing: ExecutiveBriefing | null;
  actionsToday: MyActionsToday | null;
  onOpenCopilot: (initialPrompt?: string) => void;
  onSelectAction?: (action: ActionItemTriage) => void;
}

export const ExecutiveWorkspace: React.FC<ExecutiveWorkspaceProps> = ({
  briefing,
  onOpenCopilot
}) => {
  const { language, setCurrentRoute } = useAuthStore();
  const isTa = language === 'ta';

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'dossiers' | 'ledger'>('dossiers');
  const [activeIssueDetail, setActiveIssueDetail] = useState<GovernanceIssue | null>(null);

  const CATEGORIES = [
    'ALL',
    'Infrastructure',
    'Agriculture',
    'Health',
    'Revenue',
    'Water',
    'Disaster',
    'Police & Safety',
    'Environment',
    'Citizen Services',
    'Education',
    'Electricity'
  ];

  const SEVERITIES = ['ALL', 'CRITICAL', 'WARNING', 'ATTENTION'];

  const filteredIssues = useMemo(() => {
    return GOVERNANCE_ISSUES_MASTER.filter((issue) => {
      if (selectedCategory !== 'ALL' && issue.category !== selectedCategory) return false;
      if (selectedSeverity !== 'ALL' && issue.severity !== selectedSeverity) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          issue.titleEn.toLowerCase().includes(q) ||
          issue.titleTa.toLowerCase().includes(q) ||
          issue.district.toLowerCase().includes(q) ||
          issue.responsibleOfficial.nameEn.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedCategory, selectedSeverity, searchQuery]);

  const criticalCount = GOVERNANCE_ISSUES_MASTER.filter((i) => i.severity === 'CRITICAL').length;
  const warningCount = GOVERNANCE_ISSUES_MASTER.filter((i) => i.severity === 'WARNING').length;
  const totalFinancialExposure = GOVERNANCE_ISSUES_MASTER.reduce(
    (acc, curr) => acc + (curr.financialImpactCr || 0),
    0
  );

  const todayFormatted = new Date().toLocaleDateString(isTa ? 'ta-IN' : 'en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const severityVariant = (sev: string) =>
    sev === 'CRITICAL' ? 'danger' : sev === 'WARNING' ? 'warning' : 'info';

  const severityBorder = (sev: string) =>
    sev === 'CRITICAL'
      ? 'border-l-[#9F2B2B]'
      : sev === 'WARNING'
      ? 'border-l-[#A66E1A]'
      : 'border-l-[#1E3A5F]';

  const priorityInquiries = [
    {
      num: '01',
      title: 'Salem Ring Road Land Acquisition',
      summary:
        'Why is survey block 41/2 pending joint patta sub-division? Identify accountable Collector/DRO.',
      prompt: 'Show top 10 unresolved issues in Salem and responsible officers'
    },
    {
      num: '02',
      title: 'Cauvery Delta Water & DAP Buffer',
      summary:
        'Verify Mettur 15,000 cusecs discharge schedule and TANFED railhead dispatch to Thanjavur.',
      prompt: 'What is the current DAP fertilizer buffer stock in Cauvery Delta?'
    },
    {
      num: '03',
      title: 'Tirupur Export IGST Refund Cell',
      summary:
        'Audit status of ₹340 Cr pending export refund clearance across Tirupur commercial tax circle.',
      prompt: 'Review pending export IGST refunds in Tirupur commercial taxes'
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* 1. OFFICIAL GAZETTE MASTHEAD */}
      <section className="bg-[#FFFDF9] border border-[#DDD7C8] border-t-4 border-t-[#132620] rounded p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#EAE4D7] text-[11px] font-mono uppercase tracking-[0.12em] text-[#666E77]">
          <span className="text-[#A66E1A] font-semibold">
            {isTa
              ? 'தலைமைச் செயலகம் · தினசரி நிர்வாக அறிக்கை'
              : 'Fort St. George · Daily Executive Dispatch'}
          </span>
          <span>{todayFormatted}</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#17191C] tracking-tight leading-tight">
              {isTa
                ? briefing?.greeting_ta || 'வணக்கம் மாண்புமிகு முதலமைச்சர் அவர்களுக்கு'
                : briefing?.greeting_en || "Good Morning, Hon'ble Chief Minister"}
            </h1>
            <p className="text-sm text-[#4A5159] leading-relaxed">
              {isTa
                ? 'இன்று முடிவு எடுக்கப்பட வேண்டிய முக்கிய சிக்கல்கள், தொடர்புடைய துறைகள், நிதி தாக்கம் மற்றும் அதிகாரிகளுக்கான நேரடி வழிகாட்டுதல்கள்.'
                : 'Decision-first state ledger: 15 active cross-department matters awaiting executive direction, with accountable officers and audited closure timelines.'}
            </p>
          </div>

          {/* Architectural 3-Cell Ledger Strip */}
          <div className="grid grid-cols-3 border border-[#DDD7C8] rounded bg-[#F6F4EE] divide-x divide-[#DDD7C8] shrink-0">
            <div className="px-4 py-3 border-t-2 border-t-[#9F2B2B]">
              <div className="text-[10px] uppercase tracking-[0.1em] font-semibold text-[#666E77]">
                Critical
              </div>
              <div className="text-xl sm:text-2xl font-mono font-semibold text-[#9F2B2B] mt-0.5">
                {criticalCount}
              </div>
            </div>
            <div className="px-4 py-3 border-t-2 border-t-[#A66E1A]">
              <div className="text-[10px] uppercase tracking-[0.1em] font-semibold text-[#666E77]">
                Warnings
              </div>
              <div className="text-xl sm:text-2xl font-mono font-semibold text-[#8C5810] mt-0.5">
                {warningCount}
              </div>
            </div>
            <div className="px-4 py-3 border-t-2 border-t-[#184E3B]">
              <div className="text-[10px] uppercase tracking-[0.1em] font-semibold text-[#666E77]">
                Exposure
              </div>
              <div className="text-xl sm:text-2xl font-mono font-semibold text-[#17191C] mt-0.5">
                ₹{totalFinancialExposure.toFixed(0)} Cr
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRIORITY BRIEFING INQUIRIES STRIP */}
      <section className="bg-[#FFFDF9] border border-[#DDD7C8] rounded overflow-hidden">
        <div className="px-4 py-2.5 bg-[#FAF7F0] border-b border-[#DDD7C8] flex items-center justify-between">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.1em] text-[#4A5159]">
            {isTa ? 'இன்றைய ஆய்வுக்கான முக்கிய கேள்விகள்' : "Priority Inquiries for Today's Review"}
          </span>
          <span className="text-[11px] font-mono text-[#666E77]">Select to open in Briefing Desk</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#EAE4D7]">
          {priorityInquiries.map((inq) => (
            <button
              key={inq.num}
              onClick={() => onOpenCopilot(inq.prompt)}
              className="p-4 text-left hover:bg-[#FAF7F0] transition-colors group cursor-pointer flex flex-col justify-between gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs font-semibold text-[#A66E1A]">{inq.num}</span>
                  <span className="text-xs font-semibold text-[#17191C] group-hover:text-[#132620]">
                    {inq.title}
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#666E77] group-hover:text-[#132620] shrink-0 mt-0.5" />
              </div>
              <p className="text-xs text-[#4A5159] leading-relaxed pl-6">
                {inq.summary}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* 3. EXECUTIVE TRIAGE LEDGER */}
      <section className="space-y-4">
        {/* Filter & View Mode Toolbar */}
        <div className="bg-[#FFFDF9] border border-[#DDD7C8] rounded p-3.5 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative w-full md:w-80">
              <Search className="w-3.5 h-3.5 text-[#666E77] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isTa ? 'பிரச்சனை, மாவட்டம், அதிகாரி...' : 'Filter by matter, district, or officer...'
                }
                className="w-full pl-8 pr-3 py-1.5 rounded bg-[#F6F4EE] border border-[#D8D1C2] text-xs text-[#17191C] placeholder-[#666E77] focus:outline-none focus:bg-[#FFFDF9] focus:border-[#132620]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={selectedSeverity}
                onChange={(e) => setSelectedSeverity(e.target.value)}
                aria-label="Filter by severity"
                className="bg-[#F6F4EE] border border-[#D8D1C2] rounded px-2.5 py-1.5 text-xs text-[#17191C] focus:outline-none focus:border-[#132620]"
              >
                {SEVERITIES.map((s) => (
                  <option key={s} value={s}>
                    {s === 'ALL' ? 'All Severities' : s}
                  </option>
                ))}
              </select>

              <span className="text-xs font-mono text-[#666E77] px-1">
                {filteredIssues.length} {filteredIssues.length === 1 ? 'matter' : 'matters'}
              </span>

              {/* Dossier / Ledger Table Toggle */}
              <div className="flex items-center rounded bg-[#EFECE3] border border-[#D8D1C2] p-0.5">
                <button
                  onClick={() => setViewMode('dossiers')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-sm text-xs font-medium transition-colors cursor-pointer ${
                    viewMode === 'dossiers'
                      ? 'bg-[#FFFDF9] text-[#17191C] font-semibold shadow-xs'
                      : 'text-[#666E77] hover:text-[#17191C]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Dossiers</span>
                </button>
                <button
                  onClick={() => setViewMode('ledger')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-sm text-xs font-medium transition-colors cursor-pointer ${
                    viewMode === 'ledger'
                      ? 'bg-[#FFFDF9] text-[#17191C] font-semibold shadow-xs'
                      : 'text-[#666E77] hover:text-[#17191C]'
                  }`}
                >
                  <TableProperties className="w-3.5 h-3.5" />
                  <span>Ledger</span>
                </button>
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex overflow-x-auto no-scrollbar gap-1 pt-2 border-t border-[#EAE4D7]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-sm text-xs font-medium transition-colors shrink-0 cursor-pointer ${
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

        {/* VIEW A: Structured Archival Dossiers */}
        {viewMode === 'dossiers' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredIssues.map((issue) => (
              <article
                key={issue.id}
                className={`bg-[#FFFDF9] border border-[#DDD7C8] border-l-[3px] ${severityBorder(
                  issue.severity
                )} rounded p-5 flex flex-col justify-between transition-colors hover:border-[#C5BDA9]`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#666E77]">{issue.id}</span>
                      <span className="text-[#C5BDA9]">·</span>
                      <span className="font-semibold text-[#17191C]">{issue.district}</span>
                    </div>
                    <StatusBadge label={issue.severity} variant={severityVariant(issue.severity)} />
                  </div>

                  <h3 className="font-editorial text-[16px] font-semibold text-[#17191C] leading-snug">
                    {isTa ? issue.titleTa : issue.titleEn}
                  </h3>

                  {/* Accountable Officer */}
                  <div className="py-2.5 px-3 rounded bg-[#F6F4EE] border border-[#EAE4D7]">
                    <div className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#666E77]">
                      Accountable Officer
                    </div>
                    <div className="text-xs font-semibold text-[#17191C] mt-0.5">
                      {issue.responsibleOfficial.nameEn}
                    </div>
                    <div className="text-[11px] text-[#4A5159]">
                      {issue.responsibleOfficial.designationEn} · {issue.departmentEn}
                    </div>
                  </div>

                  {/* Impact Ledger Row */}
                  <div className="grid grid-cols-2 gap-3 text-xs pt-0.5">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-[#666E77]">
                        Fiscal Exposure
                      </div>
                      <div className="font-mono font-semibold text-[#17191C] mt-0.5">
                        {issue.financialImpactCr ? `₹${issue.financialImpactCr} Cr` : 'Non-fiscal'}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-[#666E77]">
                        Citizen Reach
                      </div>
                      <div className="font-mono font-semibold text-[#1E3A5F] mt-0.5">
                        {issue.citizenImpactCount
                          ? `${(issue.citizenImpactCount / 1000).toFixed(0)}K Citizens`
                          : 'Statewide'}
                      </div>
                    </div>
                  </div>

                  {/* Next Step */}
                  <div className="p-2.5 rounded bg-[#FBF4E6] border border-[#EAE0C8] text-xs text-[#4A3716] leading-relaxed">
                    <span className="font-semibold text-[#8C5810]">Next CM Step: </span>
                    {isTa ? issue.recommendedActionTa : issue.recommendedActionEn}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3.5 mt-4 border-t border-[#EAE4D7] flex items-center justify-between gap-2">
                  <button
                    onClick={() => setActiveIssueDetail(issue)}
                    className="px-3 py-1.5 rounded bg-[#F6F4EE] hover:bg-[#EFECE3] border border-[#D8D1C2] text-[#17191C] text-xs font-medium transition-colors cursor-pointer"
                  >
                    View Dossier
                  </button>

                  <button
                    onClick={() => setCurrentRoute('action-tracker')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#132620] hover:bg-[#1B362D] text-[#FFFDF9] text-xs font-medium transition-colors cursor-pointer"
                  >
                    <span>Issue Direction</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* VIEW B: High-Density Executive Ledger Table */
          <div className="bg-[#FFFDF9] border border-[#DDD7C8] rounded overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FAF7F0] border-b border-[#DDD7C8] text-[10px] font-mono uppercase tracking-[0.1em] text-[#666E77]">
                  <th className="py-2.5 px-4">Ref / District</th>
                  <th className="py-2.5 px-4">Matter & Next Direction</th>
                  <th className="py-2.5 px-4">Accountable Officer</th>
                  <th className="py-2.5 px-4 text-right">Exposure</th>
                  <th className="py-2.5 px-4">Severity</th>
                  <th className="py-2.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D7]">
                {filteredIssues.map((issue) => (
                  <tr key={issue.id} className="hover:bg-[#FAF7F0] transition-colors">
                    <td className="py-3 px-4 align-top whitespace-nowrap">
                      <div className="font-mono font-semibold text-[#17191C]">{issue.id}</div>
                      <div className="text-[#4A5159]">{issue.district}</div>
                    </td>
                    <td className="py-3 px-4 align-top max-w-md">
                      <div className="font-semibold text-[#17191C]">
                        {isTa ? issue.titleTa : issue.titleEn}
                      </div>
                      <div className="text-[11px] text-[#666E77] mt-0.5 line-clamp-1">
                        {isTa ? issue.recommendedActionTa : issue.recommendedActionEn}
                      </div>
                    </td>
                    <td className="py-3 px-4 align-top whitespace-nowrap">
                      <div className="font-medium text-[#17191C]">
                        {issue.responsibleOfficial.nameEn}
                      </div>
                      <div className="text-[11px] text-[#666E77]">{issue.departmentEn}</div>
                    </td>
                    <td className="py-3 px-4 align-top text-right font-mono font-semibold text-[#17191C] whitespace-nowrap">
                      {issue.financialImpactCr ? `₹${issue.financialImpactCr} Cr` : '—'}
                    </td>
                    <td className="py-3 px-4 align-top whitespace-nowrap">
                      <StatusBadge label={issue.severity} variant={severityVariant(issue.severity)} />
                    </td>
                    <td className="py-3 px-4 align-top text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => setActiveIssueDetail(issue)}
                          className="px-2.5 py-1 rounded bg-[#F6F4EE] hover:bg-[#EFECE3] border border-[#D8D1C2] text-[#17191C] font-medium cursor-pointer"
                        >
                          Dossier
                        </button>
                        <button
                          onClick={() => setCurrentRoute('action-tracker')}
                          className="px-2.5 py-1 rounded bg-[#132620] hover:bg-[#1B362D] text-[#FFFDF9] font-medium cursor-pointer"
                        >
                          Direct
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* EVIDENCE DOSSIER MODAL */}
      {activeIssueDetail && (
        <ModalWrapper
          isOpen={!!activeIssueDetail}
          onClose={() => setActiveIssueDetail(null)}
          title={isTa ? activeIssueDetail.titleTa : activeIssueDetail.titleEn}
          badge={activeIssueDetail.id}
          maxWidth="2xl"
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-2 text-[#666E77] font-mono">
              <span>{activeIssueDetail.district}</span>
              <span>·</span>
              <span>{activeIssueDetail.category}</span>
              <span>·</span>
              <StatusBadge
                label={activeIssueDetail.severity}
                variant={severityVariant(activeIssueDetail.severity)}
              />
            </div>

            <p className="text-sm text-[#4A5159] leading-relaxed">
              {activeIssueDetail.sourceAndEvidence}
            </p>

            {/* Accountable Official */}
            <div className="p-3.5 rounded bg-[#F6F4EE] border border-[#DDD7C8] flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#666E77]">
                  Accountable Officer
                </div>
                <div className="text-sm font-semibold text-[#17191C] mt-0.5">
                  {activeIssueDetail.responsibleOfficial.nameEn}
                </div>
                <div className="text-[#4A5159]">
                  {activeIssueDetail.responsibleOfficial.designationEn}
                </div>
                <div className="font-mono text-[#1E3A5F] text-[11px] mt-1">
                  {activeIssueDetail.responsibleOfficial.email} · {activeIssueDetail.responsibleOfficial.phone}
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-sm bg-[#FFFDF9] border border-[#D8D1C2] font-mono font-semibold text-[#A66E1A]">
                {activeIssueDetail.responsibleOfficial.cadre}
              </span>
            </div>

            {/* Evidence Attachments */}
            <div>
              <div className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#666E77] mb-2">
                Evidence & Telemetry Records
              </div>
              <div className="divide-y divide-[#EAE4D7] border border-[#DDD7C8] rounded bg-[#FFFDF9]">
                {activeIssueDetail.evidenceAttachments.map((att, idx) => (
                  <div key={idx} className="p-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5 text-[#A66E1A] shrink-0" />
                      <span className="text-[#17191C] font-medium">{att.name}</span>
                    </div>
                    <span className="text-[11px] font-mono text-[#666E77] shrink-0">
                      {att.type} · {att.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended CM Direction */}
            <div className="p-3.5 rounded bg-[#FBF4E6] border border-[#E5D2AE]">
              <div className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#8C5810] mb-1">
                Recommended Executive Direction
              </div>
              <p className="text-xs text-[#17191C] leading-relaxed">
                {isTa
                  ? activeIssueDetail.recommendedActionTa
                  : activeIssueDetail.recommendedActionEn}
              </p>
            </div>

            <div className="pt-3 flex flex-col-reverse sm:flex-row justify-end gap-2 border-t border-[#EAE4D7]">
              <button
                onClick={() => {
                  const id = activeIssueDetail.id;
                  const title = activeIssueDetail.titleEn;
                  setActiveIssueDetail(null);
                  onOpenCopilot(`Analyze issue ${id}: ${title}`);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-[#F6F4EE] hover:bg-[#EFECE3] border border-[#D8D1C2] text-[#17191C] font-medium cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-[#A66E1A]" />
                <span>Open in Briefing Desk</span>
              </button>
              <button
                onClick={() => {
                  setActiveIssueDetail(null);
                  setCurrentRoute('action-tracker');
                }}
                className="px-4 py-2 rounded bg-[#132620] hover:bg-[#1B362D] text-[#FFFDF9] font-medium cursor-pointer"
              >
                Issue Executive Direction
              </button>
            </div>
          </div>
        </ModalWrapper>
      )}
    </div>
  );
};
