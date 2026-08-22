import Link from "next/link";
import styles from "../styles.module.scss";
import { Ref } from "react";

export function Details({
	containerRef,
	isFooterFixed,
	handlePageGAEvents,
}: {
	containerRef: Ref<HTMLDivElement>;
	isFooterFixed: boolean;
	handlePageGAEvents: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
}) {
	return (
		<div
			className={styles.container}
			ref={containerRef}
			data-key="contact-form"
			style={{ position: isFooterFixed ? "fixed" : "relative" }}
		>
			<div className={styles.footerInner}>
				{/* Brand */}
				<div className={styles.brand}>
					<span>LA Studio</span>
				</div>

				{/* Navigation + Copyright */}
				<div className={styles.navGroup}>
					<div className={styles.navLinks}>
						<Link href="/projects" scroll={false}>Work</Link>
						<Link href="/#featured-work" scroll={false}>Studio</Link>
						<span>Contact</span>
					</div>
					<p className={styles.copyright}>&copy;LA Studio {new Date().getFullYear()}</p>
				</div>

				{/* Social Links */}
				<div className={styles.socialGroup}>
					<a href="https://www.instagram.com/llameessss/?next=%2F&hl=en" target="_blank" rel="noopener noreferrer">Instagram</a>
					<span>Linkedin</span>
					<span>Twitter</span>
				</div>
			</div>
		</div>
	);
}
