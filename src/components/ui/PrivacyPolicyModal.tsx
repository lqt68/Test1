import { ShieldCheck } from 'lucide-react';
import Modal from './Modal';
import { ORG_INFO } from '../../data/constants';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Політика обробки персональних даних"
      subtitle={`${ORG_INFO.fullName} (ЄДРПОУ ${ORG_INFO.edrpou})`}
      maxWidth="max-w-2xl"
      footer={
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark transition-colors cursor-pointer"
        >
          Зрозуміло
        </button>
      }
    >
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <div className="flex items-start gap-3 rounded-xl bg-primary-soft p-4 text-primary">
          <ShieldCheck className="h-5 w-5 shrink-0 mt-0.5" />
          <p className="text-sm font-medium">
            Це демонстраційна політика конфіденційності для презентаційного прототипу сайту {ORG_INFO.shortName}. Усі введені дані зберігаються лише локально у вашому браузері.
          </p>
        </div>

        <section>
          <h3 className="font-bold text-slate-900 mb-1.5">1. Загальні положення</h3>
          <p>
            Ця Політика визначає порядок збору, зберігання, використання та захисту персональних даних користувачів, які звертаються за допомогою або надсилають повідомлення через вебсайт {ORG_INFO.fullName}, відповідно до Закону України «Про захист персональних даних».
          </p>
        </section>

        <section>
          <h3 className="font-bold text-slate-900 mb-1.5">2. Які дані ми обробляємо</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>Прізвище та ім’я заявника;</li>
            <li>Контактний номер телефону, адреса електронної пошти, нікнейм у месенджері;</li>
            <li>Відомості про населений пункт та орієнтовну адресу доставки допомоги;</li>
            <li>Інформацію про склад родини/кількість осіб та опис гуманітарної потреби.</li>
          </ul>
        </section>

        <section>
          <h3 className="font-bold text-slate-900 mb-1.5">3. Мета обробки даних</h3>
          <p>
            Персональні дані використовуються виключно для реєстрації та верифікації заявок на допомогу, координації логістики, зворотного зв’язку з заявником, автоматичного інформування про статус заявки та формування знеособленої статистичної звітності для донорів.
          </p>
        </section>

        <section>
          <h3 className="font-bold text-slate-900 mb-1.5">4. Захист та передача третім особам</h3>
          <p>
            Фонд не передає та не продає персональні дані комерційним компаніям. Доступ до інформації мають лише уповноважені координатори та волонтери, які безпосередньо виконують заявку, або державні органи у випадках, передбачених законодавством України.
          </p>
        </section>

        <section>
          <h3 className="font-bold text-slate-900 mb-1.5">5. Права користувача</h3>
          <p>
            Ви маєте право отримати інформацію про зберігання ваших даних, вимагати їх уточнення або видалення, надіславши запит на електронну адресу{' '}
            <a href={ORG_INFO.emailHref} className="text-primary font-semibold hover:underline">
              {ORG_INFO.email}
            </a>{' '}
            або за телефоном {ORG_INFO.phone}.
          </p>
        </section>
      </div>
    </Modal>
  );
}
