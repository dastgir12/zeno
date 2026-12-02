import type { RefObject } from 'react'
import { Check, Search } from 'lucide-react'

type GuideSceneProps = { stepIndex: number; targetRef: RefObject<HTMLDivElement | null> }

export function GuideScene({ stepIndex, targetRef }: GuideSceneProps) {
  if (stepIndex === 0) return <div className="dm-guide-scene">
    <div className="dm-guide-scene-heading"><div><h3>Your X accounts</h3><p>Connect and manage the accounts you use for outreach.</p></div><div ref={targetRef} className="dm-guide-target"><span className="dm-guide-scene-button">+ Connect account</span></div></div>
    <div className="dm-guide-scene-panel"><strong>Connected accounts</strong><p>Keep your accounts healthy with gentle sending limits.</p><div className="dm-guide-scene-account"><span className="dm-guide-scene-avatar">OC</span><span><b>Olivia Chen</b><small>@oliviabuilds</small></span><em>Connected</em></div></div>
  </div>

  if (stepIndex === 1) return <div className="dm-guide-scene">
    <div className="dm-guide-scene-heading"><div><h3>Find your next great conversation</h3><p>Discover the right people to reach out to.</p></div></div>
    <div className="dm-guide-scene-panel"><strong>How would you like to find people?</strong><p>Choose a search mode to get started.</p><div className="dm-guide-scene-modes"><span className="is-selected">Keywords</span><span>Followers</span><span>Engagement</span></div><div className="dm-guide-scene-search"><div><Search /> product design founder</div><div ref={targetRef} className="dm-guide-target"><span className="dm-guide-scene-button">Search leads</span></div></div></div>
  </div>

  if (stepIndex === 2) return <div className="dm-guide-scene">
    <div className="dm-guide-scene-heading"><div><h3>Find your next great conversation</h3><p>Review your matches and add the right people.</p></div></div>
    <div className="dm-guide-scene-panel"><strong>Your matches</strong><p>People who look like a good fit</p><div className="dm-guide-scene-table-head"><span>PERSON</span><span>ABOUT</span><span>ACTIONS</span></div><div className="dm-guide-scene-lead"><span><span className="dm-guide-scene-avatar">SP</span><b>Sarah Park <small>@sarahpark</small></b></span><span>Founder</span><div ref={targetRef} className="dm-guide-target"><span className="dm-guide-scene-outline">+ Add lead</span></div></div><div className="dm-guide-scene-lead"><span><span className="dm-guide-scene-avatar is-blue">JW</span><b>James Wilson <small>@jwilsonbuilds</small></b></span><span>Designer</span><span className="dm-guide-scene-outline">+ Add lead</span></div></div>
  </div>

  if (stepIndex === 3) return <div className="dm-guide-scene">
    <div className="dm-guide-scene-heading"><div><h3>Campaigns</h3><p>Plan a sequence and learn from every reply.</p></div><div ref={targetRef} className="dm-guide-target"><span className="dm-guide-scene-button">+ New campaign</span></div></div>
    <div className="dm-guide-scene-panel"><strong>All campaigns</strong><p>Manage your outreach in one place.</p><div className="dm-guide-scene-campaign"><span><b>SaaS founders — Q4</b><small>Product-minded founders</small></span><em>Active</em></div><div className="dm-guide-scene-campaign"><span><b>Design partners outreach</b><small>Design teams</small></span><em>Active</em></div></div>
  </div>

  if (stepIndex === 4) return <div className="dm-guide-scene">
    <div className="dm-guide-scene-heading"><div><h3>Create a campaign</h3><p>Choose an account, then write your opening message.</p></div></div>
    <div className="dm-guide-scene-panel dm-guide-scene-builder"><div className="dm-guide-scene-stepper"><span>1 Details</span><span className="is-selected">2 Accounts</span><span>3 Message</span><span>4 Follow-ups</span><span>5 Review</span></div><strong>Choose your sending account</strong><p>Select an account to use for your outreach.</p><div ref={targetRef} className="dm-guide-target dm-guide-scene-choice"><span className="dm-guide-scene-check"><Check /></span><span className="dm-guide-scene-avatar">OC</span><span><b>@oliviabuilds</b><small>Olivia Chen · X</small></span><em>Connected</em></div><div className="dm-guide-scene-builder-bottom"><span>Next: write your opening message</span><span className="dm-guide-scene-button">Continue →</span></div></div>
  </div>

  if (stepIndex === 5) return <div className="dm-guide-scene">
    <div className="dm-guide-scene-heading"><div><h3>Create a campaign</h3><p>Review your campaign before starting.</p></div></div>
    <div className="dm-guide-scene-panel dm-guide-scene-builder"><div className="dm-guide-scene-stepper"><span>1 Details</span><span>2 Accounts</span><span>3 Message</span><span>4 Follow-ups</span><span className="is-selected">5 Review</span></div><strong>Everything looks good</strong><p>Check your message, follow-ups, and sending account.</p><div className="dm-guide-scene-review"><span>Campaign <b>SaaS founders</b></span><span>Sending from <b>@oliviabuilds</b></span><span>Follow-ups <b>Enabled</b></span></div><div className="dm-guide-scene-builder-bottom"><span>Step 5 of 5</span><div ref={targetRef} className="dm-guide-target"><span className="dm-guide-scene-button">Launch campaign →</span></div></div></div>
  </div>

  if (stepIndex === 6) return <div className="dm-guide-scene">
    <div className="dm-guide-scene-heading"><div><h3>Inbox</h3><p>Every conversation, thoughtfully organized in one place.</p></div></div>
    <div className="dm-guide-scene-inbox"><div className="dm-guide-scene-threads"><strong>Conversations</strong><span className="is-selected"><b>Sarah Park</b><small>Can you share a little more?</small></span><span><b>James Wilson</b><small>Thanks for reaching out!</small></span></div><div className="dm-guide-scene-thread"><strong>Sarah Park <small>@sarahpark</small></strong><div className="dm-guide-scene-bubble">Can you share a little more?</div><div ref={targetRef} className="dm-guide-target dm-guide-scene-composer"><span>Write a thoughtful reply...</span><span className="dm-guide-scene-button">Send →</span></div></div></div>
  </div>

  return <div className="dm-guide-scene">
    <div className="dm-guide-scene-heading"><div><h3>Analytics</h3><p>Understand how your outreach is performing.</p></div></div>
    <div ref={targetRef} className="dm-guide-target dm-guide-scene-metrics"><div><small>Messages sent</small><strong>2,846</strong><span>Across your campaigns</span></div><div><small>Replies received</small><strong>421</strong><span>Conversations started</span></div><div><small>Reply rate</small><strong>14.8%</strong><span>Across campaigns</span></div></div><div className="dm-guide-scene-panel dm-guide-scene-insight"><strong>Review your results</strong><p>Compare these numbers and use what you learn to refine your next campaign.</p></div>
  </div>
}
