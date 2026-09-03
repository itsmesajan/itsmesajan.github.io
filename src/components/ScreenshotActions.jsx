import { useState } from "react";
import { Check, Copy, Download, Maximize2 } from "lucide-react";
import { cn } from "../lib/utils";

const iconBtn =
  "inline-flex h-8 w-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground";

const ScreenshotActions = ({ src, filename }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      const res = await fetch(src);
      const blob = await res.blob();
      await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unsupported or blocked — the download/open actions still work.
    }
  };

  return (
    <div className="flex items-center justify-between border-t border-border bg-card px-4 py-2">
      <span className="label-mono">Full page screenshot</span>
      <div className="flex items-center gap-1">
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          aria-label="Open full-size screenshot"
          title="Open full size"
          className={iconBtn}
        >
          <Maximize2 size={15} />
        </a>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy screenshot"
          title="Copy"
          className={cn(iconBtn, copied && "text-primary")}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
        </button>
        <a href={src} download={filename} aria-label="Download screenshot" title="Download" className={iconBtn}>
          <Download size={15} />
        </a>
      </div>
    </div>
  );
};

export default ScreenshotActions;
