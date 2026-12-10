import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Notebooks' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Product' title='Notebooks' description='A paper-like notebook for notes that stay connected to your reading and work.' status='Planned' sections={[{ title: 'Writing that feels natural', body: 'A calm writing surface with paper tones and readable typography, designed for long-form thinking.' },
      { title: 'Notes with context', body: 'Keep notes beside the source document so ideas never lose where they came from.' },
      { title: 'Organised by work', body: 'Use notebooks for matters, subjects, projects or personal knowledge.' },
      { title: 'Connected over time', body: 'Link notes to documents, issues and other notes as your knowledge grows.' }]} />);
}
