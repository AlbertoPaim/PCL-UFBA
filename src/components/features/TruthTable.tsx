"use client";

import { TruthTableRow, VARIABLE_NAMES } from "@/lib/truth-table";
import { motion } from "framer-motion";

interface TruthTableProps {
  variables: 2 | 3 | 4;
  data: TruthTableRow[];
  onOutputChange: (index: number, newOutput: 0 | 1 | "X") => void;
}

export function TruthTable({ variables, data, onOutputChange }: TruthTableProps) {
  const vars = VARIABLE_NAMES.slice(0, variables);

  const toggleOutput = (index: number, current: 0 | 1 | "X") => {
    let next: 0 | 1 | "X";
    if (current === 0) next = 1;
    else if (current === 1) next = "X";
    else next = 0;
    onOutputChange(index, next);
  };

  return (
    <div className="w-full bg-card border border-border/50 rounded-2xl overflow-hidden shadow-xl shadow-primary/5">
      <div className="bg-muted/50 p-4 border-b border-border/50">
        <h3 className="text-lg font-semibold tracking-tight">Tabela Verdade</h3>
      </div>
      
      <div className="overflow-x-auto p-4">
        <table className="w-full text-sm text-center border-collapse">
          <thead>
            <tr>
              {vars.map((v) => (
                <th key={v} className="pb-3 px-2 font-bold text-primary border-b border-border">
                  {v}
                </th>
              ))}
              <th className="pb-3 px-2 font-bold text-foreground border-b border-border border-l-2">
                S
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <motion.tr
                key={row.index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                className="hover:bg-accent/50 transition-colors"
              >
                {row.inputs.map((val, colIdx) => (
                  <td key={colIdx} className="py-2 px-2 font-mono text-muted-foreground border-b border-border/50">
                    {val}
                  </td>
                ))}
                <td className="py-2 px-2 border-b border-border/50 border-l-2">
                  <button
                    onClick={() => toggleOutput(row.index, row.output)}
                    className={`w-8 h-8 rounded-md font-mono font-bold flex items-center justify-center mx-auto transition-all
                      ${
                        row.output === 1
                          ? "bg-primary/20 text-primary hover:bg-primary/30"
                          : row.output === "X"
                          ? "bg-amber-500/20 text-amber-500 hover:bg-amber-500/30"
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      }
                    `}
                  >
                    {row.output}
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
