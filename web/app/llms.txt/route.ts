import { SITE_URL } from "@/lib/constants";
import { getDirectory } from "@/lib/data/directory";

export const dynamic = "force-dynamic";

/** Plain-text summary for AI assistants and answer engines (see llmstxt.org). */
export async function GET() {
  let branchLines = "";
  let count = 0;
  try {
    const dir = await getDirectory();
    count = dir.reduce((n, c) => n + c.branches.length, 0);
    branchLines = dir
      .filter((c) => c.branches.length)
      .map((c) => `- ${c.en}: ${c.branches.map((b) => b.name.en).join("; ")}`)
      .join("\n");
  } catch { /* the summary still works without the list */ }
  const u = (p: string) => `${SITE_URL}/en${p}`;
  const body = `# Rashtrapita Jyotiba Phule Abhyasika (RJPA)

> RJPA is a free study culture movement started on 6 May 2012 in Amravati, Maharashtra, India. It runs free study centres (abhyasikas) where students prepare for competitive exams at no cost. Motto: "Vihar tithe Abhyasika" (an abhyasika in every vihara). The site is available in Marathi (/mr) and English (/en).

## Key facts
- Cost to students: free.
- Active abhyasikas listed on the site: ${count || "see the branches page"}, mostly in Maharashtra.
- Study culture: 8 to 12 hours of study a day; facility generally open 24 hours; female students generally 6 am to 8 pm; a test series every Friday. Timings can differ by branch.
- Started by socially minded people in Amravati; inspired by Mahatma Jyotiba Phule, Rajarshi Shahu Maharaj and Dr. Babasaheb Ambedkar.

## Main pages
- [Home](${u("")}): overview, counters and success stories
- [About RJPA](${u("/about")}): story, vision, facilities and frequently asked questions
- [Our Movement](${u("/movement")}): the idea "Vihar tithe Abhyasika" and its timeline
- [Our Branches](${u("/branches")}): every abhyasika with its coordinators
- [Success Stories](${u("/stories")}): students who cleared competitive exams
- [Study Resources](${u("/resources")}): notes and links for exam preparation
- [Events and Gallery](${u("/events")}): events and photos
- [Join RJPA](${u("/join")}): volunteer, mentor, or start a new abhyasika
- [Donate](${u("/donate")}) and [Donors](${u("/donors")})
- [Contact](${u("/contact")})
- [Marathi site](${SITE_URL}/mr)
- [Sitemap](${SITE_URL}/sitemap.xml)

## Abhyasikas by city
${branchLines}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
