export type VariableCount = 2 | 3 | 4;
export type OutputValue = 0 | 1 | "X";

export interface TruthTableRow {
  index: number;
  inputs: number[];
  output: OutputValue;
}

/**
 * Generates an initial Truth Table for a given number of variables.
 */
export function generateTruthTable(variables: VariableCount): TruthTableRow[] {
  const numRows = Math.pow(2, variables);
  const table: TruthTableRow[] = [];

  for (let i = 0; i < numRows; i++) {
    const inputs = [];
    for (let v = variables - 1; v >= 0; v--) {
      inputs.push((i >> v) & 1);
    }
    table.push({
      index: i,
      inputs,
      output: 0, // default to 0
    });
  }

  return table;
}

/**
 * Maps variable index to its letter representation (A, B, C, D).
 */
export const VARIABLE_NAMES = ["A", "B", "C", "D"];

/**
 * Converts a minterm index to its boolean expression representation.
 * E.g., for 3 vars, index 6 (110) -> A B C'
 */
export function getMintermExpression(index: number, variables: VariableCount): string {
  let expr = "";
  for (let v = 0; v < variables; v++) {
    const bitIndex = variables - 1 - v;
    const bit = (index >> bitIndex) & 1;
    const varName = VARIABLE_NAMES[v];
    expr += bit === 1 ? varName : `${varName}'`;
  }
  return expr;
}
