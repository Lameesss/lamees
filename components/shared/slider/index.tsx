import styles from "./styles.module.scss";
import Image from "next/image";
import { useWindowSize } from "#/hooks";
import { useEffect, useState, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "../../icons";
import { StaticImageData } from "next/image";

const AUTO_SLIDE_INTERVAL = 1500; // 1.5 seconds between slides
export default function Slider({
	items,
	id,
	bgColor,
}: {
	items: { type: "image" | "video" | "gif"; source: StaticImageData }[];
	id: string;
	bgColor: string;
}) {
	const { innerHeight, innerWidth } = useWindowSize();

	const itemsWrapperRef = useRef<HTMLDivElement>(null);

	const [sliderDisplacement, setSliderDisplacement] = useState<number>(0);
	const [itemWidth, setItemWidth] = useState<number>(0);
	const [activeItem, setActiveItem] = useState(0);
	const [isPaused, setIsPaused] = useState(false);

	// Refs for auto-slide to avoid stale closures
	const autoSlideRef = useRef<ReturnType<typeof setInterval> | null>(null);
	const activeItemRef = useRef(0);
	const itemWidthRef = useRef(0);

	// Keep refs in sync with state
	useEffect(() => {
		activeItemRef.current = activeItem;
	}, [activeItem]);

	useEffect(() => {
		itemWidthRef.current = itemWidth;
	}, [itemWidth]);

	//-----------------------------------------------------
	// User clicked on an indicator
	//-----------------------------------------------------
	const handleSetActiveItem = (e: React.MouseEvent<HTMLDivElement>) => {
		if (!(e.target instanceof HTMLButtonElement)) {
			return;
		}
		const { slide } = e.target.dataset;
		if (!slide) return;
		moveSlider(parseInt(slide), itemWidth);
		resetAutoSlide();
	};

	//-----------------------------------------------------
	// User clicked on an arrow
	//-----------------------------------------------------
	const handleChangeItem = (e: React.MouseEvent<HTMLButtonElement>) => {
		const { action } = e.currentTarget.dataset;
		if (!action) return;

		if (action === "<") {
			if (activeItem <= 0) {
				moveSlider(0, itemWidth);
			} else {
				moveSlider(activeItem - 1, itemWidth);
			}
		} else if (action === ">") {
			if (activeItem >= items.length - 1) {
				moveSlider(items.length - 1, itemWidth);
			} else {
				moveSlider(activeItem + 1, itemWidth);
			}
		}
		resetAutoSlide();
	};

	const moveSlider = useCallback((itemNumber: number, width: number) => {
		setActiveItem(itemNumber);
		setSliderDisplacement(width * itemNumber);
	}, []);

	//-----------------------------------------------------
	// Auto-slide logic
	//-----------------------------------------------------
	const startAutoSlide = useCallback(() => {
		if (autoSlideRef.current) clearInterval(autoSlideRef.current);
		autoSlideRef.current = setInterval(() => {
			const nextIndex =
				activeItemRef.current >= items.length - 1 ? 0 : activeItemRef.current + 1;
			moveSlider(nextIndex, itemWidthRef.current);
		}, AUTO_SLIDE_INTERVAL);
	}, [items.length, moveSlider]);

	const stopAutoSlide = useCallback(() => {
		if (autoSlideRef.current) {
			clearInterval(autoSlideRef.current);
			autoSlideRef.current = null;
		}
	}, []);

	// Restart auto-slide after manual interaction
	const resetAutoSlide = useCallback(() => {
		stopAutoSlide();
		if (!isPaused) startAutoSlide();
	}, [isPaused, startAutoSlide, stopAutoSlide]);

	// Start/stop auto-slide based on pause state
	useEffect(() => {
		if (isPaused) {
			stopAutoSlide();
		} else {
			startAutoSlide();
		}
		return () => stopAutoSlide();
	}, [isPaused, startAutoSlide, stopAutoSlide]);

	const handleMouseEnter = () => setIsPaused(true);
	const handleMouseLeave = () => setIsPaused(false);

	//-----------------------------------------------------
	// Touch swipe support for mobile
	//-----------------------------------------------------
	const touchStartX = useRef(0);
	const touchCurrentX = useRef(0);
	const isSwiping = useRef(false);
	const SWIPE_THRESHOLD = 50;

	const handleTouchStart = (e: React.TouchEvent) => {
		touchStartX.current = e.touches[0].clientX;
		touchCurrentX.current = e.touches[0].clientX;
		isSwiping.current = true;
		stopAutoSlide();
	};

	const handleTouchMove = (e: React.TouchEvent) => {
		if (!isSwiping.current) return;
		touchCurrentX.current = e.touches[0].clientX;
		const diff = touchStartX.current - touchCurrentX.current;
		const baseOffset = activeItemRef.current * itemWidthRef.current;
		setSliderDisplacement(baseOffset + diff);
	};

	const handleTouchEnd = () => {
		if (!isSwiping.current) return;
		isSwiping.current = false;
		const diff = touchStartX.current - touchCurrentX.current;

		if (diff > SWIPE_THRESHOLD && activeItem < items.length - 1) {
			// Swiped left → next
			moveSlider(activeItem + 1, itemWidth);
		} else if (diff < -SWIPE_THRESHOLD && activeItem > 0) {
			// Swiped right → previous
			moveSlider(activeItem - 1, itemWidth);
		} else {
			// Snap back to current
			moveSlider(activeItem, itemWidth);
		}
		resetAutoSlide();
	};

	//------------------------------------------------------------
	// Refresh slider when device dimentions changes
	//------------------------------------------------------------
	useEffect(() => {
		if (itemsWrapperRef.current) {
			const width = itemsWrapperRef.current.children[0].clientWidth;
			setItemWidth(width);
			moveSlider(activeItem, width);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [innerWidth, innerHeight]);

	//------------------------------------------------------------
	// Reset slider immediately we are viewing a different project
	//------------------------------------------------------------
	useEffect(() => {
		setActiveItem(0);
		moveSlider(0, itemWidth);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [id]);

	return (
		<>
			<div
				className={styles.slider}
				onMouseEnter={handleMouseEnter}
				onMouseLeave={handleMouseLeave}
				onTouchStart={handleTouchStart}
				onTouchMove={handleTouchMove}
				onTouchEnd={handleTouchEnd}
			>
				{activeItem !== 0 && (
					<button className={styles.control + " " + styles.prev} data-action="<" onClick={handleChangeItem}>
						<ChevronLeft />
					</button>
				)}
				<div
					className={styles.sliderInner}
					ref={itemsWrapperRef}
					style={{
						transform: `translateX(-${sliderDisplacement}px)`,
					}}
				>
					{items.map((a, i) => {
						const { source } = a;
						return (
							<div key={i} className={styles.item} style={{ backgroundColor: bgColor }}>
								<div className={styles.imageWrapper}>
									<Image src={source} alt={`Picture ${i}`} fill style={{ objectFit: "contain", objectPosition: "center" }} />
								</div>
							</div>
						);
					})}
				</div>
				{activeItem !== items.length - 1 && (
					<button className={styles.control + " " + styles.next} data-action=">" onClick={handleChangeItem}>
						<ChevronRight />
					</button>
				)}
			</div>

			<div className={styles.indicators} onClick={handleSetActiveItem}>
				{items.map((a, i) => {
					return (
						<button
							className={activeItem === i ? styles.indicator + " " + styles.active : styles.indicator}
							data-slide={i}
							key={i}
						>
							{activeItem === i && (
								<span
									className={styles.progressBar}
									style={{
										animationDuration: `${AUTO_SLIDE_INTERVAL}ms`,
										animationPlayState: isPaused ? "paused" : "running",
									}}
									key={`progress-${activeItem}-${id}`}
								/>
							)}
						</button>
					);
				})}
			</div>
		</>
	);
}
