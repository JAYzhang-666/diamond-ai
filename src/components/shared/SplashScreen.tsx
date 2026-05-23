import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Diamond, Sparkles, Cpu, Database, BarChart3, MessageSquare } from 'lucide-react';

const taglines = [
  {
    title: '钻石精工 · AI 智能制造平台',
    desc: '人造钻石精密加工全链路智能化',
    icon: Diamond,
  },
  {
    title: '实时精度监控',
    desc: '15 台机床数据毫秒级采集 · 异常秒级预警',
    icon: BarChart3,
  },
  {
    title: 'RAG 企业知识库',
    desc: '40 篇技术文档 · 向量语义检索 · 智能问答',
    icon: Database,
  },
  {
    title: 'AI 模型驱动决策',
    desc: '每日自动生成分析报告 · 趋势预测 · 维护建议',
    icon: Cpu,
  },
  {
    title: '研发文献智库',
    desc: '18 篇学术论文 · 6 大研究领域 · 全文检索',
    icon: MessageSquare,
  },
];

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((p) => Math.min(p + Math.random() * 20, 100));
    }, 300);

    // Tagline cycling
    const taglineInterval = setInterval(() => {
      setStep((s) => s + 1);
    }, 1100);

    // Complete after all taglines shown
    const completeTimer = setTimeout(() => {
      clearInterval(progressInterval);
      clearInterval(taglineInterval);
      setProgress(100);
      setExiting(true);
      setTimeout(onComplete, 600);
    }, taglines.length * 1100 + 400);

    return () => {
      clearInterval(progressInterval);
      clearInterval(taglineInterval);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const currentTagline = taglines[Math.min(step, taglines.length - 1)];
  const Icon = currentTagline.icon;

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-[#060a10] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Background particles */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-diamond-gold/30 rotate-45"
                style={{
                  left: `${15 + Math.random() * 70}%`,
                  top: `${10 + Math.random() * 80}%`,
                }}
                animate={{
                  opacity: [0, 0.5, 0],
                  y: [0, -40 - Math.random() * 30],
                }}
                transition={{
                  duration: 3 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          {/* Central content */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Diamond logo */}
            <motion.div
              className="relative mb-10"
              animate={{
                scale: [1, 1.04, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="w-20 h-20 relative">
                {/* Outer glow ring */}
                <motion.div
                  className="absolute inset-[-12px] rounded-full"
                  style={{
                    background: 'radial-gradient(circle, rgba(212,175,55,0.2) 0%, transparent 70%)',
                  }}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Diamond shape */}
                <motion.div
                  className="w-full h-full flex items-center justify-center"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <div className="w-14 h-14 bg-diamond-gold/15 border-2 border-diamond-gold/40 rotate-45 rounded-sm flex items-center justify-center">
                    <Diamond className="w-7 h-7 text-diamond-gold -rotate-45" />
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Tagline section */}
            <div className="h-24 flex flex-col items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="flex flex-col items-center gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-px bg-diamond-gold/30" />
                    <Icon className="w-5 h-5 text-diamond-gold" />
                    <div className="w-8 h-px bg-diamond-gold/30" />
                  </div>
                  <h2 className="text-lg font-semibold text-text-primary tracking-wide">
                    {currentTagline.title}
                  </h2>
                  <p className="text-sm text-text-secondary/80">
                    {currentTagline.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress bar */}
            <div className="w-48 mt-8">
              <div className="flex justify-between text-[10px] text-text-secondary/50 mb-1.5">
                <span>系统初始化</span>
                <span>{Math.min(Math.round(progress), 100)}%</span>
              </div>
              <div className="h-0.5 bg-surface-border/30 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-diamond-gold/60 via-diamond-gold to-diamond-amber"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Bottom tag */}
            <motion.p
              className="absolute bottom-8 text-[11px] text-text-secondary/30 flex items-center gap-1.5"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Sparkles className="w-3 h-3" />
              钻石精工 · 智能制造 · v2.0
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
