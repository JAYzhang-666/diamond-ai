import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../../hooks/useAppContext';
import ChatMessages from './ChatMessages';
import QuickQuestions from './QuickQuestions';
import ChatInput from './ChatInput';
import { qaEntries, getInlineChartData } from '../../data';
import type { ChatMessage } from '../../data/types';
import { playMessageSent, playSearchResult } from '../../utils/sounds';

export default function AssistantModule() {
  const { machines } = useAppContext();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const findAnswer = useCallback(
    (question: string): { content: string; hasChart: boolean } => {
      const lower = question.toLowerCase();
      const machineMatch = question.match(/#(\d{1,2})/);
      if (machineMatch) {
        const num = machineMatch[1].padStart(2, '0');
        const m = machines.find((x) => x.id === `m${num}`);
        if (m) {
          const idx = qaEntries.findIndex((e) => e.keywords.includes('详细'));
          const resp = qaEntries[idx >= 0 ? idx : qaEntries.length - 1].response;
          return { content: resp([m]), hasChart: true };
        }
      }

      for (const entry of qaEntries) {
        if (entry.keywords.length === 0) continue;
        if (entry.keywords.some((kw) => lower.includes(kw))) {
          return { content: entry.response(machines), hasChart: entry.hasChart ?? false };
        }
      }

      const fallback = qaEntries[qaEntries.length - 1];
      return { content: fallback.response(machines), hasChart: false };
    },
    [machines]
  );

  const handleSend = useCallback(
    (text: string) => {
      const userMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: 'user',
        content: text,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);
      playMessageSent();

      const delay = 800 + Math.random() * 700;
      setTimeout(() => {
        const { content, hasChart } = findAnswer(text);
        const chartData = hasChart ? getInlineChartData(machines) : undefined;
        const aiMsg: ChatMessage = {
          id: `msg-${Date.now()}-ai`,
          role: 'assistant',
          content,
          timestamp: Date.now(),
          hasChart: !!chartData,
          chartData,
        };
        setMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
        playSearchResult();
      }, delay);
    },
    [findAnswer, machines]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className="flex flex-col h-[calc(100vh-56px)]"
    >
      <ChatMessages messages={messages} isTyping={isTyping} />
      <div className="px-6 pb-3">
        <QuickQuestions onAsk={handleSend} disabled={isTyping} />
      </div>
      <ChatInput onSend={handleSend} disabled={isTyping} />
    </motion.div>
  );
}
