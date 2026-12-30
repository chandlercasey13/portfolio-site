import { cn } from "@/lib/utils";

/**
 * Fades its content in. Plain CSS (.blur-fade in globals.css), so the text shows as soon as the page arrives: with the
 * animation in JavaScript it stayed hidden until the scripts had loaded, almost 4 seconds on a slow phone.
 */
export default function BlurFade({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <div className={cn("blur-fade", className)} style={{ animationDelay: `${Math.min(delay, 0.4)}s` }}>
      {children}
    </div>
  );
}
