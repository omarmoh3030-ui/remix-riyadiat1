/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface MathTextProps {
  text: string;
}

/**
 * A robust component to render mixed Arabic RTL text and LTR mathematical formulas.
 * It parses [math]...[/math] and [frac]num|den[/frac] blocks, ensuring perfect
 * typography and layout on mobile, tablet, and desktop devices.
 */
export const MathText: React.FC<MathTextProps> = ({ text }) => {
  if (!text) return null;

  // Split text by [math]...[/math] tags
  const parts = text.split(/(\[math\].*?\[\/math\])/g);

  return (
    <span className="leading-relaxed text-gray-800 tracking-wide text-right" style={{ direction: 'rtl' }}>
      {parts.map((part, partIdx) => {
        if (part.startsWith('[math]') && part.endsWith('[/math]')) {
          const rawMath = part.slice(6, -7);
          return <MathExpression key={partIdx} expression={rawMath} />;
        }

        // Handle superscript tags [sup]...[/sup] in regular text (e.g. سم2)
        if (part.includes('[sup]') && part.includes('[/sup]')) {
          const supParts = part.split(/(\[sup\].*?\[\/sup\])/g);
          return (
            <span key={partIdx}>
              {supParts.map((sp, spIdx) => {
                if (sp.startsWith('[sup]') && sp.endsWith('[/sup]')) {
                  return <sup key={spIdx} className="text-xs font-semibold select-none">{sp.slice(5, -6)}</sup>;
                }
                return sp;
              })}
            </span>
          );
        }

        return <span key={partIdx}>{part}</span>;
      })}
    </span>
  );
};

interface MathExpressionProps {
  expression: string;
}

const MathExpression: React.FC<MathExpressionProps> = ({ expression }) => {
  // Translate standard symbols first
  let cleaned = expression
    .replace(/\\in/g, '∈')
    .replace(/\\notin/g, '∉')
    .replace(/\\varnothing/g, '∅')
    .replace(/\\cap/g, '∩')
    .replace(/\\cup/g, '∪')
    .replace(/\\setminus/g, ' - ')
    .replace(/\\times/g, ' × ')
    .replace(/\\div/g, ' ÷ ')
    .replace(/\\pm/g, ' ± ')
    .replace(/\\infty/g, '∞')
    .replace(/\\mathbb\{R\}\^-\s*/g, 'ℝ⁻')
    .replace(/\\mathbb\{R\}/g, 'ℝ');

  // Let's parse nested items like [frac]...|...[/frac], exponents ^2, and roots \sqrt{...}
  // We'll return a nested react tree.
  return (
    <span 
      className="inline-flex items-center justify-center font-serif italic text-indigo-700 bg-indigo-50/50 hover:bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100/40 mx-1 select-all"
      style={{ direction: 'ltr', unicodeBidi: 'embed' }}
    >
      {renderComplexMath(cleaned)}
    </span>
  );
};

/**
 * Parses and renders complex math tokens recursively into React elements
 */
function renderComplexMath(mathStr: string): React.ReactNode {
  // Base case: empty
  if (!mathStr) return '';

  // 1. Parse Stacked Fractions first: [frac]num|den[/frac]
  const fracRegex = /\[frac\](.*?)\|(.*?)\[\/frac\]/;
  const fracMatch = mathStr.match(fracRegex);
  if (fracMatch) {
    const index = fracMatch.index!;
    const matchLen = fracMatch[0].length;
    const before = mathStr.substring(0, index);
    const after = mathStr.substring(index + matchLen);
    const numerator = fracMatch[1];
    const denominator = fracMatch[2];

    return (
      <>
        {renderComplexMath(before)}
        <span className="inline-flex flex-col items-center justify-center align-middle mx-1 leading-none text-center">
          <span className="text-[13px] border-b border-indigo-300 px-1 pb-[2px] font-serif font-medium block w-full text-center">
            {renderComplexMath(numerator)}
          </span>
          <span className="text-[13px] pt-[2px] font-serif font-medium block w-full text-center">
            {renderComplexMath(denominator)}
          </span>
        </span>
        {renderComplexMath(after)}
      </>
    );
  }

  // 2. Parse Cube Roots: ^3\sqrt{inner} or ^3\sqrt(inner) or ^3\sqrt{digit} or ^3\sqrt{expr}
  const cubeRootRegex = /(\^3|³)\\sqrt(?:\{([^}]+)\}|(?:\(([^)]+)\))|([0-9a-zA-Z\-+]+))/;
  const cubeRootMatch = mathStr.match(cubeRootRegex);
  if (cubeRootMatch) {
    const index = cubeRootMatch.index!;
    const matchLen = cubeRootMatch[0].length;
    const before = mathStr.substring(0, index);
    const after = mathStr.substring(index + matchLen);
    const inner = cubeRootMatch[2] || cubeRootMatch[3] || cubeRootMatch[4];

    return (
      <>
        {renderComplexMath(before)}
        <span className="inline-flex items-center justify-center align-middle mx-0.5">
          <sup className="text-[10px] font-serif font-bold text-indigo-700 select-none pr-[1px] -mr-[3px] -mt-[4px]">3</sup>
          <span className="text-base font-serif leading-none mt-[-2px] select-none text-indigo-600">√</span>
          <span className="border-t border-indigo-400 px-[3px] pb-[1px] text-[13px] font-serif font-semibold mt-[2px] leading-none bg-indigo-50/20">
            {renderComplexMath(inner)}
          </span>
        </span>
        {renderComplexMath(after)}
      </>
    );
  }

  // 3. Parse Square Roots: \sqrt{inner} or \sqrt(inner) or \sqrt[digit]
  const sqrtRegex = /\\sqrt(?:\{([^}]+)\}|(?:\(([^)]+)\))|([0-9a-zA-Z\-+]+))/;
  const sqrtMatch = mathStr.match(sqrtRegex);
  if (sqrtMatch) {
    const index = sqrtMatch.index!;
    const matchLen = sqrtMatch[0].length;
    const before = mathStr.substring(0, index);
    const after = mathStr.substring(index + matchLen);
    const inner = sqrtMatch[1] || sqrtMatch[2] || sqrtMatch[3];

    return (
      <>
        {renderComplexMath(before)}
        <span className="inline-flex items-center justify-center align-middle mx-0.5">
          <span className="text-base font-serif leading-none mt-[-2px] select-none text-indigo-600">√</span>
          <span className="border-t border-indigo-400 px-[3px] pb-[1px] text-[13px] font-serif font-semibold mt-[2px] leading-none bg-indigo-50/20">
            {renderComplexMath(inner)}
          </span>
        </span>
        {renderComplexMath(after)}
      </>
    );
  }

  // 4. Parse Exponents/Superscripts: x^{t+1} or 2^{x-1} or x^2 or a^3 or b^3
  const expRegex = /(\w+|\)|\])\^\{([^}]+)\}|(\w+|\)|\])\^([0-9a-zA-Z\-+]+)/;
  const expMatch = mathStr.match(expRegex);
  if (expMatch) {
    const index = expMatch.index!;
    const matchLen = expMatch[0].length;
    const before = mathStr.substring(0, index);
    const after = mathStr.substring(index + matchLen);
    
    const base = expMatch[1] || expMatch[3];
    const power = expMatch[2] || expMatch[4];

    return (
      <>
        {renderComplexMath(before)}
        <span className="inline-flex items-baseline">
          <span>{renderComplexMath(base)}</span>
          <sup className="text-[10px] font-serif font-bold text-indigo-800 -top-[0.45em] ml-[1px]">
            {power}
          </sup>
        </span>
        {renderComplexMath(after)}
      </>
    );
  }

  // Fallback: simple text nodes, replacing some inline operators
  return <span>{mathStr}</span>;
}
