import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'AI assistant' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Product' title='AI assistant' description='Ask questions across your workspace with answers that point back to sources.' status='Beta' sections={[{ title: 'Source-linked answers', body: 'Responses should show where information came from so you can verify it.' },
      { title: 'Workspace-aware help', body: 'AI assistance is designed to work with your documents, notes and matters.' },
      { title: 'Professional review required', body: 'AI outputs are assistive and must be reviewed before reliance, especially in legal or clinical contexts.' },
      { title: 'Clear availability', body: 'AI features will be labelled by plan and status. No capability is presented as available unless confirmed.' }]} />);
}
