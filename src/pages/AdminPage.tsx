import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Download,
  RotateCcw,
  Plus,
  Send,
  History,
  FileSpreadsheet,
  FileText,
  ChevronDown,
  Phone,
  Mail,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import {
  REQUEST_STATUSES,
  STAFF_MEMBERS,
  UKRAINE_OBLASTS,
} from '../data/constants';
import { StatusBadge, UrgencyBadge } from '../components/ui/StatusBadge';
import Modal from '../components/ui/Modal';
import type { RequestStatus, StaffMember } from '../types';

const IN_WORK_STATUSES: RequestStatus[] = [
  'Переглядається',
  'Потрібно уточнення',
  'Взято в роботу',
  'Машина виїхала',
  'Допомогу доставлено',
];

export default function AdminPage() {
  const {
    requests,
    updateRequestStatus,
    updateRequestAssignee,
    resetDemoData,
  } = useApp();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Усі статуси');
  const [oblastFilter, setOblastFilter] = useState<string>('Усі області');
  const [selectedRequestId, setSelectedRequestId] = useState<number | null>(null);
  const [statusComment, setStatusComment] = useState('');
  const [exportOpen, setExportOpen] = useState(false);

  const selectedRequest = useMemo(
    () => requests.find((r) => r.id === selectedRequestId) || null,
    [requests, selectedRequestId]
  );

  const stats = useMemo(() => {
    const total = requests.length;
    const isNew = requests.filter((r) => r.status === 'Отримано').length;
    const inWork = requests.filter((r) => IN_WORK_STATUSES.includes(r.status)).length;
    const done = requests.filter((r) => r.status === 'Виконано').length;
    return { total, isNew, inWork, done };
  }, [requests]);

  const filteredRequests = useMemo(() => {
    const q = search.trim().toLowerCase();
    return requests.filter((req) => {
      if (statusFilter !== 'Усі статуси' && req.status !== statusFilter) return false;
      if (oblastFilter !== 'Усі області' && req.oblast !== oblastFilter) return false;
      if (!q) return true;
      return (
        String(req.id).includes(q) ||
        req.fullName.toLowerCase().includes(q) ||
        req.settlement.toLowerCase().includes(q) ||
        req.oblast.toLowerCase().includes(q) ||
        req.phone.toLowerCase().includes(q) ||
        req.categories.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [requests, search, statusFilter, oblastFilter]);

  const availableOblasts = useMemo(() => {
    const inData = new Set(requests.map((r) => r.oblast));
    return UKRAINE_OBLASTS.filter((o) => inData.has(o));
  }, [requests]);

  const handleExport = (format: 'Excel' | 'CSV' | 'PDF') => {
    setExportOpen(false);
    showToast(
      `Експортовано ${filteredRequests.length} заявок у формат ${format} (демо-імітація).`,
      'success',
      `Експорт (${format})`
    );
  };

  const handleStatusChange = (newStatus: RequestStatus) => {
    if (!selectedRequest || selectedRequest.status === newStatus) return;
    updateRequestStatus(selectedRequest.id, newStatus, statusComment);
    setStatusComment('');
    showToast(
      'Статус змінено. Автоматичне сповіщення надіслано заявнику в Telegram',
      'success',
      `Заявка №${selectedRequest.id}`
    );
  };

  const handleAssigneeChange = (newAssignee: StaffMember) => {
    if (!selectedRequest || selectedRequest.assignee === newAssignee) return;
    updateRequestAssignee(selectedRequest.id, newAssignee);
    showToast(
      `Відповідального змінено на «${newAssignee}».`,
      'info',
      `Заявка №${selectedRequest.id}`
    );
  };

  const handleResetDemo = () => {
    resetDemoData();
    setSelectedRequestId(null);
    setSearch('');
    setStatusFilter('Усі статуси');
    setOblastFilter('Усі області');
    showToast('Демонстраційні дані відновлено до початкового стану.', 'info', 'Скидання демо');
  };

  return (
    <div className="bg-canvas min-h-[calc(100vh-4rem)] py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Console header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end border-b border-line pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
              Презентаційний режим
            </p>
            <h1 className="mt-1.5 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
              Демо адміністративної панелі
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Натисніть на рядок таблиці, щоб відкрити картку заявки, змінити відповідального або статус.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/help"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
            >
              <Plus className="h-4 w-4" />
              Нова заявка
            </Link>
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3.5 py-2 text-xs font-medium text-ink-muted hover:bg-surface-muted hover:text-ink transition-colors cursor-pointer"
              title="Повернути початкові 7 мокових заявок"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Скинути демо-дані
            </button>
          </div>
        </div>

        {/* Unified 5-cell KPI strip */}
        <div className="grid grid-cols-2 rounded-xl border border-line bg-surface divide-y divide-line sm:grid-cols-3 lg:grid-cols-5 lg:divide-y-0 lg:divide-x overflow-hidden">
          <div className="p-4 sm:p-5 border-r border-line lg:border-r-0">
            <p className="text-xs font-medium text-ink-subtle">Всього заявок</p>
            <p className="mt-1.5 font-heading text-2xl font-extrabold text-ink tabular-nums sm:text-3xl">
              {stats.total}
            </p>
          </div>

          <div className="p-4 sm:p-5 sm:border-r sm:border-line lg:border-r-0">
            <p className="flex items-center gap-1.5 text-xs font-medium text-ink-subtle">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              Нові
            </p>
            <p className="mt-1.5 font-heading text-2xl font-extrabold text-ink tabular-nums sm:text-3xl">
              {stats.isNew}
            </p>
          </div>

          <div className="p-4 sm:p-5 border-r border-line sm:border-r-0">
            <p className="flex items-center gap-1.5 text-xs font-medium text-ink-subtle">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              В роботі
            </p>
            <p className="mt-1.5 font-heading text-2xl font-extrabold text-ink tabular-nums sm:text-3xl">
              {stats.inWork}
            </p>
          </div>

          <div className="p-4 sm:p-5 sm:border-r sm:border-line lg:border-r-0">
            <p className="flex items-center gap-1.5 text-xs font-medium text-ink-subtle">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Виконано
            </p>
            <p className="mt-1.5 font-heading text-2xl font-extrabold text-ink tabular-nums sm:text-3xl">
              {stats.done}
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1 p-4 sm:p-5">
            <p className="text-xs font-medium text-ink-subtle">Середня оцінка</p>
            <p className="mt-1.5 font-heading text-2xl font-extrabold text-primary tabular-nums sm:text-3xl">
              4.8 <span className="text-base font-semibold text-ink-subtle">/ 5</span>
            </p>
          </div>
        </div>

        {/* Filters & Table */}
        <div className="rounded-xl border border-line bg-surface overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-line p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative flex-1 max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Пошук за номером, ім’ям, містом..."
                  className="w-full rounded-lg border border-line-strong bg-canvas py-2 pl-9 pr-3 text-sm text-ink outline-none focus:border-primary focus:bg-surface focus:ring-2 focus:ring-primary/10"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              >
                <option value="Усі статуси">Усі статуси</option>
                {REQUEST_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <select
                value={oblastFilter}
                onChange={(e) => setOblastFilter(e.target.value)}
                className="rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              >
                <option value="Усі області">Усі області</option>
                {availableOblasts.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setExportOpen((prev) => !prev)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-light transition-colors sm:w-auto cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Експорт (Excel / CSV / PDF)
                <ChevronDown className="h-4 w-4" />
              </button>
              {exportOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setExportOpen(false)}
                  />
                  <div className="absolute right-0 z-20 mt-1.5 w-52 overflow-hidden rounded-lg border border-line bg-surface py-1 shadow-lg">
                    <button
                      type="button"
                      onClick={() => handleExport('Excel')}
                      className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-sm text-ink hover:bg-canvas cursor-pointer"
                    >
                      <FileSpreadsheet className="h-4 w-4 text-primary" />
                      Експорт в Excel (.xlsx)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExport('CSV')}
                      className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-sm text-ink hover:bg-canvas cursor-pointer"
                    >
                      <FileText className="h-4 w-4 text-primary" />
                      Експорт у CSV (.csv)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExport('PDF')}
                      className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-sm text-ink hover:bg-canvas cursor-pointer"
                    >
                      <FileText className="h-4 w-4 text-primary" />
                      Експорт у PDF (.pdf)
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-canvas text-left text-[11px] font-semibold uppercase tracking-wider text-ink-subtle border-b border-line">
                <tr>
                  <th className="px-4 py-3 whitespace-nowrap">Номер</th>
                  <th className="px-4 py-3 whitespace-nowrap">Дата</th>
                  <th className="px-4 py-3 whitespace-nowrap">Заявник</th>
                  <th className="px-4 py-3 whitespace-nowrap">Локація</th>
                  <th className="px-4 py-3 whitespace-nowrap">Категорія</th>
                  <th className="px-4 py-3 text-center whitespace-nowrap">К-сть осіб</th>
                  <th className="px-4 py-3 whitespace-nowrap">Статус</th>
                  <th className="px-4 py-3 whitespace-nowrap">Відповідальний</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-ink-subtle">
                      За вашим фільтром заявок не знайдено.
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map((req) => (
                    <tr
                      key={req.id}
                      onClick={() => {
                        setSelectedRequestId(req.id);
                        setStatusComment('');
                      }}
                      className="cursor-pointer transition-colors hover:bg-primary-soft/40"
                    >
                      <td className="px-4 py-3.5 font-semibold text-primary tabular-nums whitespace-nowrap">
                        №{req.id}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-ink-subtle tabular-nums whitespace-nowrap">
                        {req.date}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <p className="font-semibold text-ink">{req.fullName}</p>
                        <p className="text-xs text-ink-subtle tabular-nums">{req.phone}</p>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <p className="font-medium text-ink">{req.settlement}</p>
                        <p className="text-xs text-ink-subtle">{req.oblast}</p>
                      </td>
                      <td className="px-4 py-3.5 max-w-[200px]">
                        <p className="text-xs text-ink-muted truncate">
                          {req.categories.join(', ')}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-center font-semibold text-ink tabular-nums">
                        {req.peopleCount}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <StatusBadge status={req.status} />
                      </td>
                      <td className="px-4 py-3.5 text-xs text-ink-muted whitespace-nowrap">
                        {req.assignee}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-line bg-canvas px-4 py-2.5 text-xs text-ink-subtle">
            <span className="tabular-nums">
              Показано {filteredRequests.length} з {requests.length} заявок
            </span>
            <span>Натисніть на рядок для перегляду деталей</span>
          </div>
        </div>
      </div>

      {/* Request details modal */}
      <Modal
        isOpen={Boolean(selectedRequest)}
        onClose={() => setSelectedRequestId(null)}
        title={selectedRequest ? `Заявка №${selectedRequest.id}` : ''}
        subtitle={
          selectedRequest ? `Створено: ${selectedRequest.date} · ${selectedRequest.role}` : ''
        }
        maxWidth="max-w-3xl"
        footer={
          <button
            type="button"
            onClick={() => setSelectedRequestId(null)}
            className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary-light cursor-pointer"
          >
            Закрити картку
          </button>
        }
      >
        {selectedRequest && (
          <div className="space-y-6">
            {/* Controls */}
            <div className="grid grid-cols-1 gap-4 rounded-lg border border-line bg-canvas p-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-subtle">
                  Статус заявки
                </label>
                <select
                  value={selectedRequest.status}
                  onChange={(e) => handleStatusChange(e.target.value as RequestStatus)}
                  className="w-full rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm font-semibold text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                >
                  {REQUEST_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-subtle">
                  Відповідальний співробітник
                </label>
                <select
                  value={selectedRequest.assignee}
                  onChange={(e) => handleAssigneeChange(e.target.value as StaffMember)}
                  className="w-full rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm font-semibold text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                >
                  {STAFF_MEMBERS.map((member) => (
                    <option key={member} value={member}>
                      {member}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <input
                  type="text"
                  value={statusComment}
                  onChange={(e) => setStatusComment(e.target.value)}
                  placeholder="Необов’язковий коментар перед зміною статусу (додасться в історію)..."
                  className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink outline-none focus:border-primary"
                />
                <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-ink-subtle">
                  <Send className="h-3 w-3 text-primary" />
                  При зміні статусу автоматично імітується сповіщення заявнику в Telegram.
                </p>
              </div>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 border-y border-line py-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  Заявник
                </p>
                <p className="text-base font-bold text-ink">{selectedRequest.fullName}</p>
                <div className="space-y-1 text-sm text-ink-muted tabular-nums">
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-ink-subtle" />
                    {selectedRequest.phone}
                  </p>
                  {selectedRequest.contactExtra && (
                    <p className="flex items-center gap-2">
                      <Send className="h-3.5 w-3.5 text-ink-subtle" />
                      {selectedRequest.contactExtra}
                    </p>
                  )}
                  {selectedRequest.email && (
                    <p className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 text-ink-subtle" />
                      {selectedRequest.email}
                    </p>
                  )}
                </div>
                <p className="pt-1 text-xs text-ink-subtle">
                  {selectedRequest.role}
                  {selectedRequest.representing ? ` · ${selectedRequest.representing}` : ''} ·{' '}
                  {selectedRequest.peopleCount} осіб
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  Локація та пріоритет
                </p>
                <p className="text-base font-bold text-ink">{selectedRequest.settlement}</p>
                <p className="text-sm text-ink-muted">{selectedRequest.oblast}</p>
                {selectedRequest.address && (
                  <p className="text-xs text-ink-subtle">{selectedRequest.address}</p>
                )}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <UrgencyBadge urgency={selectedRequest.urgency} />
                  <StatusBadge status={selectedRequest.status} />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {selectedRequest.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-md bg-surface-muted px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <div>
                <p className="text-xs font-medium text-ink-subtle mb-1">Опис ситуації</p>
                <p className="text-sm leading-relaxed text-ink">{selectedRequest.description}</p>
              </div>
              {selectedRequest.amount && (
                <div>
                  <p className="text-xs font-medium text-ink-subtle mb-0.5">Обсяг / кількість</p>
                  <p className="text-sm text-ink">{selectedRequest.amount}</p>
                </div>
              )}
              {selectedRequest.additionalInfo && (
                <div>
                  <p className="text-xs font-medium text-ink-subtle mb-0.5">Додаткова інформація</p>
                  <p className="text-sm text-ink-muted">{selectedRequest.additionalInfo}</p>
                </div>
              )}
            </div>

            {/* History log */}
            <div className="border-t border-line pt-5">
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-4">
                <History className="h-4 w-4 text-primary" />
                Історія змін ({selectedRequest.history.length})
              </h3>
              <ol className="relative space-y-4 border-l border-line-strong pl-4 ml-1">
                {[...selectedRequest.history].reverse().map((entry, idx) => (
                  <li key={idx} className="relative">
                    <span className="absolute -left-[20.5px] top-1.5 h-2 w-2 rounded-full bg-primary ring-4 ring-surface" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-ink">{entry.action}</p>
                      <span className="text-[11px] text-ink-subtle tabular-nums">
                        {entry.date}
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted mt-0.5">{entry.comment}</p>
                    <p className="text-[11px] text-ink-subtle mt-0.5">Автор: {entry.author}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
