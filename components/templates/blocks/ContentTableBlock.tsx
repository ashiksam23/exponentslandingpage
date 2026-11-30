import React from 'react';
import type { ContentTable } from '../../../types';

/** A real semantic table: <caption>, <th scope="col">, row headers <th scope="row">. Scrolls on mobile. */
export const ContentTableBlock: React.FC<{ table: ContentTable; className?: string }> = ({ table, className = '' }) => (
  <div className={`overflow-x-auto rounded border border-line ${className}`}>
    <table className="w-full min-w-[560px] border-collapse text-left">
      <caption className="border-b border-line px-5 py-3 text-left text-small text-muted">{table.caption}</caption>
      <thead>
        <tr className="border-b border-line bg-surface-2/60">
          {table.columns.map((c, i) => (
            <th key={`${c}-${i}`} scope="col" className="px-5 py-3 text-small font-semibold text-fg">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row, r) => (
          <tr key={r} className={r < table.rows.length - 1 ? 'border-b border-line' : ''}>
            {row.map((cell, i) =>
              i === 0 ? (
                <th key={i} scope="row" className="px-5 py-3 align-top text-small font-medium text-fg">
                  {cell}
                </th>
              ) : (
                <td key={i} className="px-5 py-3 align-top text-small text-muted">
                  {cell}
                </td>
              )
            )}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
