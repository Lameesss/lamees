import React from "react";
import styles from "./styles.module.scss";
export default function CodeTitle({ children }: { children: React.ReactNode }) {
	return <div className={styles.container}>{children}</div>;
}
