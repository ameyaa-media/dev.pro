import { Facebook, Instagram, Youtube } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-secondary dark:bg-secondary/20 text-neutral-100 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-black font-heading text-primary mb-4">
              DEV.Pro
            </h3>
            <p className="mb-6 leading-relaxed max-w-md">
              Join our developers programs and achieve your goals with expert
              training and personalized courses.
            </p>

            <div className="flex space-x-4">
              <Link
                href="/"
                className="w-10 h-10 bg-secondary/40 rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="/"
                className="w-10 h-10 bg-secondary/40 rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-300"
              >
                <Youtube className="w-5 h-5" />
              </Link>
              <Link
                href="/"
                className="w-10 h-10 bg-secondary/40 rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h4 className="text-lg font-bold font-heading mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "Home", href: "#" },
                { name: "About", href: "#why-choose-us" },
                { name: "Programs", href: "#programs" },
                { name: "Pricing", href: "#pricing" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-primary transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold font-heading mb-4">
              Contact Info
            </h4>
            <div className="space-y-3">
              <p>
                <strong>Phone:</strong>
                <br />
                (+91) 12345 45678
                <br />
                (+91) 12345 45678
              </p>

              <p>
                <strong>Email:</strong>
                <br />
                info@devpro.com
                <br />
                courses@devpro.com
              </p>

              <p>
                <strong>Location:</strong>
                <br />
                123 Dev Ave
                <br />
                Healthy City, HC 12345
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary/40 pt-20 text-center text-neutral-400">
          <p>© 2025 DEV.Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
