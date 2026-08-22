import styles from "./styles.module.scss";
import { Ref } from "react";

export default function Logo({
	color = "#e1dfdd",
	variant = "fullname",
	containerRef,
	propStyles,
	opacity = 1,
}: {
	color?: string;
	variant?: "initials" | "fullname";
	containerRef?: Ref<SVGSVGElement>;
	propStyles?: string;
	opacity?: number;
}) {
	if (variant === "initials") {
		return (
			<svg
				width="94"
				height="98"
				viewBox="0 0 94 98"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				ref={containerRef}
				className={styles.initials + " " + propStyles}
				data-key="logo"
			>
				<path
					d="M 6 2 L 6 71 L 44 71 L 44 56 L 21 56 L 21 2 Z"
					stroke="#fff"
					strokeWidth="2"
				/>
				<path
					d="M 40 96 L 57 26 L 67 26 L 84 96 L 73 96 L 68 76 L 56 76 L 51 96 Z M 58 66 L 62 44 L 66 66 Z"
					stroke="#fff"
					strokeWidth="2"
				/>
			</svg>
		);
	}
	return (
		<span
			className={styles.fullname + " " + (propStyles ? propStyles : "")}
			id="logo"
			style={{ opacity: opacity, color: color }}
		>
			LA Studio
		</span>
	);
}
