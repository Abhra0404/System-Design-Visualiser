import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { uniqueId } from 'tldraw'
import { HeroCanvas } from '../components/HeroCanvas'
import { MiniPlayground } from '../components/MiniPlayground'
import { getLocalStorageItem, setLocalStorageItem } from '../localStorage'

const SNIPPET_HTML = `<span class="tok-kw">const</span> flow = <span class="tok-fn">createSystem</span>({
  <span class="tok-prop">nodes</span>: [
    { <span class="tok-prop">id</span>: <span class="tok-str">'lb'</span>,  <span class="tok-prop">type</span>: <span class="tok-str">'load-balancer'</span>, <span class="tok-prop">tech</span>: <span class="tok-str">'AWS ALB'</span>  },
    { <span class="tok-prop">id</span>: <span class="tok-str">'api'</span>, <span class="tok-prop">type</span>: <span class="tok-str">'api-server'</span>,   <span class="tok-prop">tech</span>: <span class="tok-str">'Node.js'</span>  },
    { <span class="tok-prop">id</span>: <span class="tok-str">'db'</span>,  <span class="tok-prop">type</span>: <span class="tok-str">'database'</span>,     <span class="tok-prop">tech</span>: <span class="tok-str">'Postgres'</span> },
  ],
  <span class="tok-prop">edges</span>: [
    { <span class="tok-prop">from</span>: <span class="tok-str">'lb'</span>,  <span class="tok-prop">to</span>: <span class="tok-str">'api'</span> },
    { <span class="tok-prop">from</span>: <span class="tok-str">'api'</span>, <span class="tok-prop">to</span>: <span class="tok-str">'db'</span>  },
  ],
})`

const myLocalRoomId = getLocalStorageItem('my-local-room-id') ?? 'test-room-' + uniqueId()
setLocalStorageItem('my-local-room-id', myLocalRoomId)
const demoRoomId = 'demo-room-' + uniqueId()

const FEATURES = [
	{
		icon: '⬡',
		title: 'Drag-and-drop Canvas',
		body: 'Place load balancers, databases, queues, and microservices in seconds. Wire them together with a click.',
	},
	{
		icon: '⚡',
		title: 'Real-time Simulation',
		body: 'Watch traffic flow through your architecture live. Identify bottlenecks before they hit production.',
	},
	{
		icon: '🔗',
		title: 'Live Collaboration',
		body: 'Share a link and co-design with your team in real time — no account needed to join.',
	},
]

const STATS = [
	{ value: '10,000+', label: 'Engineers worldwide' },
	{ value: '< 2ms', label: 'Simulation latency' },
	{ value: '99.9%', label: 'Platform uptime' },
]

const STEPS = [
	{
		num: '01',
		title: 'Design',
		body: 'Choose from a library of system components and place them on the shared canvas.',
	},
	{
		num: '02',
		title: 'Simulate',
		body: 'Run traffic simulations to visualize load, latency, and failure scenarios in real time.',
	},
	{
		num: '03',
		title: 'Collaborate',
		body: 'Share a room link and iterate with your team — changes appear instantly for everyone.',
	},
]

// Section-level scroll entrance (opacity + slight y lift)
const SECTION_IN = {
	initial: { opacity: 0, y: 32 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, amount: 0.06 },
	transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
} as const

// Stagger variants for grids/lists
const STAGGER: import('framer-motion').Variants = {
	hidden: {},
	show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}

const STAGGER_ITEM: import('framer-motion').Variants = {
	hidden: { opacity: 0, y: 36 },
	show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

function FadeUp({
	children,
	delay = 0,
	className,
}: {
	children: React.ReactNode
	delay?: number
	className?: string
}) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 36 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.08 }}
			transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
			className={className}
		>
			{children}
		</motion.div>
	)
}

export function Root() {
	const [scrolled, setScrolled] = useState(false)
	const [dark, setDark] = useState(() => getLocalStorageItem('landing-dark') !== 'false')

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 24)
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	function toggleDark() {
		setDark((prev) => {
			const next = !prev
			setLocalStorageItem('landing-dark', next ? 'true' : 'false')
			return next
		})
	}

	return (
		<div className={`Pro${dark ? '' : ' Pro--light'}`}>
			{/* Navbar */}
			<header className={`Pro-nav${scrolled ? ' Pro-nav--scrolled' : ''}`}>
				<span className="Pro-logo">Zyntra</span>
				<nav className="Pro-navLinks">
					<a href="#features">Features</a>
					<a href="#how">How it works</a>
					<a href="#pricing">Pricing</a>
				</nav>
				<div className="Pro-navActions">
					<button
						type="button"
						className="Pro-themeToggle"
						onClick={toggleDark}
						aria-label="Toggle theme"
					>
						{dark ? '☀' : '☾'}
					</button>
					<Link to={`/${demoRoomId}`} className="Pro-btn Pro-btn--ghost">
						Live Demo
					</Link>
					<Link to={`/${myLocalRoomId}`} className="Pro-btn Pro-btn--solid">
						Get Started
					</Link>
				</div>
			</header>

			{/* Hero */}
			<section className="Pro-hero">
				<HeroCanvas dark={dark} />
				<div className="Pro-heroContent">
					<motion.span
						className="Pro-kicker"
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
					>
						<span className="Pro-kickerDot" aria-hidden />
						Visual Engineering Workspace
					</motion.span>

					<motion.h1
						className="Pro-heroHeading"
						initial={{ opacity: 0, y: 36 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
					>
						Build and visualize
						<br />
						<span className="Pro-gradientText">complex systems</span>
					</motion.h1>

					<motion.p
						className="Pro-heroSub"
						initial={{ opacity: 0, y: 24 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, delay: 0.22, ease: 'easeOut' }}
					>
						A real-time collaborative canvas for designing, simulating, and understanding
						distributed systems and AI pipelines.
					</motion.p>

					<motion.div
						className="Pro-heroActions"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, delay: 0.34, ease: 'easeOut' }}
					>
						<Link to={`/${myLocalRoomId}`} className="Pro-btn Pro-btn--solid Pro-btn--lg">
							Start building — free
						</Link>
						<Link to={`/${demoRoomId}`} className="Pro-btn Pro-btn--outline Pro-btn--lg">
							View Demo
						</Link>
					</motion.div>

					<motion.p
						className="Pro-heroNote"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.6, delay: 0.5 }}
					>
						No credit card required · Free forever
					</motion.p>
				</div>

				<motion.div
					className="Pro-heroDemo"
					initial={{ opacity: 0, x: 48 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
				>
					<div className="Pro-demoCard">
						<div className="Pro-demoCardBar">
							<div className="Pro-demoCardDots">
								<i />
								<i />
								<i />
							</div>
							<span className="Pro-demoCardTitle">Live Canvas — drag to place components</span>
						</div>
						<MiniPlayground dark={dark} />
					</div>
				</motion.div>

				<div className="Pro-scrollHint" aria-hidden>
					<motion.div
						className="Pro-scrollDot"
						animate={{ y: [0, 9, 0] }}
						transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
					/>
				</div>
			</section>

			{/* Stats bar */}
			<motion.section
				className="Pro-stats"
				variants={STAGGER}
				initial="hidden"
				whileInView="show"
				viewport={{ once: true, amount: 0.4 }}
			>
				{STATS.map(({ value, label }) => (
					<motion.div key={label} className="Pro-stat" variants={STAGGER_ITEM}>
						<span className="Pro-statValue">{value}</span>
						<span className="Pro-statLabel">{label}</span>
					</motion.div>
				))}
			</motion.section>

			{/* Features */}
			<motion.section id="features" className="Pro-features" {...SECTION_IN}>
				<FadeUp>
					<p className="Pro-sectionLabel">Features</p>
					<h2 className="Pro-sectionHeading">Everything you need to ship</h2>
				</FadeUp>
				<motion.div
					className="Pro-featureGrid"
					variants={STAGGER}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true, amount: 0.1 }}
				>
					{FEATURES.map(({ icon, title, body }) => (
						<motion.div
							key={title}
							className="Pro-featureCard"
							variants={STAGGER_ITEM}
							whileHover={{ y: -5, boxShadow: '0 0 48px rgba(59,130,246,0.14)' }}
						>
							<span className="Pro-featureIcon">{icon}</span>
							<h3>{title}</h3>
							<p>{body}</p>
						</motion.div>
					))}
				</motion.div>
			</motion.section>

			{/* Code Snippet */}
			<motion.section className="Pro-snippet" {...SECTION_IN}>
				<FadeUp>
					<p className="Pro-sectionLabel">Developer first</p>
					<h2 className="Pro-sectionHeading">Code meets canvas</h2>
				</FadeUp>
				<div className="Pro-snippetInner">
					<FadeUp className="Pro-snippetPane" delay={0.1}>
						<div className="Pro-snippetHeader">
							<div className="Pro-snippetDots">
								<i />
								<i />
								<i />
							</div>
							<span className="Pro-snippetTitle">system.ts</span>
						</div>
						<pre
							className="Pro-snippetCode"
							// eslint-disable-next-line react/no-danger
							dangerouslySetInnerHTML={{ __html: SNIPPET_HTML }}
						/>
					</FadeUp>

					<FadeUp delay={0.2} className="Pro-snippetVisual">
						<div className="Pro-snippetNode">
							<span>🔄</span>
							<div>
								<strong>Load Balancer</strong>
								<p>AWS ALB · 8k req/s</p>
							</div>
						</div>
						<div className="Pro-snippetArrow" aria-hidden>
							↓
						</div>
						<div className="Pro-snippetNode">
							<span>🖥️</span>
							<div>
								<strong>API Server</strong>
								<p>Node.js · 3.5k req/s</p>
							</div>
						</div>
						<div className="Pro-snippetArrow" aria-hidden>
							↓
						</div>
						<div className="Pro-snippetNode">
							<span>🗄️</span>
							<div>
								<strong>Database</strong>
								<p>PostgreSQL · 42ms</p>
							</div>
						</div>
					</FadeUp>
				</div>
			</motion.section>

			{/* How it works */}
			<motion.section id="how" className="Pro-how" {...SECTION_IN}>
				<FadeUp>
					<p className="Pro-sectionLabel">How it works</p>
					<h2 className="Pro-sectionHeading">From idea to simulation in minutes</h2>
				</FadeUp>
				<motion.div
					className="Pro-steps"
					variants={STAGGER}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true, amount: 0.1 }}
				>
					{STEPS.map(({ num, title, body }) => (
						<motion.div key={num} className="Pro-step" variants={STAGGER_ITEM}>
							<span className="Pro-stepNum">{num}</span>
							<h3>{title}</h3>
							<p>{body}</p>
						</motion.div>
					))}
				</motion.div>
			</motion.section>

			{/* CTA */}
			<motion.section className="Pro-cta" id="pricing" {...SECTION_IN}>
				<FadeUp>
					<h2 className="Pro-ctaHeading">Ready to design at scale?</h2>
					<p className="Pro-ctaSub">
						Join thousands of engineers building better distributed systems.
					</p>
					<Link
						to={`/${myLocalRoomId}`}
						className="Pro-btn Pro-btn--solid Pro-btn--xl Pro-ctaBtn"
					>
						Start building — it's free
					</Link>
				</FadeUp>
			</motion.section>

			{/* Footer */}
			<motion.footer className="Pro-footer" {...SECTION_IN}>
				<span className="Pro-logo">Zyntra</span>
				<p>© {new Date().getFullYear()} Zyntra. All rights reserved.</p>
			</motion.footer>
		</div>
	)
}
