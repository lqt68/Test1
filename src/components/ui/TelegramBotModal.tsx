import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Bot, ArrowRight, CheckCheck, Sparkles } from 'lucide-react';
import Modal from './Modal';
import { ORG_INFO } from '../../data/constants';
import { useApp } from '../../context/AppContext';

type BotStep = 'menu' | 'status' | 'contacts';

interface TelegramBotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TelegramBotModal({ isOpen, onClose }: TelegramBotModalProps) {
  const navigate = useNavigate();
  const { requests } = useApp();
  const latestReq = requests[0];
  const [step, setStep] = useState<BotStep>('menu');

  const handleClose = () => {
    setStep('menu');
    onClose();
  };

  const handleGoToForm = () => {
    handleClose();
    navigate('/help');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Telegram-бот БФ «Опора»"
      subtitle={`Демонстраційна імітація каналу ${ORG_INFO.telegramHandle}`}
      maxWidth="max-w-md"
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#E7EFF7]">
          {/* Bot header */}
          <div className="flex items-center gap-3 bg-[#2481CC] px-4 py-3 text-white">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
              <Bot className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold leading-tight">БФ «Опора» • Помічник</p>
              <p className="text-xs text-sky-100">бот • онлайн</p>
            </div>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
              Demo
            </span>
          </div>

          {/* Chat messages */}
          <div className="space-y-3 p-4 text-sm">
            <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white p-3.5 shadow-sm text-slate-800">
              <p className="font-semibold text-primary mb-1">Вітаємо у {ORG_INFO.telegramHandle}!</p>
              <p className="text-slate-600 leading-relaxed">
                Тут ви можете швидко подати заявку на допомогу, перевірити статус звернення або зв’язатися з координатором.
              </p>
              <div className="mt-1.5 flex items-center justify-end gap-1 text-[10px] text-slate-400">
                <span>12:00</span>
                <CheckCheck className="h-3.5 w-3.5 text-sky-500" />
              </div>
            </div>

            {step === 'status' && latestReq && (
              <>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#EFFDDE] px-3.5 py-2.5 shadow-sm text-slate-800">
                  <p>Перевірити статус заявки</p>
                </div>
                <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-white p-3.5 shadow-sm text-slate-800">
                  <p className="font-semibold text-slate-900">
                    Остання заявка у системі: №{latestReq.id}
                  </p>
                  <p className="mt-1 text-slate-600">
                    Статус: <strong className="text-primary">{latestReq.status}</strong>
                  </p>
                  <p className="text-slate-600">
                    Локація: {latestReq.settlement}, {latestReq.oblast}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    При зміні статусу в адмінці бот автоматично надсилає сповіщення заявнику.
                  </p>
                </div>
              </>
            )}

            {step === 'contacts' && (
              <>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#EFFDDE] px-3.5 py-2.5 shadow-sm text-slate-800">
                  <p>Контакти гарячої лінії</p>
                </div>
                <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-white p-3.5 shadow-sm text-slate-800">
                  <p className="font-semibold text-slate-900">Гаряча лінія {ORG_INFO.shortName}:</p>
                  <p className="mt-1 text-slate-700">{ORG_INFO.phone}</p>
                  <p className="text-slate-700">{ORG_INFO.mobile}</p>
                  <p className="mt-1 text-xs text-slate-500">{ORG_INFO.schedule}</p>
                </div>
              </>
            )}

            {/* Quick reply keyboard */}
            <div className="grid grid-cols-1 gap-2 pt-1">
              <button
                type="button"
                onClick={handleGoToForm}
                className="flex items-center justify-between rounded-xl bg-[#2481CC] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1d6fb0] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Send className="h-4 w-4" />
                  Подати заявку через вебформу
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setStep('status')}
                  className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#2481CC] border border-sky-200 hover:bg-sky-50 transition-colors cursor-pointer"
                >
                  Статус заявки
                </button>
                <button
                  type="button"
                  onClick={() => setStep('contacts')}
                  className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#2481CC] border border-sky-200 hover:bg-sky-50 transition-colors cursor-pointer"
                >
                  Контакти оператора
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-900">
          <Sparkles className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
          <p>
            У презентаційному режимі інтеграція з реальним Telegram API вимкнена. Ви можете протестувати повний цикл подачі заявки прямо на сайті.
          </p>
        </div>
      </div>
    </Modal>
  );
}
