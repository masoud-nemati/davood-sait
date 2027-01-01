
"use client"

import { useState } from "react"
import Link from "next/link"
import { navItems } from "@/data/navItem.data"

import {
  addDoc,
  collection,
  getFirestore,
  serverTimestamp,
} from "firebase/firestore"

import { app } from "@/lib/firebase"

import {
  IconFacebookGray,
  IconInstagramGray,
  IconLinkedinGray,
  IconWhatsapp,
  IconTelegram,
  IconGithub,
  IconEmail,
} from "@/app/components/ui/icons/icons"

const db = getFirestore(app)

const socialLinks = [
  { href: "https://facebook.com", icon: IconFacebookGray, label: "Facebook" },
  {
    href: "https://instagram.com/masuodnemati1981",
    icon: IconInstagramGray,
    label: "Instagram",
  },
  {
    href: "https://linkedin.com/in/masoud-nemati",
    icon: IconLinkedinGray,
    label: "LinkedIn",
  },
  { href: "https://t.me/Mas_nema", icon: IconTelegram, label: "Telegram" },
  { href: "https://github.com/masoud-nemati", icon: IconGithub, label: "GitHub" },
]

export default function Footer() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<"success" | "error" | "">("")

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!email.trim()) return

    setLoading(true)
    setStatus("")

    try {
      await addDoc(collection(db, "subscribers"), {
        email: email.trim().toLowerCase(),
        createdAt: serverTimestamp(),
      })

      setEmail("")
      setStatus("success")
    } catch (error) {
      console.error("Newsletter subscription error:", error)
      setStatus("error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080808] text-white">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-white/[0.035] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-20">

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-lg font-bold text-white">
              Contact
            </h3>

            <ul className="space-y-5 text-sm text-gray-400">

              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                  📍
                </span>
                Türkiye
              </li>

              <li>
                <a
                  href="https://wa.me/905313845662"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl p-1 transition hover:text-white"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition group-hover:bg-green-500/10">
                    <IconWhatsapp width="19" height="19" />
                  </span>
                  WhatsApp
                </a>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                  <IconEmail width="19" height="19" />
                </span>
                <a
                  href="mailto:masuodn8@gmail.com"
                  className="break-all transition hover:text-white"
                >
                  masuodn8@gmail.com
                </a>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                  🕒
                </span>
                8:00 - 17:00
              </li>
            </ul>

            {/* Social Media */}
            <div className="mt-7 flex flex-wrap gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/10"
                >
                  <Icon width="18" height="18" />
                </a>
              ))}
            </div>
          </div>

          {/* Pages */}
          <div>
            <h3 className="mb-7 text-lg font-bold text-white">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 transition hover:text-white"
                  >
                    <span className="text-gray-600 transition group-hover:text-white">
                      →
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-7 text-lg font-bold text-white">
              About Me
            </h3>

            <h4 className="mb-3 text-xl font-bold text-gray-200">
              Masoud Nemati
            </h4>

            <p className="text-sm leading-7 text-gray-400">
              Software Developer, Programming Enthusiast, and Christian
              Theology Student.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["Faith", "Technology", "Learning", "Purpose"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-gray-400"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-7 text-lg font-bold text-white">
              Stay Connected
            </h3>

            <p className="mb-5 text-sm leading-7 text-gray-400">
              Subscribe with your email to stay connected and receive updates.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-3">

              <input
                type="email"
                required
                maxLength={254}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setStatus("")
                }}
                placeholder="Enter your email"
                disabled={loading}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-white/40 disabled:opacity-50"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-black transition hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Subscribe →"}
              </button>

              {status === "success" && (
                <p role="status" className="text-sm text-green-400">
                  ✓ Thank you! Your email has been saved.
                </p>
              )}

              {status === "error" && (
                <p role="alert" className="text-sm text-red-400">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-white/10 pt-7">

          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} Masoud Nemati. All rights reserved.
            </p>

            <p className="text-xs text-gray-600">
              Built with passion and purpose.
            </p>

          </div>

        </div>

      </div>
    </footer>
  )
}
