import React from "react";

interface LogoProps {
  className?: string;
  withWordmark?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className, withWordmark = true }) => {
  return (
    <div className={className} aria-label="CareerPath logo">
      <div className="flex items-center gap-2">
        <svg
          width="28"
          height="28"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="36" height="36" rx="10" fill="url(#g)" />
          <path
            d="M16 30c4.5-1.5 7.5-9 8-12 1.5 3.5 4.5 10.5 8 12-4.5 1.5-7.5 3.5-8 6-.5-2.5-3.5-4.5-8-6z"
            fill="white"
          />
        </svg>
        {withWordmark && (
          <span className="text-lg font-semibold tracking-tight text-foreground">
            CareerPath
          </span>
        )}
      </div>
    </div>
  );
};

export default Logo;
