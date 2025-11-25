import { useState } from 'react';

export function useCalculator() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState(''); // live preview
  const [justCalculated, setJustCalculated] = useState(false);

  const operators = ['+', '-', '×', '÷'];

  // Evaluate expression safely
  const evaluateExpression = (expr: string) => {
    if (!expr) {
      setResult('');
      return;
    }

    try {
      const lastChar = expr.slice(-1);

      // Don't evaluate if expression ends with operator
      if (operators.includes(lastChar)) {
        return; // keep last valid result
      }

      const safeExpr = expr.replace(/×/g, '*').replace(/÷/g, '/');
      const res = eval(safeExpr);

      setResult(String(res));
    } catch {
      setResult('');
    }
  };

  // Append numbers/operators
  const append = (input: string) => {
    let newExpr = expression;

    // Reset expression only if the previous action was a calculation
    // AND the input is a number or "."
    if (justCalculated && !operators.includes(input)) {
      newExpr = ''; // start fresh
      setResult('');
    }

    // Clear the justCalculated flag immediately so further inputs behave normally
    if (justCalculated) setJustCalculated(false);

    const lastChar = newExpr.slice(-1);

    // Prevent double operators
    if (operators.includes(lastChar) && operators.includes(input)) return;

    newExpr += input;
    setExpression(newExpr);

    // Live evaluation
    evaluateExpression(newExpr);
  };

  // Clear everything
  const clear = () => {
    setExpression('');
    setResult('');
    setJustCalculated(false);
  };

  // Delete last character
  const deleteLast = () => {
    const newExpr = expression.slice(0, -1);
    setExpression(newExpr);
    evaluateExpression(newExpr);
  };

  // Percent
  const percent = () => {
    try {
      const res = eval(expression.replace(/×/g, '*').replace(/÷/g, '/')) / 100;
      setResult(String(res));
      setJustCalculated(true);
    } catch {
      setResult('Error');
    }
  };

  // Parentheses
  const appendParenthesis = () => {
    const openCount = (expression.match(/\(/g) || []).length;
    const closeCount = (expression.match(/\)/g) || []).length;

    if (openCount > closeCount) append(')');
    else append('(');
  };

  // Calculate result
  const calculate = () => {
    try {
      const res = eval(expression.replace(/×/g, '*').replace(/÷/g, '/'));
      setExpression(String(res));
      setResult(''); // clear preview after calculation
      setJustCalculated(true);
    } catch {
      setResult('Error');
    }
  };

  return {
    expression,
    result,
    justCalculated,
    append,
    clear,
    deleteLast,
    percent,
    appendParenthesis,
    calculate,
  };
}
