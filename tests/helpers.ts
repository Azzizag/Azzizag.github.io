import { projects, quests } from "../src/data/profile";

export { projects, quests };

export const pages = ["/", "/play/", ...projects.map((p) => `/work/${p.id}/`)];
