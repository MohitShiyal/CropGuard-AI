'use client'

import React, { useState } from 'react'
import { Leaf, Lock, Mail, User, Eye, EyeOff, Loader2, Sparkles, ShieldCheck, Activity, Bot } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'

interface AuthPageProps {
  initialMode?: 'login' | 'signup'
  onAuthSuccess?: () => void
}

export function AuthPage({ initialMode = 'login', onAuthSuccess }: AuthPageProps) {
  const { login, signup } = useAuth()
  const { t } = useLanguage()
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (mode === 'signup') {
      if (!name.trim()) {
        setError('Please enter your full name.')
        return
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.')
        return
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match. Please verify.')
        return
      }
    }

    setIsLoading(true)
    try {
      if (mode === 'login') {
        await login(email, password)
      } else {
        await signup(name, email, password)
      }
      if (onAuthSuccess) onAuthSuccess()
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check your credentials.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background px-4 py-12">
      {/* Glowing Agronomic Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute left-1/2 top-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/20 blur-[130px] animate-pulse-glow" />
        <div className="absolute right-[10%] bottom-10 h-72 w-72 rounded-full bg-accent/20 blur-[120px]" />
      </div>

      <div className="mx-auto grid w-full max-w-5xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left Hero / Brand Card */}
        <div className="hidden flex-col justify-center space-y-6 lg:flex">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg glow-primary">
              <Leaf className="h-7 w-7" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
                CropGuard<span className="text-primary"> AI</span>
              </h1>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Smart Agriculture Platform
              </p>
            </div>
          </div>

          <h2 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground">
            AI-Powered Crop Health, Disease Detection & <span className="text-gradient">Krishi Salahkar</span>
          </h2>

          <p className="text-sm leading-relaxed text-muted-foreground">
            Sign in to access real-time PyTorch leaf disease scanning, computer vision severity diagnosis, 
            prescriptions in English, हिन्दी & Hinglish, and private cloud scan history.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-3 rounded-2xl border border-border/80 glass p-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Activity className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-foreground">94%+ Accurate</p>
                <p className="text-xs text-muted-foreground">ResNet-18 Deep Vision</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-border/80 glass p-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-foreground">24/7 AI Assistant</p>
                <p className="text-xs text-muted-foreground">English, हिन्दी & Hinglish</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Auth Box */}
        <div className="relative w-full rounded-3xl border border-border glass p-6 sm:p-10 shadow-2xl animate-fade-in">
          {/* Header Mobile Brand */}
          <div className="mb-6 text-center lg:hidden">
            <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
              <Leaf className="h-6 w-6" />
            </div>
            <h2 className="font-display text-xl font-bold">CropGuard AI</h2>
          </div>

          {/* Mode Switch Tabs */}
          <div className="mb-6 flex rounded-2xl border border-border bg-secondary/50 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login')
                setError(null)
              }}
              className={`flex-1 rounded-xl py-2 text-xs font-bold transition-all ${
                mode === 'login'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup')
                setError(null)
              }}
              className={`flex-1 rounded-xl py-2 text-xs font-bold transition-all ${
                mode === 'signup'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Create Account
            </button>
          </div>

          <div className="mb-5 text-center">
            <h3 className="font-display text-2xl font-bold tracking-tight">
              {mode === 'login' ? 'Welcome Back 👋' : 'Join CropGuard AI 🌱'}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {mode === 'login'
                ? 'Sign in to access your farm dashboard, AI assistant, and scan records.'
                : 'Create your free account to track crops and protect your harvest.'}
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs font-medium text-destructive">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'signup' && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-muted-foreground">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ramesh Patel"
                    className="w-full rounded-xl border border-border bg-secondary/60 py-2.5 pl-10 pr-4 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="farmer@example.com"
                  className="w-full rounded-xl border border-border bg-secondary/60 py-2.5 pl-10 pr-4 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-border bg-secondary/60 py-2.5 pl-10 pr-10 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-muted-foreground">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-border bg-secondary/60 py-2.5 pl-10 pr-4 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60 glow-primary"
            >
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-5 text-center text-xs text-muted-foreground">
            {mode === 'login' ? (
              <>
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup')
                    setError(null)
                  }}
                  className="font-bold text-primary underline underline-offset-2 hover:opacity-80"
                >
                  Create Account
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('login')
                    setError(null)
                  }}
                  className="font-bold text-primary underline underline-offset-2 hover:opacity-80"
                >
                  Sign In
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
