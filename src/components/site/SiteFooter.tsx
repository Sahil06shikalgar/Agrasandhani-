import Link from "next/link";
import { footerColumns } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#0c0c10] border-t border-white/10 mt-auto">
      <div className="container-shell py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 lg:gap-8">
          <div className="col-span-2 md:col-span-3 lg:col-span-2 lg:pr-10">
            <Link href="/" className="display text-3xl tracking-[-0.02em] text-white inline-block mb-4 font-bold">
              Agrasandhani
            </Link>
            <p className="text-[17px] text-[#d4d4d8] leading-7 mb-3 max-w-sm">
              Every thought, connected.
            </p>
            <p className="text-sm leading-7 text-[#a1a1aa] max-w-sm mb-6">
              A digital workspace for reading, writing, research and connected knowledge. Built with care for professionals who think on paper.
            </p>
            <div className="space-y-2 text-sm text-muted">
              <p><span className="text-white">Agrasandhani</span> — the universal professional notebook.</p>
              <p><span className="text-white">Agrasandhani Legal</span> — the Indian legal workspace.</p>
              <p><span className="text-white">Agrasandhani API</span> — Indian court-data infrastructure. <span className="text-[#71717a]">(Planned)</span></p>
            </div>
          </div>
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[13px] font-semibold text-white mb-4">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-[#a1a1aa] hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="display text-lg text-white mb-2">From the first document to the final argument.</p>
            <p className="text-sm text-[#a1a1aa]">
              © 2026 Agrasandhani. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <Link href="/security" className="hover:text-white">Privacy &amp; confidentiality</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <Link href="/status" className="hover:text-white">Status</Link>
          </div>
        </div>
        <p className="mt-6 text-xs leading-6 text-[#71717a] max-w-4xl">
          Agrasandhani is a workspace for professional knowledge work. Product demonstrations on this site use sample data. AI-assisted outputs are intended to support professional judgment and must be reviewed before reliance. Court coverage, integrations and availability are shown only where confirmed.
        </p>
      </div>
    </footer>
  );
}
