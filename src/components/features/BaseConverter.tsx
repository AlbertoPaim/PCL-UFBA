"use client";

import { useState, useEffect } from "react";
import { convertBase, isValidInBase, NumberBase } from "@/lib/base-converter";
import { motion } from "framer-motion";
import { ArrowRightLeft } from "lucide-react";

const BASES: { id: NumberBase; label: string; placeholder: string }[] = [
  { id: 10, label: "Decimal", placeholder: "Ex: 255" },
  { id: 2, label: "Binário", placeholder: "Ex: 11111111" },
  { id: 8, label: "Octal", placeholder: "Ex: 377" },
  { id: 16, label: "Hexadecimal", placeholder: "Ex: FF" },
];

export function BaseConverter() {
  const [values, setValues] = useState<Record<NumberBase, string>>({
    10: "",
    2: "",
    8: "",
    16: "",
  });

  const [activeBase, setActiveBase] = useState<NumberBase | null>(null);

  const handleInputChange = (base: NumberBase, value: string) => {
    const uppercaseValue = value.toUpperCase();
    if (!isValidInBase(uppercaseValue, base)) return;

    setActiveBase(base);

    if (uppercaseValue === "") {
      setValues({ 10: "", 2: "", 8: "", 16: "" });
      return;
    }

    const newValues = { ...values };
    newValues[base] = uppercaseValue;

    BASES.forEach((b) => {
      if (b.id !== base) {
        newValues[b.id] = convertBase(uppercaseValue, base, b.id);
      }
    });

    setValues(newValues);
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-6 rounded-2xl bg-card border border-border/50 shadow-xl shadow-primary/5">
      <div className="flex items-center space-x-3 mb-8 text-primary">
        <ArrowRightLeft className="w-8 h-8" />
        <h2 className="text-3xl font-bold tracking-tight">Conversor de Bases</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BASES.map((base, index) => (
          <motion.div
            key={base.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col space-y-2"
          >
            <label
              htmlFor={`base-${base.id}`}
              className="text-sm font-semibold text-foreground/80 flex items-center justify-between"
            >
              <span>{base.label}</span>
              <span className="text-xs text-muted-foreground font-mono bg-muted px-2 py-0.5 rounded-full">
                Base {base.id}
              </span>
            </label>
            <input
              id={`base-${base.id}`}
              type="text"
              value={values[base.id]}
              onChange={(e) => handleInputChange(base.id, e.target.value)}
              placeholder={base.placeholder}
              className={`w-full px-4 py-3 rounded-xl border bg-background text-foreground font-mono transition-all duration-200 outline-none
                ${
                  activeBase === base.id
                    ? "border-primary ring-2 ring-primary/20 shadow-sm"
                    : "border-input hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/20"
                }
              `}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
