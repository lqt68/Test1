import { useMemo, useState } from 'react';
import { FileText, Eye, Download } from 'lucide-react';
import { DOCUMENT_CATEGORIES, OFFICIAL_DOCUMENTS } from '../data/mockContent';
import { useToast } from '../context/ToastContext';
import DocumentPreviewModal from '../components/ui/DocumentPreviewModal';
import type { DocumentCategory, PreviewableDocument } from '../types';

export default function DocumentsPage() {
  const { showToast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<DocumentCategory>('Усі документи');
  const [previewDoc, setPreviewDoc] = useState<PreviewableDocument | null>(null);

  const filteredDocs = useMemo(() => {
    if (selectedCategory === 'Усі документи') return OFFICIAL_DOCUMENTS;
    return OFFICIAL_DOCUMENTS.filter((doc) => doc.category === selectedCategory);
  }, [selectedCategory]);

  const handleDownload = (doc: PreviewableDocument) => {
    showToast(
      `Завантаження документа «${doc.title}.pdf» (${doc.size}) розпочато (демо-імітація).`,
      'info',
      'Завантаження PDF'
    );
  };

  return (
    <div>
      {/* Editorial page header */}
      <section className="bg-surface border-b border-line py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
            Правова інформація
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            Наші документи
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-ink-muted sm:text-base leading-relaxed">
            Офіційний реєстр статутних, реєстраційних документів, дозволів та листів подяки фонду.
          </p>

          {/* Underline tabs */}
          <div className="mt-8 -mb-10 sm:-mb-12 flex gap-6 overflow-x-auto border-t border-line pt-4">
            {DOCUMENT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === 'Усі документи'
                  ? OFFICIAL_DOCUMENTS.length
                  : OFFICIAL_DOCUMENTS.filter((d) => d.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative pb-4 text-sm whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'font-semibold text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-primary'
                      : 'font-medium text-ink-muted hover:text-ink'
                  }`}
                >
                  {category}{' '}
                  <span className="ml-1 text-xs text-ink-subtle tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 sm:py-12">
        <div className="rounded-xl border border-line bg-surface divide-y divide-line overflow-hidden">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center hover:bg-canvas/70 transition-colors"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <FileText className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
                <div className="min-w-0">
                  <h2 className="text-sm sm:text-[15px] font-semibold text-ink leading-snug">
                    {doc.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-ink-subtle tabular-nums">
                    {doc.category} · {doc.docNumber} · {doc.date} · PDF {doc.size}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 pl-8 sm:pl-0">
                <button
                  type="button"
                  onClick={() => setPreviewDoc(doc)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-muted transition-colors cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Переглянути
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload(doc)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-light transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Завантажити
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <DocumentPreviewModal
        doc={previewDoc}
        isOpen={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        onDownload={handleDownload}
      />
    </div>
  );
}
