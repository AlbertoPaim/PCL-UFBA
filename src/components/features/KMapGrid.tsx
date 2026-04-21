"use client";

import { OutputValue } from "@/lib/truth-table";
import { motion } from "framer-motion";

interface KMapGridProps {
  variables: 2 | 3 | 4;
  outputs: Record<number, OutputValue>;
  onCellClick: (index: number) => void;
}

// Maps K-Map coordinates to Truth Table indices (Minterms)
const KMAP_LAYOUTS = {
  2: [ // A \ B
    [0, 1], // A=0
    [2, 3], // A=1
  ],
  3: [ // A \ BC
    [0, 1, 3, 2], // A=0
    [4, 5, 7, 6], // A=1
  ],
  4: [ // AB \ CD
    [0, 1, 3, 2],   // AB=00
    [4, 5, 7, 6],   // AB=01
    [12, 13, 15, 14], // AB=11
    [8, 9, 11, 10],   // AB=10
  ],
};

const HEADERS = {
  2: { rowLabel: "A", colLabel: "B", rows: ["0", "1"], cols: ["0", "1"] },
  3: { rowLabel: "A", colLabel: "BC", rows: ["0", "1"], cols: ["00", "01", "11", "10"] },
  4: { rowLabel: "AB", colLabel: "CD", rows: ["00", "01", "11", "10"], cols: ["00", "01", "11", "10"] },
};

export function KMapGrid({ variables, outputs, onCellClick }: KMapGridProps) {
  const layout = KMAP_LAYOUTS[variables];
  const headers = HEADERS[variables];

  return (
    <div className="w-full bg-card border border-border/50 rounded-2xl overflow-hidden shadow-xl shadow-primary/5">
      <div className="bg-muted/50 p-4 border-b border-border/50">
        <h3 className="text-lg font-semibold tracking-tight">Mapa de Karnaugh</h3>
      </div>
      
      <div className="p-6 overflow-x-auto flex justify-center">
        <div className="relative">
          {/* Diagonal slash for labels */}
          <div className="absolute top-0 left-0 w-16 h-12 border-b border-r border-border flex items-center justify-between p-1 text-xs font-bold text-muted-foreground">
            <span className="self-end">{headers.rowLabel}</span>
            <span className="self-start">{headers.colLabel}</span>
            <div className="absolute top-0 left-0 w-full h-full">
              <svg width="100%" height="100%">
                <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" className="text-border" />
              </svg>
            </div>
          </div>

          <table className="border-collapse mt-0 ml-0 relative z-10">
            <thead>
              <tr>
                <th className="w-16 h-12"></th>
                {headers.cols.map((col) => (
                  <th key={col} className="w-14 h-12 font-mono text-primary font-bold text-sm">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {layout.map((rowArr, rIdx) => (
                <tr key={rIdx}>
                  <th className="h-14 font-mono text-primary font-bold text-sm text-right pr-4">
                    {headers.rows[rIdx]}
                  </th>
                  {rowArr.map((mintermIndex) => {
                    const val = outputs[mintermIndex] ?? 0;
                    return (
                      <td key={mintermIndex} className="p-1">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => onCellClick(mintermIndex)}
                          className={`w-12 h-12 rounded-lg font-mono font-bold text-lg flex items-center justify-center transition-colors relative
                            ${
                              val === 1
                                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                                : val === "X"
                                ? "bg-amber-500 text-white shadow-md shadow-amber-500/20"
                                : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border/50"
                            }
                          `}
                        >
                          {val}
                          <span className="absolute bottom-0.5 right-1 text-[8px] opacity-40 font-normal">
                            m{mintermIndex}
                          </span>
                        </motion.button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
