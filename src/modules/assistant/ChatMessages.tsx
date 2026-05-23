import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { ChatMessage } from '../../data/types';
import { Sparkles, User } from 'lucide-react';
import InlineMiniChart from './InlineMiniChart';
import ReactMarkdown from 'react-markdown';

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="w-8 h-8 rounded-lg bg-diamond-gold/10 flex items-center justify-center shrink-0">
        <Sparkles className="w-4 h-4 text-diamond-gold" />
      </div>
      <div className="bg-surface-panel border border-surface-border rounded-xl px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-text-secondary">正在检索数据</span>
          <span className="flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-1 h-1 rounded-full bg-diamond-gold"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ChatMessages({ messages, isTyping }: { messages: ChatMessage[]; isTyping: boolean }) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto px-6 py-4 space-y-1">
      {messages.length === 0 && (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <Sparkles className="w-10 h-10 text-diamond-gold/30 mx-auto mb-3" />
            <p className="text-text-secondary text-sm">我是钻石精工 AI 助手</p>
            <p className="text-text-secondary text-xs mt-1">可以问我关于机床精度、达标率、维护建议等问题</p>
          </div>
        </div>
      )}
      {messages.map((msg) => (
        <motion.div
          key={msg.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex items-start gap-3 py-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
        >
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
            msg.role === 'assistant' ? 'bg-diamond-gold/10' : 'bg-diamond-ice/10'
          }`}>
            {msg.role === 'assistant' ? (
              <Sparkles className="w-4 h-4 text-diamond-gold" />
            ) : (
              <User className="w-4 h-4 text-diamond-ice" />
            )}
          </div>
          <div className={`max-w-[75%] ${msg.role === 'user' ? 'text-right' : ''}`}>
            <div className={`rounded-xl px-4 py-3 ${
              msg.role === 'user'
                ? 'bg-diamond-ice/10 border border-diamond-ice/20 text-text-primary'
                : 'bg-surface-panel border border-surface-border text-text-primary'
            }`}>
              <div className="text-sm leading-relaxed prose prose-invert prose-sm max-w-none">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            </div>
            {msg.hasChart && msg.chartData && (
              <div className="mt-2 bg-surface-panel border border-surface-border rounded-xl p-3">
                <InlineMiniChart machineName={msg.chartData.machineName} history={msg.chartData.history} />
              </div>
            )}
          </div>
        </motion.div>
      ))}
      {isTyping && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
}

export { TypingIndicator };
