import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'PDF workspace' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Product' title='PDF workspace' description='Read, annotate and work across documents in one focused place.' status='Planned' sections={[{ title: 'Multi-document reading', body: 'Open related PDFs together and move between them without losing your place.' },
      { title: 'Highlights and annotations', body: 'Mark important passages and add notes that remain tied to the source.' },
      { title: 'Side-by-side thinking', body: 'Keep the record beside your notes, chronology or argument.' },
      { title: 'Built for deep work', body: 'A calm interface that reduces switching and keeps attention on the document.' }]} />);
}
