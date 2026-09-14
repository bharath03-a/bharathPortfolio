import { useNavigate, useSearchParams } from 'react-router-dom';
import katex from 'katex';
import DOMPurify from 'dompurify';
import Navigation from '@/components/Navigation';
import SocialIsland from '@/components/SocialIsland';
import { blogPosts, type BlogPost } from '@/data/blog';

const fmtFull = (d: string) =>
  new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
const fmtShort = (d: string) =>
  new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

const renderParagraph = (text: string, key: number) => {
  const parts = text.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g).filter(Boolean);

  if (parts.length === 1 && parts[0] === text && !/\$/.test(text)) {
    return (
      <p key={key} className="text-[1.05rem] leading-[1.75] text-ink/90">
        {text}
      </p>
    );
  }

  return (
    <p key={key} className="text-[1.05rem] leading-[1.75] text-ink/90">
      {parts.map((part, i) => {
        const isBlock = part.startsWith('$$') && part.endsWith('$$');
        const isInline = !isBlock && part.startsWith('$') && part.endsWith('$');
        if (!isBlock && !isInline) return <span key={i}>{part}</span>;

        const expr = isBlock ? part.slice(2, -2) : part.slice(1, -1);
        const html = katex.renderToString(expr, {
          throwOnError: false,
          displayMode: isBlock,
          trust: false,
        });
        return isBlock ? (
          <span
            key={i}
            className="my-2 block overflow-x-auto py-1"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <span key={i} dangerouslySetInnerHTML={{ __html: html }} />
        );
      })}
    </p>
  );
};

const PostView = ({ post, onBack }: { post: BlogPost; onBack: () => void }) => {
  const paragraphs = post.content.split('\n\n');
  const figuresByParagraph = new Map<number, string[]>();
  for (const fig of post.figures ?? []) {
    const arr = figuresByParagraph.get(fig.afterParagraph) ?? [];
    arr.push(fig.svg);
    figuresByParagraph.set(fig.afterParagraph, arr);
  }

  return (
    <article className="mx-auto max-w-2xl px-5 pt-28 pb-24 md:px-8 md:pt-36">
      <button onClick={onBack} className="link-underline mb-12 text-sm text-ink-soft hover:text-ink">
        ← All writing
      </button>

      <p className="eyebrow mb-5">
        {fmtFull(post.date)} · {post.readTime}
      </p>
      <h1 className="font-display text-3xl font-light leading-[1.12] tracking-tight text-ink md:text-[2.6rem]">
        {post.title}
      </h1>

      {post.cover && (
        <figure className="mt-10">
          <img src={post.cover} alt="" className="w-full border border-rule" />
          {post.coverCaption && (
            <figcaption className="mt-2 text-xs text-ink-faint">{post.coverCaption}</figcaption>
          )}
        </figure>
      )}

      <div className="mt-10 space-y-6">
        {paragraphs.map((para, i) => (
          <>
            {renderParagraph(para, i)}
            {(figuresByParagraph.get(i) ?? []).map((svg, fi) => (
              <figure
                key={`fig-${i}-${fi}`}
                className="my-8 overflow-hidden rounded border border-rule bg-surface/40 p-4"
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(svg, { USE_PROFILES: { svg: true, svgFilters: true } }) }}
              />
            ))}
          </>
        ))}
      </div>

      {post.link && (
        <a
          href={post.link}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline mt-10 inline-block text-sm font-medium text-accent"
        >
          {post.linkLabel ?? 'Read more'} ↗
        </a>
      )}

      <div className="mt-12 flex flex-wrap gap-x-4 gap-y-1 border-t border-rule pt-6 font-mono text-xs text-ink-faint">
        {post.tags.map((t) => (
          <span key={t}>#{t.toLowerCase().replace(/\s+/g, '-')}</span>
        ))}
      </div>
    </article>
  );
};

const Blog = () => {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const activeId = params.get('post');
  const active = blogPosts.find((p) => p.id === activeId);

  const categories = Array.from(
    blogPosts.reduce((map, post) => {
      const posts = map.get(post.category) ?? [];
      map.set(post.category, [...posts, post]);
      return map;
    }, new Map<string, BlogPost[]>())
  );

  if (active) {
    return (
      <div className="relative z-10 min-h-screen">
        <Navigation />
        <SocialIsland />
        <PostView post={active} onBack={() => setParams({})} />
      </div>
    );
  }

  return (
    <div className="relative z-10 min-h-screen">
      <Navigation />
      <SocialIsland />

      <main className="mx-auto max-w-3xl px-5 pt-32 pb-24 md:px-8 md:pt-40">
        <button
          onClick={() => navigate('/')}
          className="link-underline mb-12 text-sm text-ink-soft hover:text-ink"
        >
          ← Home
        </button>

        <header className="mb-16 max-w-xl">
          <h1 className="font-display text-4xl font-light tracking-tight text-ink md:text-5xl">
            Writing
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Notes on systems, data, and the occasional thing I built and had to
            explain out loud.
          </p>
        </header>

        {categories.map(([category, posts]) => (
          <section key={category} className="mb-14">
            <h2 className="mb-2 font-mono text-xs uppercase tracking-wider text-ink-faint">
              {category}
            </h2>
            <ul>
              {posts.map((post) => (
                <li key={post.id}>
                  <button
                    onClick={() => setParams({ post: post.id })}
                    className="group grid w-full grid-cols-[1fr] gap-2 border-t border-rule py-8 text-left md:grid-cols-[7rem_1fr] md:gap-8"
                  >
                    <span className="font-mono text-[13px] text-ink-faint md:pt-1">{fmtShort(post.date)}</span>
                    <div>
                      <h3 className="font-display text-2xl font-normal leading-snug text-ink transition-colors group-hover:text-accent">
                        {post.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">
                        {post.excerpt}
                      </p>
                      <p className="mt-3 font-mono text-xs text-ink-faint">{post.readTime}</p>
                    </div>
                  </button>
                </li>
              ))}
              <li className="border-t border-rule" />
            </ul>
          </section>
        ))}
      </main>
    </div>
  );
};

export default Blog;
