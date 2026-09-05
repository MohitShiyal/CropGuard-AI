'use client'

import React, { useState, useEffect, useRef } from 'react'
import {
  X,
  Send,
  Bot,
  User,
  Plus,
  Trash2,
  Sparkles,
  Loader2,
  MessageSquare,
  Paperclip,
  Image as ImageIcon,
} from 'lucide-react'
import { chatApi } from '@/services/api'
import type { ConversationItem, ChatMessageItem } from '@/types/prediction'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

interface ChatAssistantProps {
  isOpen: boolean
  onClose: () => void
  onRequireAuth: () => void
}

const HINGLISH_PROMPTS = [
  '🌱 Tamatar ke patte peele ho rahe hain kya karu?',
  '🥔 Alu ke patto par daag hain aur paudha sukh raha hai',
  '🐛 Keede aur mawa hatane ka desi upay bataiye',
  '🧪 Fasal me konsa khaad dalna chahiye?',
  '💧 Pani kitna aur kab dena chahiye?',
]

export function ChatAssistant({ isOpen, onClose, onRequireAuth }: ChatAssistantProps) {
  const { isAuthenticated, user } = useAuth()
  const { t } = useLanguage()

  const [conversations, setConversations] = useState<ConversationItem[]>([])
  const [activeConvId, setActiveConvId] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessageItem[]>([])
  const [inputMessage, setInputMessage] = useState('')
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isLoadingMessages, setIsLoadingMessages] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isSending])

  useEffect(() => {
    if (isOpen && isAuthenticated) {
      loadConversations()
    }
  }, [isOpen, isAuthenticated])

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

  const handleSendMessage = async (textOverride?: string) => {
    const textToSend = (textOverride || inputMessage).trim()
    if ((!textToSend && !selectedImage) || isSending) return

    if (!isAuthenticated) {
      onRequireAuth()
      return
    }

    let targetConvId = activeConvId
    if (!targetConvId) {
      try {
        const newConv = await chatApi.createConversation(textToSend.slice(0, 30) || 'Image Consultation')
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

    // Optimistic user message
    const tempUserMsg: ChatMessageItem = {
      id: `temp_${Date.now()}`,
      role: 'user',
      content: textToSend || 'Ye mere paudhe ki photo hai, isme kya problem hai?',
      image: currentImgPreview || undefined,
      createdAt: Date.now(),
    }
    setMessages((prev) => [...prev, tempUserMsg])

    try {
      const res = await chatApi.sendMessage(targetConvId, tempUserMsg.content)
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== tempUserMsg.id),
        { ...res.userMessage, image: currentImgPreview || res.userMessage.image },
        res.assistantMessage,
      ])
    } catch (err: any) {
      setError(err.message || 'Failed to send message')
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

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4 backdrop-blur-md animate-fade-in">
      <div className="relative flex h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-border glass shadow-2xl">
        {/* Left Sidebar (Conversations) */}
        <div className="hidden w-72 flex-col border-r border-border/60 bg-card/50 md:flex">
          <div className="flex items-center justify-between border-b border-border/60 p-4">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Bot className="h-4 w-4" />
              </span>
              <span className="font-display text-sm font-bold">Kisan AI Assistant</span>
            </div>
            <button
              type="button"
              onClick={handleNewConversation}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-secondary text-foreground hover:border-primary/50"
              title="New Chat"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => selectConversation(conv.id)}
                className={cn(
                  'group flex items-center justify-between rounded-xl px-3 py-2.5 text-xs transition-colors cursor-pointer',
                  activeConvId === conv.id
                    ? 'bg-primary/15 font-semibold text-primary'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                )}
              >
                <div className="flex items-center gap-2 truncate">
                  <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{conv.title}</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => handleDeleteConversation(conv.id, e)}
                  className="opacity-0 group-hover:opacity-100 hover:text-destructive p-1"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Message View */}
        <div className="flex flex-1 flex-col bg-background/50">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-border/60 px-6 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-primary">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-foreground">
                  CropGuard AI · Krishi Salahkar
                </h4>
                <p className="text-[11px] text-muted-foreground">
                  Hinglish me poochiye: Bimari, keede, peele patte, khaad v desi upchar
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleNewConversation}
                className="inline-flex md:hidden items-center gap-1 rounded-full border border-border px-3 py-1 text-xs text-foreground"
              >
                <Plus className="h-3.5 w-3.5" />
                New
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Quick Suggestion Pills */}
          <div className="flex gap-2 overflow-x-auto border-b border-border/30 bg-card/30 px-4 py-2 text-xs no-scrollbar">
            {HINGLISH_PROMPTS.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(p)}
                className="shrink-0 rounded-full border border-border/60 bg-secondary/40 px-3 py-1 text-[11px] text-muted-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-foreground"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {!isAuthenticated ? (
              <div className="flex h-full flex-col items-center justify-center text-center p-6">
                <Bot className="h-12 w-12 text-primary/40 mb-3" />
                <h4 className="font-bold text-lg">Sign in to use Hinglish AI Chat</h4>
                <p className="text-xs text-muted-foreground max-w-sm mt-1 mb-4">
                  Apne account me login karein taaki aapki kheti ki salah aur chat history hamesha surakshit rahe.
                </p>
                <button
                  type="button"
                  onClick={onRequireAuth}
                  className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
                >
                  Sign In / Register
                </button>
              </div>
            ) : isLoadingMessages ? (
              <div className="flex h-full items-center justify-center text-muted-foreground gap-2">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
                <span className="text-xs">Salla history load ho rahi hai...</span>
              </div>
            ) : (
              messages.map((msg) => {
                const isUser = msg.role === 'user'
                const timeStr = new Date(msg.createdAt).toLocaleTimeString(undefined, {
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
                        'max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-sm',
                        isUser
                          ? 'bg-primary text-primary-foreground rounded-tr-none'
                          : 'border border-border/80 bg-card/80 text-foreground rounded-tl-none whitespace-pre-wrap'
                      )}
                    >
                      {msg.image && (
                        <div className="mb-2 max-w-xs overflow-hidden rounded-xl border border-border">
                          <img src={msg.image} alt="Uploaded leaf" className="h-36 w-full object-cover" />
                        </div>
                      )}
                      <div>{msg.content}</div>
                      <div
                        className={cn(
                          'mt-1.5 text-[10px] text-right',
                          isUser ? 'text-primary-foreground/70' : 'text-muted-foreground'
                        )}
                      >
                        {timeStr}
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
                  <span>CropGuard AI jawab likh raha hai...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Image Preview if selected */}
          {imagePreview && (
            <div className="flex items-center gap-3 border-t border-border/40 bg-card/40 px-4 py-2">
              <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-primary">
                <img src={imagePreview} alt="Attached" className="h-full w-full object-cover" />
              </div>
              <p className="text-xs text-muted-foreground flex-1 truncate">Photo attached</p>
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

          {/* Message Input Box */}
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
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border bg-secondary text-muted-foreground hover:text-foreground hover:border-primary/50"
                title="Attach Leaf Photo"
              >
                <Paperclip className="h-4 w-4" />
              </button>

              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Hinglish me likhein: e.g. 'mere tamatar ke patte peele ho rahe hai kya karu'..."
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
              Type Hindi in English alphabet · Press <b>Enter</b> to send, <b>Shift + Enter</b> for new line
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
