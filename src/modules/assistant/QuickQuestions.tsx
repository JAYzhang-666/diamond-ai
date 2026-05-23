import { motion } from 'framer-motion';
import { Zap, Target, Wrench, TrendingUp } from 'lucide-react';

const questions = [
  { text: '哪台机床精度最低？', icon: Zap },
  { text: '今天达标率是多少？', icon: Target },
  { text: '哪些机床需要维护？', icon: Wrench },
  { text: '精度趋势预测如何？', icon: TrendingUp },
];

interface Props {
  onAsk: (question: string) => void;
  disabled: boolean;
}

export default function QuickQuestions({ onAsk, disabled }: Props) {
  return (
    <div className="flex gap-2 flex-wrap">
      {questions.map((q) => (
        <motion.button
          key={q.text}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onAsk(q.text)}
          disabled={disabled}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-panel border border-surface-border text-xs text-text-secondary hover:text-diamond-gold hover:border-diamond-gold/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <q.icon className="w-3 h-3" />
          {q.text}
        </motion.button>
      ))}
    </div>
  );
}
