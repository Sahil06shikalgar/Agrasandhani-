import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Blog' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Company' title='Blog' description='Notes on product thinking, legal workflows and connected knowledge.' status='Placeholder' sections={[{ title: 'Product updates', body: 'Stories about what we are building and why.' },
      { title: 'Professional workflows', body: 'Practical writing about legal, research and knowledge work.' },
      { title: 'Design and craft', body: 'How we think about paper, software and calm interfaces.' },
      { title: 'Announcements', body: 'Launches and milestones will be shared here when ready.' }]} />);
}
