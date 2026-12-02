'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDownLeft, ArrowLeft, ArrowRight, BookOpen, ChevronRight, MessageSquareText, MousePointer2, X } from 'lucide-react'
import { navigation, type PageId } from './mock-data'
import { GuideScene } from './guide-scene'

const steps: { page: PageId; title: string; description: string; kicker: string; previewTitle: string; previewDescription: string; action: string; cards: { label: string; value: string; detail: string }[] }[] = [
  { page: 'accounts', title: 'Connect your X account', description: 'Open X accounts, select Connect account, enter your X username, and choose Continue to add it to your demo workspace.', kicker: 'STEP 01 · CONNECT', previewTitle: 'Your X accounts', previewDescription: 'Connect the account you want to use for outreach.', action: 'Connect account', cards: [{ label: '1. Open', value: 'X accounts', detail: 'Find it in the sidebar' }, { label: '2. Select', value: 'Connect account', detail: 'At the top of the page' }, { label: '3. Enter', value: 'Your username', detail: 'Then choose Continue' }] },
  { page: 'discover', title: 'Search for potential leads', description: 'Open Discover leads, choose Keywords, Followers, or Engagement, enter a search term, and select Search leads.', kicker: 'STEP 02 · SEARCH', previewTitle: 'Find your next great conversation', previewDescription: 'Choose how you want to find people.', action: 'Search leads', cards: [{ label: 'Search mode', value: 'Keywords', detail: 'Try a role or topic' }, { label: 'Search mode', value: 'Followers', detail: 'Enter an account' }, { label: 'Search mode', value: 'Engagement', detail: 'Enter a post or topic' }] },
  { page: 'discover', title: 'Add the people you want to reach', description: 'In Your matches, review the results and select Add lead beside a person. To add several at once, select their checkboxes and choose Add to leads.', kicker: 'STEP 03 · ADD LEADS', previewTitle: 'Your matches', previewDescription: 'Select the people who are a good fit.', action: 'Add lead', cards: [{ label: 'Review a profile', value: 'Sarah Park', detail: 'Select Add lead' }, { label: 'Review a profile', value: 'James Wilson', detail: 'Select Add lead' }, { label: 'Add a group', value: 'Select people', detail: 'Choose Add to leads' }] },
  { page: 'campaigns', title: 'Create your first campaign', description: 'Open Campaigns and select New campaign. Give it a name, describe who you want to reach, and choose Continue.', kicker: 'STEP 04 · CREATE', previewTitle: 'Campaigns', previewDescription: 'Start with a clear goal and audience.', action: 'New campaign', cards: [{ label: 'Campaign name', value: 'SaaS founders', detail: 'Give it a clear name' }, { label: 'Audience', value: 'Founders', detail: 'Describe who to reach' }, { label: 'Next', value: 'Continue', detail: 'Choose your account' }] },
  { page: 'campaigns', title: 'Choose an account and write your message', description: 'In the campaign builder, select your sending account and continue. Write an opening message and add personalization variables such as first name or company.', kicker: 'STEP 05 · PERSONALIZE', previewTitle: 'Create a campaign', previewDescription: 'Choose an account and prepare your opener.', action: 'Select account', cards: [{ label: 'Choose accounts', value: '@oliviabuilds', detail: 'Select a sending account' }, { label: 'Opening message', value: 'Be personal', detail: 'Write a relevant opener' }, { label: 'Personalize', value: 'First name', detail: 'Add a variable' }] },
  { page: 'campaigns', title: 'Set follow-ups and launch', description: 'Choose whether to enable follow-ups and select a daily send limit. Continue to the summary, review the details, and select Launch campaign.', kicker: 'STEP 06 · LAUNCH', previewTitle: 'Review & launch', previewDescription: 'Check your campaign before starting.', action: 'Launch campaign', cards: [{ label: 'Follow-up plan', value: 'Optional', detail: 'Choose your cadence' }, { label: 'Daily send limit', value: '20 / day', detail: 'Choose a comfortable limit' }, { label: 'Last step', value: 'Review', detail: 'Then launch campaign' }] },
  { page: 'inbox', title: 'Reply to a conversation', description: 'Open Inbox, select a conversation, write your reply in the message box, and select Send.', kicker: 'STEP 07 · REPLY', previewTitle: 'Inbox', previewDescription: 'Choose a conversation and send a reply.', action: 'Send', cards: [{ label: '1. Select', value: 'A conversation', detail: 'Open a reply' }, { label: '2. Write', value: 'Your message', detail: 'Make it personal' }, { label: '3. Select', value: 'Send', detail: 'Continue the conversation' }] },
  { page: 'analytics', title: 'Review your results', description: 'Open Analytics and compare messages sent, replies, and reply rate. Use what you learn to refine your next campaign.', kicker: 'STEP 08 · REVIEW', previewTitle: 'Analytics', previewDescription: 'Check your outreach performance.', action: 'Review results', cards: [{ label: 'Check', value: 'Messages sent', detail: 'See your activity' }, { label: 'Check', value: 'Replies', detail: 'See conversations started' }, { label: 'Compare', value: 'Reply rate', detail: 'Learn what resonates' }] },
]

export function PlatformGuide({ onClose }: { onClose: () => void }) {
  const [stepIndex, setStepIndex] = useState(0)
  const dialogRef = useRef<HTMLElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const targetRef = useRef<HTMLDivElement>(null)
  const [pointer, setPointer] = useState({ left: 0, top: 0, ready: false })
  const step = steps[stepIndex]

  useLayoutEffect(() => {
    const preview = previewRef.current
    const target = targetRef.current
    if (!preview || !target) return
    const updatePointer = () => {
      const previewBounds = preview.getBoundingClientRect()
      const targetBounds = target.getBoundingClientRect()
      setPointer({ left: Math.max(8, Math.min(targetBounds.left - previewBounds.left + 4, previewBounds.width - 150)), top: targetBounds.bottom - previewBounds.top - 4, ready: true })
    }
    updatePointer()
    const observer = new ResizeObserver(updatePointer)
    observer.observe(preview)
    observer.observe(target)
    window.addEventListener('resize', updatePointer)
    return () => { observer.disconnect(); window.removeEventListener('resize', updatePointer) }
  }, [stepIndex])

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
        <div className="dm-guide-progress" role="progressbar" aria-label="Guide progress" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={stepIndex + 1}>{steps.map((item, index) => <span key={item.kicker} className={index <= stepIndex ? 'is-complete' : ''} />)}</div>
      </header>
      <div className="dm-guide-scroll">
        <div ref={previewRef} className="dm-guide-preview" aria-hidden="true">
          <div className="dm-guide-preview-sidebar"><div className="dm-guide-preview-brand"><span><MessageSquareText /></span>DM<b>pro</b></div>{navigation.map((group) => <div className="dm-guide-preview-group" key={group.section}><span>{group.section}</span>{group.items.map((item) => { const Icon = item.icon; return <div className={`dm-guide-preview-nav ${step.page === item.id ? 'is-current' : ''}`} key={item.id}><Icon /><span>{item.label}</span>{step.page === item.id && <ChevronRight />}</div> })}</div>)}</div>
          <div className="dm-guide-preview-main"><div className="dm-guide-preview-top"><strong>{navigation.map((group) => group.items.find((item) => item.id === step.page)?.label).find(Boolean)}</strong><span><span className="dm-guide-preview-search">Search anything...</span><span className="dm-guide-preview-avatar">OC</span></span></div><GuideScene stepIndex={stepIndex} targetRef={targetRef} /></div>
          <div className="dm-guide-pointer" style={{ left: pointer.left, top: pointer.top, opacity: pointer.ready ? 1 : 0 }}><MousePointer2 fill="currentColor" /><span>{step.action}</span></div>
        </div>
        <div className="dm-guide-caption" aria-live="polite"><div><span className="dm-guide-caption-label"><ArrowDownLeft aria-hidden="true" /> {step.kicker}</span><h3>{step.title}</h3><p id="guide-description">{step.description}</p></div><span className="dm-guide-count">{String(stepIndex + 1).padStart(2, '0')} <span>/ {String(steps.length).padStart(2, '0')}</span></span></div>
      </div>
      <footer className="dm-guide-footer"><button className="dm-guide-back" disabled={stepIndex === 0} onClick={() => setStepIndex((current) => current - 1)}><ArrowLeft aria-hidden="true" /> Back</button><span className="dm-guide-key-hint">Use <kbd>←</kbd> <kbd>→</kbd> to navigate</span><button className="dm-guide-next" onClick={() => stepIndex === steps.length - 1 ? onClose() : setStepIndex((current) => current + 1)}>{stepIndex === steps.length - 1 ? 'Finish guide' : 'Continue'} <ArrowRight aria-hidden="true" /></button></footer>
    </section>
  </div>
}
