import { Link, useParams } from 'react-router-dom';
import { NEWS_ITEMS } from '../data/mockContent';
import SafeImage from '../components/ui/SafeImage';

export default function NewsItemPage() {
  const { id } = useParams();
  const news = NEWS_ITEMS.find((item) => String(item.id) === id);

  if (!news) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold text-slate-900">Такої новини немає</h1>
        <p className="mt-3 text-slate-600">Можливо, її видалили або посилання застаріло.</p>
        <Link
          to="/news"
          className="mt-6 inline-block font-semibold text-primary underline underline-offset-4"
        >
          До всіх новин
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Link to="/news" className="font-semibold text-primary underline underline-offset-4">
        Усі новини
      </Link>
      <p className="mt-8 text-sm text-slate-500">
        {news.date}, {news.category.toLowerCase()}
      </p>
      <h1 className="mt-2 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
        {news.title}
      </h1>
      <SafeImage
        src={news.image}
        alt=""
        fallbackTitle={news.category}
        className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover"
      />
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-slate-700">
        {news.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
