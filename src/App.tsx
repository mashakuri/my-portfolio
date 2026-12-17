import { useState, useEffect, useRef, createContext, useContext } from 'react'
import DesignerCursor from './DesignerCursor'
import DesignCanvas from './DesignCanvas'

// Toolkit, grouped (matches the resume)
const skillGroups = [
  { group: 'Design', items: ['Wireframing', 'Prototyping', 'Visual Design', 'Design Systems', 'Branding', 'Stakeholder Communication'] },
  { group: 'Research', items: ['User Research', 'Usability Testing', 'A/B Testing', 'Competitive Analysis', 'Data Analysis'] },
  { group: 'Tools', items: ['Figma', 'Figma Make', 'Framer', 'Adobe Creative Suite', 'Procreate', 'Canva', 'Notion', 'Cursor', 'Claude', 'Vercel', 'Supabase', 'Datavyu', 'Meta SAM', 'Qwen'] },
  { group: 'Code', items: ['HTML/CSS', 'JavaScript', 'React', 'Python', 'R', 'Java'] },
]
const skillCount = skillGroups.reduce((n, g) => n + g.items.length, 0)

const projects = [
  {
    id: 5,
    title: 'Kitchens for Good Mural',
    logo: '/KFG.png',
    tag: 'UX Designer · Jun – Sep 2026',
    org: 'DesignCo, Upgrade Program',
    caseStudy: {
      tagline: 'Transforming lives through culinary arts',
      question: 'How can we create a mural for the Kitchens for Good community that empowers apprentices, staff, and the public by conveying the nonprofit\'s core values?',
      inspiration: 'Kitchens for Good is a San Diego nonprofit that transforms lives through culinary arts and apprenticeship programs. Our team of four was asked to design a mural for their upcoming HQ that represents growth and knowledge-sharing across their whole mission. We grounded it in their core values (equity, human service, growth mindset, and sustainability) and in 8 interviews with community members, apprentices, and staff.',
      solution: 'One continuous painting: a sizzling pan, rising fire and smoke, and hands passing food, kitchenware, a chef\'s hat, and a business certificate, each standing for a Kitchens for Good program. Our competitive analysis looked at how other interactive murals use QR codes, websites, AR, and physical installations. AR and physical pieces weren\'t realistic within our 10-week timeline, so we paired the mural with a QR-connected interactive website where visitors hover over parts of the mural to learn what they mean.',
      features: [
        { name: 'Fire & Smoke', desc: 'Represents what interviewees wanted the mural to feel like: warmth, empowerment, community, and transformation.' },
        { name: 'Passing Hands', desc: 'Each hand passes a program: a certificate (micro-enterprise), food (meal contracts), kitchenware (KFG shop), a chef\'s hat (apprenticeships).' },
        { name: 'Sizzling Pan', desc: 'The action and determination of KFG staff and apprentices. Fruits and vegetables keep the message timeless.' },
        { name: 'Interactive Mural', desc: 'A QR-connected website that matches the KFG redesign. Hover over the mural to explore each element.' },
      ],
      stats: [
        '8 interviews across community members, apprentices, and staff',
        'How should it feel? Warmth (3/8), Safety (3/8), Empowerment (2/8)',
        'Who is it for? Apprentices first (3/8), everyone equally (3/8), community first (2/8)',
      ],
      tools: 'Sketching · Adobe Illustrator · Vercel',
      future: 'The design is on track to be proposed to Kitchens for Good\'s Board of Directors. If approved, there may be a chance to physically paint it (12 ft × 23.2 ft) when the new HQ opens next year.',
      caseStudyLink: '/KFG_Case_Study.pdf',
      prototypeLink: 'https://kfg-mural.vercel.app/',
      devpostLink: '',
      role: 'UI/UX Designer · Team: Royce Li (PM), Erin Law & Shiyo Ohashi (Visual Design), mentored by Leith Fava',
      carouselBg: '#f7f0de',
      prototypeLabel: 'Interactive Mural',
      embedUrl: 'https://kfg-mural.vercel.app/',
      statsLabel: 'What We Heard',
      wideImages: false,
      images: ['/KFG_MURAL.jpg'],
    }
  },
  {
    id: 1,
    title: 'SolSpace',
    logo: '/SUNGOD.png',
    tag: 'UI/UX Design · Developer · Apr 2026',
    org: 'UCSD ACM Spring Projects',
    caseStudy: {
      tagline: 'No More FOMO',
      question: 'How might we help UCSD students discover clubs and events that bring genuine connection and satisfaction to their college experience?',
      inspiration: 'Campus life at UCSD is scattered across Instagram, Discord, group chats and flyers. UCSD already has an official app with events, but only 1 of the 12 students we surveyed uses it for them. When we asked why students miss events, nobody said they weren\'t interested. They said they found out too late. Students aren\'t skipping events, they\'re missing them.',
      solution: 'SolSpace is a student\'s go-to app for finding events, exploring their community, and building lasting connections on campus.',
      features: [
        { name: 'Map as Home', desc: 'Events happen in real places, so the map shows what\'s happening and where the moment you open the app. A calendar popup filters the pins by date without leaving the map.' },
        { name: 'Bulletin Board', desc: 'Every club\'s events as posters, filterable by date, type or major. Clubs can create a poster from a template or upload their own.' },
        { name: 'Friend Map', desc: '100% of students we surveyed said friends motivate them to go. The map shows anonymous dots for people you know, so you can tell someone you know is there without anyone being tracked. On an event page, see which friends saved it and reach out.' },
        { name: 'Personalization', desc: 'Add your interests, year, major and college so the right events show up first, with reminders so you never find out too late.' },
      ],
      stats: [
        'Students who participated in clubs were significantly more likely to report a higher sense of belonging (UCOP)',
        'First Generation, Low Income and Transfer Students had the highest percentages of non-participation (UCOP)',
        'Students who participate in organizations are significantly more likely to graduate on time (UCOP)',
        '92% of students we surveyed said they would use one app that brings all club and social events together',
      ],
      tools: 'Figma · Claude Code · React · Supabase · Deployed on Vercel',
      future: 'Building the prototype became my testing: things that looked fine in Figma felt off once they were real, so I iterated on them in code. Next steps include usability testing with students, an RSVP-based friend view, a dashboard for club organizers, and screenshotting an Instagram post to add the event straight to your SolSpace calendar.',
      caseStudyLink: 'https://www.figma.com/deck/4rTsNTK36FiSqiKfK4zHix',
      prototypeLink: 'https://lofis-app.vercel.app',
      devpostLink: '',
      role: 'UI/UX Designer & Developer',
      carouselBg: '#111',
      wideImages: false,
      images: ['/BULLETIN.png', '/ACM.png', '/CALENDAR.png', '/MAP.png', '/PROFILE.png'],
    }
  },
  {
    id: 2,
    title: 'Mylo',
    logo: '/MYLO3.png',
    tag: 'UX/UI Design · Product Manager · Mar 2026',
    org: 'Figbuild 2026',
    caseStudy: {
      tagline: 'Your Neuroplasticity Visualized',
      question: 'How might we give people a window into their brain\'s changing structure, so they can finally see, feel, and act on the neural progress that\'s been invisible to them their entire lives?',
      inspiration: 'Proprioception tells you where your body is in space. But no sense has ever existed for perceiving your own brain changing. 72% of people building new habits find it hard to stay motivated. 46% report a lack of accountability. 48% don\'t even know if what they\'re doing is working. Mylo was built to close that gap.',
      solution: 'Every person has a unique "neural fingerprint," a pattern based on their brain structure that\'s constantly evolving. Mylo links to that fingerprint on login, asks about daily habits like sleep, stress, and physical activity, and lets users set a goal: learning a skill, improving performance, building a routine. As users show up, Mylo visualizes their neural pathways as seeds growing into full-bloomed flowers.',
      features: [
        { name: 'Neural Fingerprint', desc: 'A unique, evolving visualization of your brain\'s structure linked to your daily habits and behaviors.' },
        { name: 'Goal Setting', desc: 'Choose a focus and Mylo tracks your progress toward it.' },
        { name: 'Daily Check-ins', desc: 'Logs sleep, activity, and stress. Each entry strengthens your neural connections inside the app.' },
        { name: 'Growth Visualization', desc: 'Watch your neuro-pathways bloom from seeds into flowers as your habits take root over time.' },
      ],
      stats: [
        '72% of people building new habits find it hard to stay motivated',
        '46% report a lack of accountability when working toward behavioral change',
        '48% don\'t know if their efforts are actually working',
      ],
      tools: 'Figma · Figma Make',
      
      caseStudyLink: 'https://www.figma.com/deck/CvEgCiajlWmSiguDme8MfC/Mylo--Figbuild-2026?node-id=2-42&t=4xLAZpMcqDndPp73-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
      prototypeLink: 'https://role-egg-62973314.figma.site',
      devpostLink: 'https://devpost.com/software/mylo?ref_content=my-projects-tab&ref_feature=my_projects',
      role: 'UX/UI Designer & Product Manager · Bridged design team (Bonnie Davis, Isabelle Wu) and development (Alex Bonev)',
      carouselBg: '#243224',
      wideImages: false,
      images: ['/MYLO.png', '/GROWTH.png', '/MYLOMETER.png', '/PROGRESS.png', '/BRAIN.png', '/LOG.png'],
    }
  },
  {
    id: 3,
    title: 'Dear, There.',
    logo: '/OTA.png',
    tag: 'Design, Dev & Research · Jan – May 2026',
    org: 'Out the Archive',
    caseStudy: {
      tagline: 'Pin the moment. Explore what others left behind.',
      
      inspiration: 'When I first heard the theme "Memories of Us," two things came to mind: how I keep memories, and how I share them. For me it\'s always been physical: photobooths, business cards from cafes, every handwritten card from friends and family. That love of tangible memory-keeping got me thinking about letters and postcards, connecting over a shared moment. Then I shifted from people to places. So many of my memories aren\'t just about who I was with. They\'re tied to a specific space. The feeling of walking back into somewhere and having it all rush back.',
      solution: 'Dear, There. is a shared, anonymous space for leaving and discovering memories tied to real locations. No usernames, no likes. Make a postcard or a letter, add photos, stickers, and doodles, then pin it to the map for anyone passing through to find.',
      features: [
        { name: 'Postcard & Letter Maker', desc: 'Write a letter or design a postcard. Add photos, stickers, and doodles to capture the moment exactly how you remember it.' },
        { name: 'Pin to the Map', desc: 'Attach your memory to a real location. Anyone who visits that spot can find what you left behind.' },
        { name: 'Anonymous by Design', desc: 'No accounts, no usernames, no likes.' },
        { name: 'Discover Memories', desc: 'Explore what others have pinned nearby, a shared archive of moments from the same spaces.' },
      ],
      stats: [],
      tools: 'Figma · Claude · Supabase · Vercel',
      future: 'Constrained by the showcase timeline, the next steps are making sure everything currently built works reliably, adding a send/export feature so you can share your letter, fixing letter animations, and adding custom stamps.',
      caseStudyLink: 'https://www.figma.com/deck/AH2lBFM7qIeo3pIKBVyKFw',
      prototypeLink: 'https://dear-there.vercel.app/',
      devpostLink: '',
      role: 'Solo · Design, Research & Development',
      carouselBg: '#f0eeea',
      wideImages: true,
      images: ['/ONE.png', '/TWO.png', '/THREE.png', '/FOUR.png', '/FIVE.png'],
    }
  },
  {
    id: 6,
    title: 'MagicMatch',
    logo: '/MAGICMATCH_LOGO.png',
    tag: 'Designer · Fall 2026',
    org: 'UCSD Design Lab · AIP Mini-Sprint',
    caseStudy: {
      tagline: 'One new person in the Design Lab every 2 weeks',
      question: 'How might we help Design Lab members meet researchers outside their own labs?',
      inspiration: 'The Design Lab\'s mission depends on people from different fields working together, but most members stay inside their own labs. People told us it\'s uncomfortable to reach out to researchers they don\'t know, first conversations feel awkward, they aren\'t sure whether Slack or email is appropriate, and they don\'t know what most people in the lab research.',
      solution: 'MagicMatch is a Slack bot that introduces you to one person from a different lab every 2 weeks, with everything you need to make the first conversation easy.',
      features: [
        { name: 'Matched on what you want', desc: 'Tell it what kind of researcher you are, who you\'d like to meet, and what you\'re looking for: research, mentorship, or a friend in the lab.' },
        { name: 'One shared intro', desc: 'You both get the same message: what they research in their own words, why you matched, and what to talk about.' },
        { name: 'Removes the awkward part', desc: 'A clear "just use Slack," plus times you\'re both free on your calendars. Say hi, schedule, or skip. Skips are anonymous.' },
        { name: 'Light touch', desc: 'One check-in after you meet, and simple commands to pause, resume or change settings anytime.' },
      ],
      stats: [],
      tools: 'Slack · HTML/CSS/JS prototype',
      future: '',
      caseStudyLink: '',
      prototypeLink: '',
      devpostLink: '',
      role: 'Designer · Team MEEP, Design Lab AIP mini-sprint',
      carouselBg: '#f5f5f5',
      wideImages: true,
      images: ['/MAGICMATCH.jpg'],
    }
  },
]

const FULL_NAME = 'Masha Kuritsyn'
const ACCENT = '#C6B3E3' // light purple for lines, borders, frames
const FRAME_X = 9 // every hero frame sits this far left of its content, so their left edges line up
const INK = '#7E6996'    // muted darker purple for text, easy to read without being too saturated
const TAG = ACCENT        // frame label tags (★ masha.jpg, h1, p) use the original light purple

// Motion for the intro → two-column transition
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)'
const MOVE = `1s ${EASE}`
// Text that fades/rises in during the opening
const popIn = (on: boolean, delay = 0): React.CSSProperties => ({
  opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(6px)',
  transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
})
// Things that stay hidden on the intro screen and fade in once it slides away
const revealed = (intro: boolean, delay = 0): React.CSSProperties => ({
  opacity: intro ? 0 : 1,
  transform: intro ? 'translateY(8px)' : 'none',
  pointerEvents: intro ? 'none' : 'auto',
  transition: intro ? 'opacity 0.3s ease, transform 0.3s ease' : `opacity 0.6s ease ${delay + 0.5}s, transform 0.6s ease ${delay + 0.5}s`,
})

// Drag + resize for the intro side. LayoutCtx is provided by App; PartCtx names the piece being framed,
// so a SelectionBox inside a movable piece can turn its bottom-right corner into a resize handle.
const LayoutCtx = createContext<{ startResize: (id: string, e: React.PointerEvent) => void } | null>(null)
const PartCtx = createContext('')

// Figma-style selection frame: dashed border, corner handles, optional label tag
function SelectionBox({ label, visible, inset = '-8px -8px' }: { label?: string, visible: boolean, inset?: string }) {
  const corner: React.CSSProperties = { position: 'absolute', width: 5, height: 5, border: `1.5px solid ${ACCENT}`, background: '#f5f5f5', boxSizing: 'border-box' }
  const layout = useContext(LayoutCtx)
  const part = useContext(PartCtx)
  return (
    <div style={{ position: 'absolute', inset, border: `1px dashed ${ACCENT}`, pointerEvents: 'none', opacity: visible ? 1 : 0, transition: 'opacity 0.25s ease' }}>
      <div style={{ ...corner, top: -3, left: -3 }} />
      <div style={{ ...corner, top: -3, right: -3 }} />
      <div style={{ ...corner, bottom: -3, left: -3 }} />
      {layout && part ? (
        // bigger invisible hit area around the visible corner, so it's easy to grab
        <div onPointerDown={e => layout.startResize(part, e)} title="Drag to resize"
          style={{ position: 'absolute', bottom: -10, right: -10, width: 19, height: 19, pointerEvents: visible ? 'auto' : 'none', cursor: 'nwse-resize', touchAction: 'none' }}>
          <div style={{ ...corner, bottom: 7, right: 7, width: 7, height: 7, background: ACCENT }} />
        </div>
      ) : <div style={{ ...corner, bottom: -3, right: -3 }} />}
      {label && (
        <div style={{ position: 'absolute', top: -19, left: -1, background: TAG, color: '#fff', fontSize: 9, fontFamily: 'monospace', padding: '2px 6px', whiteSpace: 'nowrap', letterSpacing: '0.03em' }}>{label}</div>
      )}
    </div>
  )
}

// Square photo that looks like a selected Figma component (frame stays on)
function Photo({ shown, framed }: { shown: boolean, framed: boolean }) {
  return (
    <div
      style={{
        position: 'relative', width: 148, height: 148,
        opacity: shown ? 1 : 0, transform: shown ? 'scale(1)' : 'scale(0.85)',
        transition: `opacity 0.6s ease, transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)`,
      }}>
      <img src="/headshot.jpg" alt="Masha Kuritsyn"
        style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 3, display: 'block' }} />
      <SelectionBox label="★ masha.jpg" visible={framed} inset={`-8px -${FRAME_X}px`} />
    </div>
  )
}

// A line of text that shows a dashed selection frame on hover
function FramedLine({ top, bottom, framed, children }: { top: number, bottom: number, framed: boolean, children: React.ReactNode }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div style={{ paddingTop: top, paddingBottom: bottom }}>
      <div style={{ position: 'relative' }} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        {children}
        <SelectionBox label="p" visible={framed && hovered} inset={`-4px -${FRAME_X}px`} />
      </div>
    </div>
  )
}

// A live website shown inside a mini browser window. The site renders at desktop size
// and is scaled down to fit, so it looks (and hovers) like the real thing.
function EmbeddedSite({ url }: { url: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(560)
  const SITE_W = 1280, SITE_H = 800
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(el.clientWidth))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const scale = w / SITE_W
  const host = url.replace(/^https?:\/\//, '').replace(/\/$/, '')
  return (
    <div style={{ border: '1px solid #e6e6e6', borderRadius: 8, overflow: 'hidden', background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 10px', borderBottom: '1px solid #eee', background: '#fafafa' }}>
        {['#e7e2ee', '#e7e2ee', '#e7e2ee'].map((c, i) => <span key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />)}
        <span style={{ flex: 1, margin: '0 8px', fontSize: 10, fontFamily: 'monospace', color: '#999', background: '#fff', border: '1px solid #eee', borderRadius: 4, padding: '2px 8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{host}</span>
        <a href={url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 10, fontFamily: 'monospace', color: INK, textDecoration: 'none' }}>open ↗</a>
      </div>
      <div ref={box} style={{ position: 'relative', width: '100%', height: SITE_H * scale, overflow: 'hidden' }}>
        <iframe src={url} title={host} loading="lazy"
          style={{ position: 'absolute', top: 0, left: 0, width: SITE_W, height: SITE_H, border: 0, transform: `scale(${scale})`, transformOrigin: 'top left' }} />
      </div>
    </div>
  )
}

// The name, with a selection frame that shows on hover (it used to type itself out)
function NameTitle() {
  const [hovered, setHovered] = useState(false)
  return (
    <div data-own-frame="" style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <SelectionBox label="h1" visible={hovered} inset={`-6px -${FRAME_X}px`} />
      <h1 style={{ fontSize: 62, fontWeight: 400, margin: 0, fontFamily: 'Inria Serif, serif', lineHeight: 1.05, whiteSpace: 'nowrap' }}>{FULL_NAME}</h1>
    </div>
  )
}

// Ink seal: the opening screen. On scroll it presses onto the corner of the photo.
// Placeholder design until Masha's own sketch replaces it.
function Seal({ intro, target, instant = false, onOpen }: { intro: boolean, target: { x: number, y: number } | null, instant?: boolean, onOpen: () => void }) {
  const [pressed, setPressed] = useState(false)
  useEffect(() => {
    if (intro) { setPressed(false); return }
    const t = setTimeout(() => setPressed(true), 950)
    return () => clearTimeout(t)
  }, [intro])
  const landed = !intro && target
  return (
    <button onClick={() => intro && onOpen()} aria-label={intro ? 'Open portfolio' : 'Masha Kuritsyn seal'} tabIndex={intro ? 0 : -1} data-own-frame=""
      style={{
        position: 'fixed', zIndex: 7, width: 96, height: 96, padding: 0, border: 0, background: 'none', cursor: intro ? 'pointer' : 'default',
        left: landed ? target.x : '50%', top: landed ? target.y : '50%',
        transform: landed ? 'translate(-50%, -50%) scale(1) rotate(-14deg)' : 'translate(-50%, -50%) scale(2.7)',
        transition: instant ? 'none' : `left ${MOVE}, top ${MOVE}, transform ${MOVE}`,
      }}>
      <svg viewBox="0 0 200 200" width="96" height="96" aria-hidden="true"
        style={{ display: 'block', mixBlendMode: 'multiply', animation: pressed ? 'thump 0.35s cubic-bezier(0.3, 1.6, 0.5, 1)' : 'none' }}>
        <defs>
          <filter id="seal-rough" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves={2} seed={4} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={2.6} result="d" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.25" result="speck" />
            <feComposite in="d" in2="speck" operator="in" />
          </filter>
          <path id="seal-ring" d="M100 100 m-66 0 a66 66 0 1 1 132 0 a66 66 0 1 1 -132 0" />
          {/* reveals the ring of lettering as if it were being written around the circle */}
          <mask id="seal-write">
            <circle cx="100" cy="100" r="66" fill="none" stroke="#fff" strokeWidth="30" pathLength={1}
              transform="rotate(-178 100 100)" className="seal-draw" style={{ animationDelay: '0.55s', animationDuration: '1.1s' }} />
          </mask>
        </defs>
        <g filter="url(#seal-rough)" fill="none" stroke={INK}>
          <circle cx="100" cy="100" r="88" strokeWidth="4" pathLength={1} transform="rotate(-90 100 100)" className="seal-draw" />
          <circle cx="100" cy="100" r="50" strokeWidth="2" pathLength={1} transform="rotate(90 100 100)" className="seal-draw" style={{ animationDelay: '0.3s' }} />
          <text fontFamily="monospace" fontSize="16" letterSpacing="3.4" fill={INK} stroke="none" mask="url(#seal-write)"><textPath href="#seal-ring">MASHA KURITSYN · PORTFOLIO ·</textPath></text>
          <text x="100" y="114" textAnchor="middle" fontFamily="Inria Serif, serif" fontStyle="italic" fontSize="42" fill={INK} stroke="none" className="seal-ink">mk</text>
        </g>
      </svg>
    </button>
  )
}

function ImageCarousel({ images, bg = '#111', wide = false }: { images: string[], bg?: string, wide?: boolean }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (images.length <= 1) return
    const t = setInterval(() => setCurrent(i => (i + 1) % images.length), 3700)
    return () => clearInterval(t)
  }, [images.length])

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: wide ? 500 : 'unset', background: bg, borderRadius: wide ? 8 : '16px 0 0 16px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {images.map((src, i) => (
        <img key={src} src={src} alt=""
          style={{ position: 'absolute', maxWidth: wide ? '100%' : '90%', maxHeight: wide ? '100%' : 'none', width: wide ? '100%' : 'auto', height: wide ? 'auto' : '90%', objectFit: 'contain', borderRadius: wide ? 4 : 24, opacity: i === current ? 1 : 0, transition: 'opacity 0.6s ease' }}
        />
      ))}
      {images.length > 1 && (
        <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 6, zIndex: 2 }}>
          {images.map((_, i) => (
            <div key={i} onClick={() => setCurrent(i)}
              style={{ width: 6, height: 6, borderRadius: '50%', background: i === current ? ACCENT : wide ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.3)', cursor: 'pointer', transition: 'background 0.3s' }} />
          ))}
        </div>
      )}
    </div>
  )
}

// How each project shows on the home grid: picture, two brand colours, and the kind of thing it is
const TILES: Record<string, { img: string, kind: 'phone' | 'site' | 'art', url?: string, colors: [string, string], type: string }> = {
  'Kitchens for Good Mural': { img: '/KFG_MURAL.jpg', kind: 'art', colors: ['#1F3D1A', '#C7562A'], type: 'Mural + Site' },
  'SolSpace': { img: '/MAP.png', kind: 'phone', colors: ['#1E2A4A', '#F2C230'], type: 'Mobile App' },
  'Mylo': { img: '/MYLO.png', kind: 'phone', colors: ['#5E7A55', '#1A1A1A'], type: 'Mobile App' },
  'Dear, There.': { img: '/ONE.png', kind: 'site', url: 'dear-there.vercel.app', colors: ['#E0632E', '#9DC0DA'], type: 'Web App' },
  'MagicMatch': { img: '/MAGICMATCH.jpg', kind: 'site', url: 'magicmatch · slack prototype', colors: ['#4A154B', '#C2185B'], type: 'Slack Bot' },
}

// A square tile in the style of a gallery wall: the work on grey, a two-line caption underneath
function ProjectTile({ p, onOpen }: { p: typeof projects[0], onOpen: () => void }) {
  const [hovered, setHovered] = useState(false)
  const t = TILES[p.title]
  const cut = p.tag.lastIndexOf(' · ')
  const date = cut > -1 ? p.tag.slice(cut + 3) : ''
  const lift: React.CSSProperties = { transform: hovered ? 'translateY(-4px)' : 'none', transition: `transform 0.5s ${EASE}` }
  const chip = (c: string): React.CSSProperties => ({ width: 11, height: 11, background: c, flexShrink: 0 })
  return (
    <button onClick={onOpen} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      aria-label={`Open ${p.title} case study`} data-own-frame=""
      style={{ all: 'unset', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', cursor: 'pointer', minWidth: 0, width: '100%', boxSizing: 'border-box' }}>
      <div style={{ position: 'relative' }}>
      <div style={{ position: 'relative', aspectRatio: '1 / 1', background: '#ebebeb', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {t?.kind === 'phone' && (
          <img src={t.img} alt="" style={{ height: '78%', borderRadius: 28, boxShadow: '0 12px 30px rgba(0,0,0,0.14)', ...lift }} />
        )}
        {t?.kind === 'site' && (
          <div style={{ position: 'absolute', left: '9%', top: '16%', width: '112%', background: '#fff', borderRadius: 6, overflow: 'hidden', boxShadow: '0 12px 30px rgba(0,0,0,0.10)', ...lift }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 10px', borderBottom: '1px solid #eee' }}>
              {[0, 1, 2].map(i => <span key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: '#e2e2e2' }} />)}
              <span style={{ marginLeft: 8, fontSize: 8, fontFamily: 'monospace', color: '#aaa' }}>{t.url}</span>
            </div>
            <img src={t.img} alt="" style={{ display: 'block', width: '100%' }} />
          </div>
        )}
        {t?.kind === 'art' && (
          <img src={t.img} alt="" style={{ height: '80%', boxShadow: '0 12px 30px rgba(0,0,0,0.14)', ...lift }} />
        )}
      </div>
        <SelectionBox label={p.title} visible={hovered} inset="-6px" />
      </div>
      <div style={{ padding: '12px 2px 0', display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <span style={{ ...chip(t?.colors[0] ?? ACCENT), alignSelf: 'center' }} />
          <span style={{ fontSize: 19, fontFamily: 'Inria Serif, serif', color: '#222', flex: 1, minWidth: 0, lineHeight: 1.15 }}>{p.title}</span>
          <span style={{ fontSize: 11, fontFamily: 'monospace', color: INK, whiteSpace: 'nowrap' }}>{t?.type}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={chip(t?.colors[1] ?? INK)} />
          <span style={{ fontSize: 11, fontFamily: 'monospace', color: '#999', whiteSpace: 'nowrap' }}>{date}</span>
          <span style={{ fontSize: 11, fontFamily: 'monospace', color: '#aaa', textAlign: 'right', flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.org}</span>
        </div>
      </div>
    </button>
  )
}

function App() {
  const [activeProject, setActiveProject] = useState<typeof projects[0] | null>(null)
  const [showArrow, setShowArrow] = useState(true)
  const [activeSection, setActiveSection] = useState('projects')
  const [toolkitOpen, setToolkitOpen] = useState(false)
  const rightCol = useRef<HTMLDivElement>(null)

  // ── Intro: name + photo start centered, then slide to the left on the first scroll ──
  const [intro, setIntro] = useState(true)
  const introRef = useRef(true)
  const modalRef = useRef(false)
  const lockUntil = useRef(0)
  const lastWheel = useRef(0)
  const lastScroll = useRef(0)
  const hero = useRef<HTMLDivElement>(null)
  const heroParts = useRef<(HTMLDivElement | null)[]>([])
  const [heroOpen, setHeroOpen] = useState(true)        // photo + major/school revealed
  const [heroSettled, setHeroSettled] = useState(false) // finished growing, safe to stop clipping

  // Visitors can drag and resize the photo, name and lines. Not saved, so a reload is always the clean layout.
  type Spot = { x: number, y: number, s: number }
  const [layout, setLayout] = useState<Record<string, Spot>>({})
  const [dragging, setDragging] = useState(false)
  const moved = Object.values(layout).some(v => v.x || v.y || v.s !== 1)
  const spot = (id: string): Spot => layout[id] ?? { x: 0, y: 0, s: 1 }
  const track = (e: React.PointerEvent, onMove: (dx: number, dy: number) => void) => {
    e.preventDefault(); e.stopPropagation()
    const x0 = e.clientX, y0 = e.clientY
    setDragging(true)
    const move = (ev: PointerEvent) => onMove(ev.clientX - x0, ev.clientY - y0)
    const up = () => { setDragging(false); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }
  const startDrag = (id: string, e: React.PointerEvent) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest('a,button')) return
    const st = spot(id)
    track(e, (dx, dy) => setLayout(l => ({ ...l, [id]: { ...st, x: st.x + dx, y: st.y + dy } })))
  }
  const startResize = (id: string, e: React.PointerEvent) => {
    const st = spot(id)
    const el = (e.currentTarget as HTMLElement).closest('[data-part]') as HTMLElement | null
    const w = (el?.offsetWidth ?? 200)
    track(e, (dx, dy) => setLayout(l => ({ ...l, [id]: { ...st, s: Math.min(2.5, Math.max(0.4, st.s * (1 + Math.max(dx, dy) / w))) } })))
  }

  useEffect(() => {
    if (!heroOpen) return
    const t = setTimeout(() => setHeroSettled(true), 900)
    return () => clearTimeout(t)
  }, [heroOpen])

  useEffect(() => { modalRef.current = !!activeProject }, [activeProject])

  const goIntro = (v: boolean) => {
    introRef.current = v
    setIntro(v)
    if (!v) setHeroOpen(true)
    lockUntil.current = Date.now() + 1100 // ignore leftover trackpad momentum while it animates
  }

  // Where the seal lands: the top-right corner of the photo
  const [sealTarget, setSealTarget] = useState<{ x: number, y: number } | null>(null)
  useEffect(() => {
    const measure = () => {
      const photo = heroParts.current[0]?.querySelector('img')
      if (!photo) return
      const r = photo.getBoundingClientRect()
      const t = hero.current?.style.transform && intro ? 12 : 0 // ignore the small lift while hidden
      setSealTarget({ x: r.right - 6, y: r.top - t + 4 })
    }
    measure()
    document.fonts?.ready.then(measure)
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [heroSettled, intro, layout])

  useEffect(() => {
    const atTop = () => (rightCol.current?.scrollTop ?? 0) <= 0
    const onWheel = (e: WheelEvent) => {
      if (modalRef.current) return
      const now = Date.now()
      const newGesture = now - lastWheel.current > 180
      lastWheel.current = now
      if (now < lockUntil.current) { e.preventDefault(); return }
      if (introRef.current) {
        e.preventDefault()
        if (e.deltaY > 2) goIntro(false)
        return
      }
      // Scrolling up from the very top of the projects brings the intro back
      if (e.deltaY < -2 && newGesture && atTop() && now - lastScroll.current > 300) {
        e.preventDefault()
        goIntro(true)
      }
    }
    let touchY = 0, touchStartedAtTop = false
    const onTouchStart = (e: TouchEvent) => { touchY = e.touches[0].clientY; touchStartedAtTop = atTop() }
    const onTouchEnd = (e: TouchEvent) => {
      if (modalRef.current || Date.now() < lockUntil.current) return
      const dy = touchY - e.changedTouches[0].clientY
      if (introRef.current && dy > 30) goIntro(false)
      else if (!introRef.current && dy < -30 && touchStartedAtTop) goIntro(true)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setActiveProject(null); return }
      if (modalRef.current) return
      if (introRef.current && ['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); goIntro(false) }
      else if (!introRef.current && ['ArrowUp', 'PageUp'].includes(e.key) && atTop()) { e.preventDefault(); goIntro(true) }
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    const el = rightCol.current
    if (!el) return
    const onScroll = () => { lastScroll.current = Date.now(); if (el.scrollTop > 40) setShowArrow(false) }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) }) },
      { root: rightCol.current, threshold: 0.5 }
    )
    document.querySelectorAll('section[id]').forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const sectionStyle: React.CSSProperties = {
    height: '100vh', scrollSnapAlign: 'start', display: 'flex',
    flexDirection: 'column', justifyContent: 'flex-start',
    padding: '18vh 80px 0 80px',
  }

  const navItems = [
    { label: 'Projects', id: 'projects' },
    { label: 'Me!', id: 'me' },
  ]

  const linkStyle = (accent = false): React.CSSProperties => ({
    fontSize: 11, fontFamily: 'monospace', textDecoration: 'none',
    border: `1px solid ${accent ? ACCENT : '#ddd'}`,
    color: accent ? INK : '#999',
    padding: '6px 14px', borderRadius: 4, transition: 'all 0.2s',
  })

  return (
    <div style={{
      display: 'flex', height: '100vh', overflow: 'hidden', position: 'relative',
      // faint Figma-canvas dot grid
      background: 'radial-gradient(circle, #d6d6d6 1px, transparent 1.3px) 0 0 / 22px 22px, #f5f5f5',
    }}>
      <LayoutCtx.Provider value={{ startResize }}>
      <DesignCanvas shown={!intro} />
      <DesignerCursor modalOpen={!!activeProject} plain={intro} />

      <style>{`
        @keyframes thump { 0% { transform: scale(1.14); } 100% { transform: scale(1); } }
        .seal-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: sealDraw 0.9s cubic-bezier(0.55, 0, 0.3, 1) forwards; }
        @keyframes sealDraw { to { stroke-dashoffset: 0; } }
        .seal-ink { opacity: 0; transform-box: fill-box; transform-origin: center; animation: sealInk 0.5s ease 1.45s forwards; }
        @keyframes sealInk { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: none; } }
        @keyframes show { to { opacity: 1; } }
        @keyframes drip { 0% { transform: scaleY(0); transform-origin: top; } 45% { transform: scaleY(1); transform-origin: top; } 55% { transform: scaleY(1); transform-origin: bottom; } 100% { transform: scaleY(0); transform-origin: bottom; } }
        @keyframes bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(6px); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { * { transition-duration: 0.01s !important; animation-duration: 0.01s !important; } }
      `}</style>

      {/* HERO — photo, name, major, school. Centered on load, slides into the left column on scroll */}
      <div ref={hero} style={{
        position: 'absolute', zIndex: 5,
        left: 122, top: '17vh',
        opacity: intro ? 0 : 1, transform: intro ? 'translateY(12px)' : 'none', pointerEvents: intro ? 'none' : 'auto',
        transition: intro ? 'opacity 0.3s ease, transform 0.3s ease' : `opacity 0.7s ease 0.45s, transform 0.8s ${EASE} 0.45s`,
        display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
      }}>
        {/* Photo, name, major and school. Hidden while the seal is centered; fade in as it presses onto the photo. */}
        {[
          { collapsible: true, el: <div style={{ paddingBottom: 28 }}><Photo shown={heroOpen} framed={heroSettled} /></div> },
          { collapsible: false, el: <NameTitle /> },
          { collapsible: true, el: <FramedLine top={18} bottom={6} framed={heroSettled}><p style={{ fontSize: 19, color: '#444', margin: 0, fontFamily: 'Inria Serif, serif', ...popIn(heroOpen, 0.1) }}>Cognitive Science · ML · Design</p></FramedLine> },
          { collapsible: true, el: <FramedLine top={0} bottom={0} framed={heroSettled}><p style={{ fontSize: 19, color: '#666', margin: 0, fontFamily: 'Inria Serif, serif', ...popIn(heroOpen, 0.2) }}>UC San Diego</p></FramedLine> },
        ].map(({ collapsible, el }, i) => (
          <div key={i} ref={r => { heroParts.current[i] = r }}
            style={{
              width: 'fit-content', transition: `grid-template-rows 0.9s ${EASE}`,
              ...(collapsible ? { display: 'grid', gridTemplateRows: heroOpen ? '1fr' : '0fr' } : {}),
            }}>
            {(() => {
              const id = ['photo', 'name', 'major', 'school'][i], sp = spot(id)
              const piece = (
                <PartCtx.Provider value={id}>
                  <div data-part={id} onPointerDown={e => startDrag(id, e)}
                    style={{ transform: `translate(${sp.x}px, ${sp.y}px) scale(${sp.s})`, transformOrigin: 'top left', cursor: 'grab', touchAction: 'none', userSelect: 'none', position: 'relative', zIndex: sp.x || sp.y || sp.s !== 1 ? 2 : 'auto' }}>
                    {el}
                  </div>
                </PartCtx.Provider>
              )
              return collapsible ? <div style={{ minHeight: 0, overflow: heroSettled ? 'visible' : 'hidden' }}>{piece}</div> : piece
            })()}
          </div>
        ))}

        <nav style={{ position: 'absolute', top: '100%', left: 0, display: 'flex', flexDirection: 'column', gap: 12, marginTop: 48, ...revealed(intro, 0.35) }}>
            {navItems.map(({ label, id }) => {
              const isActive = activeSection === id
              return (
                <a key={id} href={`#${id}`}
                  style={{ fontSize: 14, color: INK, textDecoration: 'none', fontFamily: 'monospace', transition: 'all 0.2s', letterSpacing: '0.05em', borderBottom: isActive ? `1px solid ${INK}` : '1px solid transparent', paddingBottom: 2, width: 'fit-content', opacity: isActive ? 1 : 0.55 }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = isActive ? '1' : '0.55')}
                >{label}</a>
              )
            })}
        </nav>
      </div>

      <Seal intro={intro} target={sealTarget} instant={dragging} onOpen={() => goIntro(false)} />

      {/* Scroll hint shown only on the intro screen */}
      <button onClick={() => goIntro(false)} aria-label="Scroll to projects"
        style={{
          position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)', zIndex: 6,
          background: 'none', border: 'none', padding: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          opacity: intro ? 1 : 0, pointerEvents: intro ? 'auto' : 'none',
          transition: intro ? 'opacity 0.8s ease 1.6s' : 'opacity 0.3s ease',
        }}>
        <span style={{ fontSize: 11, fontFamily: 'monospace', color: INK, letterSpacing: '0.14em', animation: 'fadeUp 0.8s ease 1.7s both' }}>scroll to open</span>
        <span aria-hidden="true" style={{ display: 'block', width: 1, height: 34, background: ACCENT, opacity: 0, animation: 'show 0.01s linear 2.1s forwards, drip 1.8s cubic-bezier(0.65, 0, 0.35, 1) 2.1s infinite' }} />
      </button>

      {/* LEFT — holds the space for the hero, plus contact links that appear after the intro */}
      <div style={{ width: '50vw', flexShrink: 0, height: '100vh', position: 'relative' }}>
        <div style={{ position: 'absolute', bottom: 64, left: 122, display: 'flex', flexDirection: 'column', gap: 14, ...revealed(intro, 0.45) }}>
          {[
            { href: 'https://www.linkedin.com/in/masha-kuritsyn/', label: 'linkedin.com/in/masha-kuritsyn', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
            { href: 'mailto:mkuritsyn@ucsd.edu', label: 'mkuritsyn@ucsd.edu', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg> },
            { href: '/MashaKuritsyn_Resume.pdf', label: 'resume', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg> },
          ].map(({ href, label, icon }) => (
            <a key={label} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#999', textDecoration: 'none', transition: 'color 0.2s', fontSize: 13, fontFamily: 'monospace' }}
              onMouseEnter={e => (e.currentTarget.style.color = INK)}
              onMouseLeave={e => (e.currentTarget.style.color = '#999')}
            >{icon}{label}</a>
          ))}
        </div>
      </div>

      {/* Hint that the intro pieces can be moved, and a way back to the clean layout */}
      <div style={{ position: 'absolute', left: 122, bottom: 26, zIndex: 6, ...revealed(intro, 0.6) }}>
        {moved ? (
          <button onClick={() => setLayout({})}
            style={{ fontSize: 11, fontFamily: 'monospace', color: INK, background: '#f5f5f5', border: `1px dashed ${ACCENT}`, padding: '6px 12px', letterSpacing: '0.05em' }}>
            ↺ reset layout
          </button>
        ) : (
          <span style={{ fontSize: 11, fontFamily: 'monospace', color: '#b5b5b5', letterSpacing: '0.05em' }}>psst: you can drag + resize the things up there ↑</span>
        )}
      </div>

      {/* RIGHT */}
      <div ref={rightCol} style={{
        width: '50vw', height: '100vh', overflowY: intro ? 'hidden' : 'scroll', scrollSnapType: 'y mandatory', position: 'relative',
        opacity: intro ? 0 : 1, transform: intro ? 'translateX(60px)' : 'none', pointerEvents: intro ? 'none' : 'auto',
        transition: intro ? 'opacity 0.4s ease, transform 0.4s ease' : `opacity 0.8s ease 0.3s, transform 0.9s ${EASE} 0.3s`,
      }}>
        <div style={{ position: 'fixed', bottom: 28, right: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: showArrow && !intro ? 1 : 0, transition: 'opacity 0.5s', pointerEvents: 'none', zIndex: 100 }}>
          <span style={{ fontSize: 11, fontFamily: 'monospace', color: INK, letterSpacing: '0.14em' }}>scroll</span>
          <span aria-hidden="true" style={{ display: 'block', width: 1, height: 28, background: ACCENT, animation: 'drip 1.8s cubic-bezier(0.65, 0, 0.35, 1) infinite' }} />
        </div>

        <section id="projects" style={{ ...sectionStyle, height: 'auto', minHeight: '100vh', paddingTop: 'calc(17vh - 33px)', paddingBottom: 72 }}>
          <p style={{ fontSize: 10, letterSpacing: '0.15em', color: '#888', textTransform: 'uppercase', fontFamily: 'monospace', marginBottom: 20, marginTop: 0, lineHeight: '13px' }}>Projects</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '28px 16px', maxWidth: 760 }}>
            {projects.map(p => <ProjectTile key={p.id} p={p} onOpen={() => setActiveProject(p)} />)}
          </div>
          {/* Toolkit: one button that unfolds the skill tags */}
          <div style={{ maxWidth: 760, marginTop: 32 }}>
            <button onClick={() => setToolkitOpen(o => !o)} aria-expanded={toolkitOpen}
              style={{ fontSize: 11, fontFamily: 'monospace', color: toolkitOpen ? INK : '#999', border: `1px dashed ${toolkitOpen ? ACCENT : '#ddd'}`, background: '#f5f5f5', padding: '6px 14px', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 8, transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = ACCENT; e.currentTarget.style.color = INK }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = toolkitOpen ? ACCENT : '#ddd'; e.currentTarget.style.color = toolkitOpen ? INK : '#999' }}>
              my toolkit <span style={{ opacity: 0.7 }}>({skillCount})</span>
              <span style={{ display: 'inline-block', transform: toolkitOpen ? 'rotate(45deg)' : 'none', transition: `transform 0.3s ${EASE}` }}>+</span>
            </button>
            <div style={{ display: 'grid', gridTemplateRows: toolkitOpen ? '1fr' : '0fr', transition: `grid-template-rows 0.45s ${EASE}` }}>
              <div style={{ minHeight: 0, overflow: 'hidden' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 14 }}>
                  {skillGroups.map(({ group, items }, gi) => (
                    <div key={group} style={{ display: 'flex', gap: 14, alignItems: 'baseline', opacity: toolkitOpen ? 1 : 0, transform: toolkitOpen ? 'none' : 'translateY(-4px)', transition: `opacity 0.3s ease ${toolkitOpen ? gi * 0.06 : 0}s, transform 0.3s ease ${toolkitOpen ? gi * 0.06 : 0}s` }}>
                      <span style={{ fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'monospace', color: INK, width: 64, flexShrink: 0 }}>{group}</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {items.map(s => (
                          <span key={s} style={{ fontSize: 11, fontFamily: 'monospace', color: '#999', border: '1px dashed #ddd', background: '#f5f5f5', padding: '4px 10px', letterSpacing: '0.03em' }}>{s}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="me" style={sectionStyle}>
          <p style={{ fontSize: 10, letterSpacing: '0.15em', color: '#888', textTransform: 'uppercase', fontFamily: 'monospace', marginBottom: 28, marginTop: 0 }}>Me!</p>
          <p style={{ fontSize: 22, color: '#444', fontFamily: 'Inria Serif, serif', margin: '0 0 32px', lineHeight: 1.9, maxWidth: 680 }}>
            Second year at UC San Diego studying Cognitive Science with a concentration in Machine Learning, interested in product design and product management.
          </p>
          <p style={{ fontSize: 10, letterSpacing: '0.15em', color: '#888', textTransform: 'uppercase', fontFamily: 'monospace', marginBottom: 20, marginTop: 0 }}>Other Interests</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 680 }}>
            {[
              {
                title: 'Art & Tattoo Design',
                link: 'https://www.instagram.com/aiyuuje/',
                posts: [
                  { img: '/MAKE.png', url: 'https://www.instagram.com/p/DTwlW0mkTT7/?img_index=1' },
                  { img: '/BOOK.png', url: 'https://www.instagram.com/p/CVjlEnTFjXo/?img_index=1' },
                  { img: '/NAPKIN.png', url: 'https://www.instagram.com/p/DOfqUrHDm-_/?img_index=1' },
                ]
              },
              {
                title: 'Cafe Hopping',
                link: 'https://www.instagram.com/monchiibites/',
                posts: [
                  { img: '/KISSA.png', url: 'https://www.instagram.com/p/DZIvNH0kta6/?img_index=1' },
                  { img: '/TORI.png', url: 'https://www.instagram.com/p/DZDk79aEqAp/?img_index=1' },
                  { img: '/WHILE.png', url: 'https://www.instagram.com/p/DY73_thEhjP/?img_index=1' },
                ]
              },
            ].map(({ title, link, posts }) => (
              <div key={title} style={{ borderLeft: `2px solid ${ACCENT}`, paddingLeft: 16 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 10 }}>
                  <p style={{ fontSize: 15, fontWeight: 400, margin: 0, fontFamily: 'Inria Serif, serif' }}>{title}</p>
                  <a href={link} target="_blank" style={{ fontSize: 10, fontFamily: 'monospace', color: INK, textDecoration: 'none', opacity: 0.8, transition: 'opacity 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                    onMouseLeave={e => (e.currentTarget.style.opacity = '0.8')}
                  >↗ instagram</a>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {posts.map(({ img, url }) => (
                    <a key={img} href={url} target="_blank" style={{ display: 'block', width: 90, height: 90, flexShrink: 0, borderRadius: 6, overflow: 'hidden', textDecoration: 'none' }}>
                      <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.2s' }}
                        onMouseEnter={e => (e.currentTarget.style.opacity = '0.75')}
                        onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                      />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Collage section */}
        <section id="collage" style={{ ...sectionStyle, justifyContent: 'flex-start', padding: '6vh 80px 0 80px' }}>
          <img src="/ME.png" alt="collage"
            style={{ maxWidth: '100%', maxHeight: '88vh', objectFit: 'contain', borderRadius: 8 }}
          />
        </section>
      </div>

      {/* Modal */}
      {activeProject && (
        <div onClick={() => setActiveProject(null)} data-modal=""
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', zIndex: 9998, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={e => e.stopPropagation()} data-modal=""
            style={{ background: '#fff', borderRadius: 16, width: '80vw', height: '88vh', display: 'flex', flexDirection: 'row', overflow: 'hidden', boxShadow: '0 8px 48px rgba(0,0,0,0.15)', position: 'relative' }}>

            <button onClick={() => setActiveProject(null)}
              style={{ position: 'absolute', top: 20, right: 24, background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: '#bbb', lineHeight: 1, zIndex: 10 }}>×</button>

            {/* LEFT — image carousel */}
            {activeProject.caseStudy.images.length > 0 && !activeProject.caseStudy.wideImages ? (
              <div style={{ width: '40%', flexShrink: 0 }}>
                <ImageCarousel images={activeProject.caseStudy.images} bg={activeProject.caseStudy.carouselBg} wide={false} />
              </div>
            ) : (!activeProject.caseStudy.wideImages && (
              <div style={{ width: '40%', flexShrink: 0, background: '#111', borderRadius: '16px 0 0 16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'monospace', fontSize: 11 }}>images coming soon</p>
              </div>
            ))}

            {/* RIGHT — info */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '44px 48px' }}>
              <p style={{ fontSize: 9, letterSpacing: '0.15em', color: INK, textTransform: 'uppercase', fontFamily: 'monospace', margin: '0 0 10px' }}>{activeProject.org}</p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 16 }}>
                <h2 style={{ fontSize: 38, fontWeight: 400, fontFamily: 'Inria Serif, serif', margin: 0, lineHeight: 1.1 }}>{activeProject.title}</h2>
                {activeProject.caseStudy.tagline && (
                  <>
                    <span style={{ color: '#ddd', fontSize: 24 }}>·</span>
                    <span style={{ fontSize: 19, fontFamily: 'Inria Serif, serif', color: INK, fontStyle: 'italic' }}>{activeProject.caseStudy.tagline}</span>
                  </>
                )}
              </div>

              {activeProject.caseStudy.tagline && (
                <div style={{ display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap' }}>
                  {activeProject.caseStudy.caseStudyLink && (
                    <a href={activeProject.caseStudy.caseStudyLink} target="_blank" style={linkStyle(true)}
                      onMouseEnter={e => { e.currentTarget.style.background = INK; e.currentTarget.style.color = '#fff' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = INK }}
                    >Full Case Study →</a>
                  )}
                  {activeProject.caseStudy.prototypeLink && (
                    <a href={activeProject.caseStudy.prototypeLink} target="_blank" style={linkStyle()}
                      onMouseEnter={e => { e.currentTarget.style.background = INK; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = INK }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#999'; e.currentTarget.style.borderColor = '#ddd' }}
                    >{(activeProject.caseStudy as { prototypeLabel?: string }).prototypeLabel ?? 'Try Prototype'} →</a>
                  )}
                  {activeProject.caseStudy.devpostLink && (
                    <a href={activeProject.caseStudy.devpostLink} target="_blank" style={linkStyle()}
                      onMouseEnter={e => { e.currentTarget.style.background = INK; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = INK }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#999'; e.currentTarget.style.borderColor = '#ddd' }}
                    >Devpost →</a>
                  )}
                </div>
              )}

              {activeProject.caseStudy.tagline ? (
                <>
                  {activeProject.caseStudy.question && (
  <>
    <p style={{ fontSize: 9, letterSpacing: '0.12em', color: '#bbb', textTransform: 'uppercase', fontFamily: 'monospace', margin: '0 0 8px' }}>The Question</p>
    <p style={{ fontSize: 18, lineHeight: 1.8, color: '#444', fontFamily: 'Inria Serif, serif', margin: '0 0 28px' }}>{activeProject.caseStudy.question}</p>
  </>
)}
                  <p style={{ fontSize: 9, letterSpacing: '0.12em', color: '#bbb', textTransform: 'uppercase', fontFamily: 'monospace', margin: '0 0 8px' }}>Inspiration</p>
                  <p style={{ fontSize: 16, lineHeight: 1.8, color: '#666', fontFamily: 'Inria Serif, serif', margin: '0 0 28px' }}>{activeProject.caseStudy.inspiration}</p>

                  {/* Wide images sit here, between inspiration and solution */}
                  {activeProject.caseStudy.wideImages && activeProject.caseStudy.images.length > 0 && (
                    <div style={{ margin: '0 0 28px', borderRadius: 8, overflow: 'hidden', height: 600, position: 'relative', background: '#f9f9f9' }}>
                      <ImageCarousel images={activeProject.caseStudy.images} bg='#f9f9f9' wide={true} />
                    </div>
                  )}

                  <p style={{ fontSize: 9, letterSpacing: '0.12em', color: '#bbb', textTransform: 'uppercase', fontFamily: 'monospace', margin: '0 0 8px' }}>{activeProject.caseStudy.wideImages ? 'What I Built' : 'Our Solution'}</p>
                  <p style={{ fontSize: 16, lineHeight: 1.8, color: '#666', fontFamily: 'Inria Serif, serif', margin: '0 0 28px' }}>{activeProject.caseStudy.solution}</p>

                  {(activeProject.caseStudy as { embedUrl?: string }).embedUrl && (
                    <>
                      <p style={{ fontSize: 9, letterSpacing: '0.12em', color: '#bbb', textTransform: 'uppercase', fontFamily: 'monospace', margin: '0 0 10px' }}>Try It · scroll and hover to explore</p>
                      <div style={{ marginBottom: 28 }}>
                        <EmbeddedSite url={(activeProject.caseStudy as { embedUrl?: string }).embedUrl!} />
                      </div>
                    </>
                  )}

                  {activeProject.caseStudy.features.length > 0 && (
                    <>
                      <p style={{ fontSize: 9, letterSpacing: '0.12em', color: '#bbb', textTransform: 'uppercase', fontFamily: 'monospace', margin: '0 0 12px' }}>{activeProject.caseStudy.wideImages ? 'Features' : 'What We Built'}</p>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 28 }}>
                        {activeProject.caseStudy.features.map(f => (
                          <div key={f.name} style={{ border: `1px dashed ${ACCENT}`, padding: '14px 16px', borderRadius: 4 }}>
                            <p style={{ fontSize: 14, fontWeight: 400, margin: '0 0 4px', fontFamily: 'Inria Serif, serif' }}>{f.name}</p>
                            <p style={{ fontSize: 12, color: '#aaa', margin: 0, fontFamily: 'monospace', lineHeight: 1.6 }}>{f.desc}</p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {activeProject.caseStudy.stats.length > 0 && (
                    <>
                      <p style={{ fontSize: 9, letterSpacing: '0.12em', color: '#bbb', textTransform: 'uppercase', fontFamily: 'monospace', margin: '0 0 12px' }}>{(activeProject.caseStudy as { statsLabel?: string }).statsLabel ?? 'Why It Matters'}</p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 28 }}>
                        {activeProject.caseStudy.stats.map((s, i) => (
                          <div key={i} style={{ borderLeft: `2px solid ${ACCENT}`, paddingLeft: 12 }}>
                            <p style={{ fontSize: 12, color: '#777', fontFamily: 'monospace', margin: 0, lineHeight: 1.6 }}>{s}</p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, borderTop: '1px solid #f0f0f0', paddingTop: 24 }}>
                    <div>
                      <p style={{ fontSize: 9, letterSpacing: '0.12em', color: INK, textTransform: 'uppercase', fontFamily: 'monospace', margin: '0 0 6px' }}>Role</p>
                      <p style={{ fontSize: 14, color: '#666', fontFamily: 'Inria Serif, serif', margin: 0, lineHeight: 1.6 }}>{activeProject.caseStudy.role}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: 9, letterSpacing: '0.12em', color: INK, textTransform: 'uppercase', fontFamily: 'monospace', margin: '0 0 6px' }}>Tools</p>
                      <p style={{ fontSize: 14, color: '#666', fontFamily: 'Inria Serif, serif', margin: 0 }}>{activeProject.caseStudy.tools}</p>
                    </div>
                    {activeProject.caseStudy.future && (
                      <div style={{ gridColumn: '1 / -1' }}>
                        <p style={{ fontSize: 9, letterSpacing: '0.12em', color: INK, textTransform: 'uppercase', fontFamily: 'monospace', margin: '0 0 6px' }}>What's Next</p>
                        <p style={{ fontSize: 14, color: '#666', fontFamily: 'Inria Serif, serif', margin: 0, lineHeight: 1.7 }}>{activeProject.caseStudy.future}</p>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <p style={{ fontSize: 16, color: '#bbb', fontFamily: 'Inria Serif, serif', margin: '16px 0 0', fontStyle: 'italic' }}>Case study coming soon.</p>
              )}
            </div>
          </div>
        </div>
      )}
      </LayoutCtx.Provider>
    </div>
  )
}

export default App