"use client";

import { useLanguage } from "@/contexts/LanguageContext";

interface SafetyBadgeProps {
  score: number;
  isVerified?: boolean;
  size?: "sm" | "md" | "lg";
}

export function SafetyBadge({ score, isVerified = false, size = "md" }: SafetyBadgeProps) {
  const { t } = useLanguage();

  const getScoreColor = (score: number) => {
    if (score >= 85) return "bg-teal text-white";
    if (score >= 70) return "bg-marigold text-ink";
    return "bg-caution text-white";
  };

  const sizes = {
    sm: "w-10 h-10 text-sm",
    md: "w-14 h-14 text-lg",
    lg: "w-20 h-20 text-2xl",
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      <div
        className={`${sizes[size]} ${getScoreColor(score)} rounded-full flex items-center justify-center font-mono font-semibold`}
      >
        {score}
      </div>
      {isVerified && (
        <div
          className="absolute -bottom-1 -right-1 bg-teal text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
          title={t.common.verified}
        >
          ✓
        </div>
      )}
    </div>
  );
}
