import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'System status' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Product' title='System status' description='Service availability and operational updates.' status='Placeholder' sections={[{ title: 'Current status', body: 'Live service status will be reported here when the product is operational.' },
      { title: 'Incidents', body: 'Any incidents or maintenance windows will be documented clearly.' },
      { title: 'Uptime history', body: 'Historical availability will be published for transparency.' },
      { title: 'Subscriptions', body: 'Status notifications will be available when the service launches.' }]} />);
}
