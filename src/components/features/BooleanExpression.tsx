"use client";

import { motion } from "framer-motion";

interface BooleanExpressionProps {
  expression: string;
}

export function BooleanExpression({ expression }: BooleanExpressionProps) {
  return (
    <div className="w-full bg-primary/5 border border-primary/20 rounded-2xl p-6 shadow-inner relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
      
      <h3 className="text-sm font-semibold text-primary/80 uppercase tracking-wider mb-2">
        Expressão Simplificada (SOP)
      </h3>
      
      <motion.div
        key={expression}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center"
      >
        <span className="text-2xl md:text-3xl font-mono font-bold text-foreground mr-4">
          S =
        </span>
        <div className="bg-background border border-border px-4 py-2 rounded-xl text-xl md:text-2xl font-mono text-primary font-bold shadow-sm overflow-x-auto whitespace-nowrap flex-1">
          {expression || "0"}
        </div>
      </motion.div>
    </div>
  );
}
