import { useState } from 'react';
import {
  FileText,
  Eye,
  Download,
  TrendingUp,
  PieChart,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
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
      {/* Header banner */}
      <section className="bg-primary text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Повна прозорість
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold sm:text-4xl">
            Фінансова звітність
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-sky-100 sm:text-base leading-relaxed">
            Зведені таблиці надходжень та витрат БФ «Опора» за останні місяці, а також офіційні PDF-звіти з можливістю попереднього перегляду.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        {/* Highlight KPI strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Надійшло за 6 міс.
            </p>
            <p className="mt-2 font-heading text-2xl font-extrabold text-primary">
              {formatUAH(totals.income)}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Пряма допомога
            </p>
            <p className="mt-2 font-heading text-2xl font-extrabold text-emerald-700">
              {formatUAH(totals.directHelp)}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Логістика та евакуація
            </p>
            <p className="mt-2 font-heading text-2xl font-extrabold text-accent">
              {formatUAH(totals.logistics)}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Адмінвитрати (частка)
            </p>
            <p className="mt-2 font-heading text-2xl font-extrabold text-slate-800">
              {((totals.admin / totals.income) * 100).toFixed(1)}%
            </p>
          </div>
        </div>

        {/* Summary table + breakdown */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h2 className="font-heading text-lg font-bold text-slate-900">
                  Надходження та витрати за останні місяці
                </h2>
              </div>
              <span className="hidden sm:inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                Демо-дані
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3.5">Місяць</th>
                    <th className="px-4 py-3.5 text-right">Надходження</th>
                    <th className="px-4 py-3.5 text-right">Пряма допомога</th>
                    <th className="px-4 py-3.5 text-right">Логістика</th>
                    <th className="px-4 py-3.5 text-right">Адмін</th>
                    <th className="px-5 py-3.5 text-right">Заявок</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {FINANCIAL_SUMMARY.map((row) => (
                    <tr key={row.month} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-5 py-3.5 font-semibold text-slate-900 whitespace-nowrap">
                        {row.month}
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-primary whitespace-nowrap">
                        {formatUAH(row.income)}
                      </td>
                      <td className="px-4 py-3.5 text-right text-slate-700 whitespace-nowrap">
                        {formatUAH(row.directHelp)}
                      </td>
                      <td className="px-4 py-3.5 text-right text-slate-700 whitespace-nowrap">
                        {formatUAH(row.logistics)}
                      </td>
                      <td className="px-4 py-3.5 text-right text-slate-500 whitespace-nowrap">
                        {formatUAH(row.admin)}
                      </td>
                      <td className="px-5 py-3.5 text-right font-semibold text-slate-900 whitespace-nowrap">
                        {row.requestsClosed}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-primary-soft/60 font-bold text-slate-900 border-t-2 border-primary/20">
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

          {/* Expense distribution */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2.5 mb-5">
              <PieChart className="h-5 w-5 text-accent" />
              <h2 className="font-heading text-lg font-bold text-slate-900">
                Структура витрат
              </h2>
            </div>
            <div className="space-y-4">
              {EXPENSE_BREAKDOWN.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                    <span>{item.label}</span>
                    <span className="font-bold text-slate-900">{item.percent}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600 leading-relaxed">
              94% усіх залучених коштів спрямовується безпосередньо на допомогу людям та гуманітарну логістику.
            </p>
          </div>
        </div>

        {/* PDF reports list */}
        <div>
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Архів звітів
            </span>
            <h2 className="mt-1 font-heading text-2xl font-extrabold text-slate-900">
              PDF-звіти за періодами
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {FINANCIAL_PDF_REPORTS.map((rep) => (
              <div
                key={rep.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-primary/30 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 border border-red-100">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block rounded-md bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary">
                      {rep.category}
                    </span>
                    <h3 className="mt-1 font-heading text-base font-bold text-slate-900 leading-snug">
                      {rep.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {rep.date}
                      </span>
                      <span>PDF • {rep.size}</span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-stretch lg:flex-row">
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(rep)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors cursor-pointer"
                  >
                    <Eye className="h-4 w-4" />
                    Переглянути
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(rep)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-dark transition-colors cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    Завантажити
                  </button>
                </div>
              </div>
            ))}
          </div>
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
