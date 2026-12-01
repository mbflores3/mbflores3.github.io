import { AlertTriangle } from "lucide-react";

export type ProjectDocument = {
  /** Title shown above the viewer */
  title: string;
  /** Short label, e.g. "Research paper · 2026" */
  type: string;
  /** Optional one-paragraph description */
  description?: string;
  /** Path inside /public, e.g. "/images/SPAE-Group/paper.pdf". Leave out until the PDF is ready. */
  src?: string;
  /** Status note shown as a highlighted banner, e.g. "Revise and resubmit" */
  notice?: string;
};

type Props = {
  documents: ProjectDocument[];
  heading?: string;
};

/**
 * Shows each PDF inline (embedded viewer) inside a project page.
 * Renders nothing when the list is empty. A document without `src` shows a
 * "PDF coming soon" placeholder instead of the viewer.
 */
const ProjectDocuments = ({ documents, heading = "Papers & Documents" }: Props) => {
  if (documents.length === 0) return null;

  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold mb-8">
        <span className="text-accent">//</span> {heading}
      </h2>

      <div className="space-y-12">
        {documents.map((doc) => {
          const url = doc.src ? encodeURI(doc.src) : null;

          return (
            <article
              key={doc.src ?? doc.title}
              className="border border-border rounded-lg overflow-hidden"
            >
              <div className="p-6">
                <p className="text-accent font-mono text-sm mb-2">
                  {doc.type.toUpperCase()}
                </p>

                <h3 className="text-2xl font-semibold mb-3">{doc.title}</h3>

                {doc.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {doc.description}
                  </p>
                )}

                {doc.notice && (
                  <div
                    role="note"
                    className="mt-5 flex gap-3 items-start rounded-md border border-amber-500/50 bg-amber-500/10 px-4 py-3 text-sm"
                  >
                    <AlertTriangle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{doc.notice}</p>
                  </div>
                )}
              </div>

              {url ? (
                <>
                  <iframe
                    src={`${url}#view=FitH`}
                    title={doc.title}
                    loading="lazy"
                    className="w-full h-[75vh] min-h-[480px] border-t border-border bg-muted"
                  />

                  {/* Mobile browsers often can't render PDFs inline */}
                  <p className="px-6 py-3 text-xs text-muted-foreground border-t border-border">
                    Viewer not loading?{" "}
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      Open in a new tab ↗
                    </a>
                  </p>
                </>
              ) : (
                <p className="px-6 py-10 text-center text-sm text-muted-foreground font-mono border-t border-border bg-muted/40">
                  PDF coming soon
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectDocuments;
