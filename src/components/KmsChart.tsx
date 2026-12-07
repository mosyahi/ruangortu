"use client";

import { useMemo, useState } from "react";
import {
  evaluateGrowth,
  formatZScore,
  getCurveSeries,
} from "@/lib/anthropometry";
import type { Gender } from "@/types/child";

export interface KmsChartPoint {
  id: string;
  ageMonths: number;
  value: number;
  dateLabel: string;
  isBirth?: boolean;
  note?: string;
}

interface KmsChartProps {
  gender: Gender;
  indicator: "bbu" | "pbu" | "lku";
  maxMonth: 12 | 24 | 60;
  points: KmsChartPoint[];
}

export function KmsChart({
  gender,
  indicator,
  maxMonth,
  points,
}: KmsChartProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visiblePoints = useMemo(
    () =>
      points
        .filter((p) => p.ageMonths >= 0 && p.ageMonths <= maxMonth)
        .sort((a, b) => a.ageMonths - b.ageMonths),
    [points, maxMonth]
  );

  const curve = useMemo(
    () => getCurveSeries(indicator, gender, maxMonth),
    [indicator, gender, maxMonth]
  );

  const unit = indicator === "bbu" ? "kg" : "cm";
  const W = 640;
  const H = 270;
  const padL = 44;
  const padR = 46;
  const padT = 18;
  const padB = 34;

  const { minVal, maxVal, yTicks } = useMemo(() => {
    const refLow = Math.min(...curve.map((c) => c.sdNeg3));
    const refHigh = Math.max(...curve.map((c) => c.sdPos2));
    const dataValues = visiblePoints.map((p) => p.value);
    const rawMin = Math.min(refLow, ...(dataValues.length ? dataValues : [refLow]));
    const rawMax = Math.max(refHigh, ...(dataValues.length ? dataValues : [refHigh]));

    const step = indicator === "bbu" ? 2 : indicator === "lku" ? 4 : 10;
    const minV = Math.max(0, Math.floor((rawMin - step * 0.4) / step) * step);
    const maxV = Math.ceil((rawMax + step * 0.4) / step) * step;

    const ticks: number[] = [];
    for (let v = minV; v <= maxV; v += step) {
      ticks.push(v);
    }
    return { minVal: minV, maxVal: maxV, yTicks: ticks };
  }, [curve, visiblePoints, indicator]);

  const xPos = (month: number) =>
    padL + (month / maxMonth) * (W - padL - padR);
  const yPos = (val: number) =>
    H - padB - ((val - minVal) / Math.max(1, maxVal - minVal)) * (H - padT - padB);

  const buildLine = (getter: (pt: (typeof curve)[number]) => number) =>
    curve
      .map((pt) => `${xPos(pt.month).toFixed(1)},${yPos(getter(pt)).toFixed(1)}`)
      .join(" ");

  const buildBand = (
    topGetter: (pt: (typeof curve)[number]) => number,
    bottomGetter: (pt: (typeof curve)[number]) => number
  ) => {
    const top = curve
      .map((pt) => `${xPos(pt.month).toFixed(1)},${yPos(topGetter(pt)).toFixed(1)}`)
      .join(" L ");
    const bot = [...curve]
      .reverse()
      .map(
        (pt) =>
          `${xPos(pt.month).toFixed(1)},${yPos(bottomGetter(pt)).toFixed(1)}`
      )
      .join(" L ");
    return `M ${top} L ${bot} Z`;
  };

  const xTicks = useMemo(() => {
    const step = maxMonth === 12 ? 2 : maxMonth === 24 ? 4 : 12;
    const out: number[] = [];
    for (let m = 0; m <= maxMonth; m += step) out.push(m);
    return out;
  }, [maxMonth]);

  const lastCurve = curve[curve.length - 1];
  const childPolyline = visiblePoints
    .map((p) => `${xPos(p.ageMonths).toFixed(1)},${yPos(p.value).toFixed(1)}`)
    .join(" ");

  const activePoint =
    visiblePoints.find((p) => p.id === selectedId) ??
    visiblePoints[visiblePoints.length - 1] ??
    null;

  const activeEval = useMemo(() => {
    if (!activePoint) return null;
    const result = evaluateGrowth({
      gender,
      ageMonths: activePoint.ageMonths,
      weightKg: indicator === "bbu" ? activePoint.value : undefined,
      heightCm: indicator === "pbu" ? activePoint.value : undefined,
      headCm: indicator === "lku" ? activePoint.value : undefined,
    });
    return result[indicator];
  }, [activePoint, gender, indicator]);

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Grafik kurva KMS ${indicator.toUpperCase()} usia 0 sampai ${maxMonth} bulan`}
          className="h-auto w-full min-w-[460px]"
        >
          {/* Normal band (-2 SD to +1 SD for BB/U, -2 SD to +2 SD for PB/U & LK/U) */}
          <path
            d={buildBand(
              (pt) => (indicator === "bbu" ? pt.sdPos1 : pt.sdPos2),
              (pt) => pt.sdNeg2
            )}
            fill="#e8f3ec"
          />
          {/* Caution band (-3 SD to -2 SD) */}
          <path
            d={buildBand(
              (pt) => pt.sdNeg2,
              (pt) => pt.sdNeg3
            )}
            fill="#fdf3e3"
          />

          {/* Horizontal Grid & Y-axis labels */}
          {yTicks.map((val) => (
            <g key={val}>
              <line
                x1={padL}
                y1={yPos(val)}
                x2={W - padR}
                y2={yPos(val)}
                stroke="#e5e3dc"
                strokeWidth={1}
              />
              <text
                x={padL - 8}
                y={yPos(val) + 4}
                textAnchor="end"
                fill="#78716c"
                fontSize={11}
              >
                {val}
              </text>
            </g>
          ))}

          {/* X-axis ticks */}
          {xTicks.map((m) => (
            <g key={m}>
              <line
                x1={xPos(m)}
                y1={padT}
                x2={xPos(m)}
                y2={H - padB}
                stroke="#f0eee8"
                strokeWidth={1}
              />
              <text
                x={xPos(m)}
                y={H - 12}
                textAnchor="middle"
                fill="#78716c"
                fontSize={11}
              >
                {m} bln
              </text>
            </g>
          ))}

          {/* Reference WHO/Kemenkes curves */}
          <polyline
            fill="none"
            stroke="#9ca3af"
            strokeWidth={1}
            strokeDasharray="3 3"
            points={buildLine((pt) => pt.sdPos2)}
          />
          <polyline
            fill="none"
            stroke="#2f855a"
            strokeWidth={1.4}
            strokeDasharray="4 3"
            points={buildLine((pt) => pt.median)}
          />
          <polyline
            fill="none"
            stroke="#c07a24"
            strokeWidth={1.1}
            strokeDasharray="3 3"
            points={buildLine((pt) => pt.sdNeg2)}
          />
          <polyline
            fill="none"
            stroke="#c53030"
            strokeWidth={1}
            strokeDasharray="2 3"
            points={buildLine((pt) => pt.sdNeg3)}
          />

          {/* Curve right-side SD labels */}
          {lastCurve && (
            <g fontSize={10} fontWeight={500}>
              <text x={W - padR + 5} y={yPos(lastCurve.sdPos2) + 3} fill="#78716c">
                +2 SD
              </text>
              <text x={W - padR + 5} y={yPos(lastCurve.median) + 3} fill="#2f855a">
                Median
              </text>
              <text x={W - padR + 5} y={yPos(lastCurve.sdNeg2) + 3} fill="#b4690e">
                -2 SD
              </text>
              <text x={W - padR + 5} y={yPos(lastCurve.sdNeg3) + 3} fill="#b42318">
                -3 SD
              </text>
            </g>
          )}

          {/* Axis borders */}
          <line
            x1={padL}
            y1={H - padB}
            x2={W - padR}
            y2={H - padB}
            stroke="#d6d3c9"
            strokeWidth={1}
          />
          <line
            x1={padL}
            y1={padT}
            x2={padL}
            y2={H - padB}
            stroke="#d6d3c9"
            strokeWidth={1}
          />

          {/* Child actual trajectory */}
          {visiblePoints.length > 1 && (
            <polyline
              fill="none"
              stroke="#b85637"
              strokeWidth={2.25}
              strokeLinejoin="round"
              strokeLinecap="round"
              points={childPolyline}
            />
          )}

          {visiblePoints.map((pt) => {
            const cx = xPos(pt.ageMonths);
            const cy = yPos(pt.value);
            const isSelected = activePoint?.id === pt.id;
            return (
              <g
                key={pt.id}
                onClick={() => setSelectedId(pt.id)}
                className="cursor-pointer"
              >
                <circle cx={cx} cy={cy} r={12} fill="transparent" />
                {isSelected && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={7.5}
                    fill="#b85637"
                    fillOpacity={0.18}
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 4.8 : 3.8}
                  fill={pt.isBirth ? "#ffffff" : "#b85637"}
                  stroke="#b85637"
                  strokeWidth={2}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend + Selected Point Readout */}
      <div className="flex flex-col gap-2 border-t border-[#f0eee8] pt-3 text-xs sm:flex-row sm:items-center sm:justify-between">
        {activePoint ? (
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-stone-700">
            <span className="font-semibold text-stone-900">
              {activePoint.isBirth ? "Data Lahir" : activePoint.dateLabel}
            </span>
            <span className="text-stone-400">·</span>
            <span>Usia {activePoint.ageMonths} bln</span>
            <span className="text-stone-400">·</span>
            <span className="font-semibold text-[#b85637]">
              {activePoint.value} {unit}
            </span>
            {activeEval && (
              <>
                <span className="text-stone-400">·</span>
                <span className="text-stone-600">
                  {formatZScore(activeEval.zScore)} ({activeEval.category})
                </span>
              </>
            )}
          </div>
        ) : (
          <p className="text-stone-500">
            Belum ada titik pengukuran pada rentang usia ini. Catat timbangan di
            atas untuk memunculkan kurva anak.
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 text-[11px] text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#e8f3ec] border border-[#b9dbc4]" />
            Pita Normal
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#fdf3e3] border border-[#f2d39c]" />
            Waspada (-3 s/d -2 SD)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-[#b85637]" />
            Kurva Anak
          </span>
        </div>
      </div>
    </div>
  );
}
