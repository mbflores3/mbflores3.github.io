export type ProjectDocument = {
  /** Title shown above the viewer */
  title: string;
  /** Short label, e.g. "Research paper · 2026" */
  type: string;
  /** Optional one-paragraph description */
  description?: string;
  /** Path inside /public, e.g. "/images/SPAE-Group/paper.pdf" */
  src: string;
};

type Props = {
  documents: ProjectDocument[];
  heading?: string;
};

/**
 * Shows each PDF inline (embedded viewer) inside a project page.
 * Renders nothing when the list is empty, so a project can be wired up
 * before its paper exists.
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
          const url = encodeURI(doc.src);

          return (
            <article
              key={doc.src}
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
              </div>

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
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectDocuments;
