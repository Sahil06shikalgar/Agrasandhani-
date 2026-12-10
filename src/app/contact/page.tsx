import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Contact' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Company' title='Contact' description='Talk to the Agrasandhani team.' status='Placeholder' sections={[{ title: 'General enquiries', body: 'Questions about the product, plans or availability.' },
      { title: 'Chambers and teams', body: 'Discuss team setup, onboarding and requirements.' },
      { title: 'Security reviews', body: 'Request confirmed security and data-handling information.' },
      { title: 'Partnerships', body: 'Integrations and institutional collaborations.' }]} />);
}
