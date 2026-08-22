import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

let lenisInstance: Lenis | null = null;

export function getLenis(): Lenis | null {
	return lenisInstance;
}

export default function useLenisScroll() {
	const lenisRef = useRef<Lenis | null>(null);

	useEffect(() => {
		// Initialize Lenis with premium smooth scrolling settings
		const lenis = new Lenis({
			duration: 1.2, // Smooth duration — higher = more buttery
			easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Premium easing curve
			orientation: "vertical",
			gestureOrientation: "vertical",
			smoothWheel: true,
			touchMultiplier: 2,
			infinite: false,
			autoResize: true,
			prevent: (node: HTMLElement) => {
				// Don't let Lenis intercept scroll events inside modal dialogs
				return node.closest('[role="dialog"]') !== null;
			},
		});

		lenisRef.current = lenis;
		lenisInstance = lenis;

		// Sync Lenis with GSAP ScrollTrigger
		lenis.on("scroll", ScrollTrigger.update);

		// Use GSAP ticker for the animation loop (smoother than rAF)
		const rafCallback = (time: number) => {
			lenis.raf(time * 1000);
		};
		gsap.ticker.add(rafCallback);

		// Disable Lenis' internal rAF since GSAP handles it
		gsap.ticker.lagSmoothing(0);

		return () => {
			// Cleanup
			gsap.ticker.remove(rafCallback);
			lenis.destroy();
			lenisInstance = null;
		};
	}, []);

	return lenisRef;
}
