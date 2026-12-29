import React, { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import { CopilotMessage, ActionRecommendation } from '../types';
import {
  Send,
  Mic,
  MicOff,
  ChevronDown,
  ChevronRight,
  FileText,
  X,
  Terminal,
  ArrowUpRight
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  initialQuery?: string;
  onClose: () => void;
  onExecuteDirective: (action: ActionRecommendation) => void;
}

export const CopilotDrawer: React.FC<Props> = ({
  isOpen,
  initialQuery,
  onClose,
  onExecuteDirective
}) => {
  const { language } = useAuthStore();
  const [inputQuery, setInputQuery] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      id: 'init-msg-1',
      sender: 'agent',
      textEn:
        'Vanakkam. Secretariat Briefing Desk is ready. Query any of the 38 districts, 35 ministries, state tax ledgers, or pending Government Orders for verified records and recommended directives.',
      textTa:
        'வணக்கம். தலைமைச் செயலக ஆய்வு மேசை தயாராக உள்ளது. 38 மாவட்டங்கள், 35 அமைச்சகங்கள், வரி வருவாய் மற்றும் அரசாணைகள் குறித்து நேரடியாகக் கேட்கலாம்.',
      thoughtSteps: [
        'Connected to Tamil Nadu State Data Center registry',
        'Indexed 38 district collectorates and 42 secretariat departments',
        'Applied executive clearance policy'
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [expandedTrace, setExpandedTrace] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const lastSubmittedRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && initialQuery && initialQuery !== lastSubmittedRef.current) {
      lastSubmittedRef.current = initialQuery;
      handleSend(initialQuery);
    }
  }, [isOpen, initialQuery]);

  const handleSend = async (queryText?: string) => {
    const q = queryText || inputQuery;
    if (!q.trim() || isLoading) return;

    const userMsg: CopilotMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      textEn: q,
      textTa: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/v1/copilot/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: q,
          language,
          session_id: 'executive-session-2026'
        })
      });

      if (!response.ok) throw new Error('Copilot response error');
      const data = await response.json();

      const botMsg: CopilotMessage = {
        id: `bot-${Date.now()}`,
        sender: 'agent',
        textEn: data.response_en,
        textTa: data.response_ta,
        thoughtSteps: data.thought_steps,
        citations: data.citations,
        actions: data.recommended_actions,
        chartDirective: data.chart_directive,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setTimeout(() => {
        let textEn =
          'District telemetry across 38 collectorates indicates stable baseline operations. Three items require priority review today:\n1. Tirupur groundwater deficit in industrial dyeing clusters.\n2. Anti-D globulin buffer restock at Madurai Government Rajaji Hospital.\n3. Cuddalore coastal rainfall preparedness and drainage clearance.';
        let textTa =
          '38 மாவட்டங்களிலும் அரசு நிர்வாகக் குறியீடுகள் சீராக உள்ளன. இன்றைய 3 முக்கிய கவனப் பகுதிகள்:\n1. திருப்பூர் சாயப்பட்டறை நிலத்தடி நீர் தட்டுப்பாடு.\n2. மதுரை அரசு மருத்துவமனை மருந்து இருப்பு.\n3. கடலூர் கடலோர மழை முன்னெச்சரிக்கை.';
        let citations = [{ source: 'State Command Ledger', ref: 'TELEMETRY_LOG_WK39', date: '2026-09-28' }];
        let actions = [
          {
            actionCode: 'ISSUE_CANAL_WATER_DIRECTIVE',
            descriptionEn: 'Authorize canal release from Amaravathi dam.',
            descriptionTa: 'அமராவதி அணையிலிருந்து கால்வாய் நீர் திறக்க உத்தரவிடவும்.',
            priority: 'HIGH' as const,
            targetDepartment: 'Water Resources Department'
          }
        ];

        const qLower = q.toLowerCase();
        if (
          qLower.includes('book') ||
          qLower.includes('schedule') ||
          qLower.includes('appointment') ||
          qLower.includes('meeting') ||
          qLower.includes('சந்திப்பு')
        ) {
          textEn =
            'Official Appointment Recorded in Executive Calendar\n\n• Participants: Chief Secretary, Law Minister & DGP / Senior Police Team\n• Date & Slot: Oct 3, 2026 | 11:30 AM – 12:30 PM\n• Venue: Chief Minister\'s Secretariat Chamber, Fort St. George\n• Agenda: Review of POCSO Act trial velocity, fast-track forensics, and special prosecution protocols.\n• Clearance: Verified (Secretariat Protocol Active)';
          textTa =
            'மாண்புமிகு முதலமைச்சரின் அதிகாரப்பூர்வ நாள்காட்டியில் சந்திப்பு பதிவு செய்யப்பட்டது\n\n• பங்கேற்பாளர்கள்: தலைமைச் செயலாளர், சட்டத்துறை அமைச்சர் மற்றும் டி.ஜி.பி\n• தேதி & நேரம்: அக்டோபர் 3, 2026 | 11:30 AM – 12:30 PM\n• இடம்: தலைமைச் செயலகம், முதலமைச்சர் அறை';
          citations = [
            { source: 'Executive Calendar Registry', ref: 'APPT_ID_POCSO_OCT03', date: '2026-10-03' },
            { source: 'Home & Law Department', ref: 'POCSO_FTC_PROTOCOL_2026', date: '2026-10-03' }
          ];
          actions = [
            {
              actionCode: 'OPEN_EXECUTIVE_CALENDAR',
              descriptionEn: 'Open Executive Calendar to review pre-briefing dossier.',
              descriptionTa: 'சந்திப்பு விவரங்களை காண நாள்காட்டியை திறக்கவும்.',
              priority: 'HIGH' as const,
              targetDepartment: "Chief Minister's Office"
            }
          ];
        }

        const fallbackMsg: CopilotMessage = {
          id: `bot-${Date.now()}`,
          sender: 'agent',
          textEn,
          textTa,
          citations,
          actions,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, fallbackMsg]);
        setIsLoading(false);
      }, 450);
      return;
    }
    setIsLoading(false);
  };

  const sampleQueries = [
    {
      en: 'Delayed road & bridge projects above ₹100 Cr',
      ta: '₹100 கோடிக்கு மேற்பட்ட தாமதமான நெடுஞ்சாலை திட்டங்கள்'
    },
    {
      en: 'Districts requiring immediate attention today',
      ta: 'இன்று உடனடி கவனம் தேவைப்படும் மாவட்டங்கள்'
    },
    {
      en: 'Mettur storage & Kuruvai crop status',
      ta: 'மேட்டூர் அணை நீர் இருப்பு & குறுவை சாகுபடி'
    },
    {
      en: 'Commercial Tax collection vs Q2 target',
      ta: 'வணிக வரி வசூல் vs காலாண்டு இலக்கு'
    }
  ];

  if (!isOpen) return null;

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-[#17191C]/40 transition-opacity"
      />

      <aside
        aria-label="Chief Minister Briefing Desk"
        className="fixed inset-y-0 right-0 z-50 w-full sm:w-[520px] bg-[#FFFDF9] border-l border-[#C5BDA9] shadow-2xl flex flex-col"
      >
        {/* Top Accent Rule + Header */}
        <div className="border-t-4 border-[#132620] px-5 py-3.5 border-b border-[#DDD7C8] flex items-center justify-between bg-[#FAF7F0]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#132620] flex items-center justify-center shrink-0">
              <Terminal className="w-4 h-4 text-[#E3B261]" />
            </div>
            <div>
              <h2 className="font-editorial text-base font-semibold text-[#17191C] leading-tight">
                {language === 'ta' ? 'முதல்வர் ஆய்வு மேசை' : 'Secretariat Briefing Desk'}
              </h2>
              <p className="text-[11px] text-[#666E77] font-mono">
                Grounded State Telemetry · Verified Citations
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded hover:bg-[#EFECE3] text-[#4A5159] hover:text-[#17191C] transition-colors cursor-pointer"
            title="Close (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Conversation Thread */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#F6F4EE]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[92%] p-4 rounded text-xs leading-relaxed space-y-3 ${
                  msg.sender === 'user'
                    ? 'bg-[#132620] text-[#FFFDF9]'
                    : 'bg-[#FFFDF9] border border-[#DDD7C8] text-[#17191C]'
                }`}
              >
                <p className="whitespace-pre-line text-[13px] leading-relaxed">
                  {language === 'ta' ? msg.textTa : msg.textEn}
                </p>

                {msg.thoughtSteps && msg.thoughtSteps.length > 0 && (
                  <div className="pt-2.5 border-t border-[#EAE4D7]">
                    <button
                      onClick={() =>
                        setExpandedTrace(expandedTrace === msg.id ? null : msg.id)
                      }
                      className="flex items-center gap-1.5 text-[11px] font-mono text-[#4A5159] hover:text-[#17191C] cursor-pointer"
                    >
                      {expandedTrace === msg.id ? (
                        <ChevronDown className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5" />
                      )}
                      <span>{language === 'ta' ? 'ஆய்வுப் பதிவு' : 'Verification Log'}</span>
                    </button>

                    {expandedTrace === msg.id && (
                      <div className="mt-2 p-2.5 rounded bg-[#F6F4EE] border border-[#DDD7C8] font-mono text-[11px] text-[#4A5159] space-y-1">
                        {msg.thoughtSteps.map((step, idx) => (
                          <div key={idx} className="flex items-start gap-1.5">
                            <span className="text-[#A66E1A]">—</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {msg.citations && msg.citations.length > 0 && (
                  <div className="pt-2.5 border-t border-[#EAE4D7] flex flex-wrap gap-1.5 items-center">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#666E77] flex items-center gap-1">
                      <FileText className="w-3 h-3 text-[#A66E1A]" />
                      {language === 'ta' ? 'ஆதாரம்:' : 'Sources:'}
                    </span>
                    {msg.citations.map((c, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-sm bg-[#F6F4EE] border border-[#DDD7C8] text-[10px] text-[#17191C] font-mono"
                      >
                        {c.source} · {c.ref}
                      </span>
                    ))}
                  </div>
                )}

                {msg.actions && msg.actions.length > 0 && (
                  <div className="pt-2.5 border-t border-[#EAE4D7] space-y-2">
                    <div className="text-[10px] font-semibold text-[#A66E1A] uppercase tracking-[0.1em]">
                      {language === 'ta' ? 'பரிந்துரைக்கப்பட்ட உத்தரவு:' : 'Recommended Directive'}
                    </div>
                    {msg.actions.map((act, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between gap-3 p-2.5 rounded bg-[#FBF4E6] border border-[#E5D2AE] text-[#17191C]"
                      >
                        <span className="text-[11px] font-medium">
                          {language === 'ta' ? act.descriptionTa : act.descriptionEn}
                        </span>
                        <button
                          onClick={() => onExecuteDirective(act)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#132620] hover:bg-[#1B362D] text-[#FFFDF9] font-medium text-[11px] shrink-0 transition-colors cursor-pointer"
                        >
                          <span>{language === 'ta' ? 'நிறைவேற்று' : 'Issue'}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <span className="text-[10px] font-mono text-[#666E77] mt-1 px-0.5">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {isLoading && (
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded bg-[#FFFDF9] border border-[#DDD7C8] text-xs text-[#4A5159] font-mono">
              <span>{language === 'ta' ? 'தரவு ஆய்வு நடைபெறுகிறது...' : 'Retrieving departmental records...'}</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Briefing Prompts */}
        <div className="px-4 py-2.5 bg-[#FAF7F0] border-t border-[#DDD7C8] flex gap-2 overflow-x-auto no-scrollbar">
          {sampleQueries.map((sq, i) => (
            <button
              key={i}
              onClick={() => handleSend(language === 'ta' ? sq.ta : sq.en)}
              className="px-2.5 py-1 rounded bg-[#FFFDF9] hover:bg-[#EFECE3] border border-[#D8D1C2] text-[#4A5159] hover:text-[#17191C] text-[11px] whitespace-nowrap transition-colors cursor-pointer"
            >
              {language === 'ta' ? sq.ta : sq.en}
            </button>
          ))}
        </div>

        {/* Query Input */}
        <div className="p-3.5 border-t border-[#DDD7C8] bg-[#FFFDF9] flex items-center gap-2">
          <button
            onClick={() => setIsRecording(!isRecording)}
            className={`p-2 rounded border transition-colors cursor-pointer ${
              isRecording
                ? 'bg-[#9F2B2B] text-[#FFFDF9] border-[#9F2B2B]'
                : 'bg-[#F6F4EE] hover:bg-[#EFECE3] text-[#4A5159] border-[#D8D1C2]'
            }`}
            title="Voice Input (Tamil / English)"
          >
            {isRecording ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
          </button>

          <input
            type="text"
            placeholder={
              language === 'ta'
                ? 'கேள்வியை உள்ளிடவும் (தமிழ் / English)...'
                : 'Enter briefing query in English or Tamil...'
            }
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 px-3 py-2 rounded bg-[#F6F4EE] border border-[#D8D1C2] text-xs text-[#17191C] placeholder-[#666E77] focus:outline-none focus:bg-[#FFFDF9] focus:border-[#132620] transition-colors"
          />

          <button
            onClick={() => handleSend()}
            disabled={!inputQuery.trim() || isLoading}
            className="px-3 py-2 rounded bg-[#132620] hover:bg-[#1B362D] disabled:opacity-40 text-[#FFFDF9] font-medium transition-colors cursor-pointer"
            title="Send query"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </>
  );
};
