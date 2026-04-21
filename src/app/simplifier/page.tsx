"use client";

import { useState, useEffect, useMemo } from "react";
import { TruthTable } from "@/components/features/TruthTable";
import { KMapGrid } from "@/components/features/KMapGrid";
import { BooleanExpression } from "@/components/features/BooleanExpression";
import { generateTruthTable, TruthTableRow, OutputValue, VariableCount } from "@/lib/truth-table";
import { minimize } from "@/lib/logic-minimizer";
import { motion } from "framer-motion";

export default function SimplifierPage() {
  const [variables, setVariables] = useState<VariableCount>(3);
  const [tableData, setTableData] = useState<TruthTableRow[]>([]);

  // Initialize table data when variables change
  useEffect(() => {
    setTableData(generateTruthTable(variables));
  }, [variables]);

  // Derived state for K-Map and Logic Minimizer
  const outputsMap = useMemo(() => {
    const map: Record<number, OutputValue> = {};
    tableData.forEach((row) => {
      map[row.index] = row.output;
    });
    return map;
  }, [tableData]);

  const { expression } = useMemo(() => {
    const minterms: number[] = [];
    const dontCares: number[] = [];

    tableData.forEach((row) => {
      if (row.output === 1) minterms.push(row.index);
      if (row.output === "X") dontCares.push(row.index);
    });

    const expr = minimize(minterms, dontCares, variables);
    return { expression: expr };
  }, [tableData, variables]);

  const handleOutputChange = (index: number, newOutput: OutputValue) => {
    setTableData((prev) =>
      prev.map((row) => (row.index === index ? { ...row, output: newOutput } : row))
    );
  };

  return (
    <div className="container mx-auto p-4 py-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
          Simplificador Lógico
        </h1>
        <p className="text-muted-foreground">
          Gere a tabela verdade, visualize no Mapa de Karnaugh e obtenha a expressão simplificada.
        </p>
      </div>

      <div className="flex items-center space-x-4 mb-8 bg-card p-4 rounded-2xl border border-border/50 inline-flex shadow-sm">
        <span className="text-sm font-medium">Número de Variáveis:</span>
        <div className="flex space-x-2">
          {[2, 3, 4].map((v) => (
            <button
              key={v}
              onClick={() => setVariables(v as VariableCount)}
              className={`w-10 h-10 rounded-lg font-semibold transition-all
                ${
                  variables === v
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }
              `}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {tableData.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Truth Table */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 xl:col-span-4"
          >
            <TruthTable variables={variables} data={tableData} onOutputChange={handleOutputChange} />
          </motion.div>

          {/* Right Column: K-Map & Expression */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-7 xl:col-span-8 flex flex-col space-y-8"
          >
            <KMapGrid
              variables={variables}
              outputs={outputsMap}
              onCellClick={(index) => {
                const current = outputsMap[index];
                let next: OutputValue = 0;
                if (current === 0) next = 1;
                else if (current === 1) next = "X";
                handleOutputChange(index, next);
              }}
            />
            
            <BooleanExpression expression={expression} />
          </motion.div>
        </div>
      )}
    </div>
  );
}
