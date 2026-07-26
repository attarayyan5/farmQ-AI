import {
  Leaf,
  Mail,
  Globe,
  ExternalLink,
  Heart,
  Copyright,
} from "lucide-react";
import { Link } from "react-router-dom";

const QUICK_LINKS = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "My Farm", path: "/myFarm" },
  { label: "Profile", path: "/profile" },
];

const CONTACT = {
  email: "support@smartfarm.ai",
  location: "Maharashtra, India",
};

const VERSION = "v1.0.0";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-emerald-100 bg-gradient-to-b from-white via-emerald-50/40 to-emerald-100/30">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}

          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-lg">
                <Leaf size={28} />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  SmartFarm AI
                </h2>

                <p className="text-sm font-medium text-emerald-600">
                  AI Powered Agriculture
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              SmartFarm AI helps farmers manage farms digitally using Artificial
              Intelligence, Machine Learning, Weather Intelligence and Smart
              Analytics.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="mb-5 text-lg font-semibold text-gray-900">
              Quick Links
            </h3>

            <div className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  className="block text-sm text-gray-600 transition-all duration-300 hover:translate-x-1 hover:text-emerald-600"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}

          <div>
            <h3 className="mb-5 text-lg font-semibold text-gray-900">
              Contact
            </h3>

            <div className="space-y-4 text-sm text-gray-600">
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-emerald-600" />
                <span>{CONTACT.email}</span>
              </div>

              <div className="flex items-center gap-3">
                <Globe size={16} className="text-emerald-600" />
                <span>{CONTACT.location}</span>
              </div>
            </div>
          </div>

          {/* Project */}

          <div>
            <h3 className="mb-5 text-lg font-semibold text-gray-900">
              Project
            </h3>

            <div className="space-y-4">
              <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
                <p className="text-xs uppercase tracking-wider text-emerald-600">
                  Version
                </p>

                <p className="mt-1 font-semibold text-gray-900">{VERSION}</p>
              </div>

              <a
                href="https://github.com/attarayyan5/farmQ-AI"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-100 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:text-emerald-600 hover:shadow-md"
              >
                <ExternalLink size={16} />
                GitHub Repository
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-emerald-100 pt-6 text-sm text-gray-500 md:flex-row">
          <div className="flex items-center gap-2">
            <Copyright size={15} />

            <span>
              {new Date().getFullYear()} SmartFarm AI. All Rights Reserved.
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span>Made with</span>

            <Heart size={16} className="fill-red-500 text-red-500" />

            <span>for Farmers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
