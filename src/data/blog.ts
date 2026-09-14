import { getAssetPath } from '@/utils/pathUtils';

export interface BlogFigure {
  afterParagraph: number;
  svg: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  /** Markdown-ish plain text. Rendered as paragraphs split on blank lines. */
  content: string;
  tags: string[];
  cover?: string;
  coverCaption?: string;
  link?: string;
  linkLabel?: string;
  figures?: BlogFigure[];
}

// ─── SVG charts ──────────────────────────────────────────────────────────────

const chartMcpGrowth = `
<svg viewBox="0 0 520 200" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MCP tool count: v0.1.0=4, v0.3.0=8, v0.4.0=15, v0.5.0=22">
  <style>text { font-family: system-ui, -apple-system, sans-serif; }</style>
  <line x1="55" x2="480" y1="160" y2="160" stroke="#d8d0c8" stroke-width="1"/>
  <line x1="55" x2="480" y1="132" y2="132" stroke="#e8e2d8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="55" x2="480" y1="104" y2="104" stroke="#e8e2d8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="55" x2="480" y1="76"  y2="76"  stroke="#e8e2d8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="55" x2="480" y1="48"  y2="48"  stroke="#e8e2d8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="48" y="164" text-anchor="end" font-size="11" fill="#9a9088">0</text>
  <text x="48" y="136" text-anchor="end" font-size="11" fill="#9a9088">5</text>
  <text x="48" y="108" text-anchor="end" font-size="11" fill="#9a9088">10</text>
  <text x="48" y="80"  text-anchor="end" font-size="11" fill="#9a9088">15</text>
  <text x="48" y="52"  text-anchor="end" font-size="11" fill="#9a9088">20</text>
  <rect x="95"  y="138" width="70" height="22" rx="3" fill="#c96442" opacity="0.45"/>
  <text x="130" y="132" text-anchor="middle" font-size="12" font-weight="600" fill="#c96442">4</text>
  <rect x="195" y="115" width="70" height="45" rx="3" fill="#c96442" opacity="0.6"/>
  <text x="230" y="109" text-anchor="middle" font-size="12" font-weight="600" fill="#c96442">8</text>
  <rect x="295" y="76"  width="70" height="84" rx="3" fill="#c96442" opacity="0.75"/>
  <text x="330" y="70"  text-anchor="middle" font-size="12" font-weight="600" fill="#c96442">15</text>
  <rect x="395" y="37"  width="70" height="123" rx="3" fill="#c96442"/>
  <text x="430" y="31"  text-anchor="middle" font-size="12" font-weight="600" fill="#c96442">22</text>
  <text x="130" y="178" text-anchor="middle" font-size="11" fill="#7a7268">v0.1.0</text>
  <text x="230" y="178" text-anchor="middle" font-size="11" fill="#7a7268">v0.3.0</text>
  <text x="330" y="178" text-anchor="middle" font-size="11" fill="#7a7268">v0.4.0</text>
  <text x="430" y="178" text-anchor="middle" font-size="11" fill="#7a7268">v0.5.0</text>
  <text x="260" y="198" text-anchor="middle" font-size="11" fill="#9a9088">MCP tool count by release</text>
</svg>`;

const chartIndexingSpeed = `
<svg viewBox="0 0 480 130" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Full-index time: v0.1.0 took 413s, v0.3.0 took 4s (log scale)">
  <style>text { font-family: system-ui, -apple-system, sans-serif; }</style>
  <text x="100" y="40"  text-anchor="end" font-size="12" fill="#5a5550">v0.1.0</text>
  <text x="100" y="85"  text-anchor="end" font-size="12" fill="#5a5550">v0.3.0</text>
  <rect x="108" y="22" width="300" height="28" rx="3" fill="#c96442" opacity="0.7"/>
  <text x="415" y="41" font-size="12" font-weight="600" fill="#c96442">413 s</text>
  <rect x="108" y="67" width="69"  height="28" rx="3" fill="#2d7a4f"/>
  <text x="185" y="86" font-size="12" font-weight="600" fill="#2d7a4f">4 s · 100× faster</text>
  <text x="240" y="118" text-anchor="middle" font-size="11" fill="#9a9088">Full-index time · Django 520k LOC · log scale</text>
</svg>`;

/** Full MCP vs Compact MCP per language, first-launch (2026-06-06).
 *  Rust 2.17/1.36, Python 1.69/1.16, TypeScript 1.38/1.24, Go 0.92→1.17, Java 0.92→1.15 */
const chartFullVsCompact = `
<svg viewBox="0 0 660 346" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Full vs compact MCP per language: Rust 2.17x/1.36x, Python 1.69x/1.16x, TypeScript 1.38x/1.24x, Go 0.92x to 1.17x, Java 0.92x to 1.15x">
  <style>text { font-family: system-ui, -apple-system, sans-serif; }</style>
  <line x1="313.1" y1="32" x2="313.1" y2="310" stroke="#b0a99a" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="313.1" y="28" text-anchor="middle" fill="#74706a" font-size="10">break-even (1x)</text>
  <rect x="90" y="330" width="11" height="11" rx="2" fill="#c96442"/>
  <text x="106" y="339" fill="#74706a" font-size="11">Full MCP (15 tools)</text>
  <rect x="230" y="330" width="11" height="11" rx="2" fill="#7fb89a"/>
  <text x="246" y="339" fill="#74706a" font-size="11">Compact MCP (1 dispatch)</text>
  <rect x="90" y="40" width="484" height="16" rx="3" fill="#c96442" opacity="0.9"/>
  <text x="580" y="53" fill="#1f6e45" font-size="11" font-weight="600">2.17x</text>
  <rect x="90" y="60" width="303.4" height="16" rx="3" fill="#7fb89a"/>
  <text x="399.4" y="73" fill="#1f6e45" font-size="11" font-weight="600">1.36x</text>
  <text x="80" y="60" text-anchor="end" fill="#191817" font-size="12.5" font-weight="500">Rust</text>
  <rect x="90" y="94" width="377" height="16" rx="3" fill="#c96442" opacity="0.9"/>
  <text x="473" y="107" fill="#1f6e45" font-size="11" font-weight="600">1.69x</text>
  <rect x="90" y="114" width="258.8" height="16" rx="3" fill="#7fb89a"/>
  <text x="354.8" y="127" fill="#1f6e45" font-size="11" font-weight="600">1.16x</text>
  <text x="80" y="114" text-anchor="end" fill="#191817" font-size="12.5" font-weight="500">Python</text>
  <rect x="90" y="148" width="307.8" height="16" rx="3" fill="#c96442" opacity="0.9"/>
  <text x="403.8" y="161" fill="#1f6e45" font-size="11" font-weight="600">1.38x</text>
  <rect x="90" y="168" width="276.6" height="16" rx="3" fill="#7fb89a"/>
  <text x="372.6" y="181" fill="#1f6e45" font-size="11" font-weight="600">1.24x</text>
  <text x="80" y="168" text-anchor="end" fill="#191817" font-size="12.5" font-weight="500">TypeScript</text>
  <rect x="90" y="202" width="205.2" height="16" rx="3" fill="#c96442" opacity="0.9"/>
  <text x="301.2" y="215" fill="#b83822" font-size="11" font-weight="600">0.92x</text>
  <rect x="90" y="222" width="261" height="16" rx="3" fill="#7fb89a"/>
  <text x="357" y="235" fill="#1f6e45" font-size="11" font-weight="600">1.17x</text>
  <text x="80" y="222" text-anchor="end" fill="#191817" font-size="12.5" font-weight="500">Go</text>
  <rect x="90" y="256" width="205.2" height="16" rx="3" fill="#c96442" opacity="0.9"/>
  <text x="301.2" y="269" fill="#b83822" font-size="11" font-weight="600">0.92x</text>
  <rect x="90" y="276" width="256.5" height="16" rx="3" fill="#7fb89a"/>
  <text x="352.5" y="289" fill="#1f6e45" font-size="11" font-weight="600">1.15x</text>
  <text x="80" y="276" text-anchor="end" fill="#191817" font-size="12.5" font-weight="500">Java</text>
  <text x="330" y="318" text-anchor="middle" fill="#9a9088" font-size="11">compact mode turns every language into a net win</text>
</svg>`;

/** Per-question token ratio, first-launch (2026-06-06).
 *  search_code 2.07×, find_callers 1.27×, get_subgraph 1.17×, start_tour 1.04× */
const chartPerQuestionV1 = `
<svg viewBox="0 0 660 206" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Token ratio by question type: search_code 2.07x, find_callers 1.27x, get_subgraph 1.17x, start_tour 1.04x">
  <style>text { font-family: system-ui, -apple-system, sans-serif; }</style>
  <line x1="351.9" y1="16" x2="351.9" y2="176" stroke="#b0a99a" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="351.9" y="196" text-anchor="middle" fill="#74706a" font-size="10">1x (break-even)</text>
  <rect x="200" y="16" width="315" height="26" rx="4" fill="#1f6e45" opacity="0.85"/>
  <text x="523" y="35" fill="#1f6e45" font-size="13" font-weight="700">2.07x</text>
  <text x="188" y="32" text-anchor="end" fill="#191817" font-size="12.5">Find relevant code</text>
  <text x="188" y="45" text-anchor="end" fill="#74706a" font-size="10" font-family="ui-monospace,monospace">search_code</text>
  <rect x="200" y="56" width="157.9" height="26" rx="4" fill="#7a6830" opacity="0.85"/>
  <text x="365.9" y="75" fill="#7a6830" font-size="13" font-weight="700">1.04x</text>
  <text x="188" y="72" text-anchor="end" fill="#191817" font-size="12.5">Explain the codebase</text>
  <text x="188" y="85" text-anchor="end" fill="#74706a" font-size="10" font-family="ui-monospace,monospace">start_tour</text>
  <rect x="200" y="96" width="193.1" height="26" rx="4" fill="#1f6e45" opacity="0.85"/>
  <text x="401.1" y="115" fill="#1f6e45" font-size="13" font-weight="700">1.27x</text>
  <text x="188" y="112" text-anchor="end" fill="#191817" font-size="12.5">Refactor impact</text>
  <text x="188" y="125" text-anchor="end" fill="#74706a" font-size="10" font-family="ui-monospace,monospace">find_callers</text>
  <rect x="200" y="136" width="177.1" height="26" rx="4" fill="#1f6e45" opacity="0.85"/>
  <text x="385.1" y="155" fill="#1f6e45" font-size="13" font-weight="700">1.17x</text>
  <text x="188" y="152" text-anchor="end" fill="#191817" font-size="12.5">Show connections</text>
  <text x="188" y="165" text-anchor="end" fill="#74706a" font-size="10" font-family="ui-monospace,monospace">get_subgraph</text>
</svg>`;

// ─── Posts ────────────────────────────────────────────────────────────────────

export const blogPosts: BlogPost[] = [
  {
    id: 'xla-recompile-lens-tpu-bucketing',
    category: 'ML Systems',
    title: 'I built a tool to beat a two-line heuristic on a TPU. The heuristic won.',
    excerpt:
      'A measured study of XLA recompilation on a real TPU, where collapsing the recompile storm was a 6.7x win, my "smarter" data-derived bucketing only tied power-of-two, and figuring out why was the actual result.',
    date: '2026-07-05',
    readTime: '6 min read',
    cover: getAssetPath('/xla-recompile-lens-architecture.png'),
    coverCaption:
      'The bucket advisor pipeline (histogram → fitted cost model → contiguous-partition DP → K-sweep), and the measured result on a real TPU: recompiles collapse 156 → 7, but data-derived only ties power-of-two.',
    link: 'https://github.com/bharath03-a/xla-recompile-lens',
    linkLabel: 'Code + full report on GitHub',
    tags: ['XLA', 'TPU', 'ML Compilers', 'PyTorch'],
    content: `On a TPU, changing the shape of your input is not free. XLA compiles a graph for the exact shapes it sees, and the moment a shape changes it compiles again. For LLM serving this is brutal: every distinct prompt length is a distinct shape, so a stream of variable-length prompts triggers a recompile storm, and the compiler tax quietly eats your throughput. This is the problem the "bounded dynamism" work on Google's TorchTPU team is built to attack, and I wanted to understand it with my own hands rather than from a blog post.

So I built a small diagnostic tool. It attributes each XLA recompilation to one of the three documented root causes, and it ships a fix: sequence bucketing, where you pad each prompt up to one of a small set of sizes so only those few shapes ever reach the compiler.

The standard way to pick those buckets is powers of two, 32, 64, 128, 256. It is a two-line heuristic and nobody thinks about it. My thesis was that this is leaving performance on the table: the bucket set should be derived from the actual workload, fit to the real distribution of prompt lengths and the measured cost of a compile. I wrote an optimizer to do exactly that, a small cost model fit to measured prefill timings, feeding a dynamic program that chooses the bucket set, and the number of buckets, that minimizes total predicted wall-time. I was fairly sure it would beat the naive powers-of-two grid.

Concretely, four steps, all of which run and are unit-tested on CPU. Fit a compute cost model t(len) ≈ a·len + b·len² to the measured timings. Measure the per-compile cost c as cold time minus warm time. Let a contiguous-partition dynamic program choose K caps that minimize Σ countᵢ · t(cap(i)), the padded compute bill over the length histogram. Then sweep the number of buckets K and minimize padded_compute(K) + K·c, picking the value at the knee of that curve. Only the final wall-time numbers need an actual TPU.

Then I ran it on a real TPU. Llama-3.2-1B, prefill, on a Kaggle v5e, across three real prompt-length distributions.

The first result was the one I expected, and it was big. Bucketing at all collapses the recompile storm. On one dataset it took the compile count from 156 down to 7, and the end-to-end serving time dropped by 6.7x. Across the three workloads the win ranged from roughly 4x to 10x. If you serve variable-length prompts on a TPU and you are not bucketing, this is free money on the floor.

The second result was the one I did not expect. My data-derived buckets did not beat powers of two. They tied it, within about two percent, and if anything the heuristic was a hair ahead. Every single time. I could have kept swapping datasets until one of them flattered my optimizer, but that is just p-hacking with extra steps, and three real distributions all saying the same thing is an answer, not noise. On smooth, real prompt-length distributions, the power-of-two grid is already close to optimal, and which sensible bucket scheme you pick barely matters. Bucketing at all is the entire game.

The interesting part was figuring out why my optimizer lost, because it was not a bug. My derived buckets consistently took fewer compiles but paid more padding than powers of two. When I looked at the fitted cost model, the compute cost came out linear every single time, the quadratic attention term rounded to zero at these sequence lengths. A linear cost under-penalizes padding, so my dynamic program happily traded padding away for fewer compiles, and that trade slightly lost, because the padded compute it added cost more than the compiles it saved. The optimizer was faithfully minimizing the wrong quantity. A cost model that weighted padding correctly would close the gap, and even then it would match the heuristic, not crush it.

I shipped the negative result. The write-up leads with it, cost-model post-mortem and all, because I think the honest version is the more useful one. The value of the advisor turned out not to be beating a benchmark. It is that it derives the bucket count automatically instead of hoping the power-of-two grid happens to fit, and that it tells you when you do not need it: on the dataset where every article saturated the length cap, it correctly collapsed to a single bucket and stopped.

The keeper idea, the same one I walked away from MLSys with: the interesting engineering is usually in being honest about what the measurement actually says. "My optimizer beat the baseline" is a nicer sentence than "my optimizer tied the baseline and here is exactly why," but only one of them is true, and only one of them taught me how the cost of dynamism actually behaves on a TPU.`,
  },
  {
    id: 'flash-attention-cuda-triton-comparison',
    category: 'ML Systems',
    title: 'I wrote flash attention three ways, and the slowest one taught me the most',
    excerpt:
      'Hand-written CUDA, Triton, and PyTorch\'s built-in SDPA, benchmarked head to head on an A10G, and why the naive CUDA kernel losing was never about CUDA being slow.',
    date: '2026-07-05',
    readTime: '5 min read',
    tags: ['CUDA', 'Triton', 'GPU Kernels', 'MLSys'],
    cover: getAssetPath('/flash-attention-benchmark.png'),
    coverCaption: 'Measured TFLOP/s across all five implementations, N=1024, d=64, on an A10G. Log scale. Achieved throughput sits two orders of magnitude below the theoretical peak.',
    content: `Flash attention's whole trick is avoiding the full $N \\times N$ score matrix. Ordinary attention computes $\\text{softmax}(QK^\\top / \\sqrt{d})V$ by materializing every pairwise score before normalizing, which costs $O(N^2)$ memory. Flash attention streams $K$ and $V$ in tiles and folds the softmax normalization into that stream, one running max $m_i$ and one running sum $\\ell_i$ per query row, updated tile by tile, so the full score matrix never has to exist in memory at once. I wanted to actually feel that trick in my hands, so I implemented it three ways: by hand in CUDA, in Triton, and benchmarked both against PyTorch's built-in scaled_dot_product_attention (SDPA).

The setup was small on purpose: N=1024 tokens, head dim d=64, single head, fp32. Small enough to iterate fast, large enough to see real differences.

The online softmax update is the one piece of math worth writing out, because it's the entire algorithm in three lines. For each new K/V tile, with raw scores $s_{ij} = q_i \\cdot k_j / \\sqrt{d}$:

$$m_{\\text{new}} = \\max(m_i,\\ \\max_j s_{ij})$$

$$\\alpha = e^{m_i - m_{\\text{new}}}$$

$$\\ell_i \\leftarrow \\ell_i \\cdot \\alpha + \\sum_j e^{s_{ij} - m_{\\text{new}}}$$

The running max never lets an $e^x$ term overflow, and $\\alpha$ retroactively rescales everything accumulated from earlier tiles down to the new max before adding this tile's contribution. The output accumulator gets the same $\\alpha$ rescaling, weighted by $e^{s_{ij}-m_{\\text{new}}}$ against $v_j$. Divide by the final $\\ell_i$ at the very end and you get the exact same softmax you'd get from the naive $O(N^2)$ version, just never having built the $N \\times N$ matrix.

Triton won, and it wasn't close. 2.62 TFLOP/s against everything else. That part of the result is the boring, expected one: Triton's compiler handles tiling, memory coalescing, and register allocation for you. The interesting part was watching my own CUDA kernel lose, and figuring out exactly why.

My first CUDA kernel was structurally correct, shared-memory tiles for K and V, the online softmax update above, the whole algorithm, right there in the code. It ran at a small fraction of the GPU's peak throughput. The bug wasn't in the math. It was in how I loaded the K/V tile into shared memory: each thread pulled one entire row, which meant adjacent threads were reading addresses 256 bytes apart at every step. That is about as far from a coalesced memory access as you can get. The GPU was issuing 32 separate memory transactions where one would have done the job.

The fix was to stop thinking in rows and start thinking in bytes. Flatten the $[\\text{BLOCK\\_N}, d]$ tile into one array and have threads stride through it in order, so a warp's 32 threads always touch 32 consecutive floats. Then I went one step further and loaded those floats four at a time with float4, cutting the instruction count and turning each transaction into a full 128-bit read.

Neither fix moved the needle as much as I expected on its own, which was its own lesson. Coalescing got me closer to what shared memory tiling was supposed to buy me in the first place. Vectorizing shaved off instruction overhead on top of that. Both were real, and both were still nowhere near Triton, because Triton is also doing register-level tuning and instruction scheduling that I was not.

The other surprise came from PyTorch's SDPA. Run in fp32, it landed at 1.43 TFLOP/s, beating my CUDA kernels but losing to Triton, almost certainly because fp32 doesn't get PyTorch's fused flash-attention backend at all, it silently falls back to a generic math kernel. I expected switching to bf16 to unlock the real fused kernel and win outright. Instead it got slower, 0.82 TFLOP/s. At this problem size the fixed cost of dispatching into the fused kernel is bigger than the compute itself. Flash attention's advantage, avoiding the $O(N^2)$ memory blowup, is a story about scale, and $N=1024$ isn't where that story pays off yet.

If there's one idea I'd keep from all of this: a slow kernel is data, not a verdict. "CUDA is slow" is not a real finding, it's a placeholder for questions you haven't asked yet: is the memory access pattern coalesced, are you vectorizing loads, is the problem even large enough for the technique you're using to matter. Chase those questions down and the gap between "hand-written" and "professionally compiled" becomes a lot more legible, and a lot less mysterious.`,
  },
  {
    id: 'gitcortex-benchmark-does-a-code-graph-help-ai',
    category: 'AI Tooling',
    title: 'Does a code knowledge graph make AI assistants more efficient? We measured it.',
    excerpt:
      'Three arms, five languages, 60 sessions: full MCP saved 56% on Rust, compact mode turned every loser into a winner, and search_code at 2.07x was the number that made it worth building.',
    date: '2026-06-06',
    readTime: '6 min read',
    cover: getAssetPath('/project-gitcortex.svg'),
    coverCaption: 'GitCortex, branch-aware code knowledge graph for Git repositories.',
    link: 'https://github.com/bharath03-a/GitCortex',
    linkLabel: 'GitCortex on GitHub',
    tags: ['AI Tooling', 'Benchmarking', 'MCP', 'Developer Tools'],
    figures: [
      { afterParagraph: 4, svg: chartPerQuestionV1 },
      { afterParagraph: 6, svg: chartFullVsCompact },
    ],
    content: `The question that motivated GitCortex from the start was simple: does giving an AI assistant a structured knowledge graph of your codebase actually help, or does it just add overhead? I built the tool on the premise that it would help. But I hadn't measured it. So I ran the benchmark.

The setup: two Claude Code sessions per question: one using ordinary file search (Read, Grep, Bash), one using the GitCortex graph via MCP. Five repos across five languages: ripgrep (Rust), requests (Python), hono (TypeScript), cobra (Go), gson (Java). Four question types: find relevant code, tour the codebase, what breaks if I change X, show connections around X. I also ran a third arm with Codex measuring uncached tokens only, excluding reasoning cache re-reads, which cost almost nothing but inflate raw counts.

The headline: full MCP saved 56% on ripgrep. The geomean across all five repos was 1.34×. That's a real, meaningful improvement in AI session cost. But the per-language breakdown is where the story gets interesting.

Two repos, cobra (Go) and gson (Java), lost under full MCP (0.92×). The reason: 15 MCP tool schemas load into every turn, adding roughly 14k tokens of fixed overhead. On a small repo like cobra, the overhead exceeded the savings. The graph was accurate. It was just too expensive to advertise on every turn.

The per-question breakdown is the most honest picture of where the graph earns its keep. search_code at 2.07× is the clear winner, and by a large margin. When you ask "where is authentication handled," the graph returns a ranked list of semantically related symbols. Grep scans every file containing the term, surfaces hundreds of false positives, and the model spends turns filtering them. The graph does that filtering before the model sees anything.

find_callers (1.27×) and get_subgraph (1.17×) are solid wins. start_tour (1.04×) is nearly break-even: the model still reads source files to reason about architecture, so the graph is an efficient index rather than a replacement.

The fix for Go and Java was compact mode: expose one dispatch tool (gcx(action, params)) instead of fifteen purpose-built tools, dropping schema overhead from ~14k to ~200 tokens per turn. Under compact mode, every language became a net win. Go flipped from 0.92× to 1.17×. Java from 0.92× to 1.15×. The geomean shifted from 1.34× to 1.21×: a tighter band with no losses.

For Codex, uncached tokens (fresh exploration only) showed a 1.54× advantage, the strongest signal in the benchmark, because it measures exactly what the graph is supposed to reduce: new context per turn.

What I take from all of this: the case for a code knowledge graph is not "it always makes everything cheaper." It's specific. Search and discovery is the clearest win: one call instead of a grep loop. Broad analysis questions are near break-even because the model reads code either way. And the mode you expose matters as much as the graph itself: full MCP for large repos where peak savings matter, compact for small repos where schema overhead is the bottleneck.`,
  },
  {
    id: 'gitcortex-building-a-code-knowledge-graph',
    category: 'AI Tooling',
    title: 'I wired a knowledge graph into every git commit. Here is what I built.',
    excerpt:
      'GitCortex indexes your repo into a branch-aware graph on every HEAD change: tree-sitter AST parsing, KuzuDB storage, drift-proof git hooks, and a 100x indexing speedup that required throwing out the naive approach entirely.',
    date: '2026-05-27',
    readTime: '5 min read',
    cover: getAssetPath('/gitcortex-logo-wordmark.svg'),
    coverCaption: 'GitCortex, code knowledge graph for AI-assisted development.',
    link: 'https://github.com/bharath03-a/GitCortex',
    linkLabel: 'GitCortex on GitHub',
    tags: ['Rust', 'Graph Databases', 'MCP', 'Developer Tools', 'AI Tooling'],
    figures: [
      { afterParagraph: 4, svg: chartMcpGrowth },
      { afterParagraph: 6, svg: chartIndexingSpeed },
    ],
    content: `Every time an AI coding assistant answers a question about your codebase, it faces a retrieval problem: which files are actually relevant? Read too many and you burn tokens on noise. Read too few and you hallucinate the shape of the code. Neither is a model problem, the model is doing its best with what it was given. The problem is the map.

GitCortex builds the map. It fires on every local HEAD change via git hooks, re-indexes only the changed files using tree-sitter AST parsing, persists the graph in an embedded KuzuDB database namespaced per branch, and exposes it to AI assistants via an MCP server. The idea is that any question of the form "find X," "find who calls X," or "what does X depend on" should be one tool call rather than a grep loop.

The graph schema is the core. Every named, referenceable thing in your code is a node: files, modules, structs, enums, traits, functions, methods, constants, macros. Relationships are edges: Contains (a file contains a function), Calls (a function calls another), Implements (a struct implements a trait), Uses (a function's signature references a type), Imports (a use statement). These seven edge kinds cover most questions an AI assistant asks during development.

Tree-sitter was the right parsing choice. One API across all languages, incremental re-parsing built in, runs in tens of milliseconds on a real diff. The alternative was language-specific parsers or LSP integration, both are heavier and more fragile. KuzuDB was the storage choice: embedded graph database, zero server process, ships inside the binary, branch-namespaced by design. Every branch has its own graph. Switching branches updates the active-branch pointer but doesn't re-index.

The MCP server surface has grown with each release, starting at four tools in v0.1.0 and reaching twenty-two by v0.5.0.

The hook design required more thought than expected. post-commit alone misses git pull --ff, git rebase, and git commit --amend: three common operations that move HEAD without triggering post-commit. The fix was installing all four hooks (post-commit, post-merge, post-rewrite, post-checkout) and always diffing from last_indexed_sha rather than HEAD~1. The graph stays consistent across every operation that moves HEAD, not just the ones you remembered to hook.

The indexing speed improvement came from throwing out the naive approach entirely. The first version did individual Kuzu inserts per node and per edge. On Django (520k lines of Python), a full index took 413 seconds. The fix was CSV COPY bulk loading: collect all nodes and edges into temp CSV files, load them in a single Kuzu COPY statement. Full-index time on Django dropped to about 4 seconds.

The visualizer (gcx viz) was the feature I was least sure about and the one people respond to most. It opens a GPU-accelerated force-directed graph of your codebase in the browser, backed by Cosmograph. High-fan-in nodes, the things everything depends on, naturally cluster at the center. You can search, inspect, view the branch-diff overlay, and export as DOT, JSON, SVG, or a standalone HTML file. Seeing the shape of a codebase is a different kind of understanding than reading a file tree, and it's what makes the project feel real to people who haven't used the MCP tools yet.`,
  },
  {
    id: 'mlsys-2026-scratchpad-scheduler',
    category: 'ML Systems',
    title: 'Standing on a stage at MLSys, talking about a scheduler I taught an LLM to plan',
    excerpt:
      'How a multi-agent LLM pipeline took 2nd place in MLSys 2026 Track B for memory-constrained tensor DAG scheduling, and what it felt like to present it.',
    date: '2026-05-12',
    readTime: '6 min read',
    cover: getAssetPath('/mlsys.png'),
    coverCaption: 'Presenting the Scratchpad Scheduler Agent at MLSys 2026, Track B.',
    link: 'https://github.com/bharath03-a/scratchpad-scheduler-agent',
    linkLabel: 'Code on GitHub',
    tags: ['MLSys', 'Systems', 'Multi-Agent LLM'],
    content: `A few weeks ago I was standing behind a podium under a very large chandelier, looking at a slide that read "A Multi-Agent LLM Pipeline for Memory-Constrained Tensor DAG Scheduling." It was MLSys 2026, Track B, and the work had just placed 2nd in the agent-only category. This is the story of what it does and why I think the shape of it matters.

The problem.
Modern ML compilers have to schedule a graph of tensor operations onto hardware with a small, fast scratchpad memory. You can only keep so many tiles resident at once. Choose the wrong grouping and you spill, recompute, and pay in latency. It is a hard combinatorial partitioning problem: minimize latency while respecting a strict fast-memory budget, over a DAG with real dependency and granularity constraints.

The usual instinct is to write a clever heuristic or a solver. I wanted to know whether a language model could do the part it is actually good at, reasoning about structure, while leaving the parts it is bad at to deterministic code.

The shape of the system.
The pipeline is a small team of agents, each with one job. An analyzer reads the DAG and computes the things that matter: critical path, fan-in and fan-out, where the memory pressure concentrates. A parallel planner proposes grouping strategies. An optimizer pushes on latency. A refiner cleans up what the others missed.

None of those agents are trusted. Every proposal goes through a deterministic validator written in plain Python: does this grouping respect dependencies, does it fit in fast memory, does it cover every node, are the granularities legal. NetworkX does the graph metrics. An algorithmic search finds valid [w, h, k] granularities the model is not allowed to hallucinate. And there is a time-aware budget cascade with a deterministic fallback, so the system always returns a valid schedule even if the model runs out of room to think.

That is the whole idea, really: the LLM proposes, the solver disposes. Reasoning where it helps, hard guarantees where they count.

Why I like this division of labor.
It is tempting to ask a model to "just output the schedule." It will, confidently, and sometimes it will be wrong in ways that are expensive to detect. Putting a deterministic validator in the loop changes the failure mode entirely. The model can be creative and occasionally wrong, because wrong proposals simply never make it past the gate. You get the upside of search-by-reasoning without betting correctness on a token stream.

The result.
2nd place, agent-only, Track B. But the number I care about more is that the fallback path meant the system never returned an invalid schedule. The guarantee held.

The stage.
Presenting it was its own thing. You spend weeks deep in DAG granularities and Redis-free validators and then suddenly you are explaining it out loud to a room of people who build this for a living. What stuck with me is how much the room cared about the boring guarantee, the validator and the fallback, more than the agent choreography. That tracked with what I already believed: the interesting part of an "AI system" is usually the deterministic scaffolding around the intelligence, not the intelligence itself.

I walked off that stage more convinced than ever that this is the lane I want to be in, the seam between reasoning and systems that have to be correct under load.`,
  },
  {
    id: 'star-schema-data-warehousing',
    category: 'Data Engineering',
    title: 'Designing a STAR schema, and when not to',
    excerpt:
      'What a STAR schema is, when it earns its place in an analytics stack, and the modeling decisions that actually matter.',
    date: '2025-09-23',
    readTime: '7 min read',
    tags: ['Data Engineering', 'Dimensional Modeling'],
    content: `A STAR schema is a dimensional model: one central fact table (events, transactions, measurements) surrounded by dimension tables that answer who, what, when, and where. The fact table in the middle radiating keys out to its dimensions is where the name comes from.

Why STAR over normalized 3NF for analytics? Three reasons. Query simplicity: analysts write one obvious join for "sales by product by month" instead of navigating a web of tables. Performance: narrow fact tables with surrogate keys compress and scan beautifully in columnar warehouses like BigQuery and Snowflake. Governance: dimensions become the one place a business definition lives.

The constructs that matter.
The fact table's grain must be explicit and chosen first, one row per order line, say. It holds measures and foreign keys, nothing else. Dimensions hold the descriptive attributes you slice by, with integer surrogate keys and slowly-changing-dimension handling (SCD2, effective_from / effective_to, is_current) when history matters. A precomputed date dimension saves you from rewriting calendar logic in every query.

A short checklist I keep coming back to: define the business process and atomic grain before anything else; keep fact columns skinny and additive; use surrogate keys; model SCD2 only on the entities where history is actually used; and build conformed dimensions you can share across multiple stars.

When not to reach for it.
Highly transactional OLTP systems do not want this shape. Neither do wide, sparse attribute sets that churn daily without an analytical question behind them. STAR is a tool for clarity in BI. When the questions are stable and the grain is consistent, it is still the most pragmatic model on the table.`,
  },
];

export const featuredPost = blogPosts[0];
