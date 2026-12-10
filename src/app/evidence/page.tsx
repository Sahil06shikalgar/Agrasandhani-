import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Evidence management' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Legal workspace' title='Evidence management' description='Organise annexures, exhibits and record material with clarity.' status='Planned' sections={[{ title: 'Evidence register', body: 'Keep exhibits and annexures structured and easy to reference.' },
      { title: 'Linked to the record', body: 'Attach notes and issues to the source document or page.' },
      { title: 'Ready for review', body: 'A clean trail from evidence to fact to argument.' },
      { title: 'Matter-scoped', body: 'Evidence stays organised within the relevant case.' }]} />);
}
