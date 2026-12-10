import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Court tracking' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Legal workspace' title='Court tracking' description='Follow hearing dates and matter updates with transparent coverage.' status='Planned' sections={[{ title: 'Upcoming hearings', body: 'A clear view of dates and next steps for your matters.' },
      { title: 'Transparent coverage', body: 'Supported courts, sources and update frequency will be published when confirmed.' },
      { title: 'No false certainty', body: 'Tracked information should be verified against official court records.' },
      { title: 'Matter context', body: 'Hearings sit beside the documents and preparation they relate to.' }]} />);
}
