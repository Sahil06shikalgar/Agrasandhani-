import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Help & support' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Resources' title='Help & support' description='Guidance for getting started and using Agrasandhani.' status='Placeholder' sections={[{ title: 'Getting started', body: 'Step-by-step guides for setting up your workspace.' },
      { title: 'Product guides', body: 'Help for notebooks, documents, matters and connections.' },
      { title: 'Account and billing', body: 'Plan and account support details will be published when available.' },
      { title: 'Contact support', body: 'Reach us for help with access, setup or questions.' }]} />);
}
