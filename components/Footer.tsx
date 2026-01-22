export function Footer() {
  return (
    <footer className="py-32 px-6 text-brand-gray border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-4">
          <div className="w-3 h-3 bg-brand-yellow rounded-full" />
          <span className="text-6xl md:text-9xl font-black tracking-tighter text-white uppercase opacity-10 select-none">
            ZULKEFL
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 w-full gap-8 pt-12 border-t border-white/5 text-center md:text-left">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-yellow mb-4 block">
              Email
            </span>
            <a
              href="mailto:zulkefl07@gmail.com"
              className="text-lg font-bold text-white hover:text-brand-yellow transition-colors"
            >
              ZULKEFL07@GMAIL.COM
            </a>
          </div>
          <div className="text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-yellow mb-4 block">
              Phone
            </span>
            <a
              href="tel:+923319856454"
              className="text-lg font-bold text-white hover:text-brand-yellow transition-colors"
            >
              +92 3319856454
            </a>
          </div>
          <div className="text-right flex flex-col items-center md:items-end">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-yellow mb-4 block">
              Socials
            </span>
            <div className="flex gap-6">
              {["LinkedIn", "GitHub", "Twitter"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-sm font-bold text-white hover:text-brand-yellow transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40 mt-12">
          © 2026 Zulkefl Portfolio. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
