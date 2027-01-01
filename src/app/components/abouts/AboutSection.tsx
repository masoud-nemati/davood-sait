
import Link from "next/link"

import AboutHero from "./AboutHero"
import AboutJourney from "./AboutJourney"
import AboutComments from "./AboutComments"

export default function AboutSectionContainer() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 lg:px-10">

      <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 to-black">

        {/* About Introduction */}
        <AboutHero />
        <AboutJourney />

        {/* More About Me */}
        <div className="flex justify-center border-t border-white/10 px-5 py-8">
          <Link
            href="/about"
            className="rounded-full border border-yellow-500/50 px-7 py-3 text-sm font-semibold text-yellow-400 transition duration-300 hover:bg-yellow-500 hover:text-black"
          >
            Discover More About Me →
          </Link>
        </div>

        {/* Comments */}
        <div className="border-t border-white/10">
          <AboutComments />
        </div>

      </div>

    </section>
  )
}
