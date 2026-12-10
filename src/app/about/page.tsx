import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'About Agrasandhani' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Company' title='About Agrasandhani' description='A digital workspace for people who think deeply and work carefully.' status='Placeholder' sections={[{ title: 'Why Agrasandhani', body: 'We believe professional software can feel as natural as paper and as powerful as connected knowledge.' },
      { title: 'Agrasandhani', body: 'The universal professional notebook for reading, writing, research and organisation.' },
      { title: 'Agrasandhani Legal', body: 'A dedicated workspace for Indian legal work, from record to argument.' },
      { title: 'Agrasandhani API', body: 'Planned court-data infrastructure to support reliable legal workflows.' }]} />);
}
