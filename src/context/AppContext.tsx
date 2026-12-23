import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { MOCK_REQUESTS } from '../data/mockRequests';
import type {
  FeedbackFormData,
  HelpRequest,
  HelpRequestFormData,
  RequestStatus,
  StaffMember,
} from '../types';

const STORAGE_KEY = 'opora_demo_v1';

interface PersistedState {
  requests: HelpRequest[];
  nextRequestNumber: number;
  nextFeedbackNumber: number;
  bannerDismissed: boolean;
}

interface AppContextValue {
  requests: HelpRequest[];
  nextRequestNumber: number;
  nextFeedbackNumber: number;
  newRequestsCount: number;
  bannerDismissed: boolean;
  dismissBanner: () => void;
  addRequest: (formData: HelpRequestFormData) => HelpRequest;
  updateRequestStatus: (id: number, newStatus: RequestStatus, comment?: string) => void;
  updateRequestAssignee: (id: number, assignee: StaffMember) => void;
  submitFeedback: (data: FeedbackFormData) => number;
  resetDemoData: () => void;
  isPrivacyOpen: boolean;
  openPrivacy: () => void;
  closePrivacy: () => void;
  isTelegramOpen: boolean;
  openTelegram: () => void;
  closeTelegram: () => void;
}

function formatNow(): string {
  const d = new Date();
  const pad = (n: number): string => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function getInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (Array.isArray(parsed.requests) && parsed.requests.length > 0) {
        return {
          requests: parsed.requests,
          nextRequestNumber: Number(parsed.nextRequestNumber) || 1255,
          nextFeedbackNumber: Number(parsed.nextFeedbackNumber) || 304,
          bannerDismissed: Boolean(parsed.bannerDismissed),
        };
      }
    }
  } catch {
    // ignore storage parse error
  }
  return {
    requests: MOCK_REQUESTS,
    nextRequestNumber: 1255,
    nextFeedbackNumber: 304,
    bannerDismissed: false,
  };
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => getInitialState(), []);
  const [requests, setRequests] = useState<HelpRequest[]>(initial.requests);
  const [nextRequestNumber, setNextRequestNumber] = useState<number>(initial.nextRequestNumber);
  const [nextFeedbackNumber, setNextFeedbackNumber] = useState<number>(initial.nextFeedbackNumber);
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(initial.bannerDismissed);

  const [isPrivacyOpen, setIsPrivacyOpen] = useState<boolean>(false);
  const [isTelegramOpen, setIsTelegramOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        requests,
        nextRequestNumber,
        nextFeedbackNumber,
        bannerDismissed,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
  }, [requests, nextRequestNumber, nextFeedbackNumber, bannerDismissed]);

  const addRequest = useCallback(
    (formData: HelpRequestFormData): HelpRequest => {
      const maxExisting = requests.reduce((max, r) => Math.max(max, Number(r.id) || 0), 1254);
      const id = Math.max(nextRequestNumber, maxExisting + 1);
      const now = formatNow();
      const newRequest: HelpRequest = {
        id,
        date: now,
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        contactExtra: formData.contactExtra.trim(),
        email: formData.email.trim(),
        peopleCount: Number(formData.peopleCount) || 1,
        role: formData.role,
        representing: formData.representing.trim(),
        oblast: formData.oblast,
        settlement: formData.settlement.trim(),
        address: formData.address.trim(),
        categories: formData.categories,
        description: formData.description.trim(),
        amount: formData.amount.trim(),
        urgency: formData.urgency,
        additionalInfo: formData.additionalInfo.trim(),
        status: 'Отримано',
        assignee: 'Не призначено',
        history: [
          {
            date: now,
            action: 'Статус: Отримано',
            author: 'Система сайту',
            comment: 'Заявка подана через вебформу. Сповіщення надіслано операторам.',
          },
        ],
      };

      setRequests((prev) => [newRequest, ...prev]);
      setNextRequestNumber(id + 1);
      return newRequest;
    },
    [nextRequestNumber, requests]
  );

  const updateRequestStatus = useCallback(
    (id: number, newStatus: RequestStatus, comment = '') => {
      const now = formatNow();
      setRequests((prev) =>
        prev.map((req) => {
          if (req.id !== id) return req;
          return {
            ...req,
            status: newStatus,
            history: [
              ...req.history,
              {
                date: now,
                action: `Статус: ${newStatus}`,
                author: 'Координатор (Демо)',
                comment:
                  comment.trim() ||
                  'Статус оновлено в адміністративній панелі. Заявнику надіслано автоматичне сповіщення в Telegram.',
              },
            ],
          };
        })
      );
    },
    []
  );

  const updateRequestAssignee = useCallback((id: number, assignee: StaffMember) => {
    const now = formatNow();
    setRequests((prev) =>
      prev.map((req) => {
        if (req.id !== id || req.assignee === assignee) return req;
        return {
          ...req,
          assignee,
          history: [
            ...req.history,
            {
              date: now,
              action: `Призначено відповідального: ${assignee}`,
              author: 'Координатор (Демо)',
              comment: 'Оновлено відповідального співробітника за обробку заявки.',
            },
          ],
        };
      })
    );
  }, []);

  const submitFeedback = useCallback(
    (_data: FeedbackFormData): number => {
      const num = nextFeedbackNumber;
      setNextFeedbackNumber((prev) => prev + 1);
      return num;
    },
    [nextFeedbackNumber]
  );

  const dismissBanner = useCallback(() => setBannerDismissed(true), []);

  const resetDemoData = useCallback(() => {
    setRequests(MOCK_REQUESTS);
    setNextRequestNumber(1255);
    setNextFeedbackNumber(304);
    setBannerDismissed(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const newRequestsCount = useMemo(
    () => requests.filter((r) => r.status === 'Отримано').length,
    [requests]
  );

  return (
    <AppContext.Provider
      value={{
        requests,
        nextRequestNumber,
        nextFeedbackNumber,
        newRequestsCount,
        bannerDismissed,
        dismissBanner,
        addRequest,
        updateRequestStatus,
        updateRequestAssignee,
        submitFeedback,
        resetDemoData,
        isPrivacyOpen,
        openPrivacy: () => setIsPrivacyOpen(true),
        closePrivacy: () => setIsPrivacyOpen(false),
        isTelegramOpen,
        openTelegram: () => setIsTelegramOpen(true),
        closeTelegram: () => setIsTelegramOpen(false),
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
