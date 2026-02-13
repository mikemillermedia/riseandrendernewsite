
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';
import { GearItem } from '../types';
import { Info } from 'lucide-react';

interface GearCardProps {
  item: GearItem;
  onClick: () => void;
}

const GearCard: React.FC<GearCardProps> = ({ item, onClick }) => {
  return (
    <motion.div
      className="group relative h-[350px] md:h-[450px] w-full overflow-hidden border border-white/5 bg-[#0a0a0a] cursor-pointer rounded-xl shadow-lg"
      whileHover={{ y: -10 }}
      onClick={onClick}
      data-hover="true"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="h-full w-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <span className="text-[10px] font-bold tracking-[0.2em] text-[#ff4d00] uppercase mb-2">
          {item.category}
        </span>
        <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-2 leading-tight">
          {item.name}
        </h3>
        <p className="text-sm text-slate-400 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {item.details}
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-white/30 group-hover:text-[#ff4d00] transition-colors">
          <Info className="w-4 h-4" />
          <span>View Selection Logic</span>
        </div>
      </div>
    </motion.div>
  );
};

export default GearCard;
