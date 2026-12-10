import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Downloads' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Product' title='Downloads' description='Get Agrasandhani on the platforms you use.' status='Planned' sections={[{ title: 'Web', body: 'Browser-based access planned for modern desktop and mobile browsers.' },
      { title: 'Desktop', body: 'Windows and macOS applications planned; requirements to be confirmed.' },
      { title: 'Mobile', body: 'Mobile access planned for on-the-go reading and review.' },
      { title: 'Release notes', body: 'Versions and system requirements will be published when available.' }]} />);
}
