import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import type { ToastItem, ToastType } from '../types';

interface ToastContextValue {
  showToast: (message: string, type?: ToastType, title?: string) => void;
  removeToast: (id: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = 'success', title = '') => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type, title }]);
      window.setTimeout(() => {
        removeToast(id);
      }, 4500);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      <div
        className="fixed bottom-4 right-4 z-[90] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
        aria-live="polite"
      >
        {toasts.map((toast) => {
          const styles =
            toast.type === 'warning'
              ? {
                  border: 'border-amber-200',
                  bg: 'bg-white',
                  iconBg: 'bg-amber-50 text-amber-600',
                  Icon: AlertTriangle,
                }
              : toast.type === 'info'
                ? {
                    border: 'border-blue-200',
                    bg: 'bg-white',
                    iconBg: 'bg-blue-50 text-primary',
                    Icon: Info,
                  }
                : {
                    border: 'border-emerald-200',
                    bg: 'bg-white',
                    iconBg: 'bg-emerald-50 text-emerald-600',
                    Icon: CheckCircle2,
                  };
          const IconComponent = styles.Icon;

          return (
            <div
              key={toast.id}
              className={`pointer-events-auto animate-slide-in-right flex items-start gap-3 rounded-xl border ${styles.border} ${styles.bg} p-3.5 shadow-lg shadow-slate-900/10`}
              role="status"
            >
              <div
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${styles.iconBg}`}
              >
                <IconComponent className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0 flex-1">
                {toast.title && (
                  <p className="text-sm font-semibold text-slate-900">{toast.title}</p>
                )}
                <p className="text-sm text-slate-700 leading-snug">{toast.message}</p>
              </div>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="shrink-0 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer"
                aria-label="Закрити сповіщення"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
