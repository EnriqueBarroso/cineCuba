import { socialImage } from "@/lib/seo";
import { isDirectVideoFile } from "@/lib/video";
import { isoDuration } from "@/lib/duration";

interface VideoJsonLdProps {
  name: string;
  description: string;
  thumbnail?: string;
  /** Fecha de alta del vídeo en el sitio (YYYY-MM-DD). Sin fecha NO se emite el VideoObject: nunca se fabrica. */
  uploadDate?: string;
  videoUrl: string;
  /** Duración ("101 min") o minutos (22). Si no hay o no se entiende, no se emite `duration`. */
  duration?: string | number;
  genre: string[];
  director: string | string[];
}

export const VideoJsonLd = ({ name, description, thumbnail, uploadDate, videoUrl, duration, genre, director }: VideoJsonLdProps) => {
  if (!uploadDate) return null;
  const isoLength = isoDuration(duration);
  const direct = isDirectVideoFile(videoUrl);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name,
          description: description.slice(0, 300),
          thumbnailUrl: socialImage(thumbnail),
          uploadDate,
          // contentUrl: solo el archivo de vídeo real; el reproductor (embed) va en embedUrl
          ...(direct ? { contentUrl: videoUrl } : { embedUrl: videoUrl }),
          ...(isoLength && { duration: isoLength }),
          inLanguage: "es",
          genre: genre.join(", "),
          director: Array.isArray(director) ? director.map((name) => ({ "@type": "Person", name })) : { "@type": "Person", name: director },
        }),
      }}
    />
  );
};
