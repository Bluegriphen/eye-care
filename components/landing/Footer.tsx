import Link from "next/link";
import { Eye } from "../icons/Eye";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Portal Login", href: "/login" },
];

export const Footer = () => {
  return (
    <footer className="bg-on-surface text-surface-container-high w-full">
      <div className="clinical-workspace">
        <div className="grid gap-gutter-xl py-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-gutter-sm">
              <span className="flex size-8 items-center justify-center rounded-sm bg-primary text-white">
                {/* <Eye className="size-4" aria-hidden /> */}
                <Eye />
              </span>
              <p className="type-title-lg text-on-primary">Drishti Eye Care</p>
            </div>
            <p className="type-body-md mt-gutter-md max-w-xs">
              Providing clinical ophthalmology care with clarity, precision, and
              digital convenience.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="type-label-md uppercase text-on-primary">
              Quick Links
            </h2>
            <ul className="type-body-md mt-gutter-md space-y-gutter-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-on-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="type-label-md uppercase text-on-primary">
              Contact Us
            </h2>
            <address className="type-body-md mt-gutter-md space-y-gutter-sm not-italic">
              <p>14 Hill Road, Bandra West, Mumbai 400050</p>
              <p>
                <a href="tel:+912226408190" className="type-mono-md">
                  +91 22 2640 8190
                </a>
              </p>
              <p>
                <a href="mailto:care@drishtieye.in">care@drishtieye.in</a>
              </p>
              <p className="type-label-md">Mon–Sat: 09:00 AM – 07:00 PM</p>
            </address>
          </div>

          {/* Newsletter */}
          <div>
            <h2 className="type-label-md uppercase text-on-primary">
              Eye Health Updates
            </h2>
            <p className="type-body-md mt-gutter-md">
              Seasonal vision care tips and clinic announcements.
            </p>
            <form className="mt-gutter-sm flex flex-col gap-gutter-sm">
              <input
                type="email"
                required
                aria-label="Email address"
                placeholder="Your email address"
                className="type-body-md rounded-sm border border-outline bg-transparent px-gutter-md py-gutter-sm text-on-primary"
              />
              <button
                type="submit"
                className="type-label-lg motion-state rounded-sm bg-primary py-gutter-sm text-on-primary hover:opacity-90"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-outline">
        <div className="clinical-workspace type-label-md flex flex-col justify-between gap-gutter-sm sm:flex-row">
          <p>© 2026 Drishti Eye Care. All rights reserved.</p>
          <div className="flex gap-gutter-lg">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
