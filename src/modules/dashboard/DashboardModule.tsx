import { motion } from 'framer-motion';
import CentralGaugeSection from './CentralGaugeSection';
import PrecisionChart from './PrecisionChart';
import MachineRanking from './MachineRanking';
import EventTimeline from './EventTimeline';
import MachineGrid from './MachineGrid';

export default function DashboardModule() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className="p-6 space-y-6"
    >
      <CentralGaugeSection />
      <div className="grid grid-cols-[2fr_1fr] gap-6">
        <PrecisionChart />
        <MachineRanking />
      </div>
      <div className="grid grid-cols-[1fr_2fr] gap-6">
        <EventTimeline />
        <MachineGrid />
      </div>
    </motion.div>
  );
}
