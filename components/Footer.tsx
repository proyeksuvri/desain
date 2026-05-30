import Link from 'next/link'

const PRODUCT_LINKS = [
  { label: 'Branded AI Claude Course', href: '#' },
  { label: 'Branded AI Editing Course', href: '#' },
  { label: 'Branded AI Guide', href: '#' },
  { label: 'Prompt Packs', href: '#' },
]

const COMPANY_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Collaborations', href: '#collaborations' },
  { label: 'Careers — We\'re Hiring', href: '#careers' },
]

const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'YouTube', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-[#221F1F] text-[#efeeec]">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <p className="label-sm text-[#efeeec] mb-4">Mobile Editing Club</p>
            <p className="body-md text-[#8b8686] max-w-xs">
              Premium AI content creation education for brands who take their visuals seriously.
            </p>
          </div>

          {/* Products */}
          <div>
            <p className="label-sm text-[#7f7575] mb-6">Products</p>
            <ul className="flex flex-col gap-3">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="body-md text-[#ccc5c4] hover:text-[#efeeec] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="label-sm text-[#7f7575] mb-6">Company</p>
            <ul className="flex flex-col gap-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="body-md text-[#ccc5c4] hover:text-[#efeeec] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="label-sm text-[#7f7575] mb-6">Follow</p>
            <ul className="flex flex-col gap-3">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="body-md text-[#ccc5c4] hover:text-[#efeeec] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    {link.label}
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#4a4646] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="label-sm text-[#7f7575]">© 2026 Mobile Editing Club. All rights reserved.</p>
          <Link
            href="#"
            className="label-sm text-[#7f7575] hover:text-[#ccc5c4] transition-colors duration-200"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
