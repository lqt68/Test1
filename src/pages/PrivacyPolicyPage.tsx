import { ORG_INFO } from '../data/constants';

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
        Політика обробки персональних даних
      </h1>
      <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
        Це чернетка для демо-версії, вона не має юридичної сили. Остаточний текст надає організація.
      </p>
      <div className="mt-8 space-y-8 leading-relaxed text-slate-700">
        <section>
          <h2 className="mb-2 text-xl font-bold text-slate-900">1. Загальні положення</h2>
          <p>
            Ця Політика визначає порядок збору, зберігання, використання та захисту персональних даних користувачів, які звертаються за допомогою або надсилають повідомлення через вебсайт {ORG_INFO.fullName}, відповідно до Закону України «Про захист персональних даних».
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-bold text-slate-900">2. Які дані ми обробляємо</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Прізвище та ім’я заявника;</li>
            <li>Контактний номер телефону, адреса електронної пошти, нікнейм у месенджері;</li>
            <li>Відомості про населений пункт та орієнтовну адресу доставки допомоги;</li>
            <li>Інформацію про склад родини/кількість осіб та опис гуманітарної потреби.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-bold text-slate-900">3. Мета обробки даних</h2>
          <p>
            Персональні дані використовуються виключно для реєстрації та верифікації заявок на допомогу, координації логістики, зворотного зв’язку з заявником, автоматичного інформування про статус заявки та формування знеособленої статистичної звітності для донорів.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-bold text-slate-900">4. Захист та передача третім особам</h2>
          <p>
            Фонд не передає та не продає персональні дані комерційним компаніям. Доступ до інформації мають лише уповноважені координатори та волонтери, які безпосередньо виконують заявку, або державні органи у випадках, передбачених законодавством України.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-bold text-slate-900">5. Права користувача</h2>
          <p>
            Ви маєте право отримати інформацію про зберігання ваших даних, вимагати їх уточнення або видалення, надіславши запит на електронну адресу{' '}
            <a href={ORG_INFO.emailHref} className="text-primary font-semibold hover:underline">
              {ORG_INFO.email}
            </a>{' '}
            або за телефоном {ORG_INFO.phone}.
          </p>
        </section>
      </div>
    </div>
  );
}
