import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Knowledge graph' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Product' title='Knowledge graph' description='See how your documents, notes, facts and ideas connect.' status='Planned' sections={[{ title: 'Connections you can see', body: 'Visual links between documents, notes, issues and facts make context easier to follow.' },
      { title: 'Navigate by meaning', body: 'Move through your work by relationship, not just folder structure.' },
      { title: 'Built from your work', body: 'The graph reflects the material and links you create in your workspace.' },
      { title: 'Useful across professions', body: 'From legal issues to research concepts, connected knowledge supports better thinking.' }]} />);
}
