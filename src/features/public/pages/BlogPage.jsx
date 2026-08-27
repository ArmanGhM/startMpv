import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  Search,
  Calendar,
  ArrowRight,
  TrendingUp,
  Zap,
  Tag,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  getLatestArticles,
  getAllCategories,
  getArticlesByCategoryID,
  getAllArticleTags,
} from "../../../services/blogService";

export default function BlogPage() {
  const { t, i18n } = useTranslation();
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(t("blog.all"));
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const searchTimeout = useRef(null);

  const featuredPost = articles.length > 0 ? articles[0] : null;

  const fetchInitialData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const [articlesRes, categoriesRes, tagsRes] = await Promise.all([
        getLatestArticles(i18n.language),
        getAllCategories(i18n.language),
        getAllArticleTags(i18n.language),
      ]);
      const articlesData = articlesRes.data?.results || articlesRes.data || [];
      const categoriesData =
        categoriesRes.data?.results || categoriesRes.data || [];
      const tagsData = tagsRes.data?.results || tagsRes.data || [];

      setArticles(articlesData);
      setFilteredArticles(articlesData);
      setCategories([{ id: null, name: t("blog.all") }, ...categoriesData]);
      setTags(tagsData);
    } catch (err) {
      console.error(err);
      setError(t("blog.fetch_error"));
    } finally {
      setLoading(false);
    }
  }, [i18n.language, t]);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  // فیلتر با دسته‌بندی
  useEffect(() => {
    if (!selectedCategoryId) {
      setFilteredArticles(articles);
      return;
    }
    const fetchByCategory = async () => {
      try {
        setLoading(true);
        const res = await getArticlesByCategoryID(
          selectedCategoryId,
          i18n.language,
        );
        const data = res.data?.results || res.data || [];
        setFilteredArticles(data);
      } catch (err) {
        setError(t("blog.category_error"));
      } finally {
        setLoading(false);
      }
    };
    fetchByCategory();
  }, [selectedCategoryId, articles, i18n.language, t]);

  // جستجوی با debounce
  useEffect(() => {
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      if (!searchQuery.trim()) {
        setFilteredArticles(articles);
        return;
      }
      const query = searchQuery.toLowerCase();
      const result = articles.filter(
        (post) =>
          post.title?.toLowerCase().includes(query) ||
          post.summary?.toLowerCase().includes(query) ||
          post.description?.toLowerCase().includes(query),
      );
      setFilteredArticles(result);
    }, 300);
    return () => clearTimeout(searchTimeout.current);
  }, [searchQuery, articles]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat.name);
    setSelectedCategoryId(cat.id);
  };

  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-500"
      dir="rtl"
    >
      {/* پس‌زمینه متحرک */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl"
          style={{
            transform: `translate(${scrollY * 0.3}px, ${scrollY * 0.2}px)`,
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 dark:bg-purple-500/10 rounded-full blur-3xl"
          style={{
            transform: `translate(-${scrollY * 0.3}px, -${scrollY * 0.2}px)`,
          }}
        />
      </div>

      {/* هدر */}
      <section className="relative pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500 bg-clip-text text-transparent">
            {t("blog.title")}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
            {t("blog.subtitle")}
          </p>

          <div className="relative max-w-xl mx-auto">
            <input
              type="text"
              placeholder={t("blog.search_placeholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-6 py-4 rounded-2xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 outline-none text-lg transition-all shadow-lg"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* دسته‌بندی‌ها */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        {loading ? (
          <div className="flex justify-center gap-3">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-12 w-28 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat, index) => (
              <button
                key={index}
                onClick={() => handleCategoryChange(cat)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === cat.name
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20 scale-105"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* مقاله ویژه */}
      {featuredPost && !loading && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="relative rounded-3xl overflow-hidden group shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-600 dark:to-blue-700" />
            {featuredPost.image && (
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40"
              />
            )}
            <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-start gap-8">
              <div className="flex-1">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-bold mb-4">
                  {t("blog.featured")}
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                  {featuredPost.title}
                </h2>
                <p className="text-white/80 text-lg leading-relaxed mb-6 max-w-2xl">
                  {featuredPost.summary || featuredPost.description || ""}
                </p>
                <div className="flex items-center gap-4 text-white/60 text-sm mb-6">
                  <Calendar className="w-4 h-4" />
                  {featuredPost.created_at || featuredPost.date || ""}
                </div>
                <Link
                  to={`/article/${featuredPost.id}`}
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-white text-blue-700 font-bold hover:shadow-xl transition-all hover:scale-105"
                >
                  {t("blog.read_more")}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
              <div className="hidden md:block w-64 h-64 rounded-2xl bg-white/10 backdrop-blur-xl flex items-center justify-center text-6xl">
                📰
              </div>
            </div>
          </div>
        </div>
      )}

      {/* لیست مقالات */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {error && <p className="text-center text-red-500 mb-8">{error}</p>}

        {loading ? (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse bg-white dark:bg-gray-900 rounded-2xl p-6 shadow"
                >
                  <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-3/4 mb-4" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-full mb-2" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-2/3" />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {filteredArticles.length === 0 ? (
                <div className="text-center py-16">
                  <Zap className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                  <p className="text-gray-500 dark:text-gray-400 text-lg">
                    {t("blog.no_articles")}
                  </p>
                </div>
              ) : (
                filteredArticles.map((post, i) => (
                  <article
                    key={post.id}
                    className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6">
                      <div className="md:w-48 h-48 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-4xl shrink-0 overflow-hidden">
                        {post.image ? (
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span>📄</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-2">
                          <Calendar className="w-4 h-4" />
                          <span>{post.created_at || post.date || ""}</span>
                          {post.category_name && (
                            <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium">
                              {post.category_name}
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2">
                          {post.summary || post.description || ""}
                        </p>
                        <Link
                          to={`/article/${post.id}`}
                          className="inline-flex items-center gap-2 text-blue-600 dark:text-cyan-400 font-medium hover:gap-3 transition-all"
                        >
                          {t("blog.study")}
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>

            {/* سایدبار */}
            <aside className="space-y-8">
              {tags.length > 0 && (
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Tag className="w-5 h-5 text-blue-500" />
                    {t("blog.tags")}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag, idx) => (
                      <span
                        key={tag.id || idx}
                        className="px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-blue-900/30 dark:hover:text-blue-300 cursor-pointer transition-colors"
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-gradient-to-br from-blue-600 to-purple-600 dark:from-cyan-600 dark:to-blue-700 rounded-2xl p-8 text-white">
                <h4 className="text-2xl font-bold mb-3">
                  {t("blog.newsletter")}
                </h4>
                <p className="opacity-90 mb-6">{t("blog.newsletter_desc")}</p>
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="space-y-4"
                >
                  <input
                    type="email"
                    placeholder={t("blog.email_placeholder")}
                    className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 placeholder-white/70 text-white outline-none focus:ring-2 focus:ring-white"
                  />
                  <button className="w-full py-3 rounded-xl bg-white text-blue-700 font-bold hover:bg-gray-100 transition">
                    {t("blog.subscribe")}
                  </button>
                </form>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
