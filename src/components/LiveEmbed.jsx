import { useState } from "react";
import { Loader2 } from "lucide-react";

const LiveEmbed = ({ url, title }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-[70vh] w-full bg-secondary md:h-[85vh]">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-secondary text-muted-foreground">
          <Loader2 size={18} className="animate-spin" />
          <span className="label-mono">Loading live preview&hellip;</span>
        </div>
      )}
      <iframe
        src={url}
        title={`Live preview of ${title}`}
        onLoad={() => setLoaded(true)}
        className="h-full w-full border-0"
        loading="lazy"
      />
    </div>
  );
};

export default LiveEmbed;
