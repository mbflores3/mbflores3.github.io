import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

export type GalleryImage = {
  src: string;
  caption: string;
  /** "photo" crops to fill the tile; "figure" shows the whole image (plots, layouts) */
  kind?: "photo" | "figure";
};

type Props = {
  title: string;
  images: GalleryImage[];
  /** Optional short intro under the heading */
  intro?: string;
};

/** Grid of captioned thumbnails; clicking one opens it full size. */
const PhotoGallery = ({ title, images, intro }: Props) => {
  const [open, setOpen] = useState<GalleryImage | null>(null);

  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold mb-4">
        <span className="text-accent">//</span> {title}
      </h2>

      {intro && (
        <p className="text-muted-foreground leading-relaxed mb-8 max-w-3xl">
          {intro}
        </p>
      )}

      <div className={`grid grid-cols-2 md:grid-cols-3 gap-4 ${intro ? "" : "mt-8"}`}>
        {images.map((img) => (
          <figure key={img.src} className="group">
            <button
              type="button"
              onClick={() => setOpen(img)}
              className="block w-full overflow-hidden rounded-lg border border-border focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={`Enlarge: ${img.caption}`}
            >
              <img
                src={encodeURI(img.src)}
                alt={img.caption}
                loading="lazy"
                className={`w-full aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.03] ${
                  img.kind === "figure" ? "object-contain bg-white p-1" : "object-cover"
                }`}
              />
            </button>
            <figcaption className="text-xs text-muted-foreground mt-2 leading-snug">
              {img.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-6xl w-[95vw] p-3">
          <DialogTitle className="text-sm font-normal text-muted-foreground pr-8">
            {open?.caption}
          </DialogTitle>
          {open && (
            <img
              src={encodeURI(open.src)}
              alt={open.caption}
              className="w-full max-h-[80vh] object-contain rounded bg-white"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default PhotoGallery;
