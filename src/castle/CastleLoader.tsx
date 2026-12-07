import { useEffect, useState } from "react";

const LINES = ["Opening the gates", "Lighting the lanterns", "Rearranging the rooms"];

export default function CastleLoader({ off = false, fade = false }: { off?: boolean; fade?: boolean }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!document.getElementById("castle-fonts")) {
      const link = document.createElement("link");
      link.id = "castle-fonts";
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Shippori+Mincho+B1:wght@700;800&display=swap";
      document.head.appendChild(link);
    }
    const id = window.setInterval(() => setN((v) => (v + 1) % LINES.length), 650);
    return () => window.clearInterval(id);
  }, []);

  const cls = ["castle-intro", off ? "off" : "", fade ? "fade" : ""].filter(Boolean).join(" ");

  return (
    <div className={cls}>
      <div className="ci-k" aria-hidden="true">
        無限
      </div>
      <div className="ci-t" aria-hidden="true">
        INFINITY
      </div>
      <div className="ci-msg" role="status">
        Entering the Infinity Castle
        <span className="ci-dots" aria-hidden="true">
          <i>.</i>
          <i>.</i>
          <i>.</i>
        </span>
      </div>
      <div className="ci-sub" aria-hidden="true">
        {LINES[n]}
      </div>
      <div className="ci-bar" aria-hidden="true">
        <i />
      </div>
    </div>
  );
}