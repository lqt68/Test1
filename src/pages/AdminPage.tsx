import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Download,
  ClipboardList,
  Inbox,
  Clock,
  CheckCircle2,
  Star,
  RotateCcw,
  Plus,
  User,
  MapPin,
  Phone,
  Mail,
  Send,
  History,
  FileSpreadsheet,
  FileText,
  ChevronDown,
  ShieldCheck,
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
    <div className="bg-slate-100/70 min-h-[calc(100vh-4.5rem)] py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top bar */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-bold text-primary">
                <ShieldCheck className="h-3.5 w-3.5" />
                Презентаційний режим
              </span>
            </div>
            <h1 className="mt-1.5 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Демо адміністративної панелі
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Натисніть на будь-який рядок таблиці, щоб відкрити картку заявки, змінити відповідального або статус.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/help"
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-white hover:bg-accent-hover transition-colors"
            >
              <Plus className="h-4 w-4" />
              Нова заявка (/help)
            </Link>
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
              title="Повернути початкові 7 мокових заявок"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Скинути демо-дані
            </button>
          </div>
        </div>

        {/* 5 KPI cards */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-semibold">Всього заявок</span>
              <ClipboardList className="h-4.5 w-4.5 text-primary" />
            </div>
            <p className="mt-2 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {stats.total}
            </p>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-white p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between text-blue-700">
              <span className="text-xs font-semibold">Нові</span>
              <Inbox className="h-4.5 w-4.5" />
            </div>
            <p className="mt-2 font-heading text-2xl font-extrabold text-blue-700 sm:text-3xl">
              {stats.isNew}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-white p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between text-amber-700">
              <span className="text-xs font-semibold">В роботі</span>
              <Clock className="h-4.5 w-4.5" />
            </div>
            <p className="mt-2 font-heading text-2xl font-extrabold text-amber-700 sm:text-3xl">
              {stats.inWork}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-white p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between text-emerald-700">
              <span className="text-xs font-semibold">Виконано</span>
              <CheckCircle2 className="h-4.5 w-4.5" />
            </div>
            <p className="mt-2 font-heading text-2xl font-extrabold text-emerald-700 sm:text-3xl">
              {stats.done}
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-semibold">Середня оцінка</span>
              <Star className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
            </div>
            <p className="mt-2 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
              4.8 <span className="text-base font-bold text-slate-400">/ 5</span>
            </p>
          </div>
        </div>

        {/* Filters & Table card */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
              {/* Search */}
              <div className="relative flex-1 max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Пошук за номером, ім’ям, містом..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-2 pl-9 pr-3 text-sm outline-none focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15"
                />
              </div>

              {/* Status filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              >
                <option value="Усі статуси">Усі статуси</option>
                {REQUEST_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              {/* Oblast filter */}
              <select
                value={oblastFilter}
                onChange={(e) => setOblastFilter(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              >
                <option value="Усі області">Усі області</option>
                {availableOblasts.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            {/* Export dropdown */}
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setExportOpen((prev) => !prev)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark transition-colors sm:w-auto cursor-pointer"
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
                  <div className="absolute right-0 z-20 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white py-1.5 shadow-xl">
                    <button
                      type="button"
                      onClick={() => handleExport('Excel')}
                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
                      Експорт в Excel (.xlsx)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExport('CSV')}
                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <FileText className="h-4 w-4 text-sky-600" />
                      Експорт у CSV (.csv)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExport('PDF')}
                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <FileText className="h-4 w-4 text-red-600" />
                      Експорт у PDF (.pdf)
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3.5 whitespace-nowrap">Номер</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Дата</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Заявник</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Локація</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Категорія</th>
                  <th className="px-4 py-3.5 text-center whitespace-nowrap">К-сть осіб</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Статус</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Відповідальний</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-slate-500">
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
                      className="cursor-pointer transition-colors hover:bg-primary-soft/50"
                    >
                      <td className="px-4 py-3.5 font-bold text-primary whitespace-nowrap">
                        №{req.id}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                        {req.date}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <p className="font-semibold text-slate-900">{req.fullName}</p>
                        <p className="text-xs text-slate-500">{req.phone}</p>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <p className="font-medium text-slate-800">{req.settlement}</p>
                        <p className="text-xs text-slate-500">{req.oblast}</p>
                      </td>
                      <td className="px-4 py-3.5 max-w-[200px]">
                        <div className="flex flex-wrap gap-1">
                          {req.categories.slice(0, 2).map((cat) => (
                            <span
                              key={cat}
                              className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                            >
                              {cat}
                            </span>
                          ))}
                          {req.categories.length > 2 && (
                            <span className="inline-block rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-500">
                              +{req.categories.length - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-center font-semibold text-slate-800">
                        {req.peopleCount}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <StatusBadge status={req.status} />
                      </td>
                      <td className="px-4 py-3.5 text-xs font-medium text-slate-700 whitespace-nowrap">
                        {req.assignee}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/60 px-5 py-3 text-xs text-slate-500">
            <span>
              Показано {filteredRequests.length} з {requests.length} заявок
            </span>
            <span>Клікніть по рядку для відкриття картки заявки</span>
          </div>
        </div>
      </div>

      {/* Request details modal */}
      <Modal
        isOpen={Boolean(selectedRequest)}
        onClose={() => setSelectedRequestId(null)}
        title={selectedRequest ? `Заявка №${selectedRequest.id}` : ''}
        subtitle={
          selectedRequest ? `Створено: ${selectedRequest.date} • ${selectedRequest.role}` : ''
        }
        maxWidth="max-w-3xl"
        footer={
          <button
            type="button"
            onClick={() => setSelectedRequestId(null)}
            className="rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-900 cursor-pointer"
          >
            Закрити картку
          </button>
        }
      >
        {selectedRequest && (
          <div className="space-y-6">
            {/* Quick status & assignee controls */}
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-primary/20 bg-primary-soft/50 p-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary">
                  Статус заявки
                </label>
                <select
                  value={selectedRequest.status}
                  onChange={(e) => handleStatusChange(e.target.value as RequestStatus)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                >
                  {REQUEST_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-primary">
                  Відповідальний співробітник
                </label>
                <select
                  value={selectedRequest.assignee}
                  onChange={(e) => handleAssigneeChange(e.target.value as StaffMember)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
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
                  placeholder="Необов’язковий коментар перед зміною статусу (збережеться в історії)..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs outline-none focus:border-primary"
                />
                <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slate-600">
                  <Send className="h-3 w-3 text-[#2481CC]" />
                  При зміні статусу автоматично імітується сповіщення заявнику в Telegram.
                </p>
              </div>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-4 space-y-2.5">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <User className="h-4 w-4 text-primary" />
                  Заявник
                </h3>
                <p className="text-base font-bold text-slate-900">
                  {selectedRequest.fullName}
                </p>
                <div className="space-y-1 text-sm text-slate-700">
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-slate-400" />
                    {selectedRequest.phone}
                  </p>
                  {selectedRequest.contactExtra && (
                    <p className="flex items-center gap-2">
                      <Send className="h-3.5 w-3.5 text-slate-400" />
                      {selectedRequest.contactExtra}
                    </p>
                  )}
                  {selectedRequest.email && (
                    <p className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 text-slate-400" />
                      {selectedRequest.email}
                    </p>
                  )}
                </div>
                <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                  <p>
                    <span className="font-semibold">Роль:</span> {selectedRequest.role}
                  </p>
                  {selectedRequest.representing && (
                    <p>
                      <span className="font-semibold">Кого представляє:</span>{' '}
                      {selectedRequest.representing}
                    </p>
                  )}
                  <p>
                    <span className="font-semibold">Кількість осіб:</span>{' '}
                    {selectedRequest.peopleCount}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 space-y-2.5">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <MapPin className="h-4 w-4 text-accent" />
                  Локація та пріоритет
                </h3>
                <p className="text-base font-bold text-slate-900">
                  {selectedRequest.settlement}
                </p>
                <p className="text-sm text-slate-700">{selectedRequest.oblast}</p>
                {selectedRequest.address && (
                  <p className="text-xs text-slate-600">{selectedRequest.address}</p>
                )}

                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500">Терміновість:</span>
                    <UrgencyBadge urgency={selectedRequest.urgency} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500">Статус:</span>
                    <StatusBadge status={selectedRequest.status} />
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="rounded-xl border border-slate-200 p-4 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {selectedRequest.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-lg bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1">Опис ситуації</p>
                <p className="text-sm leading-relaxed text-slate-800">
                  {selectedRequest.description}
                </p>
              </div>
              {selectedRequest.amount && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-0.5">
                    Обсяг / кількість допомоги
                  </p>
                  <p className="text-sm text-slate-800">{selectedRequest.amount}</p>
                </div>
              )}
              {selectedRequest.additionalInfo && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-0.5">
                    Додаткова інформація
                  </p>
                  <p className="text-sm text-slate-700">{selectedRequest.additionalInfo}</p>
                </div>
              )}
            </div>

            {/* History log */}
            <div className="rounded-xl border border-slate-200 p-4">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                <History className="h-4 w-4 text-primary" />
                Історія змін ({selectedRequest.history.length})
              </h3>
              <ol className="relative space-y-3.5 border-l-2 border-slate-200 pl-4 ml-1.5">
                {[...selectedRequest.history].reverse().map((entry, idx) => (
                  <li key={idx} className="relative">
                    <span className="absolute -left-[22px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-white" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-bold text-slate-900">{entry.action}</p>
                      <span className="text-[11px] font-medium text-slate-400">
                        {entry.date}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{entry.comment}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Автор: {entry.author}
                    </p>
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
