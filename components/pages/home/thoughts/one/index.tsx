import styles from "./styles.module.scss";
import { Ref } from "react";

export default function ThoughtOne({ textWrapperRef }: { textWrapperRef: Ref<HTMLDivElement> }) {
	const firstParagraph = [
		{
			sentence: "Every project we take on is a ",
			color: "ash",
			key: 0,
		},
		{
			sentence: "deliberate act of craft",
			color: "white",
			key: 1,
		},
		{
			sentence: " where ",
			color: "ash",
			key: 2,
		},
		{
			sentence: "strategy meets design",
			color: "white",
			key: 3,
		},
		{
			sentence: " and ",
			color: "ash",
			key: 4,
		},
		{
			sentence: "engineering meets intention.",
			color: "white",
			key: 5,
		},
		{
			sentence: " What we build is a ",
			color: "ash",
			key: 6,
		},
		{
			sentence: "direct reflection",
			color: "white",
			key: 7,
		},
		{
			sentence: " of the ",
			color: "ash",
			key: 8,
		},
		{
			sentence: "standard",
			color: "white",
			key: 9,
		},
		{
			sentence: " we hold ourselves to, and that standard is nothing short of ",
			color: "ash",
			key: 10,
		},
		{
			sentence: "exceptional.",
			color: "white",
			key: 11,
		},
	];

	const secondParagraph = [
		{
			sentence: "From ",
			color: "ash",
			key: 0,
		},
		{
			sentence: "pixel-perfect interfaces",
			color: "white",
			key: 1,
		},
		{
			sentence: " to ",
			color: "ash",
			key: 2,
		},
		{
			sentence: "bulletproof back-end architecture,",
			color: "white",
			key: 3,
		},
		{
			sentence: " we engineer ",
			color: "ash",
			key: 4,
		},
		{
			sentence: "digital experiences",
			color: "white",
			key: 5,
		},
		{
			sentence: " that are ",
			color: "ash",
			key: 6,
		},
		{
			sentence: "fast, scalable, and built to endure",
			color: "white",
			key: 7,
		},
		{
			sentence: " because in a world where attention is scarce, ",
			color: "ash",
			key: 8,
		},
		{
			sentence: "performance and precision",
			color: "white",
			key: 9,
		},
		{
			sentence: " are everything.",
			color: "ash",
			key: 10,
		},
	];
	const thirdParagraph = [
		{
			sentence: "One word captures the philosophy behind every product, brand, and experience we deliver ↓",
			color: "ash",
			key: 0,
		},
	];

	return (
		<div className={styles.container}>
			<div className={styles.containerInner}>
				<div className={styles.paragraphWrapper} ref={textWrapperRef}>
					<p className={styles.paragraph}>
						{firstParagraph.map((item) => {
							const { color, sentence, key } = item;

							if (color === "white") {
								return (
									<strong key={key}>
										{sentence.split(" ").map((item, i) => {
											return (
												<span className={styles.wordWrapper} key={item + i}>
													<span className={styles.word} data-key="word">
														{item}&nbsp;
													</span>
												</span>
											);
										})}
									</strong>
								);
							} else {
								return sentence.split(" ").map((item) => {
									return (
										<span className={styles.wordWrapper} key={key + item}>
											<span className={styles.word} data-key="word">
												{item}&nbsp;
											</span>
										</span>
									);
								});
							}
						})}
					</p>
					<p className={styles.paragraph}>
						{secondParagraph.map((item) => {
							const { color, sentence, key } = item;
							if (color === "white") {
								return (
									<strong key={key}>
										{sentence.split(" ").map((item, i) => {
											return (
												<span className={styles.wordWrapper} key={item + i}>
													<span className={styles.word} data-key="word">
														{item}&nbsp;
													</span>
												</span>
											);
										})}
									</strong>
								);
							} else {
								return sentence.split(" ").map((item) => {
									return (
										<span className={styles.wordWrapper} key={key + item}>
											<span className={styles.word} data-key="word">
												{item}&nbsp;
											</span>
										</span>
									);
								});
							}
						})}
					</p>
					<p className={styles.paragraph}>
						{thirdParagraph.map((item) => {
							const { color, sentence, key } = item;
							if (color === "white") {
								return (
									<strong key={key}>
										{sentence.split(" ").map((item, i) => {
											return (
												<span className={styles.wordWrapper} key={item + i}>
													<span className={styles.word} data-key="word">
														{item}&nbsp;
													</span>
												</span>
											);
										})}
									</strong>
								);
							} else {
								return sentence.split(" ").map((item) => {
									return (
										<span className={styles.wordWrapper} key={key + item}>
											<span className={styles.word} data-key="word">
												{item}&nbsp;
											</span>
										</span>
									);
								});
							}
						})}
					</p>
				</div>
			</div>
		</div>
	);
}
