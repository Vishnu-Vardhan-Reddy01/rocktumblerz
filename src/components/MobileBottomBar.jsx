import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, Calendar, MapPin } from 'lucide-react';

export default function MobileBottomBar({ onOpenStories, onOpenBooking }) {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-3 left-3 right-3 z-40 lg:hidden pointer-events-none">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="max-w-md mx-auto p-1.5 rounded-full bg-[#342213]/95 backdrop-blur-xl border border-white/20 shadow-2xl flex items-center justify-between gap-1 pointer-events-auto"
      >
        <button
          type="button"
          onClick={onOpenStories}
          className="flex-1 py-2 px-2.5 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-1.5 text-xs font-semibold cursor-pointer"
        >
          <Sparkles size={14} className="text-[#F6E7D5]" />
          <span>60-Sec Tour</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/centres')}
          className="py-2 px-3 rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-1 text-xs font-medium cursor-pointer"
        >
          <MapPin size={13} className="text-[#F6E7D5]" />
          <span>Centres</span>
        </button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={() => onOpenBooking?.('nanakramguda')}
          className="py-2.5 px-4 rounded-full bg-[#BF440F] hover:bg-[#9F2F2B] text-[#FFFFFF] font-bold text-xs shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
        >
          <Calendar size={13} />
          <span>Book Visit</span>
        </motion.button>
      </motion.div>
    </div>
  );
}
