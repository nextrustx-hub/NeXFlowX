'use client'

import { useState, useEffect, useMemo, useCallback, createContext, useContext, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bot,
  MessageSquare,
  ShoppingCart,
  Cloud,
  Search,
  Send,
  ShoppingCart as Shopify,
  Calendar,
  GitBranch,
  Sparkles,
  Zap,
  Shield,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Building2,
  FileText,
  RefreshCw,
  X,
  Play,
  Star,
  Users,
  Clock,
  Download,
  ChevronRight,
  Brain,
  Database,
  Webhook,
  Github,
  MessageCircle,
  Bell,
  FileSpreadsheet,
  CreditCard,
  TrendingUp,
  Cpu,
  Globe,
  Lock,
  type LucideIcon
} from 'lucide-react'
import Image from 'next/image'

// ============ STRIPE CHECKOUT CONTEXT ============
const StripeCheckoutContext = createContext<{
  isOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
}>({
  isOpen: false,
  openCheckout: () => {},
  closeCheckout: () => {},
});

function useStripeCheckout() {
  return useContext(StripeCheckoutContext);
}

// ============ STRIPE CHECKOUT MODAL ============
const STRIPE_CHECKOUT_URL = 'https://buy.stripe.com/cNi4gzdSq7Zkflo2QX1B607';

function StripeCheckoutModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const checkoutWindowRef = useRef<Window | null>(null);

  // Open Stripe checkout popup
  const openStripeCheckout = () => {
    const width = 500;
    const height = 700;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;
    
    const popup = window.open(
      STRIPE_CHECKOUT_URL,
      'StripeCheckout',
      `width=${width},height=${height},left=${left},top=${top},scrollbars=yes,resizable=yes`
    );
    
    checkoutWindowRef.current = popup;
  };

  // Focus existing popup or open new one
  const focusOrOpenCheckout = () => {
    if (checkoutWindowRef.current && !checkoutWindowRef.current.closed) {
      checkoutWindowRef.current.focus();
    } else {
      openStripeCheckout();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Open popup on initial mount
      if (!checkoutWindowRef.current || checkoutWindowRef.current.closed) {
        openStripeCheckout();
      }
      
      // Check if popup was closed
      const checkClosed = setInterval(() => {
        if (checkoutWindowRef.current?.closed) {
          clearInterval(checkClosed);
          checkoutWindowRef.current = null;
        }
      }, 500);
      
      return () => {
        clearInterval(checkClosed);
        document.body.style.overflow = 'unset';
      };
    } else {
      document.body.style.overflow = 'unset';
      if (checkoutWindowRef.current && !checkoutWindowRef.current.closed) {
        checkoutWindowRef.current.close();
        checkoutWindowRef.current = null;
      }
    }
  }, [isOpen]);

  // Handle payment success callback (if needed)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'stripe-payment-success') {
        onClose();
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative w-full max-w-md bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-700/50 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 relative">
                <Image
                  src="/logo.jpg"
                  alt="NexTrustX"
                  fill
                  className="rounded-full"
                />
              </div>
            </div>

            {/* Content */}
            <div className="text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Checkout Aberto
              </h3>
              <p className="text-slate-400 mb-6 text-sm sm:text-base">
                A janela de pagamento foi aberta. Complete a sua compra na janela do Stripe.
              </p>

              {/* Product Info */}
              <div className="bg-slate-800/50 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Produto</span>
                  <span className="text-white font-medium">NexTrustX Flow</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-sm">Total</span>
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">€5.00</span>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center justify-center gap-2 text-green-400 mb-6">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Shield className="w-5 h-5" />
                </motion.div>
                <span className="text-sm">Pagamento 100% seguro via Stripe</span>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={focusOrOpenCheckout}
                  className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-500 hover:to-purple-500 transition-all"
                >
                  Abrir Janela de Pagamento
                </button>
                
                <button
                  onClick={onClose}
                  className="w-full py-3 px-4 bg-slate-800 text-slate-300 font-medium rounded-xl hover:bg-slate-700 transition-colors"
                >
                  Fechar
                </button>
              </div>

              {/* Help */}
              <p className="mt-4 text-slate-500 text-xs">
                Problemas com o checkout?{' '}
                <a href="mailto:support@nextrustx.com" className="text-blue-400 hover:underline">
                  Contacte-nos
                </a>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ============ TYPES ============
interface Node {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  size: number
}

interface UseCase {
  id: number
  title: string
  description: string
  icon: LucideIcon
  tags: string[]
  gradient: string
}

interface Category {
  title: string
  icon: LucideIcon
  items: string[]
  gradient: string
}

// ============ ANIMATED NODES BACKGROUND ============
function AnimatedNodesBackground() {
  const [nodes, setNodes] = useState<Node[]>([])
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  
  useEffect(() => {
    setDimensions({ width: window.innerWidth, height: window.innerHeight })
    
    const initialNodes: Node[] = Array.from({ length: typeof window !== 'undefined' && window.innerWidth < 768 ? 25 : 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 4 + 2
    }))
    setNodes(initialNodes)
    
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight })
    }
    window.addEventListener('resize', handleResize)
    
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  
  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => prev.map(node => {
        let newX = node.x + node.vx
        let newY = node.y + node.vy
        
        if (newX < 0 || newX > dimensions.width) node.vx *= -1
        if (newY < 0 || newY > dimensions.height) node.vy *= -1
        
        newX = Math.max(0, Math.min(dimensions.width, newX))
        newY = Math.max(0, Math.min(dimensions.height, newY))
        
        return { ...node, x: newX, y: newY }
      }))
    }, 50)
    
    return () => clearInterval(interval)
  }, [dimensions])
  
  const connections = useMemo(() => {
    const conns: { x1: number; y1: number; x2: number; y2: number; opacity: number }[] = []
    const maxDist = 150
    
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x
        const dy = nodes[i].y - nodes[j].y
        const dist = Math.sqrt(dx * dx + dy * dy)
        
        if (dist < maxDist) {
          conns.push({
            x1: nodes[i].x,
            y1: nodes[i].y,
            x2: nodes[j].x,
            y2: nodes[j].y,
            opacity: 1 - dist / maxDist
          })
        }
      }
    }
    return conns
  }, [nodes])
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <svg className="w-full h-full">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.6" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {connections.map((conn, i) => (
          <motion.line
            key={i}
            x1={conn.x1}
            y1={conn.y1}
            x2={conn.x2}
            y2={conn.y2}
            stroke="url(#lineGradient)"
            strokeWidth="1"
            opacity={conn.opacity * 0.3}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          />
        ))}
        
        {nodes.map(node => (
          <motion.circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r={node.size}
            fill="#3B82F6"
            opacity={0.6}
            filter="url(#glow)"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.8, 0.4]
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </svg>
      
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0F172A]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-transparent to-[#0F172A] opacity-50" />
    </div>
  )
}

// ============ HERO SECTION ============
function HeroSection() {
  const { openCheckout } = useStripeCheckout();
  
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto text-center relative z-10 w-full">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 sm:mb-8 flex justify-center"
        >
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40">
            <Image
              src="/logo.jpg"
              alt="NexTrustX Logo"
              fill
              className="rounded-full shadow-2xl shadow-blue-500/30"
              priority
              sizes="(max-width: 640px) 96px, (max-width: 768px) 128px, 160px"
            />
            <motion.div
              className="absolute -inset-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-30 blur-xl"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
        
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-4 sm:mb-6"
        >
          <span className="text-blue-400 text-xs sm:text-sm md:text-base font-medium tracking-widest uppercase">
            NexTrustX Flow
          </span>
          <span className="text-slate-500 text-xs sm:text-sm ml-2">
            by IAHub360 Ltd
          </span>
        </motion.div>
        
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight"
        >
          <span className="bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
            The Ultimate n8n
          </span>
          <br />
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Automation Arsenal
          </span>
        </motion.h1>
        
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-base sm:text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-6 sm:mb-10 leading-relaxed px-2"
        >
          Aceda a mais de <span className="text-blue-400 font-semibold">4.300 workflows premium</span> prontos a usar. 
          Orquestre fluxos financeiros, crie <span className="text-purple-400 font-semibold">Agentes de IA</span> e 
          automatize a sua infraestrutura.
        </motion.p>
        
        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-6 sm:mb-10"
        >
          {[
            { icon: Database, text: '4.300+ Workflows', color: 'blue' },
            { icon: Globe, text: '150+ Integrações', color: 'purple' },
            { icon: Zap, text: 'Zero Setup', color: 'green' }
          ].map((badge, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm touch-manipulation`}
            >
              <badge.icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-${badge.color}-400`} />
              <span className="text-xs sm:text-sm font-medium text-slate-300">{badge.text}</span>
            </motion.div>
          ))}
        </motion.div>
        
        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <motion.button
            onClick={openCheckout}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="relative group w-full sm:w-auto"
          >
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-60"
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-bold text-base sm:text-lg flex items-center justify-center gap-2 sm:gap-3 shadow-2xl touch-manipulation cursor-pointer"
              animate={{ boxShadow: ['0 0 20px rgba(59, 130, 246, 0.5)', '0 0 40px rgba(139, 92, 246, 0.5)', '0 0 20px rgba(59, 130, 246, 0.5)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="whitespace-nowrap">Desbloquear Acesso - €5.00</span>
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </motion.div>
          </motion.button>
          
          <p className="mt-3 sm:mt-4 text-slate-500 text-xs sm:text-sm flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            Pagamento seguro via Stripe
          </p>
        </motion.div>
        
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 hidden sm:block"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-slate-500"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// ============ ECOSYSTEM SECTION ============
function EcosystemSection() {
  const categories: Category[] = [
    {
      title: 'AI Agents & Data',
      icon: Bot,
      gradient: 'from-blue-500 to-cyan-400',
      items: ['OpenAI', 'Deep Research', 'AWS Rekognition', 'Anthropic Claude', 'LangChain']
    },
    {
      title: 'Comms & Chatbots',
      icon: MessageSquare,
      gradient: 'from-purple-500 to-pink-400',
      items: ['Telegram', 'WhatsApp', 'Slack', 'Discord', 'Microsoft Teams']
    },
    {
      title: 'CRM & E-commerce',
      icon: ShoppingCart,
      gradient: 'from-green-500 to-emerald-400',
      items: ['Shopify', 'HubSpot', 'Stripe', 'Pipedrive', 'Salesforce']
    },
    {
      title: 'Cloud & DevOps',
      icon: Cloud,
      gradient: 'from-orange-500 to-amber-400',
      items: ['PostgreSQL', 'GitHub', 'Redis', 'Webhooks', 'AWS']
    },
    {
      title: 'Productivity',
      icon: FileSpreadsheet,
      gradient: 'from-rose-500 to-red-400',
      items: ['Notion', 'Google Sheets', 'Airtable', 'Calendly', 'Trello']
    }
  ]
  
  return (
    <section className="relative py-16 sm:py-24 px-4" id="ecosystem">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-16"
        >
          <span className="text-blue-400 text-xs sm:text-sm font-medium tracking-widest uppercase mb-3 sm:mb-4 block">
            O Ecossistema
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
            150+ Integrações Organizadas
          </h2>
          <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Workflows categorizados em 5 famílias B2B essenciais para automação empresarial
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"
                   style={{ background: `linear-gradient(to right, var(--tw-gradient-stops))` }} />
              
              <div className="relative p-6 bg-slate-800/50 border border-slate-700/50 rounded-2xl backdrop-blur-sm hover:border-slate-600/50 transition-colors">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${category.gradient} flex items-center justify-center mb-4`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">{category.title}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item, i) => (
                    <span key={i} className="px-3 py-1 text-sm bg-slate-700/50 text-slate-300 rounded-full">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============ USE CASES SECTION ============
function UseCasesSection() {
  const useCases: UseCase[] = [
    {
      id: 1,
      title: 'The Autonomous Researcher',
      description: 'Recebe pedidos via Telegram, usa IA (Open Router) para pesquisa profunda no Google, envia relatório e arquiva no Notion.',
      icon: Search,
      tags: ['Telegram', 'OpenAI', 'Google', 'Notion'],
      gradient: 'from-blue-600 to-cyan-500'
    },
    {
      id: 2,
      title: 'The Sales Machine',
      description: 'Captura compras no Shopify e cria/atualiza instantaneamente oportunidades de venda e contactos no HubSpot.',
      icon: TrendingUp,
      tags: ['Shopify', 'HubSpot', 'CRM'],
      gradient: 'from-green-600 to-emerald-500'
    },
    {
      id: 3,
      title: 'The Executive Assistant',
      description: 'Extrai dados de agendamentos do Calendly e estrutura cartões de reunião perfeitamente no Notion.',
      icon: Calendar,
      tags: ['Calendly', 'Notion', 'Automation'],
      gradient: 'from-purple-600 to-pink-500'
    },
    {
      id: 4,
      title: 'The DevOps Watchdog',
      description: 'Monitoriza o GitHub para novos Pull Requests ou erros e dispara alertas em tempo real no Slack.',
      icon: GitBranch,
      tags: ['GitHub', 'Slack', 'DevOps'],
      gradient: 'from-orange-600 to-amber-500'
    }
  ]
  
  return (
    <section className="relative py-16 sm:py-24 px-4" id="usecases">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-16"
        >
          <span className="text-purple-400 text-xs sm:text-sm font-medium tracking-widest uppercase mb-3 sm:mb-4 block">
            Casos de Uso Reais
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
            Workflows Prontos para Produção
          </h2>
          <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Exemplos reais de automações empresariais que pode implementar em minutos
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${useCase.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl blur-xl`} />
              
              <div className="relative p-4 sm:p-6 bg-slate-800/50 border border-slate-700/50 rounded-2xl backdrop-blur-sm hover:border-slate-600/50 transition-all duration-300 h-full">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-r ${useCase.gradient} flex items-center justify-center flex-shrink-0`}>
                    <useCase.icon className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2 group-hover:text-blue-300 transition-colors">
                      {useCase.title}
                    </h3>
                    <p className="text-slate-400 mb-4 leading-relaxed">
                      {useCase.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {useCase.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-1 text-xs bg-slate-700/50 text-slate-300 rounded-md flex items-center gap-1">
                          <Zap className="w-3 h-3" />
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
  )
}

// ============ PRICING SECTION ============
function PricingSection() {
  const { openCheckout } = useStripeCheckout();
  
  const features = [
    { icon: Database, text: '4.300+ Workflows Premium' },
    { icon: Clock, text: 'Acesso Vitalício' },
    { icon: Download, text: 'Acesso Instantâneo via Google Drive' },
    { icon: FileText, text: 'Ficheiros JSON Prontos a Importar' },
    { icon: RefreshCw, text: 'Atualizações Gratuitas Para Sempre' },
    { icon: Users, text: 'Suporte da Comunidade' }
  ]
  
  return (
    <section className="relative py-16 sm:py-24 px-4" id="pricing">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-12"
        >
          <span className="text-green-400 text-xs sm:text-sm font-medium tracking-widest uppercase mb-3 sm:mb-4 block">
            Oferta Imbatível
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
            Acesso Vitalício por Apenas
          </h2>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-30" />
          
          <div className="relative bg-slate-800/80 border border-slate-700/50 rounded-3xl p-6 sm:p-8 md:p-12 backdrop-blur-sm">
            {/* Popular badge */}
            <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2">
              <div className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 sm:gap-2">
                <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                MELHOR VALOR
              </div>
            </div>
            
            <div className="text-center mb-6 sm:mb-8 pt-2">
              <div className="flex items-baseline justify-center gap-2 mb-2">
                <span className="text-5xl sm:text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  €5.00
                </span>
              </div>
              <p className="text-slate-400 text-sm sm:text-base md:text-lg">Pagamento único • Acesso Vitalício</p>
            </div>
            
            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-2 sm:gap-3"
                >
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-r from-blue-600/20 to-purple-600/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" />
                  </div>
                  <span className="text-slate-300 text-sm sm:text-base">{feature.text}</span>
                </motion.div>
              ))}
            </div>
            
            {/* CTA Button */}
            <motion.button
              onClick={openCheckout}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="block w-full"
            >
              <div className="relative group">
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-60 group-hover:opacity-100 transition-opacity"
                  animate={{ opacity: [0.4, 0.7, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <div className="relative px-6 sm:px-8 py-4 sm:py-5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-bold text-base sm:text-lg md:text-xl flex items-center justify-center gap-2 sm:gap-3 touch-manipulation cursor-pointer">
                  <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span className="text-center">Obter os 4.300+ Workflows</span>
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform hidden sm:block" />
                </div>
              </div>
            </motion.button>
            
            {/* Note */}
            <p className="mt-4 sm:mt-6 text-center text-slate-400 text-xs sm:text-sm flex items-center justify-center gap-2 flex-wrap">
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Acesso instantâneo via Google Drive. Ficheiros .json prontos para importação.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ============ VIDEO SECTION ============
function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  
  return (
    <section className="relative py-16 sm:py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-12"
        >
          <span className="text-cyan-400 text-xs sm:text-sm font-medium tracking-widest uppercase mb-3 sm:mb-4 block">
            Veja em Ação
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Inovação e Produtividade
          </h2>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl overflow-hidden border border-slate-700/50"
        >
          <div className="aspect-video bg-slate-800 relative">
            <video
              className="w-full h-full object-cover"
              controls
              poster="/logo.jpg"
            >
              <source src="/demo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ============ MODAL COMPONENT ============
interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}

function Modal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])
  
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-slate-800 border-b border-slate-700 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">{title}</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-6">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ============ TERMS MODAL ============
function TermsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Termos e Condições">
      <div className="prose prose-invert max-w-none">
        <div className="space-y-6 text-slate-300">
          {/* Company Info Box */}
          <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg mb-6">
            <h4 className="text-white font-bold mb-2 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-400" />
              Informações da Empresa
            </h4>
            <div className="text-sm space-y-1">
              <p><strong>Empresa:</strong> IAHub360 Ltd</p>
              <p><strong>Número de Registro:</strong> 16626733</p>
              <p><strong>Endereço:</strong> 124-128 City Road, EC1V 2NX, London, UK</p>
              <p><strong>Email:</strong> support@nextrustx.com</p>
              <p className="mt-2 pt-2 border-t border-slate-600"><strong>Representação Brasil (NexTrustX):</strong> CNPJ 65.764.339/0001-00</p>
            </div>
          </div>

          <section>
            <h3 className="text-xl font-bold text-white mb-3">1. Aceitação dos Termos</h3>
            <p>
              Ao aceder e adquirir a biblioteca de workflows NexTrustX Flow, concorda em ficar vinculado a estes Termos e Condições. 
              Se não concordar com qualquer parte destes termos, não deve prosseguir com a compra.
            </p>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">2. Descrição do Produto</h3>
            <p>
              O NexTrustX Flow fornece acesso a uma biblioteca privada de templates de workflows n8n em formato JSON. 
              O produto inclui mais de 4.300 workflows de automação pré-construídos, projetados para várias aplicações empresariais, 
              entregues através de acesso seguro ao Google Drive.
            </p>
            <p className="mt-2">
              <strong>Atividades da Empresa:</strong> Desenvolvimento de software empresarial e doméstico, atividades de consultoria em tecnologia da informação, processamento de dados, hospedagem e atividades relacionadas, outras atividades de pesquisa e desenvolvimento experimental em ciências naturais e engenharia.
            </p>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">3. Licença e Direitos de Uso</h3>
            <p>
              Após a compra, recebe uma licença não exclusiva e intransferível para:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Descarregar e usar os templates de workflow para fins pessoais ou empresariais</li>
              <li>Modificar e personalizar workflows de acordo com as suas necessidades</li>
              <li>Usar workflows em instâncias n8n ilimitadas sob o seu controlo</li>
            </ul>
            <p className="mt-3">
              <strong>NÃO pode:</strong>
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Redistribuir, revender ou partilhar os ficheiros de workflow</li>
              <li>Incluir workflows em produtos ou serviços concorrentes</li>
              <li>Remover ou alterar quaisquer avisos de propriedade</li>
            </ul>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">4. Propriedade Intelectual</h3>
            <p>
              Todos os templates de workflow, documentação e materiais associados são propriedade intelectual da IAHub360 Ltd. 
              Os workflows são fornecidos para seu uso, mas permanecem propriedade da IAHub360 Ltd.
            </p>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">5. Isenção de Garantias</h3>
            <p>
              Os workflows são fornecidos "como estão", sem garantia de qualquer tipo, expressa ou implícita. 
              A IAHub360 Ltd não garante que os workflows irão satisfazer os seus requisitos específicos ou funcionar sem erros. 
              Os utilizadores são responsáveis por testar os workflows nos seus próprios ambientes antes do uso em produção.
            </p>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">6. Limitação de Responsabilidade</h3>
            <p>
              A IAHub360 Ltd não será responsável por quaisquer danos diretos, indiretos, incidentais, especiais ou consequentes 
              decorrentes do uso ou incapacidade de usar os templates de workflow. Em nenhum caso a nossa responsabilidade total 
              excederá o valor pago pelo produto.
            </p>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">7. Atualizações e Modificações</h3>
            <p>
              A IAHub360 Ltd reserva-se o direito de atualizar, modificar ou descontinuar qualquer workflow ou o próprio serviço 
              a qualquer momento. O acesso vitalício inclui acesso a quaisquer atualizações e adições futuras à biblioteca.
            </p>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">8. Lei Aplicável</h3>
            <p>
              Estes Termos serão regidos e interpretados de acordo com as leis de Inglaterra e País de Gales. 
              Quaisquer disputas estarão sujeitas à jurisdição exclusiva dos tribunais de Inglaterra e País de Gales.
            </p>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">9. Representação no Brasil</h3>
            <p>
              No Brasil, a marca NexTrustX é operada através do CNPJ 65.764.339/0001-00, atuando como representante local 
              da IAHub360 Ltd para questões relacionadas com o produto NexTrustX Flow.
            </p>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">10. Informações de Contacto</h3>
            <div className="mt-4 p-4 bg-slate-700/50 rounded-lg space-y-3">
              <div>
                <p className="font-bold text-white">IAHub360 Ltd (Reino Unido)</p>
                <p>Número de Registro: 16626733</p>
                <p>Endereço: 124-128 City Road, EC1V 2NX, London, UK</p>
                <p>Email: support@nextrustx.com</p>
              </div>
              <div className="pt-3 border-t border-slate-600">
                <p className="font-bold text-white">NexTrustX Brasil</p>
                <p>CNPJ: 65.764.339/0001-00</p>
              </div>
            </div>
          </section>
          
          <div className="mt-8 pt-6 border-t border-slate-700">
            <p className="text-sm text-slate-500">
              Última atualização: {new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>
      </div>
    </Modal>
  )
}

// ============ REFUND POLICY MODAL ============
function RefundPolicyModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Política de Reembolso">
      <div className="prose prose-invert max-w-none">
        <div className="space-y-6 text-slate-300">
          {/* Important Notice */}
          <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg mb-6">
            <p className="text-amber-300 font-medium flex items-start gap-2">
              <Shield className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Aviso Importante:</strong> Devido à natureza digital deste produto com acesso instantâneo, 
                todas as vendas são finais e não reembolsáveis.
              </span>
            </p>
          </div>

          {/* Company Info Box */}
          <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg mb-6">
            <h4 className="text-white font-bold mb-2 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-400" />
              Informações da Empresa
            </h4>
            <div className="text-sm space-y-1">
              <p><strong>Empresa:</strong> IAHub360 Ltd</p>
              <p><strong>Número de Registro:</strong> 16626733</p>
              <p><strong>Endereço:</strong> 124-128 City Road, EC1V 2NX, London, UK</p>
              <p><strong>Email:</strong> support@nextrustx.com</p>
              <p className="mt-2 pt-2 border-t border-slate-600"><strong>Representação Brasil (NexTrustX):</strong> CNPJ 65.764.339/0001-00</p>
            </div>
          </div>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">1. Política de Produtos Digitais</h3>
            <p>
              O NexTrustX Flow é um produto digital constituído por templates de workflows entregues eletronicamente via 
              Google Drive. Devido à natureza dos bens digitais onde o acesso é concedido imediatamente após a compra, 
              não podemos oferecer reembolsos assim que o produto tiver sido acedido ou descarregado.
            </p>
            <p className="mt-2">
              <strong>Base Legal:</strong> De acordo com o Código de Defesa do Consumidor (Brasil - Lei 8.078/90) e a legislação 
              de proteção ao consumidor do Reino Unido (Consumer Rights Act 2015), o direito de arrependimento não se aplica 
              a conteúdos digitais fornecidos por meio não material quando a execução tiver início com o expresso consentimento 
              do consumidor e com o conhecimento de que perderá o direito de desistência.
            </p>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">2. Por Que Não Há Reembolsos?</h3>
            <p>
              Produtos digitais não podem ser "devolvidos" no sentido tradicional. Assim que tem acesso à 
              biblioteca de workflows, recebeu o valor completo do produto. Esta política ajuda a proteger 
              a nossa propriedade intelectual e previne abuso do nosso conteúdo digital.
            </p>
            <p className="mt-2">
              O acesso instantâneo através do Google Drive permite que os clientes utilizem imediatamente os mais de 4.300 
              workflows, inviabilizando qualquer forma de "devolução" do produto.
            </p>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">3. O Que Pode Fazer Antes da Compra</h3>
            <p>
              Encorajamos que:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Reveja toda a informação e descrições do produto nesta página</li>
              <li>Entre em contacto connosco com quaisquer perguntas antes de comprar</li>
              <li>Certifique-se que o seu ambiente n8n cumpre os requisitos para usar estes workflows</li>
              <li>Verifique a compatibilidade com a sua versão do n8n</li>
            </ul>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">4. Circunstâncias Excecionais</h3>
            <p>
              Em casos raros onde problemas técnicos impedem completamente o acesso ao produto (não relacionados com o 
              ambiente ou configuração do utilizador), poderemos considerar resoluções alternativas caso a caso. 
              Por favor contacte a nossa equipa de suporte dentro de 48 horas após a compra se experimentar tais problemas.
            </p>
            <p className="mt-2">
              <strong>Problemas considerados para análise:</strong>
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Falha no sistema de entrega do Google Drive</li>
              <li>Link de acesso inativo ou corrompido</li>
              <li>Ficheiros danificados no momento da entrega</li>
            </ul>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">5. Suporte e Assistência</h3>
            <p>
              Embora não ofereçamos reembolsos, estamos comprometidos em garantir que pode usar os workflows com sucesso:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Suporte por email para questões técnicas</li>
              <li>Atualizações e adições regulares à biblioteca de workflows</li>
              <li>Documentação clara para implementação dos workflows</li>
              <li>Comunidade de utilizadores para troca de experiências</li>
            </ul>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">6. Direitos do Consumidor</h3>
            <p>
              Nada nesta política afeta os seus direitos estatutários ao abrigo das leis de proteção ao consumidor aplicáveis. 
              Se acredita que houve uma violação material do contrato ou representação enganosa, por favor contacte-nos 
              para discutir o assunto.
            </p>
            <p className="mt-2">
              <strong>Legislação Aplicável:</strong>
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Reino Unido: Consumer Rights Act 2015</li>
              <li>Brasil: Código de Defesa do Consumidor (Lei 8.078/90)</li>
              <li>União Europeia: Diretiva 2011/83/UE (Direitos dos Consumidores)</li>
            </ul>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-white mb-3">7. Contacte-nos</h3>
            <p>
              Se tem perguntas ou precisa de assistência, por favor contacte-nos:
            </p>
            <div className="mt-4 p-4 bg-slate-700/50 rounded-lg space-y-3">
              <div>
                <p className="font-bold text-white">IAHub360 Ltd (Reino Unido)</p>
                <p>Número de Registro: 16626733</p>
                <p>Endereço: 124-128 City Road, EC1V 2NX, London, UK</p>
                <p>Email: support@nextrustx.com</p>
                <p>Tempo de Resposta: 24-48 horas</p>
              </div>
              <div className="pt-3 border-t border-slate-600">
                <p className="font-bold text-white">NexTrustX Brasil</p>
                <p>CNPJ: 65.764.339/0001-00</p>
              </div>
            </div>
          </section>
          
          <div className="mt-8 pt-6 border-t border-slate-700">
            <p className="text-sm text-slate-500">
              Última atualização: {new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>
      </div>
    </Modal>
  )
}

// ============ FOOTER ============
function Footer() {
  const [showTerms, setShowTerms] = useState(false)
  const [showRefund, setShowRefund] = useState(false)
  
  return (
    <>
      <footer className="relative bg-slate-900/50 border-t border-slate-800 py-12 px-4 mt-auto">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 relative">
                  <Image
                    src="/logo.jpg"
                    alt="NexTrustX Logo"
                    fill
                    className="rounded-full"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-white">NexTrustX Flow</h3>
                  <p className="text-xs text-slate-500">by IAHub360 Ltd</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm">
                O Maior Arsenal de Automação n8n
              </p>
            </div>
            
            {/* Contact */}
            <div>
              <h4 className="font-bold text-white mb-4">Contacto</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <a href="mailto:support@nextrustx.com" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                  <Mail className="w-4 h-4" />
                  support@nextrustx.com
                </a>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>124-128 City Road, EC1V 2NX, London, UK</span>
                </div>
              </div>
            </div>
            
            {/* Resources */}
            <div>
              <h4 className="font-bold text-white mb-4">Recursos</h4>
              <div className="space-y-2">
                <a 
                  href="https://nexflowx.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-blue-400 transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  Casos de Uso Reais
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
            
            {/* Legal */}
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <div className="space-y-2">
                <button 
                  onClick={() => setShowTerms(true)}
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-blue-400 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Termos e Condições
                </button>
                <button 
                  onClick={() => setShowRefund(true)}
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-blue-400 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Política de Reembolso
                </button>
              </div>
            </div>
          </div>
          
          {/* Company Details */}
          <div className="border-t border-slate-800 pt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                <span>IAHub360 Ltd (Nº de Registro: 16626733)</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                <span>NexTrustX Brasil (CNPJ: 65.764.339/0001-00)</span>
              </div>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="mt-8 text-center text-xs text-slate-600">
            <p>© {new Date().getFullYear()} IAHub360 Ltd. All rights reserved.</p>
            <p className="mt-1">
              n8n is a registered trademark of n8n GmbH. NexTrustX Flow is an independent product and is not affiliated with or endorsed by n8n GmbH.
            </p>
          </div>
        </div>
      </footer>
      
      <TermsModal isOpen={showTerms} onClose={() => setShowTerms(false)} />
      <RefundPolicyModal isOpen={showRefund} onClose={() => setShowRefund(false)} />
    </>
  )
}

// ============ MAIN PAGE ============
export default function Home() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const openCheckout = useCallback(() => setIsCheckoutOpen(true), []);
  const closeCheckout = useCallback(() => setIsCheckoutOpen(false), []);

  return (
    <StripeCheckoutContext.Provider value={{ isOpen: isCheckoutOpen, openCheckout, closeCheckout }}>
      <main className="relative min-h-screen flex flex-col bg-[#0F172A]">
        <AnimatedNodesBackground />
        
        <div className="relative z-10 flex-1">
          <HeroSection />
          <EcosystemSection />
          <UseCasesSection />
          <VideoSection />
          <PricingSection />
        </div>
        
        <Footer />
        
        {/* Stripe Checkout Modal */}
        <StripeCheckoutModal isOpen={isCheckoutOpen} onClose={closeCheckout} />
      </main>
    </StripeCheckoutContext.Provider>
  )
}
