interface ProgressBarProps {
  value: number; // 0 to 100
}

export function ProgressBar({ value }: ProgressBarProps) {
  const safeValue = Math.min(100, Math.max(0, value));
  return (
    <div className="w-full bg-brand-gray-light rounded-full h-2.5">
      <div
        className="bg-brand-green h-2.5 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${safeValue}%` }}
      ></div>
    </div>
  );
}
