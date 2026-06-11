import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-slate-100 py-12 px-6 lg:px-10 mt-20 md:pl-[calc(16rem+3rem)]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-base font-bold text-slate-400 mb-2">
              Academic Architect
            </p>
            <p className="text-xs uppercase tracking-widest text-slate-400">
              © 2024 The Academic Architect. Excellence in JAMB Preparation.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end items-center">
            {["Privacy Policy", "Terms of Service", "Contact Support"].map(
              (l) => (
                <a
                  key={l}
                  href="#"
                  className="text-xs uppercase tracking-widest text-slate-400 hover:text-[#003f87] transition-colors"
                >
                  {l}
                </a>
              ),
            )}
            <span className="text-xs uppercase tracking-widest text-[#003f87] font-bold italic">
              Success is a series of small wins.
            </span>
          </div>
        </div>
      </footer>
  )
}

export default Footer