import type { ReactNode } from "react";
import { BabyAlertScene } from "@/components/AnimatedScenes";

interface WarningAlertBoxProps {
  title: string;
  children: ReactNode;
  compact?: boolean;
}

export function WarningAlertBox({
  title,
  children,
  compact = true,
}: WarningAlertBoxProps) {
  return (
    <section className="rounded-3xl border-2 border-[#f7cad1] bg-gradient-to-br from-[#fff1f3] via-white to-[#fff7f8] p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex items-center gap-3 sm:block">
          <BabyAlertScene
            compact={compact}
            className={compact ? "h-20 w-20 sm:h-24 sm:w-24" : "h-28 w-28"}
          />
          <h3 className="text-sm font-extrabold text-[#c42f42] sm:hidden">
            {title}
          </h3>
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <h3 className="hidden text-sm font-extrabold text-[#c42f42] sm:block">
            {title}
          </h3>
          <div className="text-xs leading-relaxed text-[#5c3a3f] sm:text-sm">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
