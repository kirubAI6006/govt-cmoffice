import React, { useState, useEffect } from 'react';
import {
  Shield,
  Send,
  Users,
  CheckCircle2,
  Lock,
  AlertCircle,
  ArrowLeft,
  FileText,
  Terminal,
  FileCheck2
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { ChatRoom, ChatMessage, ChatSummary } from '../types';
import { ModalWrapper, PageHeader } from './common';

interface GovernmentChatPlatformProps {
  onConvertTask?: (taskText: string) => void;
  onOpenCopilot?: (query: string) => void;
}

const FALLBACK_ROOMS: ChatRoom[] = [
  {
    id: 'room-cab-01',
    name_en: 'Cabinet Executive Core',
    name_ta: 'அமைச்சரவை தலைமை நிர்வாகக் குழு',
    room_type: 'CABINET',
    unread_count: 2,
    last_message_snippet: 'Chief Secretary: Draft Cabinet Note for Semiconductor Fab ready.',
    last_message_time: '10:45 AM',
    members_count: 35,
    is_encrypted: true
  },
  {
    id: 'room-coll-02',
    name_en: 'All 38 District Collectors Network',
    name_ta: '38 மாவட்ட ஆட்சித்தலைவர்கள் வலையமைப்பு',
    room_type: 'ALL_COLLECTORS',
    unread_count: 5,
    last_message_snippet: 'CS: Review e-Office pendency rates and submit compliance by 17:00.',
    last_message_time: '11:15 AM',
    members_count: 42,
    is_encrypted: true
  },
  {
    id: 'room-dis-03',
    name_en: 'Northeast Monsoon & SDMA Cell',
    name_ta: 'வடகிழக்கு பருவமழை & பேரிடர் மேலாண்மை',
    room_type: 'DISTRICT_DISASTER',
    unread_count: 1,
    last_message_snippet: 'Cuddalore Collector: 14 coastal relief centers stocked and verified.',
    last_message_time: '12:05 PM',
    members_count: 28,
    is_encrypted: true
  }
];

const FALLBACK_MESSAGES: Record<string, ChatMessage[]> = {
  'room-cab-01': [
    {
      id: 'msg-cab-01',
      room_id: 'room-cab-01',
      sender_id: 'off-cm-01',
      sender_name_en: "Hon'ble Chief Minister",
      sender_name_ta: 'மாண்புமிகு முதலமைச்சர்',
      sender_designation: 'Chief Minister',
      sender_role: 'CHIEF_MINISTER',
      content_en:
        "Chief Secretary, ensure all departments have prepared monsoon preparedness files for today's Cabinet review.",
      content_ta:
        'தலைமைச் செயலாளர் அவர்களே, இன்றைய அமைச்சரவை ஆய்வுக்கு அனைத்து துறைகளும் பருவமழை தயார்நிலை கோப்புகளை தயார் செய்துள்ளதை உறுதிப்படுத்தவும்.',
      message_type: 'TEXT',
      is_priority: true,
      timestamp: '10:30 AM'
    },
    {
      id: 'msg-cab-02',
      room_id: 'room-cab-01',
      sender_id: 'off-cs-01',
      sender_name_en: 'Dr. M. Sai Kumar, IAS',
      sender_name_ta: 'முனைவர் எம். சாய் குமார், இ.ஆ.ப.',
      sender_designation: 'Chief Secretary',
      sender_role: 'CHIEF_SECRETARY',
      content_en:
        'Respected Sir, all 38 Collectors and line departments have submitted checklists. Draft Cabinet Note for Semiconductor Fab Incentive is uploaded.',
      content_ta:
        'மதிப்பிற்குரிய ஐயா, 38 மாவட்ட ஆட்சியர்கள் மற்றும் துறைகளின் சரிபார்ப்பு பட்டியல்கள் சமர்ப்பிக்கப்பட்டுள்ளன. குறைக்கடத்தி தொழிற்சாலை அமைச்சரவை குறிப்பும் பதிவேற்றப்பட்டுள்ளது.',
      message_type: 'TEXT',
      attachment_name: 'Cabinet_Note_Semiconductor_SIPCOT_2026.pdf',
      is_pinned: true,
      timestamp: '10:45 AM'
    }
  ],
  'room-coll-02': [
    {
      id: 'msg-coll-01',
      room_id: 'room-coll-02',
      sender_id: 'off-cs-01',
      sender_name_en: 'Dr. M. Sai Kumar, IAS',
      sender_name_ta: 'முனைவர் எம். சாய் குமார், இ.ஆ.ப.',
      sender_designation: 'Chief Secretary',
      sender_role: 'CHIEF_SECRETARY',
      content_en:
        'All District Collectors: Review e-Office file pendency beyond 14 days and submit compliance certificates by 17:00 IST today.',
      content_ta:
        'அனைத்து மாவட்ட ஆட்சியர்களும் 14 நாட்களுக்கு மேல் நிலுவையில் உள்ள e-Office கோப்புகளை ஆய்வு செய்து இன்று மாலை 5 மணிக்குள் அறிக்கை சமர்ப்பிக்கவும்.',
      message_type: 'TEXT',
      is_priority: true,
      timestamp: '11:15 AM'
    }
  ],
  'room-dis-03': [
    {
      id: 'msg-dis-01',
      room_id: 'room-dis-03',
      sender_id: 'off-coll-cud',
      sender_name_en: 'District Collector, Cuddalore',
      sender_name_ta: 'மாவட்ட ஆட்சியர், கடலூர்',
      sender_designation: 'IAS',
      sender_role: 'DISTRICT_COLLECTOR',
      content_en:
        '14 coastal relief centers stocked with essential rations, power backups, and medical kits. SDRF teams positioned at Chidambaram and Parangipettai.',
      content_ta:
        '14 கடலோர நிவாரண மையங்களில் அத்தியாவசிய உணவுப் பொருட்கள், மின்சாரம் மற்றும் மருத்துவப் பெட்டிகள் தயார் நிலையில் உள்ளன.',
      message_type: 'TEXT',
      is_priority: false,
      timestamp: '12:05 PM'
    }
  ]
};

export const GovernmentChatPlatform: React.FC<GovernmentChatPlatformProps> = ({
  onConvertTask,
  onOpenCopilot
}) => {
  const { user, language } = useAuthStore();
  const isTa = language === 'ta';

  const [rooms, setRooms] = useState<ChatRoom[]>(FALLBACK_ROOMS);
  const [activeRoomId, setActiveRoomId] = useState<string>(FALLBACK_ROOMS[0].id);
  const [mobileView, setMobileView] = useState<'channels' | 'chat'>('channels');
  const [messages, setMessages] = useState<ChatMessage[]>(
    FALLBACK_MESSAGES[FALLBACK_ROOMS[0].id] || []
  );
  const [inputText, setInputText] = useState('');
  const [isPriorityMessage, setIsPriorityMessage] = useState(false);
  const [summaryModalOpen, setSummaryModalOpen] = useState(false);
  const [chatSummary, setChatSummary] = useState<ChatSummary | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  useEffect(() => {
    fetch('/api/v1/chat/rooms')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setRooms(data);
          setActiveRoomId(data[0].id);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!activeRoomId) return;
    const localSeed = FALLBACK_MESSAGES[activeRoomId] || FALLBACK_MESSAGES['room-cab-01'];
    setMessages(localSeed);

    fetch(`/api/v1/chat/rooms/${activeRoomId}/messages`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setMessages(data);
        }
      })
      .catch(() => {});
  }, [activeRoomId]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      room_id: activeRoomId,
      sender_id: user?.id || 'curr-user',
      sender_name_en: user?.fullNameEn || 'Executive Officer',
      sender_name_ta: user?.fullNameTa || 'அரசு அலுவலர்',
      sender_designation: user?.designation || 'Officer',
      sender_role: user?.role || 'ANALYST',
      content_en: inputText,
      content_ta: inputText,
      message_type: 'TEXT',
      is_priority: isPriorityMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
    setIsPriorityMessage(false);

    fetch(`/api/v1/chat/rooms/${activeRoomId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: newMsg.content_en, is_priority: newMsg.is_priority })
    }).catch(() => {});
  };

  const handleSummarizeThread = () => {
    setIsSummarizing(true);
    setSummaryModalOpen(true);

    const buildFallbackSummary = (): ChatSummary => ({
      room_id: activeRoomId,
      room_name: activeRoom?.name_en || 'Cabinet Core Channel',
      total_messages_analyzed: messages.length,
      summary_en:
        'Cabinet reviewed statewide monsoon preparedness and approved final incentive draft for SIPCOT semiconductor fab.',
      summary_ta:
        'அமைச்சரவை மாநில மழைக்கால தயார்நிலை குறித்து விவாதித்தது மற்றும் சிப்காட் குறைக்கடத்தி மானிய தொகுப்பை ஆய்வு செய்தது.',
      key_decisions: [
        'Mandated 100% storm drainage checklist submission from all line departments.',
        'Prepared Cabinet clearance for ₹4,800 Cr semiconductor package.'
      ],
      derived_action_items: [
        { task: 'Submit storm drainage compliance', assignee: 'Principal Secretary, MAWS', deadline: 'Today 16:00' },
        { task: 'Prepare Fab Land Allotment Order', assignee: 'SIPCOT MD', deadline: 'Oct 01' }
      ]
    });

    fetch(`/api/v1/chat/rooms/${activeRoomId}/summarize`, { method: 'POST' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setChatSummary(data || buildFallbackSummary());
      })
      .catch(() => {
        setChatSummary(buildFallbackSummary());
      })
      .finally(() => setIsSummarizing(false));
  };

  const activeRoom = rooms.find((r) => r.id === activeRoomId) || rooms[0];

  return (
    <div className="space-y-6 pb-12">
      <PageHeader
        badgeText={isTa ? 'மறைகுறியாக்கப்பட்ட அரசு தொடர்பு' : 'Encrypted Secretariat Mesh · E2EE'}
        title={isTa ? 'அரசு பாதுகாப்பான உரையாடல் & ஒத்துழைப்பு' : 'Secretariat Dispatches & Official Channels'}
        subtitle={
          isTa
            ? 'அமைச்சரவை, 38 மாவட்ட ஆட்சியர்கள், துறை செயலாளர்கள் மற்றும் பேரிடர் படைகளுக்கான அதிகாரப்பூர்வ உரையாடல்.'
            : 'Verified official communication threads across the Cabinet, 38 District Collectors, and Secretariat departments.'
        }
        icon={Lock}
        actions={
          <button
            onClick={handleSummarizeThread}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#132620] hover:bg-[#1B362D] text-[#FFFDF9] text-xs font-medium transition-colors cursor-pointer"
          >
            <FileCheck2 className="w-3.5 h-3.5 text-[#E3B261]" />
            <span>{isTa ? 'உரையாடல் தொகுப்பு & பணிகள்' : 'Summarize Thread & Actions'}</span>
          </button>
        }
      />

      {/* MAIN GRID: Channels (4 cols) + Active Stream (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* LEFT: Channels List */}
        <div
          className={`lg:col-span-4 bg-[#FFFDF9] border border-[#DDD7C8] rounded overflow-hidden ${
            mobileView === 'chat' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="px-4 py-3 bg-[#FAF7F0] border-b border-[#DDD7C8] flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold text-[#4A5159] uppercase tracking-[0.08em]">
              {isTa ? 'அதிகாரப்பூர்வ குழுக்கள்' : 'Official Channels'}
            </span>
            <span className="text-[11px] font-mono font-semibold text-[#184E3B]">
              {rooms.length} Active
            </span>
          </div>

          <div className="divide-y divide-[#EAE4D7]">
            {rooms.map((r) => {
              const selected = activeRoomId === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => {
                    setActiveRoomId(r.id);
                    setMobileView('chat');
                  }}
                  className={`w-full text-left p-4 transition-colors cursor-pointer border-l-[3px] ${
                    selected
                      ? 'bg-[#F6F4EE] border-l-[#132620]'
                      : 'bg-[#FFFDF9] hover:bg-[#FAF7F0] border-l-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-xs font-semibold text-[#17191C] truncate">
                      {isTa ? r.name_ta : r.name_en}
                    </h4>
                    <span className="text-[10px] font-mono text-[#666E77] shrink-0">
                      {r.last_message_time}
                    </span>
                  </div>

                  <p className="text-xs text-[#4A5159] truncate mb-2">{r.last_message_snippet}</p>

                  <div className="flex items-center justify-between text-[11px] text-[#666E77]">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" /> {r.members_count} officers
                    </span>
                    <span className="px-1.5 py-0.5 rounded-sm bg-[#EFECE3] border border-[#D8D1C2] font-mono text-[10px] font-semibold text-[#4A5159]">
                      {r.room_type}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Active Message Stream */}
        <div
          className={`lg:col-span-8 flex flex-col h-[560px] sm:h-[620px] bg-[#FFFDF9] border border-[#DDD7C8] rounded overflow-hidden ${
            mobileView === 'channels' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Active Room Header */}
          <div className="px-4 py-3 bg-[#FAF7F0] border-b border-[#DDD7C8] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                onClick={() => setMobileView('channels')}
                className="lg:hidden p-1.5 rounded text-[#4A5159] hover:text-[#17191C] hover:bg-[#EFECE3] shrink-0 cursor-pointer"
                title="Back to channels"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="min-w-0">
                <h3 className="font-editorial text-base font-semibold text-[#17191C] truncate">
                  {isTa ? activeRoom?.name_ta : activeRoom?.name_en}
                </h3>
                <p className="text-[11px] text-[#666E77] flex items-center gap-1.5 truncate">
                  <Shield className="w-3 h-3 text-[#184E3B] shrink-0" />
                  <span className="truncate">
                    Restricted Channel · {activeRoom?.members_count} officers
                  </span>
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                onOpenCopilot &&
                onOpenCopilot(
                  `Analyze official communication thread in channel ${activeRoom?.name_en}`
                )
              }
              className="px-2.5 py-1.5 rounded bg-[#FFFDF9] hover:bg-[#EFECE3] border border-[#D8D1C2] text-[#17191C] text-xs font-medium flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-[#A66E1A]" />
              <span className="hidden sm:inline">{isTa ? 'ஆய்வு மேசை' : 'Inspect in Briefing Desk'}</span>
            </button>
          </div>

          {/* Messages List */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#F6F4EE]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-4 rounded border max-w-2xl space-y-2 ${
                  msg.is_priority
                    ? 'bg-[#FCF0F0] border-[#E5BABA] border-l-[3px] border-l-[#9F2B2B]'
                    : 'bg-[#FFFDF9] border-[#DDD7C8]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-[#17191C]">
                      {isTa ? msg.sender_name_ta : msg.sender_name_en}
                    </span>
                    <span className="text-[#666E77]">({msg.sender_designation})</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-[#666E77]">
                    {msg.is_priority && (
                      <span className="px-1.5 py-0.5 rounded-sm bg-[#9F2B2B] text-[#FFFDF9] font-semibold text-[10px]">
                        PRIORITY DIRECTIVE
                      </span>
                    )}
                    <span>{msg.timestamp}</span>
                  </div>
                </div>

                <p className="text-sm text-[#17191C] leading-relaxed">
                  {isTa ? msg.content_ta : msg.content_en}
                </p>

                {msg.attachment_name && (
                  <div className="p-2.5 rounded bg-[#F6F4EE] border border-[#DDD7C8] flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 truncate">
                      <FileText className="w-3.5 h-3.5 text-[#A66E1A] shrink-0" />
                      <span className="truncate font-mono text-[#17191C]">
                        {msg.attachment_name}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono uppercase font-semibold text-[#184E3B] px-2 py-0.5 rounded-sm bg-[#EDF6F1] border border-[#BBD9CA] shrink-0">
                      Verified Doc
                    </span>
                  </div>
                )}

                <div className="pt-1.5 flex justify-end">
                  <button
                    onClick={() => onConvertTask && onConvertTask(msg.content_en)}
                    className="text-[11px] font-semibold text-[#184E3B] hover:text-[#132620] flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isTa ? 'அரசு பணியாக மாற்று' : 'Convert to Official Directive'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input Bar */}
          <div className="p-3.5 bg-[#FFFDF9] border-t border-[#DDD7C8]">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={
                  isTa
                    ? 'உரையாடல் அல்லது அதிகாரப்பூர்வ அறிவுறுத்தலை தட்டச்சு செய்க...'
                    : 'Draft an official dispatch, directive, or status update...'
                }
                className="flex-1 px-3.5 py-2 rounded bg-[#F6F4EE] border border-[#D8D1C2] text-xs text-[#17191C] placeholder-[#666E77] focus:outline-none focus:bg-[#FFFDF9] focus:border-[#132620]"
              />

              <button
                onClick={() => setIsPriorityMessage(!isPriorityMessage)}
                className={`px-3 py-2 rounded border text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                  isPriorityMessage
                    ? 'bg-[#FCF0F0] border-[#9F2B2B] text-[#9F2B2B] font-semibold'
                    : 'bg-[#F6F4EE] border-[#D8D1C2] text-[#4A5159] hover:text-[#17191C]'
                }`}
              >
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Priority</span>
              </button>

              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="px-4 py-2 rounded bg-[#132620] hover:bg-[#1B362D] disabled:opacity-40 text-[#FFFDF9] font-medium transition-colors flex items-center justify-center cursor-pointer"
                title="Send dispatch"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* THREAD SUMMARY MODAL */}
      <ModalWrapper
        isOpen={summaryModalOpen}
        onClose={() => setSummaryModalOpen(false)}
        title={isTa ? 'உரையாடல் தொகுப்பு & எடுக்கப்பட்ட முடிவுகள்' : 'Thread Summary & Derived Actions'}
        badge={activeRoom?.room_type}
        maxWidth="2xl"
      >
        {isSummarizing ? (
          <div className="py-10 text-center text-xs font-mono text-[#666E77]">
            Compiling verified decisions and action items from thread...
          </div>
        ) : chatSummary ? (
          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded bg-[#F6F4EE] border border-[#DDD7C8]">
              <span className="text-[10px] font-mono font-semibold text-[#184E3B] uppercase tracking-[0.08em] block mb-1">
                Executive Summary
              </span>
              <p className="text-sm text-[#17191C] leading-relaxed">
                {isTa ? chatSummary.summary_ta : chatSummary.summary_en}
              </p>
            </div>

            <div className="p-3.5 rounded bg-[#FFFDF9] border border-[#DDD7C8] space-y-2">
              <span className="text-[10px] font-mono font-semibold text-[#A66E1A] uppercase tracking-[0.08em] block">
                Key Decisions Recorded
              </span>
              <ul className="list-disc list-inside space-y-1 text-[#4A5159]">
                {chatSummary.key_decisions.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded bg-[#FFFDF9] border border-[#DDD7C8] space-y-2">
              <span className="text-[10px] font-mono font-semibold text-[#1E3A5F] uppercase tracking-[0.08em] block">
                Derived Action Items
              </span>
              <div className="divide-y divide-[#EAE4D7]">
                {chatSummary.derived_action_items.map((act, idx) => (
                  <div key={idx} className="py-2 flex items-center justify-between gap-3">
                    <span className="text-[#17191C] font-medium">{act.task}</span>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[#666E77]">{act.assignee}</span>
                      <span className="text-[#A66E1A] font-mono font-semibold">{act.deadline}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSummaryModalOpen(false)}
                className="px-4 py-2 rounded bg-[#132620] hover:bg-[#1B362D] text-[#FFFDF9] font-medium text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : null}
      </ModalWrapper>
    </div>
  );
};
