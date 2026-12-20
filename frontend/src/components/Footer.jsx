import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Job Orbit
            </h2>
            <p className="text-sm text-slate-500">
              © 2026 Job Orbit. All rights reserved.
            </p>
          </div>

          <div className="flex gap-4 text-sm font-medium text-slate-600">
            <a
              href="https://facebook.com"
              className="transition-colors hover:text-indigo-600"
            >
              Facebook
            </a>
            <a
              href="https://twitter.com"
              className="transition-colors hover:text-indigo-600"
            >
              Twitter
            </a>
            <a
              href="https://linkedin.com"
              className="transition-colors hover:text-indigo-600"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
