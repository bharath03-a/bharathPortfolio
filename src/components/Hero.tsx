import { getAssetPath } from '@/utils/pathUtils';

const PHOTO_WIDTHS = [480, 720, 960];
const PHOTO_SIZES = '(min-width: 768px) 224px, (min-width: 640px) 176px, 132px';
const GITCORTEX_URL = 'https://bharath03-a.github.io/GitCortex/';
const RESUME_URL = getAssetPath('/Bharath_Velamala_Resume_FDE.pdf');

const Hero = () => {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="mx-auto max-w-5xl px-5 pt-24 pb-16 md:px-8 md:pt-44 md:pb-28"
    >
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
        <div className="animate-rise">
          <p className="eyebrow mb-6">Data + systems engineer / Tempe AZ</p>

          <h1 className="font-display text-4xl font-semibold leading-[1.04] text-ink sm:text-5xl md:text-[3.7rem]">
            I build data systems, and lately
            the parts that stay
            <span className="text-accent"> correct under load.</span>
          </h1>

          <button
            onClick={() => scrollTo('about')}
            className="mt-7 inline-flex flex-wrap items-center gap-x-2.5 gap-y-0.5 border border-rule bg-paper-deep/40 px-4 py-2 text-left font-mono text-[13px] transition-colors hover:border-green"
          >
            <span className="flex items-center gap-1.5 whitespace-nowrap text-green">
              <span className="h-1.5 w-1.5 rounded-full bg-green" /> currently
            </span>
            <span className="whitespace-nowrap text-ink">Software Engineer III, Data</span>
            <span className="whitespace-nowrap text-ink-faint">@ Centauri Health Solutions</span>
          </button>

          <a
            href={GITCORTEX_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-3 flex w-fit items-center gap-2.5 border border-rule bg-paper-deep/40 px-4 py-2 font-mono text-[13px] transition-colors hover:border-accent"
          >
            <span className="text-accent">▸ building</span>
            <span className="text-ink">GitCortex</span>
            <span className="hidden text-ink-faint sm:inline">code knowledge graph for AI agents</span>
            <span className="text-ink-faint transition-transform group-hover:translate-x-0.5">↗</span>
          </a>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
            4+ years building production AI systems on strong data infrastructure across healthcare and finance.
            Now I spend my evenings further down the stack: schedulers, consensus,
            write-ahead logs, rate limiters, mostly in Rust, because I want to
            understand the machinery I&apos;ve been standing on.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 font-mono text-[13px]">
            <button
              onClick={() => scrollTo('work')}
              className="bg-ink px-4 py-2.5 text-paper transition-colors hover:bg-accent"
            >
              see the work →
            </button>
            <button
              onClick={() => scrollTo('now')}
              className="border border-rule px-4 py-2.5 text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              what i&apos;m on now
            </button>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-rule px-4 py-2.5 text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              resume ↗
            </a>
          </div>
        </div>

        <div className="animate-rise order-first md:order-none" style={{ animationDelay: '120ms' }}>
          <figure className="w-36 border border-rule bg-paper-deep/50 p-1.5 shadow-sm sm:w-48 sm:p-2 md:w-60">
            <div className="overflow-hidden">
              <picture>
                <source
                  type="image/webp"
                  srcSet={PHOTO_WIDTHS.map((w) => `${getAssetPath(`/convocation-${w}.webp`)} ${w}w`).join(', ')}
                  sizes={PHOTO_SIZES}
                />
                <img
                  src={getAssetPath('/convocation-480.jpg')}
                  srcSet={PHOTO_WIDTHS.map((w) => `${getAssetPath(`/convocation-${w}.jpg`)} ${w}w`).join(', ')}
                  sizes={PHOTO_SIZES}
                  width={480}
                  height={600}
                  alt="Bharath Velamala at convocation"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="block w-full object-cover"
                  style={{ aspectRatio: '4 / 5' }}
                />
              </picture>
            </div>
            <figcaption className="mt-2 hidden items-start sm:flex gap-1.5 border-t border-rule pt-2 font-mono text-[11px] leading-relaxed text-ink-faint">
              <span className="text-accent">↳</span>
              <span>convocation · u of arizona<br />ms data science, 2025</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
