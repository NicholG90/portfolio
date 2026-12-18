import trofie from "./assets/screenshots/trofie.webp";
import reeltime from "./assets/screenshots/reeltime.webp";

export const projectsData = [
    {
        id: 1,
        projectName: "Trofie",
        projectRole: "Founder & Sole Developer",
        projectTech: ["React Native", "Expo", "TypeScript", "Supabase", "Cloudflare Workers", "Gemini"],
        projectDescription: "An award-show prediction app for iOS, Android and web with leagues, chat, live scoring and season recaps. I founded and solo-built Trofie, shipping 19 releases to 1,000+ users on a Supabase/PostgreSQL backend, with an AI prediction worker running on Cloudflare Workers and Google Gemini.",
        projectImage: trofie,
        projectImageAlt: "Trofie award-show prediction app",
        projectImageWidth: 1600,
        projectImageHeight: 900,
        projectLinks: [
            { label: "Live Site", url: "https://trofieapp.com" },
            { label: "App Store", url: "https://apps.apple.com/app/trofie/id6473964229" }
        ]
    },
    {
        id: 2,
        projectName: "Reel Time",
        projectRole: "Solo Developer",
        projectTech: ["React Native TV", "Expo", "TypeScript", "Plex & Jellyfin", "Cloudflare Workers"],
        projectDescription: "A movie-night party game for Apple TV and Google TV. Pick a film from your Plex or Jellyfin library, name a time, and guess the film from the frozen frame. Players join from their phones with a QR code — no app required. No accounts, no ads and no tracking.",
        projectImage: reeltime,
        projectImageAlt: "Reel Time movie frame game",
        projectImageWidth: 1600,
        projectImageHeight: 900,
        projectLinks: [
            { label: "Website", url: "https://reeltimegame.com/" },
            { label: "App Store", url: "https://apps.apple.com/app/reel-time-movie-frame-game/id6838342548" }
        ]
    }
];
