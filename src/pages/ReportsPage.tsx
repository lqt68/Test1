import { useState } from 'react';
import { FileText, Eye, Download } from 'lucide-react';
import {
  EXPENSE_BREAKDOWN,
  FINANCIAL_PDF_REPORTS,
  FINANCIAL_SUMMARY,
} from '../data/mockContent';
import { useToast } from '../context/ToastContext';
import DocumentPreviewModal from '../components/ui/DocumentPreviewModal';
import type { PreviewableDocument } from '../types';

const formatUAH = (value: number): string =>
  new Intl.NumberFormat('uk-UA').format(value) + ' грн';

export default function ReportsPage() {
  const { showToast } = useToast();
  const [previewDoc, setPreviewDoc] = useState<PreviewableDocument | null>(null);

  const totals = FINANCIAL_SUMMARY.reduce(
    (acc, row) => ({
      income: acc.income + row.income,
      directHelp: acc.directHelp + row.directHelp,
      logistics: acc.logistics + row.logistics,
      admin: acc.admin + row.admin,
      requestsClosed: acc.requestsClosed + row.requestsClosed,
    }),
    { income: 0, directHelp: 0, logistics: 0, admin: 0, requestsClosed: 0 }
  );

  const handleDownload = (doc: PreviewableDocument) => {
    showToast(
      `Завантаження файлу «${doc.title}.pdf» (${doc.size}) розпочато (демо-імітація).`,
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
            Повна прозорість
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            Фінансова звітність
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-ink-muted sm:text-base leading-relaxed">
            Зведені дані надходжень та витрат за останні 6 місяців і реєстр офіційних PDF-звітів.
          </p>

          {/* KPI ledger */}
          <div className="mt-9 grid grid-cols-2 gap-6 border-t border-line pt-7 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
            <div className="lg:pr-7">
              <p className="text-xs font-medium text-ink-subtle">Надійшло за 6 міс.</p>
              <p className="mt-1.5 font-heading text-2xl font-extrabold text-primary tabular-nums sm:text-3xl">
                {formatUAH(totals.income)}
              </p>
            </div>
            <div className="lg:px-7">
              <p className="text-xs font-medium text-ink-subtle">Пряма допомога</p>
              <p className="mt-1.5 font-heading text-2xl font-extrabold text-ink tabular-nums sm:text-3xl">
                {formatUAH(totals.directHelp)}
              </p>
            </div>
            <div className="lg:px-7">
              <p className="text-xs font-medium text-ink-subtle">Логістика та евакуація</p>
              <p className="mt-1.5 font-heading text-2xl font-extrabold text-ink tabular-nums sm:text-3xl">
                {formatUAH(totals.logistics)}
              </p>
            </div>
            <div className="lg:pl-7">
              <p className="text-xs font-medium text-ink-subtle">Адмінвитрати (частка)</p>
              <p className="mt-1.5 font-heading text-2xl font-extrabold text-ink tabular-nums sm:text-3xl">
                {((totals.admin / totals.income) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        {/* Table + expense breakdown */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-xl border border-line bg-surface overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
              <h2 className="font-heading text-base font-bold text-ink">
                Надходження та витрати за останні місяці
              </h2>
              <span className="text-xs text-ink-subtle">Демо-дані</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm tabular-nums">
                <thead className="bg-canvas text-left text-xs font-semibold uppercase tracking-wider text-ink-subtle border-b border-line">
                  <tr>
                    <th className="px-5 py-3">Місяць</th>
                    <th className="px-4 py-3 text-right">Надходження</th>
                    <th className="px-4 py-3 text-right">Пряма допомога</th>
                    <th className="px-4 py-3 text-right">Логістика</th>
                    <th className="px-4 py-3 text-right">Адмін</th>
                    <th className="px-5 py-3 text-right">Заявок</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {FINANCIAL_SUMMARY.map((row) => (
                    <tr key={row.month} className="hover:bg-canvas/70 transition-colors">
                      <td className="px-5 py-3.5 font-semibold text-ink whitespace-nowrap">
                        {row.month}
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-primary whitespace-nowrap">
                        {formatUAH(row.income)}
                      </td>
                      <td className="px-4 py-3.5 text-right text-ink-muted whitespace-nowrap">
                        {formatUAH(row.directHelp)}
                      </td>
                      <td className="px-4 py-3.5 text-right text-ink-muted whitespace-nowrap">
                        {formatUAH(row.logistics)}
                      </td>
                      <td className="px-4 py-3.5 text-right text-ink-subtle whitespace-nowrap">
                        {formatUAH(row.admin)}
                      </td>
                      <td className="px-5 py-3.5 text-right font-semibold text-ink whitespace-nowrap">
                        {row.requestsClosed}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-surface-muted font-bold text-ink border-t border-line-strong">
                  <tr>
                    <td className="px-5 py-3.5 whitespace-nowrap">Разом (6 міс.)</td>
                    <td className="px-4 py-3.5 text-right text-primary whitespace-nowrap">
                      {formatUAH(totals.income)}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      {formatUAH(totals.directHelp)}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      {formatUAH(totals.logistics)}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      {formatUAH(totals.admin)}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      {totals.requestsClosed}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-line bg-surface p-6">
            <h2 className="font-heading text-base font-bold text-ink mb-5">
              Структура витрат
            </h2>
            <div className="space-y-4">
              {EXPENSE_BREAKDOWN.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-xs font-medium text-ink-muted mb-1.5">
                    <span>{item.label}</span>
                    <span className="font-semibold text-ink tabular-nums">{item.percent}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-sm bg-surface-muted">
                    <div
                      className={`h-full ${item.color}`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 border-t border-line pt-4 text-xs text-ink-subtle leading-relaxed">
              94% залучених коштів спрямовується безпосередньо на гуманітарну допомогу та логістику.
            </p>
          </div>
        </div>

        {/* PDF reports register */}
        <section>
          <div className="mb-5">
            <h2 className="font-heading text-2xl font-extrabold text-ink">
              PDF-звіти за періодами
            </h2>
          </div>

          <div className="rounded-xl border border-line bg-surface divide-y divide-line overflow-hidden">
            {FINANCIAL_PDF_REPORTS.map((rep) => (
              <div
                key={rep.id}
                className="flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center hover:bg-canvas/70 transition-colors"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <FileText className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-[15px] font-semibold text-ink leading-snug">
                      {rep.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-ink-subtle tabular-nums">
                      {rep.category} · {rep.docNumber} · {rep.date} · PDF {rep.size}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 pl-8 sm:pl-0">
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(rep)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-muted transition-colors cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Переглянути
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(rep)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-light transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Завантажити
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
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
