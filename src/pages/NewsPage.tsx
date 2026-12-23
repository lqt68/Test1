import { Link } from 'react-router-dom';
import { NEWS_ITEMS } from '../data/mockContent';
import SafeImage from '../components/ui/SafeImage';

export default function NewsPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Новини</h1>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ul className="divide-y divide-slate-200">
          {NEWS_ITEMS.map((news) => (
            <li key={news.id}>
              <Link
                to={`/news/${news.id}`}
                className="group grid gap-5 py-8 sm:grid-cols-[16rem_1fr] sm:gap-8"
              >
                <SafeImage
                  src={news.image}
                  alt=""
                  fallbackTitle={news.category}
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
                <div>
                  <p className="text-sm text-slate-500">
                    {news.date}, {news.category.toLowerCase()}
                  </p>
                  <h2 className="mt-1 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary">
                    {news.title}
                  </h2>
                  <p className="mt-2 leading-relaxed text-slate-600">{news.excerpt}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
