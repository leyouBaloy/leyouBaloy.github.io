/// <reference types="vite-ssg" />

import { fileURLToPath, URL } from "node:url";
import fs from "node:fs";
import path from "node:path";
import { setup } from "@css-render/vue3-ssr";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteUrl = "https://www.imbailey.cn";
const siteName = "Bailey 的技术博客";
const siteDescription =
  "分享 Agent 工程与 AI 应用实践笔记，覆盖 LLM 推理、RAG、上下文管理与真实项目踩坑。";
const defaultOgImage = `${siteUrl}/og-default.png`;
const homeTitle = "Bailey 的技术博客｜Agent / LLM / AI 实践";
const rssTitle = "Bailey 的技术博客";

interface PostSeo {
  title: string;
  date: string;
  updatedAt?: string;
  slug: string;
  aliases?: string[];
  routeSlug?: string;
  excerpt?: string;
  tags?: string[];
  img?: string;
}

interface SeoMeta {
  title: string;
  description: string;
  url: string;
  type: "website" | "article";
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
}

const staticPageMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: homeTitle,
    description: siteDescription,
  },
  "/archive": {
    title: `归档｜${siteName}`,
    description: "按时间、标签与关键词浏览 Bailey 的技术博客全部文章，涵盖 Agent 工程、LLM 与 AI 实践。",
  },
  "/media": {
    title: `见闻录｜${siteName}`,
    description: "Bailey 的旅行、观影、读书与生活见闻短记。",
  },
  "/about": {
    title: `关于｜${siteName}`,
    description: "关于 Bailey：面向 AI Agent 与 LLM 工程的技术实践者，个人经历与联系方式。",
  },
  "/resume": {
    title: `简历｜${siteName}`,
    description: "Bailey 的个人简历与项目经历。",
  },
};

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const stripControlWhitespace = (value = "") =>
  String(value).replace(/\s+/g, " ").trim();

let postsForSeoCache: Record<string, PostSeo> | null = null;

const normalizeRoute = (route: string) => {
  if (!route || route === "/index") return "/";
  return route.endsWith("/") && route.length > 1 ? route.slice(0, -1) : route;
};

const absoluteUrl = (route: string) => `${siteUrl}${route === "/" ? "/" : route}`;

const absoluteAssetUrl = (asset?: string) => {
  if (!asset) return undefined;
  if (/^https?:\/\//i.test(asset)) return asset;
  return `${siteUrl}${asset.startsWith("/") ? asset : `/${asset}`}`;
};

const loadPostsForSeo = (): Record<string, PostSeo> => {
  if (postsForSeoCache) return postsForSeoCache;

  const postsDir = path.resolve(__dirname, "public/markdown/posts");
  if (!fs.existsSync(postsDir)) {
    postsForSeoCache = {};
    return postsForSeoCache;
  }

  postsForSeoCache = fs
    .readdirSync(postsDir)
    .filter((file) => file.endsWith(".json"))
    .reduce<Record<string, PostSeo>>((postsBySlug, file) => {
      const post = JSON.parse(
        fs.readFileSync(path.join(postsDir, file), "utf8")
      ) as PostSeo;
      const routeSlug = path.basename(file, ".json");
      if (post.slug && post.title) {
        postsBySlug[post.slug] = post;
        postsBySlug[routeSlug] = post;
        (post.aliases || []).forEach((alias) => {
          postsBySlug[alias] = post;
        });
      }
      return postsBySlug;
    }, {});
  return postsForSeoCache;
};

const getSeoMeta = (route: string): SeoMeta => {
  const normalizedRoute = normalizeRoute(route);
  const postMatch = normalizedRoute.match(/^\/post\/([^/]+)$/);

  if (postMatch) {
    const posts = loadPostsForSeo();
    const slug = decodeURIComponent(postMatch[1]);
    const post = posts[slug];

    if (post) {
      const canonicalRoute = `/post/${post.slug}`;
      return {
        title: `${post.title}｜${siteName}`,
        description: stripControlWhitespace(post.excerpt || siteDescription).slice(
          0,
          160
        ),
        url: absoluteUrl(canonicalRoute),
        type: "article",
        image: absoluteAssetUrl(post.img) || defaultOgImage,
        publishedTime: post.date,
        modifiedTime: post.updatedAt || post.date,
        tags: post.tags || [],
      };
    }
  }

  const staticMeta = staticPageMeta[normalizedRoute] || staticPageMeta["/"];
  return {
    title: staticMeta.title,
    description: staticMeta.description,
    url: absoluteUrl(normalizedRoute),
    type: "website",
    image: defaultOgImage,
  };
};

const buildStructuredData = (meta: SeoMeta) => {
  if (meta.type === "article") {
    return {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: meta.title.replace(`｜${siteName}`, "").replace(` | ${siteName}`, ""),
      description: meta.description,
      url: meta.url,
      mainEntityOfPage: meta.url,
      datePublished: meta.publishedTime,
      dateModified: meta.modifiedTime,
      author: {
        "@type": "Person",
        name: "Bailey",
        url: siteUrl,
      },
      publisher: {
        "@type": "Person",
        name: "Bailey",
      },
      image: meta.image || defaultOgImage,
      keywords: meta.tags?.join(", "),
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    alternateName: homeTitle,
    description: meta.description,
    url: siteUrl,
    inLanguage: "zh-CN",
    image: meta.image || defaultOgImage,
  };
};

const injectSeoMeta = (html: string, route: string) => {
  const meta = getSeoMeta(route);
  const structuredData = JSON.stringify(buildStructuredData(meta)).replace(
    /</g,
    "\\u003c"
  );
  const imageUrl = meta.image || defaultOgImage;
  const imageMeta = `
    <meta property="og:image" content="${escapeHtml(imageUrl)}">
    <meta name="twitter:image" content="${escapeHtml(imageUrl)}">`;
  const articleMeta =
    meta.type === "article"
      ? `
    <meta property="article:published_time" content="${escapeHtml(
      meta.publishedTime || ""
    )}">
    <meta property="article:modified_time" content="${escapeHtml(
      meta.modifiedTime || ""
    )}">${(meta.tags || [])
          .map(
            (tag) =>
              `
    <meta property="article:tag" content="${escapeHtml(tag)}">`
          )
          .join("")}`
      : "";
  const seoHead = `
    <meta name="description" content="${escapeHtml(meta.description)}">
    <link rel="canonical" href="${escapeHtml(meta.url)}">
    <link rel="alternate" type="application/rss+xml" title="${escapeHtml(
      rssTitle
    )}" href="${escapeHtml(`${siteUrl}/rss.xml`)}">
    <meta property="og:site_name" content="${escapeHtml(siteName)}">
    <meta property="og:locale" content="zh_CN">
    <meta property="og:type" content="${meta.type}">
    <meta property="og:title" content="${escapeHtml(meta.title)}">
    <meta property="og:description" content="${escapeHtml(meta.description)}">
    <meta property="og:url" content="${escapeHtml(meta.url)}">${imageMeta}${articleMeta}
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(meta.title)}">
    <meta name="twitter:description" content="${escapeHtml(meta.description)}">
    <script type="application/ld+json">${structuredData}</script>`;

  return html
    .replace(/<html lang="[^"]*"/, '<html lang="zh-CN"')
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(
      /<meta name="description" content="[\s\S]*?">\s*/g,
      ""
    )
    .replace(/<link rel="canonical" href="[\s\S]*?">\s*/g, "")
    .replace(/<meta (?:property="og:[^"]*"|name="twitter:[^"]*") content="[^"]*">\s*/g, "")
    .replace(/<\/head>/, `${seoHead}</head>`);
};

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: 80,
    open: false,
  },
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  ssr: {
    noExternal: ["naive-ui", "vueuc", "date-fns"],
  },
  ssgOptions: {
    includedRoutes(paths) {
      const slugMappingPath = path.resolve(
        __dirname,
        "public/markdown/metadata/slug_mapping.json"
      );

      if (!fs.existsSync(slugMappingPath)) {
        return paths;
      }

      const slugMapping = JSON.parse(fs.readFileSync(slugMappingPath, "utf8"));
      const postRoutes = Object.keys(slugMapping).map((slug) => `/post/${slug}`);
      const staticPaths = paths.filter((routePath) => !routePath.includes(":"));
      return Array.from(new Set([...staticPaths, ...postRoutes]));
    },
    async onBeforePageRender(_, __, appCtx) {
      const { collect } = setup(appCtx.app);
      (appCtx as any).__collectStyle = collect;
      return undefined;
    },
    async onPageRendered(route, renderedHTML, appCtx) {
      const htmlWithStyles = renderedHTML.replace(
        /<\/head>/,
        `${(appCtx as any).__collectStyle()}</head>`
      );
      return injectSeoMeta(htmlWithStyles, route);
    },
  },
});
