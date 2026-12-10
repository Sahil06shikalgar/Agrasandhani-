import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Roadmap' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Product' title='Roadmap' description='What we are building next, shared with care.' status='Placeholder' sections={[{ title: 'In progress', body: 'Work actively being built will be listed here.' },
      { title: 'Planned', body: 'Features under consideration or planned for future releases.' },
      { title: 'Shipped', body: 'Completed work will move to the changelog.' },
      { title: 'Subject to change', body: 'Roadmap items are intentions, not commitments or delivery promises.' }]} />);
}
