import styles from "./styles.module.scss";
import { WORK } from "#/constants";
import { FaintBgText } from "#/components";
import { Ref } from "react";

export type WorkDesktopProps = {
	workContainerRef: Ref<HTMLDivElement>;
	onWorkDetailsKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => void;
	onClickWorkTab: (index: number) => void;
};

export default function ViewDesktop({ workContainerRef, onWorkDetailsKeyDown, onClickWorkTab }: WorkDesktopProps) {
	return (
		<div className={styles.container} ref={workContainerRef} id="work-section">
			<div className={styles.contentWrapper} data-key="work-tabs">
				<div className={styles.tabs} onKeyDown={onWorkDetailsKeyDown}>
					<div className={styles.tabHeadersContainer}>
						<ul className={styles.tabHeaders} data-key="work-companies">
							<li className={styles.bgGradient} data-key="gradient"></li>
							{WORK.map((item, i) => {
								return (
									<li
										className={styles.tabHeader}
										key={i}
										data-section={i + 1}
										onClick={() => onClickWorkTab(i)}
									>
										{item.company}
									</li>
								);
							})}
						</ul>
					</div>
					<div className={styles.tabDetails} data-key="work-details">
						{WORK.map((item, i) => {
							const { company, note } = item;
							return (
								<div className={styles.tabDetail} key={i} data-key="work-detail" data-label={i + 1}>
									<section>
										<h2 tabIndex={0}>{company}</h2>
										<div className={styles.notes} dangerouslySetInnerHTML={{ __html: note }} />
									</section>
								</div>
							);
						})}
					</div>
				</div>
				<FaintBgText text="services" />
			</div>
		</div>
	);
}

