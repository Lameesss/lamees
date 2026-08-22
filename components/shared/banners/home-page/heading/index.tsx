import styles from "./styles.module.scss";
import { Ref } from "react";

export default function Heading({
	text,
	textRef,
	revealOrigin,
	offset = 200,
}: {
	text: string;
	textRef?: Ref<HTMLHeadingElement>;
	revealOrigin: "right" | "left";
	offset?: number;
}) {
	return (
		<h1 ref={textRef} className={styles.bigText}>
			<span className={styles.line}>
				{text.split("").map((item, i) => {
					return (
						<span className={styles.letterwrapper} key={i}>
							<span
								data-key="letter"
								style={{
									transform: revealOrigin === "right" ? `translateX(${offset}px)` : `translateX(-${offset}px)`,
								}}
							>
								{item}
							</span>
						</span>
					);
				})}
			</span>
		</h1>
	);
}

