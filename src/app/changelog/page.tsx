import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Changelog' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Product' title='Changelog' description='Product updates and improvements.' status='Placeholder' sections={[{ title: 'Release notes', body: 'A record of shipped changes will appear here.' },
      { title: 'Clear labels', body: 'Features will be marked as available, beta or planned.' },
      { title: 'Quality and fixes', body: 'Improvements to performance, accessibility and reliability.' },
      { title: 'Subscribe for updates', body: 'Update notifications will be offered when available.' }]} />);
}
