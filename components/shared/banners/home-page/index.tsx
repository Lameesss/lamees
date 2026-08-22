import styles from "./styles.module.scss";
import Heading from "./heading";
import { RefObject, useState, useCallback, useEffect } from "react";
import { ScrollAlert } from "#/components";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
	bannerRef: RefObject<HTMLDivElement | null>;
	bannerHeight: number | undefined;
};

const mobileMenuLinks = [
	{ number: "01", label: "work", href: "/projects", external: false },
	{ number: "02", label: "studio", href: "/#featured-work", external: false },
	{ number: "03", label: "contact", href: "/#footer", external: false },
	{ number: "04", label: "twitter", href: "https://twitter.com", external: true },
	{ number: "05", label: "instagram", href: "https://instagram.com", external: true },
];

// Framer Motion variants
const overlayVariants = {
	hidden: { y: "-100%" },
	visible: {
		y: 0,
		transition: {
			duration: 0.8,
			ease: [0.76, 0, 0.24, 1] as [number, number, number, number],
			staggerChildren: 0.12,
			delayChildren: 0.2, // Starts revealing links slightly after the slide starts
		},
	},
	exit: {
		y: "-100%",
		transition: {
			duration: 0.6,
			ease: [0.76, 0, 0.24, 1] as [number, number, number, number],
			staggerChildren: 0.05,
			staggerDirection: -1,
			delay: 0.2, // Let the links finish hiding before menu completely slides up
		},
	},
};

const headerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: { duration: 0.3, ease: "easeOut" as const },
	},
	exit: {
		opacity: 0,
		transition: { duration: 0.2, ease: "easeIn" as const },
	},
};

const itemWrapperVariants = {
	hidden: {},
	visible: {},
	exit: {},
};

const lineVariants = {
	hidden: { scaleX: 0, transformOrigin: "left" },
	visible: {
		scaleX: 1,
		transition: { duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] },
	},
	exit: {
		scaleX: 0,
		transformOrigin: "right",
		transition: { duration: 0.5, ease: "easeIn" as const },
	},
};

const menuTextVariants = {
	hidden: { clipPath: "inset(0 100% 0 0)" },
	visible: {
		clipPath: "inset(0 0% 0 0)",
		transition: { duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] },
	},
	exit: {
		clipPath: "inset(0 100% 0 0)",
		transition: { duration: 0.5, ease: "easeIn" as const },
	},
};

export default function Banner({ bannerRef, bannerHeight }: Props) {
	const fieldA = "DIGITAL";
	const fieldB = "BRAND";
	const nameA = "DESIGN";
	const nameB = "AGENCY";

	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	const openMenu = useCallback(() => setMobileMenuOpen(true), []);
	const closeMenu = useCallback(() => setMobileMenuOpen(false), []);

	// Lock body scroll when menu is open
	useEffect(() => {
		if (mobileMenuOpen) {
			document.body.classList.add("hide");
		} else {
			document.body.classList.remove("hide");
		}
		return () => document.body.classList.remove("hide");
	}, [mobileMenuOpen]);

	return (
		<>
			{/* Mobile Menu Trigger */}
			<button
				className={styles.mobileMenuBtn}
				onClick={openMenu}
				aria-label="Open menu"
				data-key="mobile-menu-btn"
			>
				Menu
			</button>

			{/* Mobile Menu Overlay - Framer Motion */}
			<AnimatePresence>
				{mobileMenuOpen && (
					<motion.div
						className={styles.mobileMenuOverlay}
						variants={overlayVariants}
						initial="hidden"
						animate="visible"
						exit="exit"
					>
						<motion.div className={styles.mobileMenuHeader} variants={headerVariants}>
							<h2 className={styles.mobileMenuTitle}>Menu</h2>
							<button
								className={styles.mobileMenuClose}
								onClick={closeMenu}
								aria-label="Close menu"
							>
								<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
									<circle cx="12" cy="12" r="11" />
									<line x1="8" y1="8" x2="16" y2="16" />
									<line x1="16" y1="8" x2="8" y2="16" />
								</svg>
							</button>
						</motion.div>

						<nav className={styles.mobileMenuNav}>
							{mobileMenuLinks.map((link) => (
								<motion.div
									key={link.number}
									className={styles.mobileMenuItem}
									variants={itemWrapperVariants}
								>
									<motion.div variants={menuTextVariants}>
										{link.external ? (
											<a
												href={link.href}
												target="_blank"
												rel="noopener noreferrer"
												onClick={closeMenu}
											>
												<span className={styles.mobileMenuNumber}>{link.number}</span>
												<span className={styles.mobileMenuLabel}>{link.label}</span>
											</a>
										) : (
											<Link href={link.href} scroll={false} onClick={closeMenu}>
												<span className={styles.mobileMenuNumber}>{link.number}</span>
												<span className={styles.mobileMenuLabel}>{link.label}</span>
											</Link>
										)}
									</motion.div>
									<motion.div className={styles.mobileMenuLine} variants={lineVariants} />
								</motion.div>
							))}
						</nav>
					</motion.div>
				)}
			</AnimatePresence>

			<header className={styles.banner} ref={bannerRef} style={{ minHeight: bannerHeight + "px" }}>
				{/* Desktop Nav */}
				<nav className={styles.heroNav} data-key="hero-nav">
					<div className={styles.heroNavGroup}>
						<span className={styles.brandName}>LA Studio</span>
					</div>
					<div className={styles.heroNavGroup}>
						<span className={styles.descriptor}>digital studio</span>
					</div>
					<div className={`${styles.heroNavGroup} ${styles.stacked}`}>
						<Link href="/projects" scroll={false}>work</Link>
						<Link href="/#featured-work" scroll={false}>studio</Link>
						<Link href="/#footer" scroll={false}>contact</Link>
					</div>
					<div className={`${styles.heroNavGroup} ${styles.stacked}`}>
						<a href="https://twitter.com" target="_blank" rel="noopener noreferrer">twitter</a>
						<a href="https://instagram.com" target="_blank" rel="noopener noreferrer">instagram</a>
					</div>
				</nav>

				<div className={styles.topSection}>
					<div className={styles.topSectionTexts}>
						<div data-key="field">
							<Heading text={fieldA} revealOrigin="left" />
							<Heading text={fieldB} revealOrigin="left" />
						</div>
						<h2 className={styles.subfieldwrapper}>
						<div className={`${styles.subfieldtext} ${styles.quote}`} data-key="sub-field">
						we design what others imagine
							</div>
						</h2>
					</div>
				</div>

				<div className={styles.centerSection} data-key="brand">
				<div className={styles.brandHeadingStack}>
					<Heading text="LA" revealOrigin="left" offset={600} />
					<Heading text="Studio" revealOrigin="left" offset={600} />
				</div>
			</div>

				<div className={styles.bottomSection}>
					<ScrollAlert propStyles={styles.scrollAlert} />

					<div className={styles.bottomSectionText}>
						<h2 className={styles.subfieldwrapper}>
						<div className={`${styles.subfieldtext} ${styles.quote}`} data-key="sub-field">
						tech that's light as air
						</div>
					</h2>

						<div data-key="name">
							<Heading text={nameA} revealOrigin="right" />
							<Heading text={nameB} revealOrigin="right" />
						</div>
					</div>
				</div>
			</header>
		</>
	);
}


