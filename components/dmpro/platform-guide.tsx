'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDownLeft, ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, MessageSquareText, MousePointer2, Sparkles, X } from 'lucide-react'
import { navigation, type PageId } from './mock-data'

const steps: { page: PageId; title: string; description: string; kicker: string; previewTitle: string; previewDescription: string; action: string; cards: { label: string; value: string; detail: string }[] }[] = [
  { page: 'overview', title: 'Meet your outreach workspace', description: 'Your overview brings your outreach together. See what’s happening, keep track of progress, and know where to go next.', kicker: 'YOUR STARTING POINT', previewTitle: 'Good morning, Olivia', previewDescription: 'Here’s what’s happening with your outreach today.', action: 'Create campaign', cards: [{ label: 'Messages sent', value: '2,846', detail: '+18.6% this month' }, { label: 'Replies received', value: '421', detail: '14.8% reply rate' }, { label: 'Active campaigns', value: '3', detail: 'Across your accounts' }] },
  { page: 'accounts', title: 'Connect your X accounts', description: 'Start by connecting the accounts you’ll use for outreach. Keep an eye on each account and its activity in one place.', kicker: 'STEP 01 · CONNECT', previewTitle: 'Your X accounts', previewDescription: 'Manage the accounts behind your outreach.', action: 'Connect account', cards: [{ label: 'Olivia Chen', value: '@oliviabuilds', detail: 'Connected' }, { label: 'Marcus Reed', value: '@marcusgrows', detail: 'Connected' }, { label: 'Studio North', value: '@studionorthco', detail: 'Connected' }] },
  { page: 'discover', title: 'Find the right people', description: 'Use Discover leads to find people who fit your audience, then bring promising profiles into your workspace.', kicker: 'STEP 02 · DISCOVER', previewTitle: 'Discover leads', previewDescription: 'Find the people you want to start a conversation with.', action: 'Find leads', cards: [{ label: 'Search by', value: 'Keywords', detail: 'Find relevant profiles' }, { label: 'Explore', value: 'Communities', detail: 'Discover shared interests' }, { label: 'Save', value: 'Your leads', detail: 'Build your audience' }] },
  { page: 'leads', title: 'Organize your leads', description: 'Keep your contacts in one place. Review their details and follow each conversation as it moves forward.', kicker: 'STEP 03 · ORGANIZE', previewTitle: 'Lead manager', previewDescription: 'A clearer view of the people you’re reaching.', action: 'Add lead', cards: [{ label: 'Sarah Park', value: '@sarahpark', detail: 'Interested' }, { label: 'James Wilson', value: '@jwilsonbuilds', detail: 'Contacted' }, { label: 'Priya Nair', value: '@priyanair', detail: 'New' }] },
  { page: 'campaigns', title: 'Build a thoughtful campaign', description: 'Choose your audience and sending account, personalize your message, and set a follow-up plan before you launch.', kicker: 'STEP 04 · REACH OUT', previewTitle: 'Campaigns', previewDescription: 'Plan a sequence and learn from every reply.', action: 'New campaign', cards: [{ label: 'SaaS founders — Q4', value: 'Active', detail: '842 messages sent' }, { label: 'Design partners outreach', value: 'Active', detail: '14.3% reply rate' }, { label: 'Indie makers November', value: 'Paused', detail: 'Ready when you are' }] },
  { page: 'inbox', title: 'Keep the conversation going', description: 'See replies in your inbox, pick up conversations, and give every interested lead a personal response.', kicker: 'STEP 05 · CONVERSATIONS', previewTitle: 'Inbox', previewDescription: 'All your outreach conversations, together.', action: 'View inbox', cards: [{ label: 'Sarah Park', value: 'Interested', detail: 'Can you share a little more?' }, { label: 'James Wilson', value: 'Replied', detail: 'There is room to improve.' }, { label: 'Priya Nair', value: 'New', detail: 'Thanks for reaching out!' }] },
  { page: 'analytics', title: 'Learn and improve', description: 'Visit Analytics to understand your outreach performance, spot what resonates, and make your next campaign even better.', kicker: 'STEP 06 · LEARN', previewTitle: 'Analytics', previewDescription: 'Understand how your outreach is performing.', action: 'View report', cards: [{ label: 'Messages sent', value: '2,846', detail: '+18.6% this month' }, { label: 'Replies received', value: '421', detail: '+12.4% this month' }, { label: 'Reply rate', value: '14.8%', detail: 'Across campaigns' }] },
]

export function PlatformGuide({ onClose }: { onClose: () => void }) {
  const [stepIndex, setStepIndex] = useState(0)
  const dialogRef = useRef<HTMLElement>(null)
  const step = steps[stepIndex]

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    dialogRef.current?.querySelector<HTMLButtonElement>('button')?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow; previous?.focus() }
  }, [])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') { event.stopPropagation(); onClose(); return }
    if (event.key === 'ArrowRight') { event.preventDefault(); setStepIndex((current) => Math.min(current + 1, steps.length - 1)); return }
    if (event.key === 'ArrowLeft') { event.preventDefault(); setStepIndex((current) => Math.max(current - 1, 0)); return }
    if (event.key !== 'Tab') return
    const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>('button:not([disabled])')
    if (!buttons?.length) return
    if (event.shiftKey && document.activeElement === buttons[0]) { event.preventDefault(); buttons[buttons.length - 1].focus() }
    else if (!event.shiftKey && document.activeElement === buttons[buttons.length - 1]) { event.preventDefault(); buttons[0].focus() }
  }

  return <div className="dm-modal-backdrop dm-guide-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section ref={dialogRef} className="dm-guide" role="dialog" aria-modal="true" aria-labelledby="guide-title" aria-describedby="guide-description" onKeyDown={handleKeyDown}>
      <header className="dm-guide-header">
        <div className="dm-guide-heading"><span className="dm-guide-logo"><BookOpen aria-hidden="true" /></span><div><span className="dm-guide-label">THE DMpro GUIDE</span><h2 id="guide-title">How DMpro works</h2><p>Step {stepIndex + 1} of {steps.length} <span>·</span> {step.title}</p></div></div>
        <button className="dm-guide-skip" onClick={onClose}>Skip guide <X aria-hidden="true" /></button>
        <div className="dm-guide-progress" role="progressbar" aria-label="Guide progress" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={stepIndex + 1}>{steps.map((item, index) => <span key={item.page} className={index <= stepIndex ? 'is-complete' : ''} />)}</div>
      </header>
      <div className="dm-guide-scroll">
        <div className="dm-guide-preview" aria-hidden="true">
          <div className="dm-guide-preview-sidebar"><div className="dm-guide-preview-brand"><span><MessageSquareText /></span>DM<b>pro</b></div>{navigation.map((group) => <div className="dm-guide-preview-group" key={group.section}><span>{group.section}</span>{group.items.map((item) => { const Icon = item.icon; return <div className={`dm-guide-preview-nav ${step.page === item.id ? 'is-current' : ''}`} key={item.id}><Icon /><span>{item.label}</span>{step.page === item.id && <ChevronRight />}</div> })}</div>)}</div>
          <div className="dm-guide-preview-main"><div className="dm-guide-preview-top"><strong>{navigation.map((group) => group.items.find((item) => item.id === step.page)?.label).find(Boolean)}</strong><span><span className="dm-guide-preview-search">Search anything...</span><span className="dm-guide-preview-avatar">OC</span></span></div><div className="dm-guide-preview-content" key={step.page}><div className="dm-guide-preview-eyebrow">WORKSPACE <span>/</span> {step.kicker}</div><div className="dm-guide-preview-title"><div><h3>{step.previewTitle}</h3><p>{step.previewDescription}</p></div><span className="dm-guide-preview-button">+ &nbsp;{step.action}</span></div><div className="dm-guide-preview-cards">{step.cards.map((card) => <div key={card.label}><span className="dm-guide-card-icon"><Sparkles /></span><small>{card.label}</small><strong>{card.value}</strong><span>{card.detail}</span></div>)}</div><div className="dm-guide-preview-panel"><div><span className="dm-guide-panel-icon"><Check /></span><div><small>YOUR NEXT STEP</small><strong>{step.page === 'overview' ? 'Build better conversations, one step at a time' : step.title}</strong><p>{step.page === 'overview' ? 'Everything you need to turn outreach into meaningful connections.' : step.previewDescription}</p></div></div><span>Explore <ArrowRight /></span></div><div className="dm-guide-pointer"><MousePointer2 fill="currentColor" /><span>Start here</span></div></div></div>
        </div>
        <div className="dm-guide-caption" aria-live="polite"><div><span className="dm-guide-caption-label"><ArrowDownLeft aria-hidden="true" /> {step.kicker}</span><h3>{step.title}</h3><p id="guide-description">{step.description}</p></div><span className="dm-guide-count">{String(stepIndex + 1).padStart(2, '0')} <span>/ {String(steps.length).padStart(2, '0')}</span></span></div>
      </div>
      <footer className="dm-guide-footer"><button className="dm-guide-back" disabled={stepIndex === 0} onClick={() => setStepIndex((current) => current - 1)}><ArrowLeft aria-hidden="true" /> Back</button><span className="dm-guide-key-hint">Use <kbd>←</kbd> <kbd>→</kbd> to navigate</span><button className="dm-guide-next" onClick={() => stepIndex === steps.length - 1 ? onClose() : setStepIndex((current) => current + 1)}>{stepIndex === steps.length - 1 ? 'Finish guide' : 'Continue'} <ArrowRight aria-hidden="true" /></button></footer>
    </section>
  </div>
}
