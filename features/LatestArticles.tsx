import React from 'react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { privacyLawArticle } from '../lib/privacyLawArticle';

const articles = [
  {
    slug: privacyLawArticle.slug,
    title: privacyLawArticle.title,
    date: privacyLawArticle.date,
    dateTime: '2026-12-08',
    minutes: 15,
    summary: 'Národná rada SR schválila nový zákon, ktorý od 1. januára 2027 nahradí súčasnú právnu úpravu.',
    artwork: 'gdpr',
  },
  {
    slug: 'aml-od-1-juna-2026-goaml-kuv',
    title: 'Novela zákona AML\nod 1. júna 2026',
    date: '1. 6. 2026',
    dateTime: '2026-06-01',
    minutes: 14,
    summary: 'Od 1. júna 2026 platí významná novela AML zákona. Prináša nové povinnosti pre povinné osoby.',
    artwork: 'aml',
  },
];

export function LatestArticles() {
  return (
    <section aria-labelledby="latest-articles-title" className="latest-articles">
      <div className="latest-articles__inner">
        <div aria-hidden="true" className="relative mb-8 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent sm:mb-10">
          <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[1px] bg-brand-orange ring-4 ring-white" />
        </div>
        <p className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[.19em] text-slate-600 sm:text-sm">
          <span aria-hidden="true" className="h-px w-10 bg-brand-orange sm:w-16" />
          Blog
          <span aria-hidden="true" className="h-px w-10 bg-brand-orange sm:w-16" />
        </p>
        <h2 id="latest-articles-title" className="latest-articles__heading">
          Prečítajte si naše najnovšie články
          <span>o legislatívnych zmenách</span>
        </h2>
        <div className="latest-articles__grid">
          {articles.map(article => (
            <article key={article.slug}>
              <a className="latest-articles__card" href={`/blog/${article.slug}`} aria-labelledby={`latest-${article.artwork}-title`}>
                <span aria-hidden="true" className={`latest-articles__art latest-articles__art--${article.artwork}`} />
                <div className="latest-articles__content">
                  <p className="latest-articles__meta">
                    <CalendarDays aria-hidden="true" />
                    <time dateTime={article.dateTime}>{article.date}</time>
                    <span>· {article.minutes} min</span>
                  </p>
                  <h3 id={`latest-${article.artwork}-title`} className="whitespace-pre-line">{article.title}</h3>
                  <p className="latest-articles__summary">{article.summary}</p>
                  <span className="latest-articles__link">Čítať článok <ArrowRight aria-hidden="true" /></span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
