import styles from "./styles.module.scss";
import { WORK } from "#/constants";

export default function Services() {
	return (
		<section className={styles.section} id="services">
			<p className={styles.heading}>Services</p>
			<ul className={styles.list}>
				{WORK.map((item, i) => (
					<li key={i} className={styles.item}>
						<span className={styles.name}>{item.company}</span>
					</li>
				))}
			</ul>
		</section>
	);
}
