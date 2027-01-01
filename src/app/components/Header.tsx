
'use client'

import Link from "next/link"
import Image from "next/image"
import React, { useState, useEffect } from "react"

import { Input } from "@/app/components/ui/input/input"
import { NavLink } from "./nav-link"
import { navItems } from "@/data/navItem.data"
import { IconBar } from "@/app/components/ui/icons/icons"
import { HeaderMobile } from "./header-mobile/header-mobile"

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [scrolled, setScrolled] = useState(false)

  const toggleMenu = () => setIsOpen(prev => !prev)
  const closeMenu = () => setIsOpen(false)

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu()
    }

    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [])

  const filteredItems = navItems.filter(item =>
    item.label.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <header
        className={`
          sticky top-0 z-50
          border-b border-white/[0.08]
          bg-[#080808]/85
          backdrop-blur-2xl
          transition-all duration-300
          ${scrolled
            ? "h-14 shadow-lg shadow-black/30"
            : "h-20 shadow-sm shadow-black/10"
          }
        `}
      >
        <div
          className={`
            mx-auto flex h-full w-full max-w-[1600px]
            items-center justify-between px-4 sm:px-6 lg:px-8
            transition-all duration-300
          `}
        >

          {/* Logo & Search */}
          <div className="flex min-w-0 items-center gap-5">

            <Link
              href="/home"
              aria-label="Masoud Nemati Home"
              className="group flex shrink-0 items-center transition duration-300 hover:opacity-80"
            >
              <Image
                src="/logos/masoudnemati.png"
                alt="Masoud Nemati"
                width={120}
                height={55}
                priority
                className={`
                  w-auto object-contain transition-all duration-300
                  group-hover:scale-105
                  ${scrolled ? "h-9" : "h-12 sm:h-14"}
                `}
              />
            </Link>

            {/* Desktop Search */}
            <div className="hidden w-[230px] lg:block xl:w-[270px]">
              <Input
                variant="primary"
                compsize="md"
                placeholder="Search..."
                value={search}
                onChange={handleSearchChange}
                className="border-white/10 bg-white/[0.04] text-white placeholder:text-gray-500 focus-within:border-white/30"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 xl:gap-8 lg:flex"
          >
            {filteredItems.map(item => (
              <NavLink
                key={item.href}
                href={item.href}
                className="
                  relative text-sm font-medium text-gray-400
                  transition-colors duration-300
                  hover:text-white
                "
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="
              flex h-11 w-11 items-center justify-center
              rounded-xl border border-white/10
              bg-white/[0.04] text-white
              transition-all duration-300
              hover:border-white/25 hover:bg-white/10
              lg:hidden
            "
          >
            <IconBar strokeWidth={2} />
          </button>

        </div>
      </header>

      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close navigation menu"
        tabIndex={isOpen ? 0 : -1}
        onClick={closeMenu}
        className={`
          fixed inset-0 z-40 bg-black/70 backdrop-blur-sm
          transition-opacity duration-300
          ${isOpen ? "visible opacity-100" : "invisible opacity-0"}
        `}
      />

      {/* Mobile Drawer */}
      <aside
        id="mobile-navigation"
        aria-hidden={!isOpen}
        className={`
          fixed right-0 top-0 z-50
          h-dvh w-[300px] max-w-[85vw]
          border-l border-white/10
          bg-[#090909]/95 backdrop-blur-2xl
          shadow-2xl shadow-black/50
          transition-transform duration-300 ease-out
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <HeaderMobile onClose={closeMenu} />
      </aside>
    </>
  )
}
