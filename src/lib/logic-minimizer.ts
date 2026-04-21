import { VariableCount } from "./truth-table";

/**
 * Implements a heuristic or simplified Quine-McCluskey for up to 4 variables.
 */

function countSetBits(n: number) {
  let count = 0;
  while (n) {
    count += n & 1;
    n >>= 1;
  }
  return count;
}

interface Implicant {
  value: number; // The base value (minterm)
  mask: number; // The mask representing 'don't care' bits (1 means don't care)
  minterms: number[]; // Minterms covered by this implicant
  used: boolean;
}

function combine(a: Implicant, b: Implicant): Implicant | null {
  // They must have the same mask
  if (a.mask !== b.mask) return null;

  // They must differ by exactly one bit in their values
  const diff = a.value ^ b.value;
  if (diff === 0 || (diff & (diff - 1)) !== 0) return null; // Not exactly one bit

  // The differing bit must not be part of the mask
  if ((diff & a.mask) !== 0) return null;

  return {
    value: a.value & ~diff,
    mask: a.mask | diff,
    minterms: Array.from(new Set([...a.minterms, ...b.minterms])).sort((x, y) => x - y),
    used: false,
  };
}

export function minimize(minterms: number[], dontCares: number[], numVars: VariableCount): string {
  if (minterms.length === 0) return "0";
  const totalMinterms = 1 << numVars;
  if (minterms.length + dontCares.length === totalMinterms) return "1";

  // Step 1: Initialize prime implicants with minterms and don't cares
  let currentGroup: Implicant[] = [...minterms, ...dontCares].map((m) => ({
    value: m,
    mask: 0,
    minterms: [m],
    used: false,
  }));

  const primeImplicants: Implicant[] = [];

  // Step 2: Iteratively combine implicants
  while (currentGroup.length > 0) {
    const nextGroup: Implicant[] = [];
    const usedIndices = new Set<number>();

    for (let i = 0; i < currentGroup.length; i++) {
      for (let j = i + 1; j < currentGroup.length; j++) {
        const combined = combine(currentGroup[i], currentGroup[j]);
        if (combined) {
          currentGroup[i].used = true;
          currentGroup[j].used = true;
          // Check if already in nextGroup
          const exists = nextGroup.some(
            (c) => c.value === combined.value && c.mask === combined.mask
          );
          if (!exists) {
            nextGroup.push(combined);
          }
        }
      }
    }

    // Add unused to prime implicants
    for (const implicant of currentGroup) {
      if (!implicant.used) {
        primeImplicants.push(implicant);
      }
    }

    currentGroup = nextGroup;
  }

  // Step 3: Find essential prime implicants
  // For each original minterm (excluding don't cares), find which PIs cover it
  const mintermToPIs = new Map<number, Implicant[]>();
  for (const m of minterms) {
    mintermToPIs.set(m, primeImplicants.filter((pi) => pi.minterms.includes(m)));
  }

  const essentialPIs: Implicant[] = [];
  const coveredMinterms = new Set<number>();

  for (const [m, pis] of mintermToPIs.entries()) {
    if (pis.length === 1) {
      if (!essentialPIs.includes(pis[0])) {
        essentialPIs.push(pis[0]);
        pis[0].minterms.forEach((cm) => coveredMinterms.add(cm));
      }
    }
  }

  // Step 4: Greedily cover remaining minterms (simplified Petrick's method)
  const remainingPIs = primeImplicants.filter((pi) => !essentialPIs.includes(pi));
  const finalPIs = [...essentialPIs];

  while (coveredMinterms.size < minterms.length) {
    let bestPI = null;
    let maxNewCovered = 0;

    for (const pi of remainingPIs) {
      if (finalPIs.includes(pi)) continue;
      const newCovered = pi.minterms.filter(
        (m) => minterms.includes(m) && !coveredMinterms.has(m)
      ).length;

      if (newCovered > maxNewCovered) {
        maxNewCovered = newCovered;
        bestPI = pi;
      }
    }

    if (bestPI) {
      finalPIs.push(bestPI);
      bestPI.minterms.forEach((m) => coveredMinterms.add(m));
    } else {
      break; // Should not happen if inputs are correct
    }
  }

  // Format the output
  const variables = ["A", "B", "C", "D"];
  const terms: string[] = [];

  for (const pi of finalPIs) {
    let term = "";
    for (let i = 0; i < numVars; i++) {
      const bitIndex = numVars - 1 - i;
      const isDontCare = (pi.mask & (1 << bitIndex)) !== 0;
      if (!isDontCare) {
        const bit = (pi.value & (1 << bitIndex)) !== 0 ? 1 : 0;
        term += bit === 1 ? variables[i] : `${variables[i]}'`;
      }
    }
    terms.push(term);
  }

  return terms.join(" + ");
}
