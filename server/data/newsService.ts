import fs from "fs";
import path from "path";

const filePath = path.join(__dirname, "../data/news.json");

export interface News {
  slug: string;
  title: string;
  content: string;
  date: string; 
}


export const getNews = (): News[] => {
  const jsonData = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(jsonData) as News[];
};

export const getNewsBySlug = (slug: string): News | undefined => {
  const news = getNews();
  return news.find((article) => article.slug === slug);
};


export const addNews = (newArticle: Omit<News, "slug">): News => {
  const news = getNews();
  const slug:string = newArticle.title.toLowerCase().replace(/\s/g, "-");
  const articleWithSlug: News = { slug: slug, ...newArticle };

  news.push(articleWithSlug);
  fs.writeFileSync(filePath, JSON.stringify(news, null, 2), "utf-8");

  return articleWithSlug;
};