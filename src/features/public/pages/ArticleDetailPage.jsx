import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { getArticleDetail } from "../../../services/blogService";

export default function ArticleDetailPage() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        const res = await getArticleDetail(id, i18n.language); // زبان را پاس بده
        setArticle(res.data);
      } catch (err) {
        setError("خطا در دریافت مقاله");
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [id, i18n.language]);

  if (loading)
    return <div className="text-center py-20">در حال بارگذاری...</div>;
  if (error)
    return <div className="text-center py-20 text-red-500">{error}</div>;
  if (!article) return <div className="text-center py-20">مقاله یافت نشد</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Link
        to="/blog"
        className="text-blue-600 hover:underline mb-4 inline-block"
      >
        ← بازگشت به وبلاگ
      </Link>
      <h1 className="text-3xl font-bold mt-4 mb-4">{article.title}</h1>
      <div
        className="prose dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: article.content || article.body }}
      />
    </div>
  );
}
