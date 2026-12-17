import { useEffect, useRef } from 'react'

// ─────────────────────────────────────────────────────────────
// Full-page case studies. Each project is data (CASE_PAGES below);
// the CaseStudyPage component lays any of them out the same way.
// ─────────────────────────────────────────────────────────────

const ACCENT = '#C6B3E3'
const INK = '#7E6996'
const SERIF = 'Inria Serif, serif'
const MONO = 'monospace'

type Block =
  | { type: 'text', body: string }
  | { type: 'pull', body: string }                                   // big serif statement
  | { type: 'quotes', items: { text: string, who: string }[] }
  | { type: 'stats', items: { n: string, label: string }[], note?: string }
  | { type: 'image', src: string, alt: string, caption?: string, frame?: 'browser' | 'plain', width?: number }
  | { type: 'images', items: { src: string, alt: string, caption?: string }[] }
  | { type: 'cards', items: { title: string, body: string }[], columns?: number }
  | { type: 'steps', items: { title: string, body: string }[] }
  | { type: 'pairs', left: string, right: string, rows: [string, string][] } // problem → answer table
  | { type: 'list', items: string[] }

export type CasePage = {
  slug: string
  title: string
  tagline: string
  org: string
  colors: [string, string]
  meta: { label: string, value: string }[]
  links: { label: string, href: string }[]
  summary: string
  hero: { src: string, alt: string, frame?: 'browser' | 'plain', url?: string }
  sections: { kicker: string, title: string, blocks: Block[] }[]
}

export const CASE_PAGES: Record<string, CasePage> = {
  magicmatch: {
    slug: 'magicmatch',
    title: 'MagicMatch',
    tagline: 'Meet researchers outside your lab, without the awkward cold message.',
    org: 'UCSD Design Lab · AIP Mini-Sprint',
    colors: ['#4A154B', '#C2185B'],
    meta: [
      { label: 'Role', value: 'Designer: interviews, synthesis, interactive Slack prototype' },
      { label: 'Team', value: 'Evan Chen, Masha Kuritsyn, Phoebe Van Eyck (Team MEEP)' },
      { label: 'Timeline', value: 'Fall 2026 · one quarter' },
      { label: 'Tools', value: 'FigJam, Figma, Slack, HTML/CSS/JS' },
    ],
    links: [
      { label: 'Try the prototype ↗', href: 'https://mashakuri.github.io/magicmatch/' },
      { label: 'Presentation ↗', href: 'https://www.figma.com/deck/WiSONp0KvkhIhmX4sVYuNz/MEEP-Presentation?node-id=1-42' },
    ],
    summary: 'The Design Lab brings together faculty from 20+ departments, but most researchers stay inside their own lab. We interviewed 8 people across the lab and found that nobody was against meeting new people. What stopped them was not knowing who to reach out to, or having a reason to. MagicMatch is a Slack app that pairs researchers by interests and goals every two weeks, so the first message is never a cold one.',
    hero: { src: '/MAGICMATCH.jpg', alt: 'MagicMatch welcoming a new member inside a Slack workspace', frame: 'browser', url: 'mashakuri.github.io/magicmatch' },
    sections: [
      {
        kicker: 'The problem',
        title: 'Researchers don’t feel part of the Design Lab community.',
        blocks: [
          { type: 'text', body: 'The Design Lab’s vision is to “transcend disciplinary boundaries,” and it brings together faculty from more than 20 departments. But in practice there are silos: people come to the lab as affiliates of their home department, work heads-down in their own lab, and rarely find out what the lab next door is doing.' },
          { type: 'pull', body: 'Faculty from 20+ departments, but most people stay inside their own.' },
        ],
      },
      {
        kicker: 'Research',
        title: 'We talked to 8 people across the Design Lab.',
        blocks: [
          { type: 'stats', items: [{ n: '3', label: 'undergraduate researchers' }, { n: '2', label: 'PhD students' }, { n: '1', label: 'faculty member' }, { n: '+2', label: 'a front-desk staffer and a student new to the lab' }] },
          { type: 'text', body: 'We ran semi-structured interviews about belonging, first impressions of the lab and what makes it hard to connect across fields, then mapped each one in FigJam by what people said, thought, did and felt. The pattern was clear: nobody was against meeting new people. What stopped them was not knowing who to reach out to, or having a reason to.' },
          { type: 'quotes', items: [
            { text: 'Everyone who showed up became friends, but there’s only a few that show up.', who: 'Design Lab PhD student' },
            { text: 'I know everybody’s busy, and I don’t want to annoy anybody.', who: 'Undergraduate researcher' },
            { text: 'I like mentoring undergrads, but it can feel one-sided. Finding a good match takes more than enthusiasm.', who: 'Design Lab PhD student' },
            { text: 'You come always as an affiliate.', who: '5th-year PhD candidate' },
          ] },
        ],
      },
      {
        kicker: 'Pain points',
        title: 'Four things kept people apart.',
        blocks: [
          { type: 'cards', columns: 2, items: [
            { title: 'Community events exist, but most people don’t come.', body: 'The annual retreat and research meetings help, but they rely on people already choosing to show up.' },
            { title: 'The lab’s Slack is mostly quiet.', body: 'There’s a workspace just for affiliates, but many of its channels have gone silent.' },
            { title: 'Reaching out is intimidating.', body: 'Especially for students and RAs, who don’t want to bother busy people and aren’t known outside their own lab. Faculty can set up cross-lab meetings easily; students can’t.' },
            { title: 'It’s hard to know if a first meeting is worth both people’s time.', body: 'People want perspective from someone relevant, and mentorship breaks down when goals don’t match.' },
          ] },
          { type: 'image', src: '/MM_QUIET.jpg', alt: 'Slack prompt: this channel has been quiet for more than 2 years', caption: 'A channel in the lab’s Slack. The workspace exists; the conversations don’t.', frame: 'plain', width: 640 },
        ],
      },
      {
        kicker: 'How might we',
        title: 'How might we encourage Design Lab researchers to connect beyond their own field, so they feel comfortable reaching out, exchanging perspectives and seeking guidance from one another?',
        blocks: [
          { type: 'text', body: 'We rewrote this question many times. Early versions were about making the building feel welcoming to newcomers; the interviews kept pointing at something narrower and more fixable: the moment someone decides whether to reach out.' },
        ],
      },
      {
        kicker: 'Ideas we explored',
        title: 'From coffee chats to a mystery box.',
        blocks: [
          { type: 'cards', columns: 3, items: [
            { title: 'Cross-disciplinary coffee chats', body: 'Staff and researchers from different fields sit down to share what they’re working on.' },
            { title: 'Cross-lab mini challenges', body: 'A 1–2 hour sprint where people from different labs tackle an unfamiliar problem together.' },
            { title: 'The mystery box', body: 'At each lab meeting, someone pulls a topic and gives a 3–5 minute take; the room responds from their own fields.' },
            { title: 'A searchable directory', body: 'Everyone in the lab, their affiliations, and how their work connects to yours.' },
            { title: 'Drop-in office hours', body: 'A monthly open hour where people signal they’re available to collaborate or chat.' },
            { title: 'A matching bot (chosen)', body: 'One introduction at a time, delivered where the lab already talks.' },
          ] },
          { type: 'text', body: 'Most of these depended on people choosing to show up, which was exactly what wasn’t happening. A matching bot removes the decision: it brings one relevant person to you, with a reason to talk.' },
        ],
      },
      {
        kicker: 'The solution',
        title: 'A Slack app that pairs researchers by interests and goals, then opens a DM so they can meet.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Share your interests', body: 'Add at least one research interest and choose what you’re looking for: peer connection, research feedback or mentorship.' },
            { title: 'Confirm your availability', body: 'Let the bot know you’re free for a short chat that week.' },
            { title: 'Get matched', body: 'The bot pairs researchers on shared interests or complementary goals. Both people must accept the match.' },
            { title: 'Connect and meet', body: 'A shared DM opens with both people’s interests and goals, plus a few things to talk about.' },
          ] },
          { type: 'images', items: [
            { src: '/MM_SETUP.jpg', alt: 'MagicMatch profile setup form inside Slack', caption: 'Setup asks who you want to meet and what you’re looking for, so the match makes sense to both people.' },
            { src: '/MM_MATCH.jpg', alt: 'A MagicMatch intro card with background, about, links and conversation prompts', caption: 'Every intro carries a reason to talk: what they research, why you matched, and prompts to start.' },
          ] },
        ],
      },
      {
        kicker: 'Why it works',
        title: 'Each pain point has an answer.',
        blocks: [
          { type: 'pairs', left: 'What we heard', right: 'How MagicMatch answers it', rows: [
            ['Events exist, but few people come', 'No event needed: one 1:1 that fits your schedule.'],
            ['The lab’s Slack is mostly quiet', 'It runs in that Slack and gives people a reason to use it.'],
            ['Reaching out is intimidating', 'Both people opt in, so no one is cold-messaging.'],
            ['Unsure it’s worth both people’s time', 'Goals are shared upfront, so the match makes sense.'],
          ] },
          { type: 'cards', columns: 3, items: [
            { title: 'Tried and true', body: 'Matching like this already works for Triton Software Engineering and ACM at UCSD.' },
            { title: 'Lives in Slack', body: 'No new app to adopt: it runs in the workspace the lab already has.' },
            { title: 'Low cost', body: 'A Slack app and hosting are free.' },
          ] },
        ],
      },
      {
        kicker: 'Impact',
        title: 'One quarter with MagicMatch.',
        blocks: [
          { type: 'stats', items: [{ n: '3', label: 'new people per quarter at one match a month (9 a school year)' }, { n: '5', label: 'new people per quarter at two matches a month (15 a school year)' }] },
          { type: 'text', body: 'We planned to measure whether it actually lowers the barrier: opt-in rate and the share of pairs who really meet; whether cross-lab mixing happens (how many labs are represented); and whether connections last, with a post-chat check-in (would you talk again?) and how many pairs follow up within a month.' },
        ],
      },
      {
        kicker: 'Risks & next steps',
        title: 'What we’d test next.',
        blocks: [
          { type: 'cards', columns: 3, items: [
            { title: 'Participation', body: 'Will enough researchers join regularly to make good matches?' },
            { title: 'Scheduling', body: 'Different commitments can make convenient times hard to find.' },
            { title: 'Follow-through', body: 'Accepting a match doesn’t guarantee people meet, or keep talking.' },
          ] },
          { type: 'steps', items: [
            { title: 'User-test the sign-up', body: 'Researchers set up a profile in the prototype so we can find where they get stuck.' },
            { title: 'Run a hand-matched pilot', body: 'Before building the bot, match 10–12 undergrad and grad researchers ourselves over Slack.' },
            { title: 'Measure and ask', body: 'Do people accept, and actually meet? Was it worth your time? Would you match again?' },
            { title: 'Build the bot', body: 'Automate what worked and test with a bigger group across more labs.' },
          ] },
        ],
      },
    ],
  },
}

// ─────────────────────────────────────────────────────────────

const kicker: React.CSSProperties = { fontSize: 10, letterSpacing: '0.15em', color: '#888', textTransform: 'uppercase', fontFamily: MONO, margin: '0 0 14px' }
const body: React.CSSProperties = { fontSize: 17, lineHeight: 1.75, color: '#555', fontFamily: SERIF, margin: 0, maxWidth: 660 }

function Browser({ src, alt, url }: { src: string, alt: string, url?: string }) {
  return (
    <div style={{ background: '#fff', borderRadius: 8, overflow: 'hidden', boxShadow: '0 14px 40px rgba(0,0,0,0.10)', border: '1px solid #e6e6e6' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', borderBottom: '1px solid #eee', background: '#fafafa' }}>
        {[0, 1, 2].map(i => <span key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: '#e2e2e2' }} />)}
        {url && <span style={{ marginLeft: 10, fontSize: 10, fontFamily: MONO, color: '#aaa' }}>{url}</span>}
      </div>
      <img src={src} alt={alt} style={{ display: 'block', width: '100%' }} />
    </div>
  )
}

function Caption({ children }: { children: React.ReactNode }) {
  return <p style={{ fontSize: 12, fontFamily: MONO, color: '#999', margin: '12px 0 0', lineHeight: 1.6 }}>{children}</p>
}

function BlockView({ b, page }: { b: Block, page: CasePage }) {
  switch (b.type) {
    case 'text': return <p style={body}>{b.body}</p>
    case 'pull': return <p style={{ fontFamily: SERIF, fontSize: 30, lineHeight: 1.25, color: '#222', margin: 0, maxWidth: 680, borderLeft: `2px solid ${page.colors[1]}`, paddingLeft: 22 }}>{b.body}</p>
    case 'quotes': return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
        {b.items.map(q => (
          <figure key={q.text} style={{ margin: 0, background: '#fff', border: '1px dashed #ddd', padding: '20px 22px' }}>
            <blockquote style={{ margin: 0, fontFamily: SERIF, fontSize: 18, lineHeight: 1.5, color: '#333' }}>“{q.text}”</blockquote>
            <figcaption style={{ marginTop: 12, fontSize: 11, fontFamily: MONO, color: INK }}>— {q.who}</figcaption>
          </figure>
        ))}
      </div>
    )
    case 'stats': return (
      <div>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${b.items.length > 2 ? 150 : 240}px, 1fr))`, gap: 14 }}>
          {b.items.map(s => (
            <div key={s.label} style={{ background: '#fff', border: '1px solid #eee', padding: '18px 20px' }}>
              <p style={{ fontFamily: SERIF, fontSize: 48, lineHeight: 1, margin: '0 0 8px', color: page.colors[1] }}>{s.n}</p>
              <p style={{ fontSize: 12, fontFamily: MONO, color: '#777', margin: 0, lineHeight: 1.5 }}>{s.label}</p>
            </div>
          ))}
        </div>
        {b.note && <Caption>{b.note}</Caption>}
      </div>
    )
    case 'image': return (
      <figure style={{ margin: 0, maxWidth: b.width ?? '100%' }}>
        {b.frame === 'browser' ? <Browser src={b.src} alt={b.alt} /> : <img src={b.src} alt={b.alt} style={{ display: 'block', width: '100%', borderRadius: 6 }} />}
        {b.caption && <Caption>{b.caption}</Caption>}
      </figure>
    )
    case 'images': return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, alignItems: 'start' }}>
        {b.items.map(i => (
          <figure key={i.src} style={{ margin: 0 }}>
            <div style={{ background: '#ebebeb', padding: 20 }}><img src={i.src} alt={i.alt} style={{ display: 'block', width: '100%', borderRadius: 6, boxShadow: '0 10px 26px rgba(0,0,0,0.12)' }} /></div>
            {i.caption && <Caption>{i.caption}</Caption>}
          </figure>
        ))}
      </div>
    )
    case 'cards': return (
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${(b.columns ?? 2) >= 3 ? 200 : 280}px, 1fr))`, gap: 12 }}>
        {b.items.map(c => (
          <div key={c.title} style={{ border: '1px dashed #ddd', background: '#f5f5f5', padding: '18px 20px' }}>
            <p style={{ fontFamily: SERIF, fontSize: 18, lineHeight: 1.3, color: '#222', margin: '0 0 8px' }}>{c.title}</p>
            <p style={{ fontSize: 13, lineHeight: 1.65, color: '#777', margin: 0, fontFamily: SERIF }}>{c.body}</p>
          </div>
        ))}
      </div>
    )
    case 'steps': return (
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
        {b.items.map((s, i) => (
          <li key={s.title} style={{ borderTop: `1.5px solid ${ACCENT}`, paddingTop: 14 }}>
            <span style={{ fontFamily: MONO, fontSize: 11, color: INK }}>{String(i + 1).padStart(2, '0')}</span>
            <p style={{ fontFamily: SERIF, fontSize: 19, color: '#222', margin: '6px 0 6px' }}>{s.title}</p>
            <p style={{ fontSize: 13, lineHeight: 1.65, color: '#777', margin: 0, fontFamily: SERIF }}>{s.body}</p>
          </li>
        ))}
      </ol>
    )
    case 'pairs': return (
      <div style={{ border: '1px solid #e6e6e6', background: '#fff' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: MONO, color: '#999', borderBottom: '1px solid #eee' }}>
          <span style={{ padding: '10px 18px' }}>{b.left}</span><span style={{ padding: '10px 18px' }}>{b.right}</span>
        </div>
        {b.rows.map(([l, r]) => (
          <div key={l} style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', borderBottom: '1px solid #f2f2f2' }}>
            <span style={{ padding: '14px 18px', fontFamily: SERIF, fontSize: 16, color: '#777' }}>{l}</span>
            <span style={{ padding: '14px 18px', fontFamily: SERIF, fontSize: 16, color: '#222' }}>→ {r}</span>
          </div>
        ))}
      </div>
    )
    case 'list': return <ul style={{ ...body, paddingLeft: 20 }}>{b.items.map(i => <li key={i}>{i}</li>)}</ul>
  }
}

export function CaseStudyPage({ page, onBack, next }: { page: CasePage, onBack: () => void, next?: { title: string, go: () => void } }) {
  const scroller = useRef<HTMLDivElement>(null)
  useEffect(() => {
    scroller.current?.scrollTo(0, 0)
    const prev = document.title
    document.title = `${page.title} · Masha Kuritsyn`
    return () => { document.title = prev }
  }, [page.slug])

  const btn: React.CSSProperties = { fontSize: 11, fontFamily: MONO, textDecoration: 'none', border: `1px solid ${ACCENT}`, color: INK, padding: '8px 16px', borderRadius: 4, background: '#f5f5f5' }

  return (
    <div ref={scroller} role="main" style={{
      position: 'fixed', inset: 0, zIndex: 40, overflowY: 'auto',
      background: 'radial-gradient(circle, #d6d6d6 1px, transparent 1.3px) 0 0 / 22px 22px, #f5f5f5',
    }}>
      {/* top bar */}
      <div style={{ position: 'sticky', top: 0, zIndex: 2, background: 'rgba(245,245,245,0.92)', backdropFilter: 'blur(6px)', borderBottom: '1px solid #e6e6e6' }}>
        <div style={{ maxWidth: 980, margin: '0 auto', padding: '14px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <a href="/" onClick={e => { e.preventDefault(); onBack() }} style={{ fontSize: 12, fontFamily: MONO, color: INK, textDecoration: 'none' }}>← all projects</a>
          <span style={{ fontSize: 12, fontFamily: MONO, color: '#aaa' }}>masha kuritsyn</span>
        </div>
      </div>

      <article style={{ maxWidth: 980, margin: '0 auto', padding: '64px 32px 120px' }}>
        {/* header */}
        <p style={kicker}>{page.org}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
          <span style={{ width: 14, height: 14, background: page.colors[0] }} />
          <h1 style={{ fontFamily: SERIF, fontWeight: 400, fontSize: 'clamp(44px, 6vw, 68px)', lineHeight: 1.02, margin: 0, color: '#111' }}>{page.title}</h1>
        </div>
        <p style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 22, color: INK, margin: '0 0 36px', maxWidth: 700 }}>{page.tagline}</p>

        <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 20, margin: '0 0 30px', padding: '20px 0', borderTop: '1px dashed #ddd', borderBottom: '1px dashed #ddd' }}>
          {page.meta.map(m => (
            <div key={m.label}>
              <dt style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: MONO, color: '#999', marginBottom: 6 }}>{m.label}</dt>
              <dd style={{ margin: 0, fontFamily: SERIF, fontSize: 15, color: '#333', lineHeight: 1.5 }}>{m.value}</dd>
            </div>
          ))}
        </dl>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 48 }}>
          {page.links.map(l => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" style={btn}>{l.label}</a>)}
        </div>

        <div style={{ marginBottom: 40 }}>
          {page.hero.frame === 'browser' ? <Browser src={page.hero.src} alt={page.hero.alt} url={page.hero.url} /> : <img src={page.hero.src} alt={page.hero.alt} style={{ display: 'block', width: '100%' }} />}
        </div>

        <p style={{ fontFamily: SERIF, fontSize: 24, lineHeight: 1.5, color: '#222', margin: '0 0 96px', maxWidth: 760 }}>{page.summary}</p>

        {page.sections.map((s, i) => (
          <section key={s.kicker} style={{ marginBottom: 96 }}>
            <p style={kicker}><span style={{ color: INK }}>{String(i + 1).padStart(2, '0')}</span> · {s.kicker}</p>
            <h2 style={{ fontFamily: SERIF, fontWeight: 400, fontSize: 'clamp(26px, 3.2vw, 36px)', lineHeight: 1.2, color: '#111', margin: '0 0 28px', maxWidth: 780 }}>{s.title}</h2>
            <div style={{ display: 'grid', gap: 28 }}>
              {s.blocks.map((b, j) => <BlockView key={j} b={b} page={page} />)}
            </div>
          </section>
        ))}

        <footer style={{ borderTop: '1px dashed #ddd', paddingTop: 28, display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <a href="/" onClick={e => { e.preventDefault(); onBack() }} style={{ ...btn, border: '1px solid #ddd', color: '#999' }}>← all projects</a>
          {next && <a href="#" onClick={e => { e.preventDefault(); next.go() }} style={btn}>next: {next.title} →</a>}
        </footer>
      </article>
    </div>
  )
}
