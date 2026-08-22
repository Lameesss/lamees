import styles from "./styles.module.scss";
export default function MyInformation() {
	return (
		<section className={styles.myInformation}>
			<div className={styles.bottom}>

				<div>
					<p>David Obodo is a Fullstack developer, with main focus on Frontend development.</p>
					<p>
						David&apos;s articles are &apos;inspired&apos; by times he{" "}
						<span>found a simpler way to understand a concept or implement a feature</span> and when he{" "}
						<span>had a thought to share</span> (well who doesn&apos;t every once in a while)?
					</p>
					<p>
						David writes because <span>teaching is the best way to solidify his own knowledge</span> and to also{" "}
						<span>ease the stress of the reader, with simple explanations.</span>
					</p>
				</div>
			</div>
		</section>
	);
}
