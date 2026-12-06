"use client";

import React, { useEffect, useState } from "react";
import { Cell, Pie, PieChart, Tooltip } from "recharts";
import { formatCurrency } from "@/lib/config";
import { DonutSlice } from "@/lib/types";

export interface DonutChartProps {
  slices: DonutSlice[];
  totalAmount: number;
  centerLabel: string;
}

export function DonutChart({ slices, totalAmount, centerLabel }: DonutChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="flex flex-col items-center">
      {/* Donut chart with center total */}
      <div className="relative h-[210px] w-[210px] flex items-center justify-center">
        {mounted ? (
          <PieChart width={210} height={210}>
            <Pie
              data={slices}
              dataKey="percentage"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius={62}
              outerRadius={90}
              paddingAngle={3}
              cornerRadius={6}
              startAngle={90}
              endAngle={-270}
              stroke="none"
              isAnimationActive={false}
            >
              {slices.map((slice) => (
                <Cell key={slice.id} fill={slice.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, _name, item) => {
                const payload = item?.payload as DonutSlice | undefined;
                if (!payload) return [`${value}%`, ""];
                return [
                  `${formatCurrency(payload.amount)} (${payload.percentage}%)`,
                  payload.label,
                ];
              }}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #E2E8F0",
                fontSize: "12px",
                boxShadow: "0 8px 20px rgba(15,23,42,0.08)",
              }}
            />
          </PieChart>
        ) : (
          <div
            aria-hidden="true"
            className="h-[180px] w-[180px] rounded-full border-[26px] border-[var(--pp-tint-blue)]"
          />
        )}

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="text-[22px] font-semibold tracking-tight text-[var(--pp-text)] tabular-nums">
            {formatCurrency(totalAmount)}
          </span>
          <span className="text-xs text-[var(--pp-text-muted)] mt-0.5">{centerLabel}</span>
        </div>
      </div>

      {/* Two-column legend matching ui-reference.jpg */}
      <div className="mt-4 grid w-full grid-cols-1 min-[320px]:grid-cols-2 gap-x-6 gap-y-2.5">
        {slices.map((slice) => (
          <div key={slice.id} className="flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: slice.color }}
              />
              <span className="truncate text-[var(--pp-text-muted)]">{slice.label}</span>
            </div>
            <span className="font-semibold text-[var(--pp-text)] tabular-nums shrink-0">
              {slice.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
