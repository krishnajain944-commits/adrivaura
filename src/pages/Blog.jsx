import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Clock, X, Search, BookOpen, TrendingUp, Palette, Video, Instagram, Zap, FileText, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import GlassCard from '../components/Glasscard'

const categories = ['All', 'SEO', 'Social Media', 'Performance', 'Video', 'Design', 'Strategy']

const posts = [
  {
    id: 1,
    category: 'SEO',
    icon: Search,
    color: '#9333EA',
    title: 'Why Google\'s AI Overviews Are Reshaping SEO in 2026 — And What To Do About It',
    excerpt: 'AI-generated summaries now appear on 68% of all Google searches. Here\'s how ADRIVAURA is helping brands still win organic traffic in the new search reality.',
    date: 'Jan 14, 2026',
    readTime: '7 min read',
    tag: 'Trending',
    content: `
**The search landscape just changed forever.**

In 2026, Google's AI Overviews (formerly Search Generative Experience) now appear on nearly 68% of all searches. That means the traditional "10 blue links" — the foundation of SEO for two decades — is now competing with AI-generated answers sitting above everything else.

For most brands, organic traffic dropped 20–45% virtually overnight. For ADRIVAURA clients, it's a different story.

**Why Most Brands Are Panicking**

The old playbook — stuff keywords, build backlinks, rank on page one — still works, but it's no longer enough. If your content isn't being pulled into AI Overviews, you're invisible to more than half of searchers.

**The New 2026 SEO Framework**

At ADRIVAURA, we rebuilt our SEO strategy around three pillars:

*1. E-E-A-T Maximisation*
Google's AI pulls from sources it trusts. We build genuine expertise signals: author credentials, original data, industry citations, and first-person experience content that AI can't replicate.

*2. Structured Data & Schema*
Well-structured content is more likely to be quoted in AI Overviews. We implement FAQ schema, HowTo markup, and entity-level optimisation on every piece of content.

*3. Brand Entity Building*
When Google's AI recognises your brand as an authority in a topic, it references you. We build brand entities through consistent publishing, citations, and digital PR.

**The Outcome**

Brands that adopt this framework are seeing something fascinating: lower raw clicks but much higher brand recall and direct search volume. Being featured in an AI Overview is the new #1 ranking.

The brands that survive the 2026 SEO shift are the ones that play for brand, not just traffic. That's exactly what we build for every client at ADRIVAURA.
    `,
  },
  {
    id: 2,
    category: 'Social Media',
    icon: Instagram,
    color: '#A855F7',
    title: '5 Social Media Trends Dominating 2026 That Every Brand Needs to Know',
    excerpt: 'From AI-personalised feeds to the rise of micro-community platforms — here are the 5 shifts redefining social media marketing in 2026.',
    date: 'Jan 08, 2026',
    readTime: '6 min read',
    tag: 'Must Read',
    content: `
**Social media in 2026 looks nothing like 2023.**

The landscape has fractured, consolidated, and re-fractured again. New platforms have emerged. Old ones have pivoted. And the audience's appetite for authentic, fast, visually rich content has never been higher. Here's what's actually moving the needle this year.

**Trend 1: AI-Personalised Feeds Are Now Hyper-Granular**

Every major platform now uses next-gen AI to serve content that feels almost telepathic. The implication? Generic content gets buried. Content that speaks to a very specific person, problem, or moment rises. Brands that niche down are seeing 3–8x better reach than brands broadcasting broadly.

**Trend 2: Micro-Community Platforms Are Surging**

While Instagram and TikTok fight for attention, niche platforms built around interests — think vertical social networks for fitness, finance, gaming, and professional development — are growing 200%+ year-over-year. The audience is smaller but the engagement and conversion rates are extraordinary.

**Trend 3: Creator-Led Brands Outperform Traditional Brands**

The fastest-growing brand accounts in 2026 are the ones where a real person is visible. Faceless brand accounts are dying. Founder-led content, employee advocacy, and creator partnerships are what drive trust and virality.

**Trend 4: Social Commerce Is Fully Mature**

In 2026, every major platform has native checkout. The discovery-to-purchase funnel now happens entirely within the app. Brands that have seamlessly integrated their product catalogue into social content are seeing CACs drop dramatically.

**Trend 5: Short-Form Video Isn't a Trend — It's the Default**

Video-first is no longer a strategy. It's the baseline. Brands that are winning are posting 3–7 short-form videos per week per platform. If you're not there, you don't exist.

**What ADRIVAURA Does Differently**

We don't chase trends reactively. We map your brand to the trends that fit your audience and build content systems that stay ahead of the algorithm — not just respond to it.
    `,
  },
  {
    id: 3,
    category: 'Performance',
    icon: Zap,
    color: '#6366f1',
    title: 'How We Achieved 8x ROAS for a D2C Brand in 60 Days with AI-Powered Meta Ads',
    excerpt: 'A behind-the-scenes breakdown of the exact campaign architecture, audience strategy, and creative framework that delivered 8x ROAS for a brand new to paid media.',
    date: 'Dec 29, 2025',
    readTime: '9 min read',
    tag: 'Case Study',
    content: `
**When a D2C skincare brand approached us in October 2025, they'd never run paid ads.**

Their founder had built the brand organically — great products, a loyal Instagram following of 22K, but no paid media experience and a modest budget of ₹2L/month. Sixty days later, they were at 8x ROAS and scaling.

Here's exactly how we did it.

**Phase 1: Foundation (Days 1–14)**

Before spending a single rupee on ads, we did three things:
- Installed server-side tracking via Conversions API (not just pixel)
- Built a Lookalike audience from their 22K engaged Instagram followers
- Created 12 creative variations — 6 UGC-style, 6 polished brand videos

**Phase 2: Learning Campaign (Days 15–30)**

We launched with a broad Advantage+ campaign with a controlled ₹30K/day budget. Our goal wasn't ROAS — it was feeding the algorithm real conversion data. By day 30 we had 340 purchases logged.

**Phase 3: Scaling (Days 31–60)**

With solid data, we: duplicated the top 3 ad sets, layered in retargeting with a 14-day window, created a post-purchase audience for upsell ads, and killed everything below 4x ROAS.

**The Creative Framework**

The biggest unlock was the creative. We tested:
- Hook: First 2 seconds showing the problem (not the product)
- Social proof: Real customer screenshots as ad creative
- Offer: Free shipping framing vs. % off framing

The problem-hook UGC ads with free shipping framing consistently beat everything else by 3x.

**Final Result**

By day 60: ₹6L spend → ₹48L revenue → 8x ROAS. The brand scaled to ₹5L/day in December.

This is the ADRIVAURA performance framework: data-first, creative-obsessed, and ruthlessly optimised.
    `,
  },
  {
    id: 4,
    category: 'Video',
    icon: Video,
    color: '#8A2BE2',
    title: 'The 2026 Short-Form Video Playbook: From Script to 1M Views',
    excerpt: 'We\'ve edited 500+ short-form videos in 2026. Here\'s the exact framework we use to structure, film, and edit videos that consistently break 100K–1M views.',
    date: 'Dec 22, 2025',
    readTime: '8 min read',
    tag: 'Playbook',
    content: `
**Most short-form videos die in the first 2 seconds.**

After editing 500+ Reels, TikToks, and YouTube Shorts in the past year, we've cracked the formula. Here's what separates a 500-view video from a 1M-view video — and it's not production quality.

**The Hook Is Everything**

The algorithm decides in 2 seconds whether to push your video. Your hook must do one of three things:
1. Make a bold, surprising claim
2. Show something visually unexpected
3. Ask a question your target audience desperately wants answered

We test 3 different hooks for every single video we produce.

**Structure: The 3-Act Short**

*Act 1 (0–3s): Hook* — Visual + verbal pattern interrupt
*Act 2 (3–25s): Value* — The meat. Fast-paced, no fluff, every second earns the next
*Act 3 (25–30s): CTA* — Soft and natural, not salesy

**The Edit Principles We Live By**

1. Cut on every breath — no dead air, ever
2. Captions on 100% of videos (85% of views are silent)
3. Music bed at -18db so voice is always dominant
4. Colour grade to your brand palette — recognition compounds
5. Jump cuts every 2–4 seconds to maintain attention

**Platform-Specific Tweaks**

TikTok rewards raw, authentic, fast. Instagram Reels rewards polished and aesthetically consistent. YouTube Shorts rewards educational and search-optimised hooks.

We always edit a base version and then create platform-native variants — never repurpose without adapting.

**The Compounding Effect**

The brands that win with video in 2026 are posting consistently — 4–7x per week. One viral video helps. A system of consistent good videos builds an audience that compounds. That's what ADRIVAURA builds for you.
    `,
  },
  {
    id: 5,
    category: 'Design',
    icon: Palette,
    color: '#7C3AED',
    title: 'Visual Identity in 2026: Why Your Brand\'s Aesthetic Is Your #1 Marketing Asset',
    excerpt: 'In a world of infinite content, your visual identity is the thing that makes people stop. Here\'s how we approach brand design for the 2026 attention economy.',
    date: 'Dec 15, 2025',
    readTime: '5 min read',
    tag: 'Design',
    content: `
**The most powerful marketing tool in 2026 isn't an algorithm — it's instant recognition.**

When someone scrolls past 300 pieces of content in 10 minutes, they don't read. They feel. And your visual identity is the thing that triggers that feeling before a single word registers.

**Why Most Brand Identities Fail**

Most brands treat their visual identity as a logo exercise. Pick a typeface, choose some colours, done. That's not a brand — that's a label.

A real brand identity is a system: logo variants, a distinctive colour palette, typography hierarchy, iconography style, photography direction, and motion language. Every touchpoint should feel like the same world.

**The 2026 Aesthetic Landscape**

After years of flat design and minimalism, 2026 has seen a beautiful shift. Brands are embracing:
- Rich gradients and depth
- Glassmorphism and translucency
- Organic forms vs. rigid grids
- Dark-mode-first aesthetics
- Motion and micro-animation as part of identity

The brands that feel premium in 2026 have mastered the balance between restraint and richness.

**How ADRIVAURA Approaches Brand Design**

We start with positioning. Who are you? Who's your audience? What feeling must someone have when they encounter your brand? Only then do we start designing.

Our process: Positioning → Moodboard → Concept → System → Rollout.

We deliver brand books, not just logos — because a logo without a system is decoration, not identity.

**The ROI of Great Design**

Brands with strong visual identities command 20–30% price premiums, see higher click-through rates on ads, and build audience trust faster. In a world where attention is the scarcest resource, looking unmistakably like yourself is a competitive moat.
    `,
  },
  {
    id: 6,
    category: 'Strategy',
    icon: FileText,
    color: '#8B5CF6',
    title: 'Why We Started ADRIVAURA in 2026 — and What We\'re Building',
    excerpt: 'The honest story behind why two marketers quit their agency jobs in 2025 to build ADRIVAURA — a new kind of digital marketing partner for ambitious brands.',
    date: 'Dec 01, 2025',
    readTime: '4 min read',
    tag: 'Founder Story',
    content: `
**We've both worked in digital marketing agencies for years. And we got tired.**

Tired of bloated retainers. Tired of strategy decks that sat in drives and never became campaigns. Tired of junior teams running senior clients' accounts. Tired of agencies that sold sophistication and delivered mediocrity.

So in late 2025, we quit. And we built ADRIVAURA.

**What We're Building**

ADRIVAURA is a performance-first digital marketing agency designed for the 2026 brand landscape. We're small by choice, focused by design, and obsessed with results.

We work with: DTC e-commerce brands scaling past ₹1Cr/month. SaaS startups finding their first 1,000 users. Service businesses that want to stop relying on referrals. Personal brands turning expertise into income.

**Our Six Services, Explained Simply**

We do six things, and we do them exceptionally:
1. Design that stops the scroll
2. Video that people actually watch
3. Social media that builds real communities
4. Paid ads that return real money
5. SEO that builds real organic reach
6. Content that builds real authority

We don't do everything. We do these six things better than most agencies that do everything.

**What 2026 Demands**

The 2026 brand landscape is simultaneously the most competitive and the most opportunity-rich in history. AI has lowered the floor of content quality — meaning mediocre content is everywhere. But the ceiling for breakthrough content, precision-targeted campaigns, and authentic brand stories has never been higher.

That gap is where ADRIVAURA lives.

**An Invitation**

If you're a founder or marketing lead reading this: we're freshly launched, hungry, and taking on a limited number of founding clients at special rates. We want to build 10 case studies in our first year that become the benchmark for what a new-era digital agency can do.

If that sounds like a partnership worth exploring, reach out. Let's build something worth talking about.
    `,
  },
]

function BlogModal({ post, onClose }) {
  const Icon = post.icon
  const paragraphs = post.content.trim().split('\n\n')

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 backdrop-blur-xl"
        style={{ background: 'rgba(5,7,13,0.85)' }}
        onClick={onClose} />

      <motion.div
        className="relative glass-strong rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.92, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 24 }}
      >
        {/* Close */}
        <button
          className="sticky top-4 ml-auto mr-4 mt-4 w-9 h-9 glass rounded-full flex items-center justify-center transition-colors hover:text-purple-400 z-10 float-right"
          style={{ color: 'var(--text-muted)' }}
          onClick={onClose}
        >
          <X size={16} />
        </button>

        <div className="p-8 md:p-10 pt-4">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${post.color}20`, border: `1px solid ${post.color}35` }}>
                <Icon size={18} style={{ color: post.color }} />
              </div>
              <span className="font-mono text-xs px-2.5 py-1 rounded-full"
                style={{ background: `${post.color}15`, color: post.color, border: `1px solid ${post.color}30` }}>
                {post.tag}
              </span>
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{post.readTime}</span>
            </div>
            <h2 className="font-display font-extrabold text-2xl md:text-3xl leading-tight mb-3"
              style={{ color: 'var(--text-primary)' }}>
              {post.title}
            </h2>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-purple-500/30 flex items-center justify-center">
                <span className="font-mono text-xs text-purple-400">A</span>
              </div>
              <span className="font-body text-sm" style={{ color: 'var(--text-muted)' }}>
                ADRIVAURA Team · {post.date}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px mb-6" style={{ background: 'linear-gradient(90deg,transparent,var(--neon-purple),transparent)' }} />

          {/* Body */}
          <div className="space-y-5">
            {paragraphs.map((para, i) => {
              if (para.startsWith('**') && para.endsWith('**') && para.split('**').length === 3) {
                // Bold heading
                return (
                  <h3 key={i} className="font-display font-bold text-lg mt-6"
                    style={{ color: post.color }}>
                    {para.replace(/\*\*/g, '')}
                  </h3>
                )
              }
              if (para.startsWith('*') && para.endsWith('*') && !para.startsWith('**')) {
                return (
                  <p key={i} className="font-body italic"
                    style={{ color: 'var(--text-secondary)' }}>
                    {para.replace(/\*/g, '')}
                  </p>
                )
              }
              if (para.match(/^\d+\./m) || para.startsWith('-')) {
                const items = para.split('\n').filter(Boolean)
                return (
                  <ul key={i} className="space-y-2 pl-4">
                    {items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 font-body text-sm"
                        style={{ color: 'var(--text-secondary)' }}>
                        <span style={{ color: post.color }} className="mt-1 flex-shrink-0">•</span>
                        {item.replace(/^[\d\.\-\*]\s*/, '')}
                      </li>
                    ))}
                  </ul>
                )
              }
              // Bold inline
              const rendered = para.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
              return (
                <p key={i} className="font-body leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                  dangerouslySetInnerHTML={{ __html: rendered }} />
              )
            })}
          </div>

          {/* CTA */}
          <div className="mt-10 glass p-6 rounded-2xl text-center">
            <p className="font-body text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
              Want to apply these strategies to your brand?
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2" onClick={onClose}>
              Book a Free Strategy Call <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedPost, setSelectedPost]     = useState(null)
  const [searchQuery, setSearchQuery]       = useState('')

  const filtered = posts.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCat && matchSearch
  })

  const featured = posts[0]
  const FeaturedIcon = featured.icon

  return (
    <div className="min-h-screen pt-28">

      {/* ── Header ── */}
      <section className="section-padding pb-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="tag mb-6 inline-block">
              <BookOpen size={11} /> Knowledge Base · 2026
            </span>
            <h1 className="font-display font-extrabold text-5xl md:text-7xl gradient-text mb-6 leading-tight">
              The ADRIVAURA<br />Dispatch
            </h1>
            <p className="font-body text-xl max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Playbooks, case studies, and unfiltered takes on digital marketing in 2026.
              Written by practitioners, not theorists.
            </p>
          </motion.div>

          {/* ── Featured Post ── */}
          <motion.div
            className="glass-strong rounded-3xl overflow-hidden mb-12 group cursor-pointer relative"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => setSelectedPost(featured)}
            whileHover={{ y: -4 }}
          >
            {/* Glow bg */}
            <div className="absolute inset-0 pointer-events-none rounded-3xl"
              style={{ background: `radial-gradient(ellipse at 30% 50%, ${featured.color}12 0%, transparent 65%)` }} />

            <div className="relative z-10 grid md:grid-cols-2 gap-0 items-center">
              {/* Left visual */}
              <div className="relative h-64 md:h-80 flex items-center justify-center overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${featured.color}15, transparent)` }}>
                <div className="absolute inset-0 flex items-center justify-center">
                  {[1,2,3].map(i => (
                    <div key={i} className="absolute rounded-full border"
                      style={{
                        width: `${100 + i*80}px`, height: `${100 + i*80}px`,
                        borderColor: `${featured.color}${30 - i*8}`,
                        animation: `spin ${10 + i*5}s linear ${i % 2 === 0 ? '' : 'reverse'} infinite`,
                      }} />
                  ))}
                </div>
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center"
                    style={{ background: `${featured.color}25`, border: `1px solid ${featured.color}40` }}>
                    <FeaturedIcon size={36} style={{ color: featured.color }} />
                  </div>
                  <span className="font-mono text-xs px-3 py-1 rounded-full"
                    style={{ background: `${featured.color}20`, color: featured.color, border: `1px solid ${featured.color}35` }}>
                    ★ {featured.tag}
                  </span>
                </div>
              </div>

              {/* Right content */}
              <div className="p-8 md:p-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs px-2.5 py-1 rounded-full"
                    style={{ background: `${featured.color}15`, color: featured.color, border: `1px solid ${featured.color}30` }}>
                    {featured.category}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-xs"
                    style={{ color: 'var(--text-muted)' }}>
                    <Clock size={11} /> {featured.readTime}
                  </span>
                </div>

                <h2 className="font-display font-extrabold text-2xl md:text-3xl leading-tight mb-4"
                  style={{ color: 'var(--text-primary)' }}>
                  {featured.title}
                </h2>

                <p className="font-body leading-relaxed mb-6"
                  style={{ color: 'var(--text-secondary)' }}>
                  {featured.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                    {featured.date}
                  </span>
                  <button className="flex items-center gap-2 font-display font-semibold text-sm transition-all group-hover:gap-3"
                    style={{ color: featured.color }}>
                    Read Article <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Search + Filter ── */}
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full glass pl-10 pr-4 py-3 rounded-xl font-body text-sm outline-none"
                style={{
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--glass-bg)',
                }}
                onFocus={e => e.target.style.borderColor = 'rgba(168,85,247,0.5)'}
                onBlur={e => e.target.style.borderColor = 'var(--border-subtle)'}
              />
            </div>

            {/* Category pills */}
            <div className="flex items-center gap-2 flex-wrap">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-200"
                  style={{
                    background: activeCategory === cat
                      ? 'linear-gradient(135deg,#8A2BE2,#A855F7)'
                      : 'var(--glass-bg)',
                    border: `1px solid ${activeCategory === cat ? 'transparent' : 'var(--border-subtle)'}`,
                    color: activeCategory === cat ? '#fff' : 'var(--text-secondary)',
                    boxShadow: activeCategory === cat ? '0 0 16px rgba(138,43,226,0.4)' : 'none',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* ── Posts grid ── */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filtered.map((post, i) => {
                const PostIcon = post.icon
                return (
                  <motion.div
                    key={post.id}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300"
                    style={{ border: '1px solid var(--border-subtle)' }}
                    onClick={() => setSelectedPost(post)}
                    whileHover={{ y: -6 }}
                  >
                    {/* Top strip */}
                    <div className="h-1 w-full" style={{ background: `linear-gradient(90deg,${post.color},transparent)` }} />

                    {/* Card visual area */}
                    <div className="relative h-40 flex items-center justify-center overflow-hidden"
                      style={{ background: `radial-gradient(ellipse at center, ${post.color}12 0%, transparent 70%)` }}>
                      <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity">
                        <PostIcon size={96} style={{ color: post.color }} />
                      </div>
                      <div className="relative z-10 flex flex-col items-center gap-2">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110"
                          style={{ background: `${post.color}25`, border: `1px solid ${post.color}40` }}>
                          <PostIcon size={24} style={{ color: post.color }} />
                        </div>
                        <span className="font-mono text-xs px-2.5 py-1 rounded-full"
                          style={{ background: `${post.color}20`, color: post.color, border: `1px solid ${post.color}30` }}>
                          {post.tag}
                        </span>
                      </div>
                    </div>

                    {/* Text content */}
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="font-mono text-xs px-2 py-0.5 rounded-full"
                          style={{ background: `${post.color}12`, color: post.color, border: `1px solid ${post.color}25` }}>
                          {post.category}
                        </span>
                        <span className="flex items-center gap-1 font-mono text-xs"
                          style={{ color: 'var(--text-muted)' }}>
                          <Clock size={10} /> {post.readTime}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-base leading-snug mb-3"
                        style={{ color: 'var(--text-primary)' }}>
                        {post.title}
                      </h3>

                      <p className="font-body text-sm leading-relaxed mb-5 line-clamp-2"
                        style={{ color: 'var(--text-muted)' }}>
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between"
                        style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
                        <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
                          {post.date}
                        </span>
                        <button className="flex items-center gap-1 font-display font-semibold text-xs transition-all group-hover:gap-2"
                          style={{ color: post.color }}>
                          Read <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </motion.div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <motion.div className="text-center py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="text-5xl mb-4">🔭</div>
              <p className="font-display font-semibold text-lg" style={{ color: 'var(--text-secondary)' }}>
                No articles found
              </p>
              <p className="font-body text-sm mt-2" style={{ color: 'var(--text-muted)' }}>
                Try a different category or search term
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── Newsletter CTA ── */}
      <section className="py-16 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            className="glass-strong p-10 rounded-3xl text-center relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at center, rgba(138,43,226,0.08) 0%, transparent 70%)' }} />
            <div className="relative z-10">
              <span className="tag mb-5 inline-block">Weekly Dispatch</span>
              <h2 className="font-display font-extrabold text-3xl gradient-text mb-3">
                Get the Weekly Playbook
              </h2>
              <p className="font-body mb-8" style={{ color: 'var(--text-secondary)' }}>
                Every week: one actionable marketing framework, one case study, one trend breakdown.
                No fluff. No filler. Straight to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 glass px-4 py-3 rounded-xl font-body text-sm outline-none"
                  style={{
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--glass-bg)',
                  }}
                  onFocus={e => e.target.style.borderColor = 'rgba(168,85,247,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-subtle)'}
                />
                <button className="btn-primary flex items-center justify-center gap-2 py-3 px-6 whitespace-nowrap">
                  Subscribe <ArrowRight size={15} />
                </button>
              </div>
              <p className="font-mono text-xs mt-4" style={{ color: 'var(--text-faint)' }}>
                Join 1,200+ marketers. Unsubscribe anytime.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Modal ── */}
      <AnimatePresence>
        {selectedPost && (
          <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}