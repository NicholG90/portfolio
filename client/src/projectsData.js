import trofie from "./assets/screenshots/trofie.webp";
import cocktail from "./assets/screenshots/cocktail.webp";
import recipe from "./assets/screenshots/recipe.webp";
import bikesharefinder from "./assets/screenshots/bikesharefinder.webp";
import votingbooth from "./assets/screenshots/votingbooth.webp";
import trofiemobile from "./assets/screenshots/trofiemobile.webp";
import cocktailmobile from "./assets/screenshots/cocktailmobile.webp";
import recipemobile from "./assets/screenshots/recipemobile.webp";
import bikesharefindermobile from "./assets/screenshots/bikesharefindermobile.webp";
import votingboothmobile from "./assets/screenshots/votingboothmobile.webp";

export const projectsData = [
    {
        id: 1,
        projectName: "Trofie",
        projectTech: ["React Native", "Expo", "TypeScript", "Supabase", "Cloudflare Workers", "Gemini"],
        projectDescription: "An award-show prediction app for iOS, Android and web with leagues, chat, live scoring and season recaps. I founded and solo-built Trofie, shipping 19 releases to 1,000+ users on a Supabase/PostgreSQL backend, with an AI prediction worker running on Cloudflare Workers and Google Gemini.",
        projectLiveLink: "https://trofieapp.com",
        projectGithubLink: "https://apps.apple.com/ca/app/trofie/id6473964229",
        projectGithubLabel: "App Store",
        projectDesktopImage: trofie,
        projectMobileImage: trofiemobile,
        projectDesktopWidth: 1600,
        projectDesktopHeight: 823,
        projectMobileWidth: 800,
        projectMobileHeight: 1510,
        projectID: "trofie"
    },
    {
        id: 2,
        projectName: "Cocktail Shaker",
        projectTech: ["React", "Firebase", "HTML5", "CSS3", "API"],
        projectDescription: "A cocktail app that lets you search for specific cocktails, find drinks based on the ingredients you have and pick a random one. Styled with an 80s synthwave aesthetic, it's built in React with a Firebase backend and OAuth so users can save their favourites.",
        projectLiveLink: "https://cocktails.gourlay.me",
        projectGithubLink: "https://github.com/NicholG90/CocktailApp",
        projectDesktopImage: cocktail,
        projectMobileImage: cocktailmobile,
        projectDesktopWidth: 1600,
        projectDesktopHeight: 822,
        projectMobileWidth: 800,
        projectMobileHeight: 1510,
        projectID: "cocktail"
    },
    {
        id: 3,
        projectName: "Recipe App",
        projectTech: ["HTML5", "CSS3", "API", "Vanilla JS", "Pair Programming"],
        projectDescription: "A recipe generator built in vanilla JavaScript. Pick a preferred cuisine or diet, or search, and it returns a relevant recipe as an animated card with ingredients on the back and instructions.",
        projectLiveLink: "https://recipe-generator-nick-paridhi.netlify.app/",
        projectGithubLink: "https://github.com/recipeGeneratorNickParidhi/recipeGenerator",
        projectDesktopImage: recipe,
        projectMobileImage: recipemobile,
        projectDesktopWidth: 1600,
        projectDesktopHeight: 822,
        projectMobileWidth: 800,
        projectMobileHeight: 1510,
        projectID: "recipe"
    },
    {
        id: 4,
        projectName: "Bike Share Finder",
        projectTech: ["React", "Firebase", "HTML5", "CSS3", "API"],
        projectDescription: "A React application for finding bike share stations around the globe. Share your location to route to a selected station, and save favourite stations with Firebase.",
        projectLiveLink: "https://bikesharefinder-prod.nickgourlay.com/",
        projectGithubLink: "https://github.com/NicholG90/bikeShareFinder",
        projectDesktopImage: bikesharefinder,
        projectMobileImage: bikesharefindermobile,
        projectDesktopWidth: 1600,
        projectDesktopHeight: 822,
        projectMobileWidth: 800,
        projectMobileHeight: 1510,
        projectID: "bikesharefinder"
    },
    {
        id: 5,
        projectName: "Anonymous Voting Booth",
        projectTech: ["React", "Firebase", "HTML5", "CSS3", "Chart.js", "Group Programming"],
        projectDescription: "A React group project that lets users create polls with two to four answers and vote anonymously. Polls can be saved by the creator, with results shown in Chart.js graphs.",
        projectLiveLink: "https://voting-booth-production.netlify.app/",
        projectGithubLink: "https://github.com/VotingBooth/votingBooth",
        projectDesktopImage: votingbooth,
        projectMobileImage: votingboothmobile,
        projectDesktopWidth: 1600,
        projectDesktopHeight: 822,
        projectMobileWidth: 800,
        projectMobileHeight: 1510,
        projectID: "votingbooth"
    },
];
