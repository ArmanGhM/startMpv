import api from "./api";

export const getAllCategories = (lang) =>
  api.get(`/blog/getAllCategories/${lang}/`);
export const getLatestArticles = (lang) =>
  api.get(`/blog/getLatestArticles/${lang}/`);
export const getAllArticleTags = (lang) =>
  api.get(`/blog/getAllArticleTags/${lang}/`);
export const getArticlesByCategoryID = (id, lang) =>
  api.get(`/blog/getArticlesByCategoryID/${lang}/${id}/`);
export const getArticleDetail = (id, lang) =>
  api.get(`/blog/getArticleDetail/${lang}/${id}/`);
