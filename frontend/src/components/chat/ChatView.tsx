'use client'

import React, { useState, useEffect, useRef } from 'react'
import {
  Send,
  Bot,
  User,
  Plus,
  Trash2,
  Sparkles,
  Loader2,
  MessageSquare,
  Paperclip,
  Languages,
  X,
  CloudSun,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { chatApi } from '@/services/api'
import type { ConversationItem, ChatMessageItem } from '@/types/prediction'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'
import { cn, resolveImageUrl } from '@/lib/utils'

interface ChatViewProps {
  onNavigate?: (tab: 'dashboard' | 'analyze' | 'chat' | 'history') => void
  initialPrompt?: string
}

const SUGGESTED_PROMPTS = [
  { label: '🌦️ Kal Barish Hogi Kya?', text: 'kal mere area me baarish hogi kya aur kya karu?' },
  { label: '🧪 Fertilizer vs Weather', text: 'kal field me fertilizer dalu kya?' },
  { label: '🍅 Tomato Blight', text: 'My tomato leaves have brown concentric spots, what should I do?' },
  { label: '🌿 पीले पत्ते', text: 'मेरे टमाटर के पत्ते पीले पड़ रहे हैं, क्या करूं?' },
  { label: '🥔 Aloo Jhulsa', text: 'alu ke patto pe kale daag hai aur paudha sukh raha hai' },
  { label: '🌾 Rice Growth', text: 'धान के पौधे की बढ़वार रुक गई है, कौन सा खाद डालें?' },
  { label: '🐛 Keede & Pests', text: 'Paudho me safed makhi aur mawa hatane ka desi upay bataiye' },
  { label: '☀️ Heat Stress', text: 'bahut garmi pad rahi hai fasal ko kaise bachau?' },
  { label: '💨 Tez Hawa', text: 'tez hawa chalne wali hai kya aur paudho ko kaise bachayein?' },
]

export function ChatView({ onNavigate, initialPrompt }: ChatViewProps) {
  const { user } = useAuth()
  const { currentLang, t } = useLanguage()

  const [conversations, setConversations] = useState<ConversationItem[]>([])
  const [activeConvId, setActiveConvId] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessageItem[]>([])
  const [inputMessage, setInputMessage] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState<'auto' | 'english' | 'hindi' | 'hinglish' | 'marathi'>('auto')
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isLoadingMessages, setIsLoadingMessages] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Voice States (Mic & Speaker)
  const [isListening, setIsListening] = useState(false)
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null)
  const recognitionRef = useRef<any>(null)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isSending])

  useEffect(() => {
    loadConversations()
  }, [])

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      handleSendMessage(initialPrompt)
    }
  }, [initialPrompt])

  const loadConversations = async () => {
    try {
      const convs = await chatApi.getConversations()
      setConversations(convs)
      if (convs.length > 0 && !activeConvId) {
        selectConversation(convs[0].id)
      } else if (convs.length === 0) {
        handleNewConversation()
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load conversations')
    }
  }

  const selectConversation = async (convId: string) => {
    setActiveConvId(convId)
    setIsLoadingMessages(true)
    setError(null)
    try {
      const msgs = await chatApi.getMessages(convId)
      setMessages(msgs)
    } catch (err: any) {
      setError(err.message || 'Failed to load messages')
    } finally {
      setIsLoadingMessages(false)
    }
  }

  const handleNewConversation = async () => {
    try {
      const conv = await chatApi.createConversation('New Consultation')
      setConversations((prev) => [conv, ...prev])
      selectConversation(conv.id)
    } catch (err: any) {
      setError(err.message || 'Failed to create new chat')
    }
  }

  const handleDeleteConversation = async (convId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      await chatApi.deleteConversation(convId)
      setConversations((prev) => prev.filter((c) => c.id !== convId))
      if (activeConvId === convId) {
        const remaining = conversations.filter((c) => c.id !== convId)
        if (remaining.length > 0) {
          selectConversation(remaining[0].id)
        } else {
          setMessages([])
          setActiveConvId(null)
        }
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete chat')
    }
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedImage(file)
      setImagePreview(URL.createObjectURL(file))
    }
    e.target.value = ''
  }

  // Voice recognition and synthesis setup
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices()
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices()
      }
    }
  }, [])

  // Helper to find Indian voices (Marathi, Hindi, English)
  const getIndianVoice = (targetLang: 'mr-IN' | 'hi-IN' | 'en-IN'): SpeechSynthesisVoice | null => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null
    const voices = window.speechSynthesis.getVoices()
    if (!voices || voices.length === 0) return null

    if (targetLang === 'mr-IN') {
      const mrVoice = voices.find(v => 
        v.lang.toLowerCase().replace('_', '-').startsWith('mr') || 
        v.name.toLowerCase().includes('marathi') ||
        v.name.includes('मराठी')
      )
      if (mrVoice) return mrVoice

      const hiVoice = voices.find(v => 
        v.lang.toLowerCase().replace('_', '-').startsWith('hi') || 
        v.name.toLowerCase().includes('hindi') ||
        v.name.includes('हिन्दी') ||
        v.name.toLowerCase().includes('heera') ||
        v.name.toLowerCase().includes('kalpana') ||
        v.name.toLowerCase().includes('ravi') ||
        v.name.toLowerCase().includes('swara') ||
        v.name.toLowerCase().includes('madhur')
      )
      if (hiVoice) return hiVoice
    }

    if (targetLang === 'hi-IN') {
      const hiVoice = voices.find(v => 
        v.lang.toLowerCase().replace('_', '-').startsWith('hi') || 
        v.name.toLowerCase().includes('hindi') ||
        v.name.includes('हिन्दी') ||
        v.name.toLowerCase().includes('heera') ||
        v.name.toLowerCase().includes('kalpana') ||
        v.name.toLowerCase().includes('ravi') ||
        v.name.toLowerCase().includes('swara') ||
        v.name.toLowerCase().includes('madhur')
      )
      if (hiVoice) return hiVoice
    }

    const enInVoice = voices.find(v => 
      v.lang.toLowerCase().replace('_', '-').startsWith('en-in') || 
      v.name.toLowerCase().includes('india') ||
      v.name.toLowerCase().includes('neerja') ||
      v.name.toLowerCase().includes('prabhat')
    )
    if (enInVoice) return enInVoice

    return null
  }

  // Detect message language for accurate voice synthesis
  const detectMessageLanguage = (text: string): 'mr-IN' | 'hi-IN' | 'en-IN' => {
    if (/[\u0900-\u097F]/.test(text)) {
      const isMarathi = /[\u0933]|आहे|नाही|पिकासाठी|शेतकरी|खत|पाऊस|उपाय|नफा|विमा|बाजार|फवारणी|सल्ला|पेरणी|उत्पादन|करावे|करावी|पाहिजे|भावात|विक्री|टोमॅटो|झाडांना|झाडांची|नमस्कार|भाऊ|मित्र|मित्रांनो|नुकसान|घ्यावे|करावे/i.test(text) || selectedLanguage === 'marathi' || (selectedLanguage === 'auto' && currentLang === 'mr')
      return isMarathi ? 'mr-IN' : 'hi-IN'
    }

    if (selectedLanguage === 'marathi' || (selectedLanguage === 'auto' && currentLang === 'mr')) return 'mr-IN'
    if (selectedLanguage === 'hindi' || (selectedLanguage === 'auto' && currentLang === 'hi')) return 'hi-IN'
    return 'en-IN'
  }

  // Voice Input (Microphone Speech-to-Text)
  const toggleSpeechRecognition = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) {
      alert('Voice input is not supported in this browser. Please use Chrome, Edge, or a modern browser.')
      return
    }

    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
      return
    }

    try {
      const recognition = new SpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = true

      // Dynamic language targeting
      let targetLang = 'en-IN'
      if (selectedLanguage === 'marathi' || (selectedLanguage === 'auto' && currentLang === 'mr')) {
        targetLang = 'mr-IN'
      } else if (selectedLanguage === 'hindi' || selectedLanguage === 'hinglish' || (selectedLanguage === 'auto' && currentLang === 'hi')) {
        targetLang = 'hi-IN'
      } else {
        targetLang = 'en-IN'
      }

      recognition.lang = targetLang

      const baseText = inputMessage.trim()

      recognition.onstart = () => {
        setIsListening(true)
      }

      recognition.onresult = (event: any) => {
        let fullTranscript = ''
        for (let i = 0; i < event.results.length; i++) {
          fullTranscript += event.results[i][0].transcript
        }
        fullTranscript = fullTranscript.trim()
        if (fullTranscript) {
          setInputMessage(baseText ? `${baseText} ${fullTranscript}` : fullTranscript)
        }
      }

      recognition.onerror = () => {
        setIsListening(false)
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      recognitionRef.current = recognition
      recognition.start()
    } catch (e) {
      console.error(e)
      setIsListening(false)
    }
  }

  // Voice Output (Speech Synthesis for Bot replies with Auto Indian Voice)
  const toggleSpeakMessage = (msgId: string, text: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported on this browser.')
      return
    }

    if (speakingMsgId === msgId) {
      window.speechSynthesis.cancel()
      setSpeakingMsgId(null)
      return
    }

    window.speechSynthesis.cancel()
    const cleanText = text.replace(/[*#_`]/g, '').trim()
    const targetLang = detectMessageLanguage(cleanText)
    const utterance = new SpeechSynthesisUtterance(cleanText)
    utterance.lang = targetLang
    utterance.rate = 0.92

    const indianVoice = getIndianVoice(targetLang)
    if (indianVoice) {
      utterance.voice = indianVoice
    }

    utterance.onend = () => setSpeakingMsgId(null)
    utterance.onerror = () => setSpeakingMsgId(null)

    window.speechSynthesis.speak(utterance)
    setSpeakingMsgId(msgId)
  }

  const handleSendMessage = async (textOverride?: string) => {
    const textToSend = (textOverride || inputMessage).trim()
    if ((!textToSend && !selectedImage) || isSending) return

    let targetConvId = activeConvId
    if (!targetConvId) {
      try {
        const newConv = await chatApi.createConversation(textToSend.slice(0, 30) || 'Crop Consultation')
        setConversations((prev) => [newConv, ...prev])
        targetConvId = newConv.id
        setActiveConvId(newConv.id)
      } catch {
        return
      }
    }

    const currentImgPreview = imagePreview
    setInputMessage('')
    setSelectedImage(null)
    setImagePreview(null)
    setIsSending(true)

    const tempUserMsg: ChatMessageItem = {
      id: `temp_${Date.now()}`,
      role: 'user',
      content: textToSend || '[Attached Leaf Photo]',
      image: currentImgPreview || undefined,
      createdAt: Date.now(),
    }
    setMessages((prev) => [...prev, tempUserMsg])

    try {
      const res = await chatApi.sendMessage(targetConvId, tempUserMsg.content, {
        language: selectedLanguage,
        image_url: currentImgPreview || undefined,
      })
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== tempUserMsg.id),
        res.userMessage,
        res.assistantMessage,
      ])
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: 'assistant',
          content: `⚠️ Failed to get advice: ${err.message || 'Server error'}. Please try again.`,
          createdAt: Date.now(),
        },
      ])
    } finally {
      setIsSending(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex h-[calc(100vh-110px)] max-w-7xl mx-auto overflow-hidden rounded-3xl border border-border/80 bg-card/60 shadow-2xl backdrop-blur-xl">
      {/* Sidebar: Conversation List */}
      <div className="hidden md:flex w-72 flex-col border-r border-border/60 bg-secondary/30">
        <div className="flex items-center justify-between p-4 border-b border-border/50">
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary" />
            <h3 className="font-display font-bold text-sm text-foreground">AI Krishi Assistant</h3>
          </div>
          <button
            type="button"
            onClick={handleNewConversation}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
            title="New Chat"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {/* Suggested Quick Topics */}
        <div className="p-3 border-b border-border/40">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
            Quick Topics
          </p>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_PROMPTS.slice(0, 4).map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(p.text)}
                className="rounded-lg border border-border/60 bg-card/50 px-2 py-1 text-[11px] text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors truncate max-w-full"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Conversation History List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {conversations.length === 0 ? (
            <p className="p-4 text-center text-xs text-muted-foreground">No chats yet. Start a consultation!</p>
          ) : (
            conversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => selectConversation(conv.id)}
                className={cn(
                  'group flex items-center justify-between rounded-xl px-3 py-2.5 text-xs transition-all cursor-pointer',
                  activeConvId === conv.id
                    ? 'bg-primary/15 text-primary font-semibold border border-primary/30'
                    : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
                )}
              >
                <div className="flex items-center gap-2 truncate">
                  <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{conv.title || 'Crop Advice'}</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => handleDeleteConversation(conv.id, e)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-rose-400 transition-opacity"
                  title="Delete chat"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col overflow-hidden bg-card/40">
        {/* Chat Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 bg-secondary/20 p-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/20 text-primary">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display text-sm sm:text-base font-bold text-foreground flex items-center gap-2">
                Krishi AI Agronomist
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                  Bhashini Enabled
                </span>
              </h4>
              <p className="text-[11px] text-muted-foreground">
                24/7 Crop Doctor • Hinglish, Hindi, Marathi & English
              </p>
            </div>
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-2">
            <Languages className="h-4 w-4 text-muted-foreground hidden sm:block" />
            <select
              value={selectedLanguage}
              onChange={(e: any) => setSelectedLanguage(e.target.value)}
              className="rounded-xl border border-border/80 bg-secondary/80 px-2.5 py-1 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
            >
              <option value="auto">🌐 Auto Detect</option>
              <option value="marathi">🇮🇳 मराठी (Marathi)</option>
              <option value="hindi">🇮🇳 हिन्दी (Hindi)</option>
              <option value="hinglish">🇮🇳 Hinglish</option>
              <option value="english">🇬🇧 English</option>
            </select>
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {isLoadingMessages ? (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center p-6 animate-fade-in">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary mb-4">
                <Sparkles className="h-8 w-8" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">Ask Krishi AI Anything</h3>
              <p className="mt-1 text-xs text-muted-foreground max-w-sm">
                Speak or type in Hindi, Marathi, Hinglish, or English. You can even attach photos of diseased leaves!
              </p>

              {/* Quick Prompts */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-md">
                {SUGGESTED_PROMPTS.slice(0, 4).map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendMessage(p.text)}
                    className="rounded-2xl border border-border/80 bg-secondary/40 p-3 text-left text-xs text-muted-foreground hover:border-primary/50 hover:bg-secondary hover:text-foreground transition-all"
                  >
                    <span className="font-semibold block text-foreground mb-0.5">{p.label}</span>
                    <span className="text-[11px] truncate block opacity-80">{p.text}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user'
              const timeStr = new Date(msg.createdAt).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })

              return (
                <div
                  key={msg.id}
                  className={cn('flex gap-3', isUser ? 'justify-end' : 'justify-start')}
                >
                  {!isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}

                  <div
                    className={cn(
                      'relative max-w-[85%] sm:max-w-xl rounded-3xl p-4 text-xs sm:text-sm leading-relaxed shadow-md',
                      isUser
                        ? 'rounded-tr-none bg-primary text-primary-foreground'
                        : 'rounded-tl-none border border-border/60 bg-secondary/50 text-foreground'
                    )}
                  >
                    {msg.image && (
                      <div className="mb-3 overflow-hidden rounded-2xl border border-border/60">
                        <img
                          src={resolveImageUrl(msg.image)}
                          alt="Attached leaf"
                          className="h-36 w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="whitespace-pre-wrap">{msg.content}</div>

                    <div
                      className={cn(
                        'mt-2 flex items-center justify-between text-[10px]',
                        isUser ? 'text-primary-foreground/70' : 'text-muted-foreground'
                      )}
                    >
                      {!isUser ? (
                        <button
                          type="button"
                          onClick={() => toggleSpeakMessage(msg.id, msg.content)}
                          className={cn(
                            'inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-semibold transition-colors',
                            speakingMsgId === msg.id
                              ? 'bg-rose-500/20 text-rose-400'
                              : 'bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground'
                          )}
                          title="Listen to response (Bhashini Voice)"
                        >
                          {speakingMsgId === msg.id ? (
                            <>
                              <VolumeX className="h-3 w-3" />
                              <span>Stop Voice</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-3 w-3" />
                              <span>{t('readResponse', 'Listen')}</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <div />
                      )}
                      <span>{timeStr}</span>
                    </div>
                  </div>

                  {isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              )
            })
          )}

          {isSending && (
            <div className="flex gap-3 justify-start items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                <Bot className="h-4 w-4" />
              </div>
              <div className="rounded-2xl rounded-tl-none border border-border bg-card p-3 text-xs flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                <span>CropGuard AI is generating agronomic advice...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Attached Image Preview Banner */}
        {imagePreview && (
          <div className="flex items-center gap-3 border-t border-border/40 bg-card/40 px-4 py-2">
            <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-primary">
              <img src={imagePreview} alt="Attached" className="h-full w-full object-cover" />
            </div>
            <p className="text-xs text-muted-foreground flex-1 truncate">Leaf image attached for analysis</p>
            <button
              type="button"
              onClick={() => {
                setSelectedImage(null)
                setImagePreview(null)
              }}
              className="rounded-full p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Voice Listening Active Indicator Banner */}
        {isListening && (
          <div className="flex items-center justify-between border-t border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-400 animate-pulse">
            <div className="flex items-center gap-2">
              <Mic className="h-4 w-4" />
              <span>{t('micListening', 'Listening... Speak in English, Hindi, or Marathi')}</span>
            </div>
            <button
              type="button"
              onClick={toggleSpeechRecognition}
              className="rounded-md bg-rose-500/20 px-2 py-0.5 text-[10px] uppercase tracking-wide hover:bg-rose-500/30"
            >
              Stop
            </button>
          </div>
        )}

        {/* Input Box with Mic and Attachments */}
        <div className="border-t border-border/60 bg-card/30 p-3 sm:p-4">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageSelect}
          />

          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSendMessage()
            }}
            className="relative flex items-end gap-2"
          >
            {/* Attachment Button */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border bg-secondary text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
              title="Attach Leaf Photo"
            >
              <Paperclip className="h-4 w-4" />
            </button>

            {/* Voice Mic Button (Bhashini Speech Recognition) */}
            <button
              type="button"
              onClick={toggleSpeechRecognition}
              className={cn(
                'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all',
                isListening
                  ? 'border-rose-500 bg-rose-500 text-white shadow-lg animate-pulse'
                  : 'border-border bg-secondary text-muted-foreground hover:text-primary hover:border-primary/50'
              )}
              title={t('micStartPrompt', 'Voice Input (Mic)')}
            >
              {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>

            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                currentLang === 'mr'
                  ? 'मराठी, हिंदी किंवा इंग्रजीत विचारा: उदा. "टोमॅटो करपा उपाय", "उद्या पाऊस पडेल का?"...'
                  : currentLang === 'hi'
                  ? 'हिंदी या हिंग्लिश में पूछें: उदा. "कल बारिश होगी क्या?", "टमाटर का झुलसा रोग उपाय"...'
                  : 'Ask in English, हिन्दी, or Marathi: e.g. "kal barish hogi kya?", "tomato blight treatment"...'
              }
              rows={1}
              className="max-h-32 min-h-[44px] flex-1 resize-none rounded-2xl border border-border bg-secondary/60 py-3 pl-4 pr-10 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />

            <button
              type="submit"
              disabled={(!inputMessage.trim() && !selectedImage) || isSending}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm transition-transform hover:scale-105 active:scale-95 disabled:opacity-40"
            >
              {isSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </button>
          </form>
          <p className="mt-1.5 text-center text-[10px] text-muted-foreground">
            {currentLang === 'mr'
              ? 'संदेश पाठवण्यासाठी Enter दाबा, बोलण्यासाठी माइक आयकॉनवर क्लिक करा'
              : 'Press Enter to send, click Microphone to speak in Hindi/Marathi'}
          </p>
        </div>
      </div>
    </div>
  )
}
