import { Download, FileText, ShieldCheck, Calendar, Hash } from 'lucide-react';
import Modal from './Modal';
import { ORG_INFO } from '../../data/constants';
import type { PreviewableDocument } from '../../types';

interface DocumentPreviewModalProps {
  doc: PreviewableDocument | null;
  isOpen: boolean;
  onClose: () => void;
  onDownload: (doc: PreviewableDocument) => void;
}

export default function DocumentPreviewModal({
  doc,
  isOpen,
  onClose,
  onDownload,
}: DocumentPreviewModalProps) {
  if (!doc) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={doc.title}
      subtitle={`Прев’ю документа (демо PDF) • ${doc.size || '1.2 МБ'}`}
      maxWidth="max-w-3xl"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Закрити
          </button>
          <button
            type="button"
            onClick={() => onDownload(doc)}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Завантажити PDF
          </button>
        </>
      }
    >
      <div className="rounded-xl bg-slate-100 p-4 sm:p-6">
        {/* Paper sheet simulation */}
        <div className="mx-auto max-w-2xl rounded-lg bg-white p-6 sm:p-8 shadow-md border border-slate-200">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-primary pb-5">
            <div>
              <div className="flex items-center gap-2 text-primary font-heading font-extrabold text-lg">
                <ShieldCheck className="h-6 w-6 text-accent" />
                {ORG_INFO.fullName}
              </div>
              <p className="mt-1 text-xs text-slate-500">
                ЄДРПОУ {ORG_INFO.edrpou} • {ORG_INFO.address}
              </p>
              <p className="text-xs text-slate-500">
                {ORG_INFO.phone} • {ORG_INFO.email}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 border border-red-100">
              <FileText className="h-6 w-6" />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 text-xs text-slate-600">
            {doc.docNumber && (
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 font-medium">
                <Hash className="h-3.5 w-3.5" />
                {doc.docNumber}
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 font-medium">
              <Calendar className="h-3.5 w-3.5" />
              {doc.date}
            </span>
            {doc.category && (
              <span className="inline-flex items-center rounded-md bg-primary-soft px-2.5 py-1 font-semibold text-primary">
                {doc.category}
              </span>
            )}
          </div>

          <h3 className="mt-5 text-lg sm:text-xl font-bold text-slate-900">
            {doc.title}
          </h3>
          {doc.period && (
            <p className="mt-1 text-sm font-medium text-slate-500">
              Звітний період: {doc.period}
            </p>
          )}

          <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700">
            {doc.previewParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {doc.summaryRows && (
            <div className="mt-6 overflow-hidden rounded-lg border border-slate-200">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-4 py-2.5">Показник</th>
                    <th className="px-4 py-2.5 text-right">Значення</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {doc.summaryRows.map((row) => (
                    <tr key={row.label}>
                      <td className="px-4 py-2.5 text-slate-700">{row.label}</td>
                      <td className="px-4 py-2.5 text-right font-semibold text-slate-900">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Stamp simulation */}
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-dashed border-slate-200 pt-6">
            <div>
              <p className="text-xs text-slate-500">Підпис уповноваженої особи</p>
              <div className="mt-3 h-0.5 w-40 bg-slate-300" />
              <p className="mt-1 text-xs font-semibold text-slate-700">
                Директор БФ «Опора»
              </p>
            </div>
            <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-dashed border-primary/50 text-center text-[9px] font-bold uppercase tracking-tight text-primary/70 -rotate-6">
              <span>БО БФ «ОПОРА»</span>
              <span className="mt-0.5 text-[8px] font-semibold">ЄДРПОУ {ORG_INFO.edrpou}</span>
              <span className="mt-0.5 text-[7px]">ДЕМО-КОПІЯ</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
