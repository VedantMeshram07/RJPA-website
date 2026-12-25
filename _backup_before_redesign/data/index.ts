import "server-only";


import type { Branch, ContentBlock, Donor, EventItem, Facility, GalleryItem, ImpactFigure, Need, Notice, Resource, SiteSettings, SuccessStory, TeamMember, TimelineItem } from "./types";

// Single data layer. Pages never import seed data directly. To switch to
// Supabase, re-implement these functions with the same signatures.



export { getSiteSettings } from "./sqlite-access";

export { getContentBlock } from "./sqlite-access";

export { getImpactFigures } from "./sqlite-access";

export { getFacilities } from "./sqlite-access";

export { getTimeline } from "./sqlite-access";

export { getTeamMembers } from "./sqlite-access";

export { getBranches } from "./sqlite-access";

export { getBranchBySlug } from "./sqlite-access";

// Stories require consent; minors additionally need guardian consent (modelled by the admin).
export { getStories } from "./sqlite-access";

export { getStoryBySlug } from "./sqlite-access";

export { getStoriesByBranch } from "./sqlite-access";

export { getNotices } from "./sqlite-access";

export { getEvents } from "./sqlite-access";

export { getEventBySlug } from "./sqlite-access";

export { getGalleryItems } from "./sqlite-access";

export { getResources } from "./sqlite-access";

export { getNeeds } from "./sqlite-access";

export { getDonors } from "./sqlite-access";

