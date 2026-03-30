"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useI18n } from "@/lib/i18n/context"
import {
  Bot,
  MessageSquare,
  ShoppingCart,
  Cloud,
  Search,
  Calendar,
  GitBranch,
  Sparkles,
  Zap,
  Shield,
  CheckCircle,
  X,
  Star,
  Users,
  Clock,
  Download,
  Database,
  FileText,
  RefreshCw,
  ArrowRight,
  Menu,
  Mail,
  MapPin,
  Lock,
  Globe,
  CreditCard,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// ============ CONSTANTS ============

const STRIPE_URL = "https://buy.stripe.com/cNi4gzdSq7Zkflo2QX1B607"

// ============ HELPERS ============

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}

// ============ MAIN PAGE ============

export default function Home() {
  const { t, language, setLanguage } = useI18n()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeModal, setActiveModal] = useState<"terms" | "privacy" | "refund" | null>(null)

  // Lock body scroll when any modal is open
  useEffect(() => {
    if (activeModal) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [activeModal])

  // ---- Data derived from translations ----
  const allTags = (t("library.tags") as unknown as string[])
  const ecosystemCategories: { title: string; icon: LucideIcon; gradient: string; tags: string[] }[] = [
    { title: t("library.categories.ai"), icon: Bot, gradient: "from-emerald-500 to-emerald-400", tags: allTags.slice(0, 5) },
    { title: t("library.categories.comms"), icon: MessageSquare, gradient: "from-purple-500 to-pink-400", tags: allTags.slice(5, 10) },
    { title: t("library.categories.crm"), icon: ShoppingCart, gradient: "from-green-500 to-emerald-400", tags: allTags.slice(10, 15) },
    { title: t("library.categories.cloud"), icon: Cloud, gradient: "from-orange-500 to-amber-400", tags: allTags.slice(15, 20) },
    { title: t("library.categories.productivity"), icon: FileText, gradient: "from-rose-500 to-red-400", tags: allTags.slice(20, 25) },
  ]

  const useCaseData: { title: string; desc: string; icon: LucideIcon; tags: string[]; gradient: string }[] = [
    { title: t("library.useCases.researcher.title"), desc: t("library.useCases.researcher.desc"), icon: Search, tags: ["Telegram", "OpenAI", "Google", "Notion"], gradient: "from-emerald-600 to-emerald-500" },
    { title: t("library.useCases.sales.title"), desc: t("library.useCases.sales.desc"), icon: Sparkles, tags: ["Shopify", "HubSpot", "CRM"], gradient: "from-green-600 to-emerald-500" },
    { title: t("library.useCases.assistant.title"), desc: t("library.useCases.assistant.desc"), icon: Calendar, tags: ["Calendly", "Notion", "Automation"], gradient: "from-purple-600 to-pink-500" },
    { title: t("library.useCases.devops.title"), desc: t("library.useCases.devops.desc"), icon: GitBranch, tags: ["GitHub", "Slack", "DevOps"], gradient: "from-orange-600 to-amber-500" },
  ]

  // ---- Nav links ----
  const navLinks = [
    { label: t("header.library"), target: "library" },
    { label: t("header.enterprise"), target: "enterprise" },
    { label: t("header.academy"), target: "academy" },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-[#060B18] text-white overflow-x-hidden">

      {/* ==================== HEADER ==================== */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#060B18]/80 backdrop-blur-xl border-b border-white/5">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo + Brand */}
          <div className="flex items-center gap-2">
            <Image src="/logo.jpg" alt="NexTrustX" width={32} height={32} className="rounded-full" />
            <span className="text-lg font-bold tracking-tight">NexTrustX</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => scrollToSection(link.target)}
                className="text-sm text-slate-300 hover:text-emerald-400 transition-colors min-h-[44px] flex items-center"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="text-slate-300 hover:text-white hover:bg-white/5"
              onClick={() => setLanguage(language === "en" ? "pt" : "en")}
            >
              <Globe className="mr-1.5 h-4 w-4" />
              {t("header.langLabel")}
            </Button>
            <Button
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-all duration-200"
              style={{ boxShadow: "0 0 15px rgba(16, 185, 129, 0.3)" }}
              onClick={() => scrollToSection("library")}
            >
              {t("header.buyNow")}
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#060B18]/95 backdrop-blur-xl border-b border-white/5 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-2">
                {navLinks.map((link) => (
                  <button
                    key={link.target}
                    onClick={() => {
                      scrollToSection(link.target)
                      setMobileMenuOpen(false)
                    }}
                    className="block w-full text-left text-sm text-slate-300 hover:text-emerald-400 transition-colors py-2 min-h-[44px]"
                  >
                    {link.label}
                  </button>
                ))}
                <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex-1 text-slate-300 hover:text-white hover:bg-white/5"
                    onClick={() => {
                      setLanguage(language === "en" ? "pt" : "en")
                      setMobileMenuOpen(false)
                    }}
                  >
                    <Globe className="mr-1.5 h-4 w-4" />
                    {t("header.langLabel")}
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-all duration-200"
                    onClick={() => {
                      scrollToSection("library")
                      setMobileMenuOpen(false)
                    }}
                  >
                    {t("header.buyNow")}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="flex-1 pt-16">

        {/* ==================== HERO SECTION ==================== */}
        <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden grid-pattern">
          {/* Radial emerald glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/8 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#060B18] to-transparent" />
          </div>

          <div className="max-w-5xl mx-auto text-center relative z-10 w-full">
            {/* Large Logo with animated glow ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-8 flex justify-center"
            >
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44">
                <Image src="/logo.jpg" alt="NexTrustX" fill className="rounded-full shadow-2xl shadow-emerald-500/30" priority sizes="(max-width: 640px) 112px, (max-width: 768px) 144px, 176px" />
                <motion.div
                  className="absolute -inset-3 rounded-full border-2 border-emerald-400/30"
                  animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute -inset-6 rounded-full bg-gradient-to-r from-emerald-500 to-transparent opacity-20 blur-xl"
                  animate={{ opacity: [0.15, 0.3, 0.15] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </div>
            </motion.div>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-6"
            >
              <Badge className="bg-emerald-600/20 text-emerald-400 border-emerald-600/30 px-4 py-1.5 text-xs sm:text-sm font-medium">
                {t("hero.badge")}
              </Badge>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-white via-slate-100 to-slate-200 bg-clip-text text-transparent">
                {t("hero.title1")}
              </span>
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent" style={{ textShadow: "0 0 30px rgba(16, 185, 129, 0.3)" }}>
                {t("hero.titleHighlight")}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-base sm:text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed px-2"
            >
              {t("hero.subtitle")}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-12"
            >
              <Button
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl px-8 min-h-[44px] transition-all duration-200"
                style={{ boxShadow: "0 0 25px rgba(16, 185, 129, 0.4), 0 0 60px rgba(16, 185, 129, 0.15)" }}
                onClick={() => scrollToSection("library")}
              >
                <Sparkles className="mr-2 h-4 w-4" />
                {t("hero.ctaPrimary")}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-emerald-600/50 text-emerald-400 hover:bg-emerald-600/10 hover:text-emerald-300 rounded-xl px-8 min-h-[44px]"
                onClick={() => scrollToSection("enterprise")}
              >
                <ArrowRight className="mr-2 h-4 w-4" />
                {t("hero.ctaSecondary")}
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap justify-center gap-8 sm:gap-12"
            >
              {[
                { value: t("hero.stat1Value"), label: t("hero.stat1Label") },
                { value: t("hero.stat2Value"), label: t("hero.stat2Label") },
                { value: t("hero.stat3Value"), label: t("hero.stat3Label") },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-emerald-400">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-slate-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ==================== BLOCK 1: THE AUTOMATION LIBRARY ==================== */}
        <section id="library" className="w-full py-16 md:py-24 bg-[#060B18]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 px-4 py-1.5 text-xs sm:text-sm font-medium mb-4">
                {t("library.badge")}
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
                <span className="bg-gradient-to-r from-emerald-400 to-white bg-clip-text text-transparent">{t("library.title")}</span>
              </h2>
              <p className="mx-auto max-w-3xl text-center text-slate-400 md:text-lg leading-relaxed">
                {t("library.description")}
              </p>
              <p className="mt-2 text-slate-500 italic text-sm">{t("library.subtitle")}</p>
            </motion.div>

            {/* ---- PROMINENT PRICING CARD ---- */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-12 max-w-md mx-auto"
            >
              <div className="relative glass rounded-3xl p-8 sm:p-10 text-center overflow-hidden">
                {/* Decorative gradient glow */}
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-60 h-60 bg-emerald-500/10 rounded-full blur-[80px] pointer-events-none" />

                {/* Best Value Badge */}
                <div className="relative mb-4">
                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 px-4 py-1.5 text-xs sm:text-sm font-bold tracking-wide uppercase">
                    {t("pricing.badge")}
                  </Badge>
                </div>

                {/* Title */}
                <h3 className="relative text-xl sm:text-2xl font-bold text-white mb-2">
                  {t("pricing.title")}
                </h3>

                {/* Price */}
                <div className="relative mb-2">
                  <motion.span
                    className="text-5xl sm:text-6xl font-black text-emerald-400"
                    style={{ textShadow: "0 0 30px rgba(16, 185, 129, 0.4), 0 0 80px rgba(16, 185, 129, 0.15)" }}
                  >
                    {t("pricing.price")}
                  </motion.span>
                </div>
                <p className="relative text-slate-400 text-sm mb-8">{t("pricing.payment")}</p>

                {/* Feature List */}
                <ul className="relative space-y-3 mb-8 text-left max-w-xs mx-auto">
                  {(t("pricing.features") as unknown as string[]).map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                      <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Stripe Buy Button */}
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="relative mb-4">
                  <a
                    href={STRIPE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full min-h-[52px] bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl px-8 text-base transition-all duration-200"
                    style={{ boxShadow: "0 0 30px rgba(16, 185, 129, 0.4), 0 0 80px rgba(16, 185, 129, 0.15)" }}
                  >
                    <CreditCard className="mr-2 h-5 w-5" />
                    {t("library.stripeBtn")}
                  </a>
                </motion.div>

                {/* Crypto Button (disabled) */}
                <div className="relative mb-6">
                  <Button
                    size="lg"
                    variant="outline"
                    disabled
                    className="w-full border-white/10 text-slate-500 rounded-xl px-8 min-h-[44px] cursor-not-allowed"
                  >
                    <Lock className="mr-2 h-4 w-4" />
                    {t("library.transakBtn")}
                    <Badge className="ml-2 bg-amber-500/20 text-amber-400 border-amber-500/30 text-[10px] px-1.5 py-0">
                      {t("library.cryptoBadge")}
                    </Badge>
                  </Button>
                </div>

                {/* Delivery & Secure Notes */}
                <div className="relative space-y-2">
                  <p className="text-emerald-400/80 text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5">
                    <Download className="w-3.5 h-3.5" />
                    {t("pricing.deliveryNote")}
                  </p>
                  <p className="text-slate-500 text-xs flex items-center justify-center gap-1.5">
                    <Lock className="w-3.5 h-3.5" />
                    {t("library.footerNote")}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Ecosystem Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-16">
              {ecosystemCategories.map((cat, index) => (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -4 }}
                  className="group"
                >
                  <div className="glass glass-hover rounded-2xl p-5 sm:p-6 h-full">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-r ${cat.gradient} flex items-center justify-center mb-4`}>
                      <cat.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3">{cat.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {cat.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 text-xs bg-white/5 text-slate-300 rounded-full">
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Use Cases */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-8"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">Use Cases</h3>
              <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
                {t("library.subtitle")}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {useCaseData.map((uc, index) => (
                <motion.div
                  key={uc.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  whileHover={{ y: -4 }}
                  className="group"
                >
                  <div className="glass glass-hover rounded-2xl p-5 sm:p-6 h-full">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${uc.gradient} flex items-center justify-center flex-shrink-0`}>
                        <uc.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                          {uc.title}
                        </h4>
                        <p className="text-slate-400 text-sm leading-relaxed mb-3">{uc.desc}</p>
                        <div className="flex flex-wrap gap-2">
                          {uc.tags.map((tag) => (
                            <span key={tag} className="px-2 py-1 text-xs bg-white/5 text-slate-300 rounded-md flex items-center gap-1">
                              <Zap className="w-3 h-3 text-emerald-400" />
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* Gradient separator */}
        <div className="gradient-line max-w-5xl mx-auto" />

        {/* ==================== BLOCK 2: ENTERPRISE SOLUTIONS ==================== */}
        <section id="enterprise" className="w-full py-16 md:py-24 bg-[#060B18]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 px-4 py-1.5 text-xs sm:text-sm font-medium mb-4">
                {t("enterprise.badge")}
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
                <span className="bg-gradient-to-r from-purple-400 to-white bg-clip-text text-transparent">{t("enterprise.title")}</span>
              </h2>
              <p className="mx-auto max-w-3xl text-center text-slate-400 md:text-lg leading-relaxed">
                {t("enterprise.description")}
              </p>
            </motion.div>

            {/* Sectorial Solutions Sub-heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{t("enterprise.cardsTitle")}</h3>
              <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">{t("enterprise.cardsSubtitle")}</p>
            </motion.div>

            {/* 21 Sectorial Solution Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 mb-12">
              {(t("enterprise.cards") as unknown as { title: string; pain: string; benefits: string[]; image: string }[]).map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(index * 0.05, 0.5), duration: 0.5 }}
                  whileHover={{ y: -6 }}
                  className="group"
                >
                  <div className="glass glass-hover rounded-2xl overflow-hidden h-full flex flex-col">
                    {/* Card Image */}
                    <div className="relative h-36 w-full overflow-hidden">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#060B18] via-[#060B18]/40 to-transparent" />
                    </div>

                    {/* Card Content */}
                    <div className="p-4 sm:p-5 flex flex-col flex-1">
                      <h4 className="text-sm sm:text-base font-bold text-white mb-2 leading-snug group-hover:text-emerald-300 transition-colors">
                        {card.title}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed mb-3 line-clamp-2">{card.pain}</p>

                      {/* Benefits */}
                      <ul className="space-y-1.5 mt-auto">
                        {card.benefits.map((benefit: string, i: number) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Enterprise CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl mx-auto"
            >
              <div className="glass neon-border rounded-2xl p-6 sm:p-8 text-center">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{t("enterprise.ctaTitle")}</h3>
                <p className="text-slate-400 mb-6">{t("enterprise.ctaSubtitle")}</p>
                <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 px-4 py-1.5 text-xs sm:text-sm font-medium mb-6 inline-flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />
                  {t("enterprise.status")}
                </Badge>
                <div className="mt-4">
                  <Button
                    size="lg"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl px-8 min-h-[44px]"
                    onClick={() => window.open("mailto:support@nextrustx.com", "_blank")}
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    {t("enterprise.contactBtn")}
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Gradient separator */}
        <div className="gradient-line max-w-5xl mx-auto" />

        {/* ==================== BLOCK 3: NEXTRUSTX ACADEMY ==================== */}
        <section id="academy" className="w-full py-16 md:py-24 bg-[#060B18]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 px-4 py-1.5 text-xs sm:text-sm font-medium mb-4">
                {t("academy.badge")}
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
                <span className="bg-gradient-to-r from-amber-400 to-white bg-clip-text text-transparent">{t("academy.title")}</span>
              </h2>
              <p className="mx-auto max-w-3xl text-center text-slate-400 md:text-lg leading-relaxed">
                {t("academy.description")}
              </p>
              <Badge className="mt-4 bg-amber-500/20 text-amber-400 border-amber-500/30 px-3 py-1 text-xs font-medium inline-flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                {t("academy.status")}
              </Badge>
            </motion.div>

            {/* 4 Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
              {[
                { icon: Star, title: t("academy.features.masterclass"), desc: "" },
                { icon: Users, title: t("academy.features.workshops"), desc: "" },
                { icon: Shield, title: t("academy.features.certification"), desc: "" },
                { icon: Globe, title: t("academy.features.community"), desc: "" },
              ].map((feat, index) => (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -4 }}
                  className="group"
                >
                  <div className="glass glass-hover rounded-2xl p-6 text-center h-full">
                    <div className="w-14 h-14 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-4">
                      <feat.icon className="w-7 h-7 text-amber-400" />
                    </div>
                    <h3 className="text-base font-bold text-white">{feat.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Academy CTA (disabled) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-md mx-auto text-center"
            >
              <Button
                size="lg"
                disabled
                className="border-white/10 text-slate-500 rounded-xl px-8 min-h-[44px] cursor-not-allowed w-full"
                variant="outline"
              >
                <Lock className="mr-2 h-4 w-4" />
                {t("academy.ctaBtn")}
              </Button>
              <p className="mt-3 text-slate-500 text-xs sm:text-sm">{t("academy.ctaSub")}</p>
            </motion.div>
          </div>
        </section>

        {/* ==================== CTA SECTION ==================== */}
        <section className="w-full py-16 md:py-24 bg-gradient-to-br from-emerald-950/50 via-[#060B18] to-purple-950/30">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
                <span className="bg-gradient-to-r from-emerald-400 to-purple-400 bg-clip-text text-transparent">{t("cta.title")}</span>
              </h2>
              <p className="text-slate-400 md:text-lg mb-8 max-w-2xl mx-auto">
                {t("cta.subtitle")}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-emerald-600/50 text-emerald-400 hover:bg-emerald-600/10 hover:text-emerald-300 rounded-xl px-8 min-h-[44px]"
                  onClick={() => window.open("mailto:support@nextrustx.com", "_blank")}
                >
                  <Mail className="mr-2 h-4 w-4" />
                  {t("cta.btnConsultation")}
                </Button>
                <a
                  href={STRIPE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl px-8 min-h-[44px] transition-all duration-200"
                  style={{ boxShadow: "0 0 20px rgba(16, 185, 129, 0.3)" }}
                >
                  <CreditCard className="mr-2 h-4 w-4" />
                  {t("cta.btnLibrary")}
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="mt-auto border-t border-white/5 bg-[#060B18]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          {/* 4 Column Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-12">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Image src="/logo.jpg" alt="NexTrustX" width={28} height={28} className="rounded-full" />
                <span className="text-base font-bold">NexTrustX</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-3">
                {t("footer.description")}
              </p>
              <p className="text-xs text-slate-500">{t("footer.powered")}</p>
            </div>

            {/* Solutions */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">{t("footer.solutions")}</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.target}>
                    <button
                      onClick={() => scrollToSection(link.target)}
                      className="text-sm text-slate-400 hover:text-emerald-400 transition-colors min-h-[44px] flex items-center"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">{t("footer.technology")}</h4>
              <ul className="space-y-2">
                {["n8n", "OpenAI", "LangChain", "PostgreSQL"].map((tech) => (
                  <li key={tech}>
                    <span className="text-sm text-slate-400">{tech}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">{t("footer.contact")}</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="mailto:support@nextrustx.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-colors min-h-[44px]"
                  >
                    <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    {t("footer.email")}
                  </a>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-400 min-h-[44px]">
                  <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  {t("footer.locations")}
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="gradient-line mb-6" />
          <div className="text-center space-y-4">
            <p className="text-xs text-slate-500">
              {t("footer.copyright").replace("{year}", new Date().getFullYear().toString())}
            </p>
            <div className="flex items-center justify-center gap-4 sm:gap-6">
              <button
                onClick={() => setActiveModal("terms")}
                className="text-xs text-slate-400 hover:text-emerald-400 transition-colors min-h-[44px] flex items-center"
              >
                {t("footer.terms")}
              </button>
              <button
                onClick={() => setActiveModal("privacy")}
                className="text-xs text-slate-400 hover:text-emerald-400 transition-colors min-h-[44px] flex items-center"
              >
                {t("footer.privacy")}
              </button>
              <button
                onClick={() => setActiveModal("refund")}
                className="text-xs text-slate-400 hover:text-emerald-400 transition-colors min-h-[44px] flex items-center"
              >
                {t("footer.refund")}
              </button>
            </div>
            {/* Legal text */}
            <div className="pt-4 border-t border-white/5 space-y-1">
              <p className="text-[10px] sm:text-xs text-slate-600">{t("footer.legal1")}</p>
              <p className="text-[10px] sm:text-xs text-slate-600">{t("footer.legal2")}</p>
              <p className="text-[10px] sm:text-xs text-slate-600">{t("footer.legal3")}</p>
            </div>
          </div>
        </div>
      </footer>

      {/* ==================== MODALS ==================== */}

      {/* ---- REFUND MODAL ---- */}
      <AnimatePresence>
        {activeModal === "refund" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-8 pb-8 bg-black/60 backdrop-blur-sm overflow-y-auto"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="glass neon-border rounded-2xl p-6 sm:p-8 max-w-3xl w-full my-auto custom-scrollbar max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6 sticky top-0 bg-[#060B18]/90 backdrop-blur-sm py-2 -mx-2 px-2 rounded-lg z-10">
                <h2 className="text-xl sm:text-2xl font-bold text-white">{t("refund.title")}</h2>
                <button
                  onClick={() => setActiveModal(null)}
                  className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-500 mb-6">{t("refund.lastUpdated")} June 2025</p>

              {/* Warning */}
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-8">
                <p className="text-sm text-amber-400 font-medium">{t("refund.warning")}</p>
              </div>

              {/* Company Info Box */}
              <div className="bg-white/5 rounded-xl p-4 mb-8 border border-white/5">
                <h3 className="text-sm font-semibold text-emerald-400 mb-3">{t("refund.companyInfo")}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.company")}:</span>
                    <span className="text-white">{t("terms.companyName")}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.regNumber")}:</span>
                    <span className="text-white">{t("terms.regValue")}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.address")}:</span>
                    <span className="text-white">{t("terms.addressValue")}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.emailField")}:</span>
                    <span className="text-emerald-400">{t("terms.emailValue")}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.brazilRep")}:</span>
                    <span className="text-white">{t("terms.cnpjValue")}</span>
                  </div>
                </div>
              </div>

              {/* Refund Sections */}
              <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
                {/* Section 1 */}
                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("refund.s1")}</h3>
                  <p>{t("refund.s1t")}</p>
                  <p className="mt-2 text-xs text-slate-500 italic">{t("refund.s1legal")}</p>
                </div>

                {/* Section 2 */}
                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("refund.s2")}</h3>
                  <p>{t("refund.s2t")}</p>
                  <p className="mt-2">{t("refund.s2p")}</p>
                </div>

                {/* Section 3 */}
                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("refund.s3")}</h3>
                  <p>{t("refund.s3t")}</p>
                  <ul className="space-y-1 ml-4 mt-2">
                    {Array.isArray(t("refund.s3items")) ? (t("refund.s3items") as string[]).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    )) : null}
                  </ul>
                </div>

                {/* Section 4 */}
                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("refund.s4")}</h3>
                  <p>{t("refund.s4t")}</p>
                  <ul className="space-y-1 ml-4 mt-2">
                    {Array.isArray(t("refund.s4items")) ? (t("refund.s4items") as string[]).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    )) : null}
                  </ul>
                </div>

                {/* Section 5 */}
                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("refund.s5")}</h3>
                  <p>{t("refund.s5t")}</p>
                  <ul className="space-y-1 ml-4 mt-2">
                    {Array.isArray(t("refund.s5items")) ? (t("refund.s5items") as string[]).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    )) : null}
                  </ul>
                </div>

                {/* Section 6 */}
                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("refund.s6")}</h3>
                  <p>{t("refund.s6t")}</p>
                  <h4 className="text-sm font-medium text-slate-400 mb-2 mt-3">{t("refund.s6laws")}</h4>
                  <ul className="space-y-1 ml-4">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{t("refund.s6l1")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{t("refund.s6l2")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{t("refund.s6l3")}</span>
                    </li>
                  </ul>
                </div>

                {/* Section 7 - Contact */}
                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("refund.s7")}</h3>
                  <p className="mb-3">{t("refund.s7t")}</p>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5 space-y-2 text-sm">
                    <div className="flex gap-2">
                      <span className="text-slate-500 min-w-[120px]">{t("terms.company")}:</span>
                      <span className="text-white">{t("refund.s7company")}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-slate-500 min-w-[120px]">{t("terms.regNumber")}:</span>
                      <span className="text-white">{t("refund.s7reg")}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-slate-500 min-w-[120px]">{t("terms.address")}:</span>
                      <span className="text-white">{t("refund.s7address")}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-slate-500 min-w-[120px]">{t("terms.emailField")}:</span>
                      <span className="text-emerald-400">{t("refund.s7email")}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-slate-500 min-w-[120px]">{t("refund.s7response")}:</span>
                      <span className="text-white">{t("refund.s7responsetime")}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-slate-500 min-w-[120px]">{t("terms.brazilRep")}:</span>
                      <span className="text-white">{t("refund.s7brazil")}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-slate-500 min-w-[120px]">{t("refund.s7cnpj")}:</span>
                      <span className="text-white">{t("refund.s7cnpjvalue")}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---- TERMS MODAL ---- */}
      <AnimatePresence>
        {activeModal === "terms" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-8 pb-8 bg-black/60 backdrop-blur-sm overflow-y-auto"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="glass neon-border rounded-2xl p-6 sm:p-8 max-w-3xl w-full my-auto custom-scrollbar max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6 sticky top-0 bg-[#060B18]/90 backdrop-blur-sm py-2 -mx-2 px-2 rounded-lg z-10">
                <h2 className="text-xl sm:text-2xl font-bold text-white">{t("terms.title")}</h2>
                <button
                  onClick={() => setActiveModal(null)}
                  className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-500 mb-6">{t("terms.lastUpdated")} June 2025</p>

              {/* Company Info Box */}
              <div className="bg-white/5 rounded-xl p-4 mb-8 border border-white/5">
                <h3 className="text-sm font-semibold text-emerald-400 mb-3">{t("terms.companyInfo")}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.company")}:</span>
                    <span className="text-white">{t("terms.companyName")}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.regNumber")}:</span>
                    <span className="text-white">{t("terms.regValue")}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.address")}:</span>
                    <span className="text-white">{t("terms.addressValue")}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.emailField")}:</span>
                    <span className="text-emerald-400">{t("terms.emailValue")}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.brazilRep")}:</span>
                    <span className="text-white">{t("terms.cnpjValue")}</span>
                  </div>
                </div>
              </div>

              {/* Terms Sections */}
              <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("terms.s1")}</h3>
                  <p>{t("terms.s1t")}</p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("terms.s2")}</h3>
                  <p>{t("terms.s2t")}</p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("terms.s3")}</h3>
                  <p className="mb-2">{t("terms.s3p")}</p>
                  <ul className="space-y-1 ml-4">
                    {Array.isArray(t("terms.s3items")) ? (t("terms.s3items") as string[]).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    )) : null}
                  </ul>
                  <p className="mt-3 text-red-400 font-medium">{t("terms.s3n")}</p>
                  <ul className="space-y-1 ml-4">
                    {Array.isArray(t("terms.s3nitems")) ? (t("terms.s3nitems") as string[]).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <X className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    )) : null}
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("terms.s4")}</h3>
                  <p>{t("terms.s4t")}</p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("terms.s5")}</h3>
                  <p className="mb-2">{t("terms.s5t")}</p>
                  <ul className="space-y-2 ml-4">
                    <li className="flex items-start gap-2">
                      <CreditCard className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{t("terms.s5stripe")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Lock className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{t("terms.s5transak")}</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("terms.s6")}</h3>
                  <p className="text-red-400 font-semibold mb-2">{t("terms.s6header")}</p>
                  <p className="mb-2">{t("terms.s6t")}</p>
                  <p className="text-xs text-slate-500 mb-1">{t("terms.s6legal")}</p>
                  <p className="text-xs text-slate-500">{t("terms.s6crypto")}</p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("terms.s7")}</h3>
                  <p>{t("terms.s7t")}</p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("terms.s8")}</h3>
                  <p>{t("terms.s8t")}</p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("terms.s9")}</h3>
                  <p>{t("terms.s9t")}</p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("terms.s10")}</h3>
                  <p>{t("terms.s10t")}</p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("terms.s11")}</h3>
                  <p>{t("terms.s11t")}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---- PRIVACY MODAL ---- */}
      <AnimatePresence>
        {activeModal === "privacy" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-8 pb-8 bg-black/60 backdrop-blur-sm overflow-y-auto"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="glass neon-border rounded-2xl p-6 sm:p-8 max-w-3xl w-full my-auto custom-scrollbar max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6 sticky top-0 bg-[#060B18]/90 backdrop-blur-sm py-2 -mx-2 px-2 rounded-lg z-10">
                <h2 className="text-xl sm:text-2xl font-bold text-white">{t("privacy.title")}</h2>
                <button
                  onClick={() => setActiveModal(null)}
                  className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-500 mb-6">{t("privacy.lastUpdated")} June 2025</p>

              {/* Company Info Box */}
              <div className="bg-white/5 rounded-xl p-4 mb-8 border border-white/5">
                <h3 className="text-sm font-semibold text-emerald-400 mb-3">{t("privacy.companyInfo")}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.company")}:</span>
                    <span className="text-white">{t("terms.companyName")}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.regNumber")}:</span>
                    <span className="text-white">{t("terms.regValue")}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.address")}:</span>
                    <span className="text-white">{t("terms.addressValue")}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 min-w-[120px]">{t("terms.emailField")}:</span>
                    <span className="text-emerald-400">{t("terms.emailValue")}</span>
                  </div>
                </div>
              </div>

              {/* Privacy Sections */}
              <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("privacy.s1")}</h3>
                  <p>{t("privacy.s1t")}</p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("privacy.s2")}</h3>
                  <h4 className="text-sm font-medium text-slate-400 mb-2">{t("privacy.s2personal")}</h4>
                  <ul className="space-y-1 ml-4 mb-3">
                    {Array.isArray(t("privacy.s2pitems")) ? (t("privacy.s2pitems") as string[]).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    )) : null}
                  </ul>
                  <h4 className="text-sm font-medium text-slate-400 mb-2">{t("privacy.s2usage")}</h4>
                  <ul className="space-y-1 ml-4">
                    {Array.isArray(t("privacy.s2uitems")) ? (t("privacy.s2uitems") as string[]).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    )) : null}
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("privacy.s3")}</h3>
                  <ul className="space-y-1 ml-4">
                    {Array.isArray(t("privacy.s3items")) ? (t("privacy.s3items") as string[]).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    )) : null}
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("privacy.s4")}</h3>
                  <p className="mb-2">{t("privacy.s4t")}</p>
                  <ul className="space-y-1 ml-4">
                    {Array.isArray(t("privacy.s4items")) ? (t("privacy.s4items") as string[]).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    )) : null}
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("privacy.s5")}</h3>
                  <p>{t("privacy.s5t")}</p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("privacy.s6")}</h3>
                  <ul className="space-y-1 ml-4">
                    {Array.isArray(t("privacy.s6items")) ? (t("privacy.s6items") as string[]).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    )) : null}
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("privacy.s7")}</h3>
                  <p>{t("privacy.s7t")}</p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("privacy.s8")}</h3>
                  <p>{t("privacy.s8t")}</p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("privacy.s9")}</h3>
                  <p>{t("privacy.s9t")}</p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{t("privacy.s10")}</h3>
                  <p>{t("privacy.s10t")}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}
