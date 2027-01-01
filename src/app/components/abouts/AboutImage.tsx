
import ImageComponent from "@/app/components/image/ImageComponent"

export default function AboutImage() {
  return (
    <section className="relative overflow-hidden px-5 py-20 sm:py-28">

      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-[100px]" />

      <div className="relative mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold tracking-[0.3em] text-gray-500">
            A MOMENT FROM MY LIFE
          </span>

          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Behind My Journey
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-gray-600 to-white" />
        </div>

        {/* Image Frame */}
        <div className="group relative mx-auto max-w-3xl">

          <div className="absolute -inset-3 rounded-[28px] border border-white/10 transition duration-500 group-hover:border-white/20" />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-2 shadow-2xl shadow-black/50">
            <div className="overflow-hidden rounded-xl">
              <div className="transition duration-700 group-hover:scale-[1.03]">
                <ImageComponent
                  src="/images/imagslider/aboutimg1.jpg"
                  alt="A moment from my personal journey"
                  maxWidth={900}
                  ratio="4 / 3"
                />
              </div>
            </div>
          </div>

        </div>

        <p className="mx-auto mt-8 max-w-xl text-center text-sm leading-7 text-gray-500 sm:text-base">
          Every picture tells a story. This is one small part of my journey,
          experiences, and memories.
        </p>

      </div>
    </section>
  )
}
