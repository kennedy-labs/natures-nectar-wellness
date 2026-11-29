"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { Leaf } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type SkeletonImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  useNextImage?: boolean;
  priority?: boolean;
};

export function SkeletonImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  useNextImage = false,
  priority = false,
}: SkeletonImageProps) {
  const isDataUri = src.startsWith("data:");
  const isInternalMediaApi = src.startsWith("/api/media/");
  const shouldUseNextImage = useNextImage && !isDataUri && !isInternalMediaApi;
  const [loaded, setLoaded] = useState(isDataUri);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const failed = failedSrc === src;

  useEffect(() => {
    if (isDataUri) return;
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [isDataUri, src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_top,rgba(31,78,55,0.09),transparent_72%)] px-6 text-center"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-primary/80">
          <Leaf className="h-4 w-4" />
        </div>
        <span className="line-clamp-1 font-display text-xs font-medium text-muted-foreground">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      {!loaded ? (
        <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
      ) : null}

      {shouldUseNextImage ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          referrerPolicy="no-referrer"
          className={cn("relative z-10 h-full w-full object-cover", className)}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setLoaded(true);
            setFailedSrc(src);
          }}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          referrerPolicy="no-referrer"
          className={cn("relative z-10 h-full w-full object-cover", className)}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setLoaded(true);
            setFailedSrc(src);
          }}
        />
      )}
    </div>
  );
}
