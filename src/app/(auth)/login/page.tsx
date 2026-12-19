
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);

  const handleVisit = () => {
    if (!leaving) {
      setLeaving(true);
    }
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#050505] text-white">

      {/* Blurred Background */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: leaving ? 1.2 : 1.08 }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      >
        <Image
          src="/myimg1.jpeg"
          alt="Masoud Nemati background"
          fill
          priority
          sizes="100vw"
          className="object-cover blur-2xl opacity-40"
        />
      </motion.div>

      {/* Dark Cinematic Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-black/45 to-black/90" />

      {/* Golden Light */}
      <div className="absolute z-10 inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-yellow-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Main Portrait */}
      <motion.div
        className="absolute inset-0 z-20"
        initial={{ opacity: 0.7, scale: 1.03 }}
        animate={{
          opacity: leaving ? 0 : 1,
          scale: leaving ? 1.12 : 1.03,
        }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      >
        <Image
          src="/myimg1.jpeg"
          alt="Masoud Nemati"
          fill
          priority
          sizes="100vw"
          className="object-contain object-center brightness-90"
        />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-30 min-h-screen flex flex-col items-center justify-center px-5 text-center">

        {/* Small Brand Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: leaving ? 0 : 1,
            y: leaving ? -20 : 0,
          }}
          transition={{ duration: 0.8 }}
          className="mb-7"
        >
          <span className="text-xs tracking-[0.45em] uppercase text-yellow-500/90">
            Personal Portfolio
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{
            opacity: leaving ? 0 : 1,
            y: leaving ? -30 : 0,
          }}
          transition={{ duration: 1, delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold
tracking-wide text-transparent bg-clip-text
bg-gradient-to-r from-yellow-200 via-yellow-400 to-amber-500
drop-shadow-[0_2px_25px_rgba(234,179,8,0.35)]"
        >
          Masoud Nemati
        </motion.h1>

        {/* Golden Divider */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{
            width: leaving ? 0 : 100,
            opacity: leaving ? 0 : 1,
          }}
          transition={{ duration: 1, delay: 0.5 }}
          className="h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent mt-6 mb-5"
        />

        {/* Profession */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: leaving ? 0 : 1,
            y: leaving ? -20 : 0,
          }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="text-sm sm:text-base md:text-lg
          tracking-[0.25em] text-gray-200 uppercase"
        >
          Developer <span className="text-yellow-500">|</span>{" "}
          Designer <span className="text-yellow-500">|</span>{" "}
          Creator
        </motion.p>

        {/* Visit Button */}
        <motion.button
          initial={{ opacity: 0, y: 25 }}
          animate={{
            opacity: leaving ? 0 : 1,
            y: leaving ? 20 : 0,
          }}
          transition={{ duration: 0.8, delay: 0.85 }}
          whileHover={{
            scale: 1.06,
            boxShadow: "0 0 30px rgba(234,179,8,0.35)",
          }}
          whileTap={{ scale: 0.96 }}
          disabled={leaving}
          onClick={handleVisit}
          className="group relative mt-12 px-12 py-4 min-w-[220px]
          overflow-hidden rounded-full border border-yellow-500/70
          bg-gradient-to-r from-yellow-600 via-yellow-400 to-amber-500
          text-black font-bold tracking-widest uppercase
          shadow-[0_0_20px_rgba(234,179,8,0.15)]
          transition-all duration-300 disabled:opacity-70"
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            Visit
            <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </span>
        </motion.button>

        {/* Bottom Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: leaving ? 0 : 0.7 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 text-[10px] tracking-[0.4em] text-gray-400 uppercase"
        >
          Welcome to my world
        </motion.div>

      </div>

      {/* Cinematic Exit Transition */}
      <AnimatePresence>
        {leaving && (
          <motion.div
            key="cinematic-transition"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            onAnimationComplete={() => {
              router.push("/home");
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-3xl md:text-5xl font-bold text-yellow-400">
                Masoud Nemati
              </h1>

              <div className="w-20 h-[2px] bg-yellow-500 mx-auto mt-6" />

              <p className="mt-5 text-xs tracking-[0.5em] text-gray-400">
                WELCOME
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
