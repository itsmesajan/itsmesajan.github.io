import { ArrowLeft, ArrowRight, Lock, RotateCw } from "lucide-react";
import { getDomain } from "../lib/utils";

const BrowserFrame = ({ url, children }) => {
  return (
    <div className="overflow-hidden rounded-lg border border-border shadow-[0_2px_10px_-2px_rgba(0,0,0,0.3)] transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.45)]">
      <div className="flex items-center gap-3 border-b border-border bg-card px-3 py-2.5">
        <div className="flex shrink-0 gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="hidden shrink-0 items-center gap-1.5 text-muted-foreground/50 sm:flex">
          <ArrowLeft size={12} />
          <ArrowRight size={12} />
          <RotateCw size={11} />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-center">
          <div className="flex items-center gap-1.5 truncate rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">
            <Lock size={10} className="shrink-0" />
            <span className="truncate">{getDomain(url)}</span>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
};

export default BrowserFrame;
