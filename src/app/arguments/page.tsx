import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Argument builder' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Legal workspace' title='Argument builder' description='Build structured arguments from facts, record and relief sought.' status='Planned' sections={[{ title: 'Issue-led structure', body: 'Start with the issue and connect supporting facts and references.' },
      { title: 'Record-backed', body: 'Every point can be tied back to the document or exhibit it relies on.' },
      { title: 'From notes to submissions', body: 'Turn preparation into a clear argument outline.' },
      { title: 'Reviewable', body: 'Arguments are professional work product and should be reviewed before use.' }]} />);
}
