import React, { useEffect, useState, useRef, useCallback, Ref } from "react";
import styles from "./styles.module.scss";
import { createPortal } from "react-dom";
import { allowAppScroll, preventAppScroll } from "#/utils";

export default function Modal({
	children,
	show,
	modalRef,
}: {
	children: React.ReactNode;
	show: boolean;
	modalRef?: Ref<HTMLDivElement>;
}) {
	const [isBrowser, setIsBrowser] = useState(false);
	const containerRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		setIsBrowser(true);
	}, []);

	useEffect(() => {
		if (show) {
			preventAppScroll();
		} else {
			allowAppScroll();
		}

		return () => {
			// Ensure scroll is restored if the modal unmounts while open
			if (show) {
				allowAppScroll();
			}
		};
	}, [show]);

	// Prevent Lenis from intercepting wheel events inside the modal
	useEffect(() => {
		const el = containerRef.current;
		if (!el || !show) return;

		const handleWheel = (e: WheelEvent) => {
			e.stopPropagation();
		};

		el.addEventListener("wheel", handleWheel, { passive: true });

		return () => {
			el.removeEventListener("wheel", handleWheel);
		};
	}, [show]);

	// Combine the external modalRef with our internal containerRef
	const setRefs = useCallback(
		(node: HTMLDivElement | null) => {
			containerRef.current = node;
			if (typeof modalRef === "function") {
				modalRef(node);
			} else if (modalRef && typeof modalRef === "object") {
				(modalRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
			}
		},
		[modalRef]
	);

	const modalContent = show ? (
		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby=""
			aria-describedby=""
			className={styles.container}
			ref={setRefs}
		>
			<div className={styles.backdrop}></div>
			<div className={styles.content}>{children}</div>
		</div>
	) : null;

	if (isBrowser) {
		return createPortal(modalContent, document.getElementById("modal-root") as HTMLElement);
	} else {
		return null;
	}
}

