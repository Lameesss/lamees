import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useRef, RefObject } from "react";
import { otherHomeSectionsAnimations, otherSharedAnimations } from "#/utils/animations";
import { useAnimationsContext } from "#/context";
import {
	useIsomorphicLayoutEffect,
	useSetBannerHeight,
	useTransitionToDarkSection,
	useDebounceScrollToTop,
} from "#/hooks";

const { bannerAnimation } = otherHomeSectionsAnimations;
const { drawSvgLogo, openNoiseLayers, closeNoiseLayers } = otherSharedAnimations;

type Props = {
	windowInnerHeight: number;
	windowInnerWidth: number;
	darkSectionRef: RefObject<HTMLDivElement | null>;
	initSectionId: string;
};

const sectionIds = ["about", "featured-work", "footer"];

export default function useHomeInit({ windowInnerHeight, windowInnerWidth, darkSectionRef, initSectionId }: Props) {
	const { initialAppLoad, exitAnimation, setInitialAppLoad } = useAnimationsContext();
	const { bannerHeight } = useSetBannerHeight({ windowInnerHeight, windowInnerWidth });

	useDebounceScrollToTop();
	//-----------------------------------------
	// BANNER ANIMATION
	//-----------------------------------------
	const bannerRef = useRef<HTMLDivElement | null>(null);
	const bannerRefSelector = gsap.utils.selector(bannerRef);

	const initPage = () => {
		//Ensure page scrolls to the top, since it might not be at the top due to our page transition effect
		window.scrollTo({
			top: 0,
			left: 0,
		});

		const nameLetters = bannerRefSelector<HTMLSpanElement>('[data-key="name"] [data-key="letter"]');
		const fieldLetters = bannerRefSelector<HTMLSpanElement>('[data-key="field"] [data-key="letter"]');
		const brandLetters = bannerRefSelector<HTMLSpanElement>('[data-key="brand"] [data-key="letter"]');
		const subFields = bannerRefSelector<HTMLDivElement>('[data-key="sub-field"]');
		const picMobile = bannerRefSelector<HTMLDivElement>('[data-key="mobile-image"]');
		const picDesktopblind = bannerRefSelector<HTMLSpanElement>('[data-key="desktop-image-blind"]');
		// const scrollIndicator = bannerRefSelector<HTMLDivElement>('[data-key="scroll-alert"]'); // DISABLED - scroll icon removed
		const logo = document.querySelector("[data-key='logo']") as Element;
		const logoChildren = document.querySelectorAll("[data-key='logo'] path");
		const layers = document.querySelectorAll("[data-key='layer']");

		const master = gsap.timeline();

		if (initialAppLoad) {
			setInitialAppLoad(false);
			
			// Draw logo animation
			if (logo && logoChildren.length > 0) {
				master.add(drawSvgLogo(logo, logoChildren));
			}
			exitAnimation.add(closeNoiseLayers({ node: layers }), 0);
		}

		if (layers.length > 0) {
			master.add(openNoiseLayers(layers));
		}

		// Only add banner animation if we have valid elements
		if (nameLetters.length > 0 || fieldLetters.length > 0) {
			master.add(
				bannerAnimation({
					nameLetters,
					fieldLetters,
					brandLetters,
					subFieldOne: subFields[0],
					subFieldTwo: subFields[1],
					picMobile: picMobile[0],
					picDesktopBlind: picDesktopblind[0],
					// scrollIndicator: scrollIndicator[0], // DISABLED - scroll icon removed
				})
			);
		}

		if (initSectionId && sectionIds.includes(initSectionId)) {
			master.add(gsap.to(window, { duration: 1, scrollTo: `#${initSectionId}` }));
		}

		return master;
	};

	useIsomorphicLayoutEffect(() => {
		// IMMEDIATELY hide blocker on any page load
		const blocker = document.getElementById("blocker");
		if (blocker) {
			blocker.style.opacity = "0";
			blocker.style.pointerEvents = "none";
			blocker.style.zIndex = "-2";
		}

		const runInitPage = () => {
			const tl = initPage();
			// Refresh ScrollTrigger after banner animation to ensure reveal animations work
			tl.eventCallback("onComplete", () => {
				ScrollTrigger.refresh();
			});
		};

		if (document.readyState === "complete") {
			runInitPage();
		} else {
			window.addEventListener("load", runInitPage);
			return () => {
				window.removeEventListener("load", runInitPage);
			};
		}
	}, []);

	const { blackCoverRef } = useTransitionToDarkSection({
		windowInnerWidth,
		darkSectionRef,
		bannerRef,
	});

	return {
		bannerRef,
		blackCoverRef,
		bannerHeight,
	};
}
