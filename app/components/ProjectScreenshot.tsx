"use client";

import { useCallback, useRef, useState } from "react";

interface ProjectScreenshotProps {
  url: string;
  name: string;
}

const gradients = [
  "linear-gradient(135deg, #f8fafc, #f1f5f9)",
  "linear-gradient(135deg, #f9fafb, #f3f4f6)",
  "linear-gradient(135deg, #f8fafc, #ecfdf5)",
  "linear-gradient(135deg, #f9fafb, #e2e8f0)",
];

export function ProjectScreenshot({ url, name }: ProjectScreenshotProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const gradientIndex = name.length % gradients.length;

  const screenshotUrl = `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=800&h=500`;

  const setImgRef = useCallback((node: HTMLImageElement | null) => {
    if (node) {
      imgRef.current = node;
      if (node.complete && node.naturalWidth > 0) {
        setImgLoaded(true);
      }
    }
  }, []);

  return (
    <div className="project-preview-area">
      <div
        className="project-mockup-bg"
        style={{ background: gradients[gradientIndex] }}
      />
      {!imgFailed && (
        <img
          ref={setImgRef}
          src={screenshotUrl}
          alt={`${name} preview`}
          className={`project-screenshot ${imgLoaded ? "loaded" : ""}`}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgFailed(true)}
        />
      )}
    </div>
  );
}
