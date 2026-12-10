import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Court coverage' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Legal workspace' title='Court coverage' description='Transparent information about supported courts and data sources.' status='Planned' sections={[{ title: 'Coverage will be listed clearly', body: 'No court or tribunal is claimed as supported until confirmed.' },
      { title: 'Source transparency', body: 'Where tracking or data is available, the source and freshness will be shown.' },
      { title: 'India-first approach', body: 'Coverage is being planned with Indian legal workflows in mind.' },
      { title: 'Verify critical dates', body: 'Users should always confirm important dates with official records.' }]} />);
}
