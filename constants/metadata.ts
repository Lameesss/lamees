import PROJECTS from "./projects";
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
const metadata = {
	home: {
		title: "LA Studio : Digital Design Studio",
		description: `LA Studio is a Digital Design Studio focused on crafting exceptional web experiences and sleek digital products.`,
		url: `${BASE_URL}`,
		image: `${BASE_URL}/images/covers/home.png`,
	},
	projects: {
		title: "LA Studio : Projects",
		description: "A list of projects and experiments by LA Studio",
		url: `${BASE_URL}/projects`,
		image: `${BASE_URL}/images/covers/projects.png`,
	},
	letters: {
		title: "LA Studio : Letters",
		description: "Thoughts, Stories and Ideas from LA Studio",
		url: `${BASE_URL}/letters`,
		image: `${BASE_URL}/images/covers/letters.png`,
	},
	credits: {
		title: "LA Studio : Credits",
		description: "Site credits for the design of the studio portfolio",
		url: `${BASE_URL}/credits`,
		image: `${BASE_URL}/images/covers/credits.png`,
	},
	notfound: {
		title: "LA Studio : Lost",
		description: "404 Page not found",
		url: `${BASE_URL}/lost`,
		image: `${BASE_URL}/images/covers/not-found.png`,
	},
	singleproject: ({ id }: { id: string }) => {
		const project = PROJECTS.find((item) => item.id === id);

		if (project) {
			const { title, media } = project;
			return {
				title: `LA Studio | Project | ${title}`,
				description: `${title} Project`,
				url: `${BASE_URL}/project/${id}`,
				image: media[0] ? `${BASE_URL}${media[0].source}` : `${BASE_URL}/images/covers/projects.png`,
			};
		} else {
			return {
				title: `LA Studio | Project`,
				description: `Invalid Project`,
				url: `${BASE_URL}/project/${id}`,
				image: `${BASE_URL}/images/covers/invalid-project.png`,
			};
		}
	},
	blog: {
		title: "LA Studio : Blog",
		description: "Technical and design articles by the LA Studio team",
		url: `${BASE_URL}/blog`,
		image: `${BASE_URL}/images/covers/blog.png`,
	},
};

export default metadata;
