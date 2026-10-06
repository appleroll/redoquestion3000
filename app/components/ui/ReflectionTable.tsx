"use client";

import React, { useEffect, useState } from 'react';
import { ReflectionRow } from '../types';

const blankRow = (): ReflectionRow => ({
  id: Math.random().toString(36).slice(2, 11),
  whatIDid: '',
  whyIWasWrong: '',
  correctThinking: '',
  trigger: '',
});

interface ReflectionTableProps {
  rows?: ReflectionRow[];
  onChange: (rows: ReflectionRow[]) => void;
}

const fields: { key: keyof Omit<ReflectionRow, 'id'>; label: string; hint: string }[] = [
  { key: 'whatIDid', label: 'Fumble', hint: 'How you made the mistake' },
  { key: 'whyIWasWrong', label: 'Reason', hint: 'Why you fumbled' },
  { key: 'correctThinking', label: 'Correct', hint: 'What you should have done' },
  { key: 'trigger', label: 'Remember', hint: 'A cue to remember next time' },
];

const isBlankRow = (row: ReflectionRow) =>
  fields.every(field => row[field.key].trim().length === 0);

const keepOneBlankRow = (rows: ReflectionRow[]) => {
  let blankRowKept = false;

  return rows.filter(row => {
    if (!isBlankRow(row)) return true;
    if (blankRowKept) return false;
    blankRowKept = true;
    return true;
  });
};

export function ReflectionTable({ rows, onChange }: ReflectionTableProps) {
  const [reflectionRows, setReflectionRows] = useState<ReflectionRow[]>(() => keepOneBlankRow(rows?.length ? rows : [blankRow()]));

  useEffect(() => {
    const nextRows = keepOneBlankRow(rows?.length ? rows : [blankRow()]);
    // Synchronize local editing state when the active question set changes.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReflectionRows(nextRows);

    if (rows && nextRows.length !== rows.length) {
      onChange(nextRows);
    }
    // The callback is intentionally excluded because the parent recreates it on render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows]);

  const updateRow = (id: string, key: keyof Omit<ReflectionRow, 'id'>, value: string) => {
    const updatedRows = reflectionRows.map(row => row.id === id ? { ...row, [key]: value } : row);
    const lastRow = updatedRows[updatedRows.length - 1];
    const isLastRowComplete = lastRow && fields.some(field => lastRow[field.key].trim().length > 0);
    const rowsWithBlank = isLastRowComplete ? [...updatedRows, blankRow()] : updatedRows;
    const nextRows = keepOneBlankRow(rowsWithBlank);

    setReflectionRows(nextRows);
    onChange(nextRows);
  };

  return (
    <section className="mx-4 mt-8 overflow-hidden md:mx-8">
      <div className=" px-5 py-5 md:px-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-stone-900">Mistake Table</h2>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="">
              {fields.map(field => (
                <th key={field.key} className="w-1/4 border-b border-stone-200 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-stone-600 md:px-5">
                  {field.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {reflectionRows.map(row => (
              <tr key={row.id} className="align-top">
                {fields.map(field => (
                  <td key={field.key} className="border-b border-stone-200 p-3 md:p-4">
                    <textarea
                      value={row[field.key]}
                      onChange={event => updateRow(row.id, field.key, event.target.value)}
                      placeholder={field.hint}
                      aria-label={field.label}
                      rows={3}
                      className="w-full resize-none bg-transparent text-sm leading-6 text-stone-800 outline-none placeholder:text-stone-400 focus:ring-0"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* <p className="flex items-center gap-2 px-5 py-3 text-xs text-stone-500 md:px-7">
        <Plus className="h-3.5 w-3.5" /> A new blank row appears when the current row is complete.
      </p> */}
    </section>
  );
}