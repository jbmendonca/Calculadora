"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const INTEGER_FORMATTER = new Intl.NumberFormat("en-us", {
  maximumFractionDigits: 0,
});

function formatOperand(operand: string | null) {
  if (operand == null || operand === "Error") return operand;
  if (!operand.includes(".")) {
    return INTEGER_FORMATTER.format(Number(operand));
  }
  const [integer, decimal] = operand.split('.');
  return `${INTEGER_FORMATTER.format(Number(integer))}.${decimal}`;
}

export default function CalcUPage() {
  const [currentOperand, setCurrentOperand] = useState('0');
  const [previousOperand, setPreviousOperand] = useState<string | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [overwrite, setOverwrite] = useState(true);

  const clear = () => {
    setCurrentOperand('0');
    setPreviousOperand(null);
    setOperation(null);
    setOverwrite(true);
  };

  const evaluate = (): string => {
    const prev = parseFloat(previousOperand as string);
    const current = parseFloat(currentOperand);

    if (isNaN(prev) || isNaN(current)) return "";

    let computation: number;
    switch (operation) {
      case '+':
        computation = prev + current;
        break;
      case '-':
        computation = prev - current;
        break;
      case '×':
        computation = prev * current;
        break;
      case '÷':
        if (current === 0) return "Error";
        computation = prev / current;
        break;
      default:
        return "";
    }
    return computation.toString();
  };

  const addDigit = (digit: string) => {
    if (currentOperand === "Error") {
      clear();
    }

    if (overwrite) {
      setCurrentOperand(digit);
      setOverwrite(false);
      return;
    }

    if (digit === '.' && currentOperand.includes('.')) return;
    if (currentOperand === '0' && digit !== '.') {
      setCurrentOperand(digit);
      return;
    }
    if (currentOperand.length >= 15) return;
    setCurrentOperand(current => `${current}${digit}`);
  };

  const chooseOperation = (op: string) => {
    if (currentOperand === "Error") {
      clear();
      return;
    }
    if (previousOperand == null) {
      setOperation(op);
      setPreviousOperand(currentOperand);
      setOverwrite(true);
      return;
    }

    const result = evaluate();
    setOperation(op);
    setPreviousOperand(result);
    setCurrentOperand(result);
    setOverwrite(true);
  };
  
  const compute = () => {
    if (operation == null || previousOperand == null || currentOperand === "Error") return;

    const result = evaluate();
    setCurrentOperand(result);
    setOperation(null);
    setPreviousOperand(null);
    setOverwrite(true);
  };

  const toggleSign = () => {
    if (currentOperand === '0' || currentOperand === 'Error') return;
    setCurrentOperand(current => (parseFloat(current) * -1).toString());
  };

  const percentage = () => {
    if (currentOperand === 'Error') return;
    setCurrentOperand(current => (parseFloat(current) / 100).toString());
    setOverwrite(true);
  };

  const buttonStyle = "h-16 md:h-20 text-2xl md:text-3xl font-semibold rounded-2xl shadow-lg active:shadow-sm focus-visible:ring-offset-4";
  const specialButtonStyle = `${buttonStyle} bg-secondary text-secondary-foreground hover:bg-secondary/90`;
  const operatorButtonStyle = `${buttonStyle} bg-primary text-primary-foreground hover:bg-primary/90`;
  const numberButtonStyle = `${buttonStyle} bg-accent text-accent-foreground hover:bg-accent/90`;

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background font-headline p-4">
      <Card className="w-full max-w-xs sm:max-w-sm p-4 bg-card/80 backdrop-blur-sm border-2 rounded-3xl shadow-2xl">
        <CardContent className="p-0">
          <div className="bg-muted text-right rounded-2xl p-4 mb-4">
            <div className="text-muted-foreground text-2xl break-words h-8 truncate text-right w-full">
              {previousOperand != null && `${formatOperand(previousOperand)} ${operation}`}
            </div>
            <div className="text-background text-5xl font-bold break-all" id="display">
              {formatOperand(currentOperand)}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3">
            <Button className={specialButtonStyle} onClick={clear}>AC</Button>
            <Button className={specialButtonStyle} onClick={toggleSign}>+/-</Button>
            <Button className={specialButtonStyle} onClick={percentage}>%</Button>
            <Button className={operatorButtonStyle} onClick={() => chooseOperation('÷')}>÷</Button>
            
            <Button className={numberButtonStyle} onClick={() => addDigit('7')}>7</Button>
            <Button className={numberButtonStyle} onClick={() => addDigit('8')}>8</Button>
            <Button className={numberButtonStyle} onClick={() => addDigit('9')}>9</Button>
            <Button className={operatorButtonStyle} onClick={() => chooseOperation('×')}>×</Button>
            
            <Button className={numberButtonStyle} onClick={() => addDigit('4')}>4</Button>
            <Button className={numberButtonStyle} onClick={() => addDigit('5')}>5</Button>
            <Button className={numberButtonStyle} onClick={() => addDigit('6')}>6</Button>
            <Button className={operatorButtonStyle} onClick={() => chooseOperation('-')}>-</Button>
            
            <Button className={numberButtonStyle} onClick={() => addDigit('1')}>1</Button>
            <Button className={numberButtonStyle} onClick={() => addDigit('2')}>2</Button>
            <Button className={numberButtonStyle} onClick={() => addDigit('3')}>3</Button>
            <Button className={operatorButtonStyle} onClick={() => chooseOperation('+')}>+</Button>
            
            <Button className={`${numberButtonStyle} col-span-2`} onClick={() => addDigit('0')}>0</Button>
            <Button className={numberButtonStyle} onClick={() => addDigit('.')}>.</Button>
            <Button className={operatorButtonStyle} onClick={compute}>=</Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
