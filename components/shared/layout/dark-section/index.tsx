import styles from "./styles.module.scss";
import { DarkRadialGradient, Noise } from "#/components";
import { usePinRadialGradient } from "#/hooks";
import React, { RefObject } from "react";

export default function Layout({
	children,
	darkSectionRef,
	bannerHeight,
	pathname,
}: {
	children: React.ReactNode;
	darkSectionRef: RefObject<HTMLDivElement | null>;
	bannerHeight?: number;
	pathname?: string;
}) {
	const { darkSectionRadialGradientRef } = usePinRadialGradient({
		darkSectionRef,
		bannerHeight,
		pathname,
	});

	return (
		<div className={styles.container} ref={darkSectionRef} data-key="dark-section-ref">
			<div className={styles.content}>
				{children}
				<Noise />
			</div>

			<DarkRadialGradient containerRef={darkSectionRadialGradientRef} />
		</div>
	);
}
