import { news, type Story } from "./news";

type Publication = {
  author: string;
  datePublished: string;
  displayDate: string;
};

export type BlogArticle = Omit<Story, "status" | "author" | "datePublished"> & {
  draft: boolean;
  publication?: Publication;
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function prepareStory(story: Story): BlogArticle | undefined {
  const { author, status, datePublished, ...article } = story;
  const paragraphs = article.sections.flatMap(section => [
    ...section.paragraphs,
    ...(section.details ?? []),
    ...(section.bullets ?? []),
  ]);
  const words = [article.intro, ...paragraphs].join(" ").match(/\S+/g)?.length ?? 0;
  if (words < 500 || words > 1000 || !article.imageAlt.trim() || !article.sections.length ||
      !article.title.trim() || article.title.length > 60 || !article.description.trim() || article.description.length > 155) return;

  const date = new Date(datePublished);
  const validDate = !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === datePublished;
  if (status === "published" && author.trim() && validDate && date <= new Date()) {
    return {
      ...article,
      draft: false,
      publication: { author: author.trim(), datePublished, displayDate: dateFormat.format(date) },
    };
  }

  if (process.env.NODE_ENV === "development") return { ...article, draft: true };
}

export const articles = news.flatMap(story => {
  const article = prepareStory(story);
  return article ? [article] : [];
});

export function relatedArticles(article: BlogArticle) {
  return article.related.flatMap(slug => articles.find(entry => entry.slug === slug) ?? []);
}
