import { useMemo, useState } from 'react';
import { FileText, Eye, Download, Calendar, FolderOpen } from 'lucide-react';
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
      {/* Header banner */}
      <section className="bg-primary text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-300">
            <FolderOpen className="h-3.5 w-3.5" />
            Правова інформація
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold sm:text-4xl">
            Наші документи
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-sky-100 sm:text-base leading-relaxed">
            Офіційний каталог статутних, реєстраційних документів, дозволів та листів подяки Благодійного фонду «Опора».
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 sm:py-12">
        {/* Category filter tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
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
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-primary bg-primary text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-primary/40 hover:text-primary'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Documents list */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-primary/30 hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 border border-red-100">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block rounded-md bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary">
                      {doc.category}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400">
                      {doc.docNumber}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-heading text-base font-bold text-slate-900 leading-snug">
                    {doc.title}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {doc.date}
                    </span>
                    <span>PDF • {doc.size}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setPreviewDoc(doc)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-primary/40 hover:bg-white hover:text-primary transition-colors cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                  Переглянути
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload(doc)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark transition-colors cursor-pointer"
                >
                  <Download className="h-4 w-4" />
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
