import { getBranches, getStories, getEvents, getFacilities, getResources, getTeamMembers, getTimeline, getImpactFigures, getGalleryItems, getNeeds, getDonors, getSiteSettings, getContentBlock } from "@/lib/data/sqlite-access";

async function test() {
  console.log('Testing data access functions...');
  
  const branches = await getBranches();
  console.log('Branches:', branches.length);
  
  const stories = await getStories();
  console.log('Stories:', stories.length);
  
  const events = await getEvents();
  console.log('Events:', events.length);
  
  const facilities = await getFacilities();
  console.log('Facilities:', facilities.length);
  
  const resources = await getResources();
  console.log('Resources:', resources.length);
  
  const team = await getTeamMembers();
  console.log('Team:', team.length);
  
  const timeline = await getTimeline();
  console.log('Timeline:', timeline.length);
  
  const impact = await getImpactFigures();
  console.log('Impact:', impact.length);
  
  const gallery = await getGalleryItems();
  console.log('Gallery:', gallery.length);
  
  const needs = await getNeeds();
  console.log('Needs:', needs.length);
  
  const donors = await getDonors();
  console.log('Donors:', donors.length);
  
  const settings = await getSiteSettings();
  console.log('Settings:', settings ? 'OK' : 'EMPTY');
  
  const block = await getContentBlock('about.story');
  console.log('Content block:', block ? 'OK' : 'EMPTY');
}

test().catch(console.error);