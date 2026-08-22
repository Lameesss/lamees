import { TMediaFile, TMediaFormats, TProject, TRoles, TProjectType } from "#/types";
import { StaticImageData } from "next/image";
import TECH_STACKS from "#/constants/tech-stacks";

import harabimedhero from "#/public/projects/harabimed/harabimed-hero.png";
import harabimedprod from "#/public/projects/harabimed/harabimed-prod.png";
import harabimedtesti from "#/public/projects/harabimed/harabimed-testi.png";
import harabimedcontact from "#/public/projects/harabimed/harabimed-contact.png";
import harabimedabout from "#/public/projects/harabimed/harabimed-about.png";
import new1 from "#/public/projects/newwayexpress/new1.png";
import new2 from "#/public/projects/newwayexpress/new2.png";
import new3 from "#/public/projects/newwayexpress/new3.png";
import new4 from "#/public/projects/newwayexpress/new4.png";
import new5 from "#/public/projects/newwayexpress/new5.png";
import smoocho1 from "#/public/projects/smoocho/smoocho1.png";
import smoocho2 from "#/public/projects/smoocho/smoocho2.png";
import smoocho3 from "#/public/projects/smoocho/smoocho3.png";
import smoocho4 from "#/public/projects/smoocho/smoocho4.png";
import junk1 from "#/public/projects/junktyre/junk1.png";
import junk2 from "#/public/projects/junktyre/junk2.png";
import junk3 from "#/public/projects/junktyre/junk3.png";
import junk4 from "#/public/projects/junktyre/junk4.png";
import derne1 from "#/public/projects/derne/derne1.png";
import derne2 from "#/public/projects/derne/derne2.png";
import derne3 from "#/public/projects/derne/derne3.png";
import derne4 from "#/public/projects/derne/derne4.png";
import harabimedwatch from "#/public/projects/harabimed/harabimed-watch.png";
import dchat from "#/public/proj-dchat-auth.jpg";
import harry1 from "#/public/projects/codewithharry/harry1.png";
import harry2 from "#/public/projects/codewithharry/harry2.png";
import harry3 from "#/public/projects/codewithharry/harry3.png";
import harry4 from "#/public/projects/codewithharry/harry4.png";
import harry5 from "#/public/projects/codewithharry/harry5.png";

import myth1 from "#/public/projects/911myth/myth1.png";
import myth2 from "#/public/projects/911myth/myth2.png";
import myth3 from "#/public/projects/911myth/myth3.png";
import myth4 from "#/public/projects/911myth/myth4.png";
import myth5 from "#/public/projects/911myth/myth5.png";
import myth6 from "#/public/projects/911myth/myth6.png";
import myth7 from "#/public/projects/911myth/myth7.png";
import icedale1 from "#/public/projects/icedale/icedale1.png";
import icedale2 from "#/public/projects/icedale/icedale2.png";
import icedale3 from "#/public/projects/icedale/icedale3.png";
import icedale4 from "#/public/projects/icedale/icedale4.png";
import icedale5 from "#/public/projects/icedale/icedale5.png";
import icedale6 from "#/public/projects/icedale/icedale6.png";
import kalari1 from "#/public/projects/kalari/kalari1.png";
import kalari2 from "#/public/projects/kalari/kalari2.png";
import kalari3 from "#/public/projects/kalari/kalari3.png";
import kalari4 from "#/public/projects/kalari/kalari4.png";
import kalari5 from "#/public/projects/kalari/kalari5.png";
import clay1 from "#/public/projects/clay-consulting/clay1.png";
import clay2 from "#/public/projects/clay-consulting/clay2.png";
import clay3 from "#/public/projects/clay-consulting/clay3.png";
import clay4 from "#/public/projects/clay-consulting/clay4.png";
import clay5 from "#/public/projects/clay-consulting/clay5.png";
import clay6 from "#/public/projects/clay-consulting/clay6.png";
import shaz1 from "#/public/projects/shabzolia/shaz1.png";
import shaz2 from "#/public/projects/shabzolia/shaz2.png";
import shaz3 from "#/public/projects/shabzolia/shaz3.png";
import shaz4 from "#/public/projects/shabzolia/shaz4.png";
import worldcupHero from "#/public/projects/worldcup/worldcup-hero.png";
import worldcupMenu from "#/public/projects/worldcup/worldcup-menu.png";
import worldcupAbout from "#/public/projects/worldcup/worldcup-about.png";
import worldcupContact from "#/public/projects/worldcup/worldcup-contact.png";
import worldcupContent from "#/public/projects/worldcup/worldcup-content.png";

class Project {
	id = "";
	title = "";
	details = "";
	responsibilities = "";
	roles: TRoles[] = [];
	sitelink = "";
	tech: Array<keyof typeof TECH_STACKS> = [];
	type: TProjectType;
	bgColor = "";
	media: TMediaFile[] = [];
	timeframe?: string;

	constructor({ id, title, details, responsibilities, roles, sitelink, tech, type, bgColor, media, timeframe }: TProject) {
		this.id = id;
		this.title = title;
		this.details = details;
		this.responsibilities = responsibilities;
		this.roles = roles;
		this.sitelink = sitelink;
		this.tech = tech;
		this.type = type;
		this.bgColor = bgColor || "";
		this.media = media;
		this.timeframe = timeframe;
	}
}

function createMediaFile(type: TMediaFormats) {
	return function (source: StaticImageData) {
		return {
			type,
			source,
		};
	};
}

const createImageFile = createMediaFile("image");

const PROJECTS: TProject[] = [
	new Project({
		id: "worldcup-cafe",
		title: "World Cup Cafe",
		roles: ["fe", "be", "design"],
		sitelink: "https://worldcup-chi.vercel.app",
		type: "Website",
		bgColor: "#8b6f47",
		tech: ["nextjs", "tailwind", "framermotion", "gsap", "javascript", "html", "css"],
		media: [
			createImageFile(worldcupHero),
			createImageFile(worldcupMenu),
			createImageFile(worldcupAbout),
			createImageFile(worldcupContact),
			createImageFile(worldcupContent),
		],
		details: `
			<p>World Cup Cafe is a premium Arabic coffee experience brand rooted in tradition and elevated through modern design. The website blends authentic Arabic culture with a refined, high-end aesthetic — featuring bilingual content, cinematic scroll animations, and a menu that spans signature beverages, food, and artisan coffee blends.</p>
			<p>From the hero to the story section, every detail was crafted to reflect the brand's identity: warmth, heritage, and luxury all in one seamless digital experience.</p>
		`,
		timeframe: "1 Month",
		responsibilities: "",
	}),
	{
		id: "911myth",
		title: "911Myth",
		roles: ["fe", "design"],
		sitelink: "https://911myth.vercel.app",
		type: "Website",
		bgColor: "#1a1a1a",
		tech: ["nextjs", "framermotion", "lenis", "html", "css"],
		media: [
			createImageFile(myth1),
			createImageFile(myth2),
			createImageFile(myth3),
			createImageFile(myth4),
			createImageFile(myth5),
			createImageFile(myth6),
			createImageFile(myth7),
		],
		details: `
			<p>911Myth is a premium portfolio website for an automotive photographer with a singular obsession — Porsche. The site is a curated visual archive of iconic models, from the 911 Carrera and GT3 RS to the Taycan and Cayenne Turbo, each presented with full-bleed photography and a cinematic, minimal aesthetic that lets the work speak for itself.</p>
			<p>Smooth scroll transitions and motion-driven interactions create an immersive browsing experience designed not just to display photography, but to evoke the same feeling as standing next to the machine itself.</p>
		`,
		timeframe: "1 Month",
		responsibilities: "",
	},
	{
		id: "kalari",
		title: "Kalari",
		roles: ["fe", "be"],
		sitelink: "https://kalari-flax.vercel.app/",
		type: "Website",
		bgColor: "#d4a574",
		tech: ["nextjs", "lenis", "javascript", "html", "css"],
		media: [
			createImageFile(kalari1),
			createImageFile(kalari2),
			createImageFile(kalari3),
			createImageFile(kalari4),
			createImageFile(kalari5),
		],
		details: `
			<p>Kalari is a premium Ayurvedic product website rooted in ancient wellness traditions and brought to life through modern design. The platform showcases a curated collection of natural oils and therapeutic blends — each tied to centuries of Ayurvedic heritage — while offering a fully functional shopping experience with cart management and integrated payment.</p>
			<p>From product discovery to checkout, the entire flow was designed to feel as intentional and considered as the products themselves — calm, luxurious, and deeply purposeful.</p>
		`,
		timeframe: "1 Month",
		responsibilities: "",
	},
	{
		id: "shabzalio",
		title: "Shabzalio",
		roles: ["fe", "design", "be"],
		sitelink: "https://shabzalio.com",
		type: "Website",
		bgColor: "#1a1a1a",
		tech: ["nextjs", "tailwind", "framermotion", "gsap", "lenis", "javascript", "html", "css"],
		media: [
			createImageFile(shaz1),
			createImageFile(shaz2),
			createImageFile(shaz3),
			createImageFile(shaz4),
		],
		details: `
			<p>Shabzalio is a creative agency and personal portfolio website that spans the full spectrum of digital and visual services — photography, videography, digital marketing, printing, and web development. The site serves a dual purpose: showcasing the founder's own work and expertise while positioning Shabzalio as a go-to creative partner for brands and businesses.</p>
			<p>Every section is designed to reflect the agency's identity: bold, versatile, and deeply creative with fluid animations and cinematic transitions that make the browsing experience as compelling as the work itself.</p>
		`,
		timeframe: "1 Month",
		responsibilities: "",
	},
	{
		id: "clay-consulting",
		title: "Clay Consulting",
		roles: ["fe", "be"],
		sitelink: "https://nicolasclay.vercel.app",
		type: "Website",
		bgColor: "#f5f1e8",
		tech: ["nextjs", "typescript", "tailwind", "framermotion", "gsap", "lenis", "html", "css"],
		media: [
			createImageFile(clay1),
			createImageFile(clay2),
			createImageFile(clay3),
			createImageFile(clay4),
			createImageFile(clay5),
			createImageFile(clay6),
		],
		details: `
			<p>Clay Consulting is a premium SaaS platform built for Nicolas Clay — a coach and consultant who helps entrepreneurs turn their expertise into high-ticket, productized brands. The site blends personal portfolio with a full subscription experience, featuring tiered pricing plans, psychology-driven course frameworks, client testimonials, and seamless onboarding flows.</p>
			<p>Built with a polished, conversion-focused design, the platform positions Nicolas as a market authority while giving users a smooth path from discovery to purchase — all wrapped in a fast, animated, and deeply intentional interface.</p>
		`,
		timeframe: "2 Months",
		responsibilities: "",
	},
	{
		id: "derne",
		title: "Derne",
		roles: ["fe", "design", "be"],
		sitelink: "https://derne.in/",
		type: "Website",
		bgColor: "#2a2a2a",
		tech: ["nextjs", "tailwind", "gsap", "lenis", "html", "css"],
		media: [
			createImageFile(derne1),
			createImageFile(derne2),
			createImageFile(derne3),
			createImageFile(derne4),
		],
		details: `
			<p>Derne is a premier modeling agency website that bridges talent and opportunity in one polished digital platform. The site showcases the agency's roster of models and artists, offers a seamless booking experience for clients, and opens the door for aspiring talent through a dedicated recruitment and application flow.</p>
			<p>Beyond discovery, Derne goes a step further — providing enrolled models with guidance and resources on how to grow within the industry. Editorial in its design and precise in its execution, the website reflects the agency's commitment to professionalism, ambition, and aesthetic excellence.</p>
		`,
		timeframe: "1 Month",
		responsibilities: "",
	},
	{
		id: "icedale",
		title: "Icedale",
		roles: ["fe", "be"],
		sitelink: "https://www.icedale.in",
		type: "Website",
		bgColor: "#e8f4f8",
		tech: ["nextjs", "tailwind", "framermotion", "gsap", "lenis", "javascript", "html", "css", "svg"],
		media: [
			createImageFile(icedale1),
			createImageFile(icedale2),
			createImageFile(icedale3),
			createImageFile(icedale4),
			createImageFile(icedale5),
			createImageFile(icedale6),
		],
		details: `
			<p>Icedale is a premium packaged drinking water brand website built to communicate purity, trust, and modern hydration culture. The site showcases the brand's full product lineup — from mini bottles and party packs to eco-friendly cans and the upcoming Icedale Plus — alongside the brand story, values, and sustainability commitments.</p>
			<p>Trusted by over 10,000 customers and featured in major media outlets, Icedale's digital presence was crafted to match the brand's clean, crisp identity, with fluid animations, smooth scroll experiences, and a visual language as refreshing as the product itself.</p>
		`,
		timeframe: "1 Month",
		responsibilities: "",
	},
	{
		id: "harabimed",
		title: "Harabimed",
		roles: ["fe", "be"],
		sitelink: "https://www.harabimed.com",
		type: "Web Application",
		bgColor: "#2c2c2c",
		tech: ["nextjs", "tailwind", "framermotion", "gsap", "lenis", "sanitycms", "javascript", "html", "css"],
		media: [
			createImageFile(harabimedhero),
			createImageFile(harabimedprod),
			createImageFile(harabimedtesti),
			createImageFile(harabimedcontact),
			createImageFile(harabimedabout),
			createImageFile(harabimedwatch),
		],
		details: `
			<p>Harabimed is a full-stack ecommerce platform built for premium lifestyle and everyday essentials — spanning eyewear, watches, fragrances, electronic accessories, health &#38; nutrition, home improvement, and more.</p>
			<p>The platform delivers a smooth, editorial shopping experience backed by a robust content management system, dynamic product catalogues, and cinematic scroll-driven animations. From category browsing to product detail pages, every interaction was engineered for clarity, speed, and trust — making it a complete end-to-end digital storefront built to scale.</p>
		`,
		timeframe: "2 Months",
		responsibilities: "",
	},
	{
		id: "smoocho",
		title: "Smoocho",
		roles: ["fe", "design"],
		sitelink: "https://www.smoocho.in",
		type: "Website",
		bgColor: "#ffd6e8",
		tech: ["nextjs", "tailwind", "framermotion", "gsap", "lenis", "javascript", "html", "css"],
		media: [
			createImageFile(smoocho1),
			createImageFile(smoocho2),
			createImageFile(smoocho3),
			createImageFile(smoocho4),
		],
		details: `
			<p>Smoocho is a premium dessert brand website built to capture the playful indulgence of ice creams, cakes, and mixed sweet delights. The site showcases the brand's full product range with immersive 3D visuals and buttery-smooth animations that mirror the richness of the products themselves.</p>
			<p>With multiple branches spread across India, the website also serves as a brand discovery platform — communicating Smoocho's growing presence and consistent quality nationwide. Every scroll, transition, and interaction was crafted to feel as satisfying as the first bite.</p>
		`,
		timeframe: "1 Month",
		responsibilities: "",
	},
	{
		id: "newway-express",
		title: "Newway Express",
		roles: ["fe", "design", "be"],
		sitelink: "https://www.newwayexpress.in/",
		type: "Website",
		bgColor: "#0052cc",
		tech: ["nextjs", "tailwind", "javascript", "html", "css"],
		media: [
			createImageFile(new1),
			createImageFile(new2),
			createImageFile(new3),
			createImageFile(new4),
			createImageFile(new5),
		],
		details: `
			<p>Newway Express is a Saudi Arabia–based logistics company website built to establish a strong digital presence for a growing transport and supply chain brand operating across the Kingdom and the GCC region. The site introduces the company's full suite of services — freight forwarding, warehousing, customs brokerage, last-mile delivery, and supply chain consulting alongside their specialized fleet of freezer, trailer, and moving trucks.</p>
			<p>Clean, professional, and trust-first in its design, the website communicates reliability and scale to businesses seeking a dependable logistics partner across borders.</p>
		`,
		timeframe: "1 Month",
		responsibilities: "",
	},
	{
		id: "junk-tyre",
		title: "Junk Tyre",
		roles: ["fe", "design"],
		sitelink: "https://junktyre.vercel.app/",
		type: "Website",
		bgColor: "#1a1a1a",
		tech: ["nextjs", "tailwind", "framermotion", "gsap", "lenis", "javascript", "html", "css"],
		media: [
			createImageFile(junk1),
			createImageFile(junk2),
			createImageFile(junk3),
			createImageFile(junk4),
		],
		details: `
			<p>Junk Tyre is a bold, high-energy product website built for a premium car tyre polish brand. Designed to match the intensity of automotive culture, the site leads with immersive 3D product visuals, cinematic scroll-driven animations, and a sleek aesthetic that puts the product front and center.</p>
			<p>Every detail — from the motion design to the fluid transitions — was engineered to reflect the brand's core promise: performance, shine, and precision. A product experience as polished as the finish it delivers.</p>
		`,
		timeframe: "1 Month",
		responsibilities: "",
	},
	{
		id: "grow-with-harry",
		title: "Grow With Harry",
		roles: ["fe", "be"],
		sitelink: "https://growithharry.vercel.app/",
		type: "Website",
		bgColor: "#f8f8f8",
		tech: ["nextjs", "tailwind", "framermotion", "gsap", "lenis", "javascript", "html"],
		media: [
			createImageFile(harry1),
			createImageFile(harry2),
			createImageFile(harry3),
			createImageFile(harry4),
			createImageFile(harry5),
		],
		details: `
			<p>Grow With Harry is a full-stack design and digital marketing studio website built to convert visitors into clients. The platform presents a comprehensive suite of growth services — social media management, paid advertising, SEO, content creation, influencer marketing, and email campaigns — all wrapped in a confident, agency-grade aesthetic.</p>
			<p>With a clear three-step process, a built-in meeting booking flow, and a showcase of completed work, the site is engineered to build trust fast and move prospects seamlessly from discovery to a booked call. Bold motion design and smooth interactions reinforce the studio's core promise: results-driven work, delivered fast.</p>
		`,
		timeframe: "2 Months",
		responsibilities: "",
	},
];

export default PROJECTS;
