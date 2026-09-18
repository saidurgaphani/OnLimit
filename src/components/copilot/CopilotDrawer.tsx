import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useFinanceData } from '../../context/FinanceDataContext';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

interface CopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentPageTitle?: string;
}

export const CopilotDrawer: React.FC<CopilotDrawerProps> = ({
  isOpen,
  onClose,
  currentPageTitle = 'Mission Control',
}) => {
  const { userProfile } = useAuth();
  const { personal, business } = useFinanceData();
  const isBusiness = userProfile?.accountType === 'business';

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: isBusiness
        ? `Hello! I am your Business Finance Copilot. I'm currently tracking your Revenue (${business.metrics.currency}${business.metrics.revenue.toLocaleString()}), Outflows, and Invoice Status. How can I assist your operational decisions today?`
        : `Hello! I am your Personal Finance Copilot. I'm monitoring your Cash position (${personal.metrics.currency}${personal.metrics.availableCash.toLocaleString()}) and 4 active priorities. Ask me anything about your spending, goals, or upcoming bills!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const quickPrompts = isBusiness
    ? [
        'Why did operating expenses increase?',
        'Which invoices should I follow up first?',
        'Can the business afford hiring 3 developers?',
        'Summarize cash flow runway for Q3',
      ]
    : [
        'Can I afford a ₹70,000 laptop purchase?',
        'Why did my spending increase this month?',
        'How can I reach my Emergency Fund goal faster?',
        'Show my upcoming bill commitments',
      ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');

    // Simulate AI Contextual Response
    setTimeout(() => {
      let aiText = '';
      const query = text.toLowerCase();

      if (isBusiness) {
        if (query.includes('afford') || query.includes('hire')) {
          aiText = `Based on your current cash reserves of ${business.metrics.currency}${business.metrics.currentCash.toLocaleString()} and monthly EBITDA, hiring 3 developers at ${business.metrics.currency}450,000/mo will reduce your cash runway from 11.2 months to 8.9 months. Operating profit margin remains healthy at 24.2%.`;
        } else if (query.includes('invoice') || query.includes('follow up')) {
          aiText = `You have 1 high-priority overdue invoice: #INV-2026-089 from Nexus Enterprise (${business.metrics.currency}340,000, 19 days overdue). Resolving this will improve end-of-month cash buffer by +10.8%.`;
        } else if (query.includes('expense')) {
          aiText = `Operating expenses spiked by 27% in Cloud Infrastructure (AWS sandbox instances). Terminating non-production clusters will save ${business.metrics.currency}68,000 monthly.`;
        } else {
          aiText = `Analyzing business financial metrics for page '${currentPageTitle}'... Net cash flow is currently +${business.metrics.currency}${business.metrics.netCashFlow.toLocaleString()} with 11.2 months of runway.`;
        }
      } else {
        if (query.includes('afford') || query.includes('laptop')) {
          aiText = `A ₹70,000 purchase will leave you with ₹415,000 in liquid cash. Your emergency buffer stays at 4.6 months (target is 6 months). It is manageable, but waiting 60 days preserves your 100% safety buffer!`;
        } else if (query.includes('spending')) {
          aiText = `Shopping category exceeded allocated budget by ₹6,400 this month. Reallocating from Entertainment (under-spent by ₹2,200) will keep your total monthly budget balanced.`;
        } else if (query.includes('goal')) {
          aiText = `Increasing your monthly SIP by ₹5,000 will accelerate your Emergency Fund completion date from November to September 2026!`;
        } else {
          aiText = `Here is your current financial context on '${currentPageTitle}': Monthly Income ₹185,000, Monthly Spending ₹92,400. You are saving 50.05% of your income!`;
        }
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-md flex justify-end transition-all">
      <div className="w-full max-w-md bg-zinc-950 border-l border-white/10 h-full flex flex-col justify-between shadow-2xl backdrop-blur-2xl relative text-white">
        {/* Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-white text-base tracking-tight">
                Financial Copilot
              </h3>
              <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                Context: {currentPageTitle} ({isBusiness ? 'Business' : 'Personal'})
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/[0.04] border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Message History */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-none">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'ai' && (
                <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[82%] p-3.5 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-white text-black font-medium rounded-2xl rounded-tr-xs shadow-lg'
                    : 'bg-zinc-900/90 border border-white/10 text-white/90 rounded-2xl rounded-tl-xs shadow-xl'
                }`}
              >
                <p>{msg.text}</p>
                <span
                  className={`text-[10px] font-mono block mt-1.5 text-right ${
                    msg.sender === 'user' ? 'text-black/50' : 'text-white/40'
                  }`}
                >
                  {msg.timestamp}
                </span>
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center text-white shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Prompts & Input Bar */}
        <div className="p-4 border-t border-white/10 bg-black/60 space-y-3">
          {/* Quick Prompts Horizontal Scroll */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {quickPrompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                className="px-3 py-1.5 rounded-full text-[11px] font-mono bg-white/[0.04] border border-white/10 text-white/70 hover:bg-white/10 hover:text-white hover:border-white/30 whitespace-nowrap transition-all cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Form Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Copilot a financial question..."
              className="flex-1 px-4 py-2.5 text-xs bg-zinc-900/80 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 h-11"
            />
            <button
              type="submit"
              className="w-11 h-11 rounded-xl bg-white text-black hover:bg-white/90 transition-all flex items-center justify-center shadow-lg cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
