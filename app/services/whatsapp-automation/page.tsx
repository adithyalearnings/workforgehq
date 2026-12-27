import Link from 'next/link';
import type {Metadata} from 'next';
import {Shell,Flow} from '../../components/shell';

export const metadata:Metadata={
  title:'WhatsApp Automation | Workforge HQ',
  description:'WhatsApp assistants that turn everyday messages into organised leads, files and tasks in the tools you already use.',
  alternates:{canonical:'/services/whatsapp-automation'},
};

const built=[
  {title:'Lead capture',desc:'Forward a message and get a clean lead: name, contact, what they need and the next step.'},
  {title:'Voice notes',desc:'Speak instead of typing. The note becomes text, then a record.'},
  {title:'Photos and documents',desc:'Files go into one folder per client, with the link saved on their record.'},
  {title:'Duplicate checks',desc:'It spots the same client even when the name is spelled differently, then asks.'},
];
const possible=[
  {title:'Orders and bookings',desc:'Collect items, dates and details in chat, then pass them to your sheet, store or calendar.'},
  {title:'Support and field updates',desc:'Turn reported issues, site photos and status messages into tracked tasks.'},
];

function ChatPreview(){
  return <figure className="wa-chat" aria-label="Illustrative chat: a forwarded message becomes a saved lead after one tap">
    <div className="panel-head"><span>WF / CHAT INTAKE</span><span><i/> ILLUSTRATIVE</span></div>
    <div className="wa-thread">
      <p className="wa-msg wa-out">New lead: Asha from Northleaf Studio. Wants four product videos. Call her Monday.</p>
      <div className="wa-msg wa-in">
        <dl><dt>Name</dt><dd>Asha</dd><dt>Company</dt><dd>Northleaf Studio</dd><dt>Need</dt><dd>Four product videos</dd><dt>Next step</dt><dd>Call on Monday</dd></dl>
        <div className="wa-choices" aria-hidden="true"><span>Save as new</span><span>Pick client</span><span>Edit</span></div>
      </div>
      <p className="wa-msg wa-out wa-tap">Save as new</p>
      <p className="wa-msg wa-in">Saved. Asha is in your CRM.</p>
    </div>
  </figure>;
}

export default function Page(){
  return <Shell>
    <section className="clip-hero">
      <div>
        <p className="eyebrow">SERVICES / WHATSAPP AUTOMATION</p>
        <h1>Send a message.<br/>Skip the admin.</h1>
        <p className="clip-lead">We build WhatsApp assistants that turn everyday messages into organised leads, files and tasks, inside the tools you already use.</p>
        <div className="actions"><Link className="button" href="/assessment">Plan your automation ↗</Link><Link className="outline" href="/systems/whatsapp-crm-intake">See the system design ↗</Link></div>
      </div>
      <ChatPreview/>
    </section>

    <section>
      <h2>What we&apos;ve built.</h2>
      <p>Running in our own internal pilot and being tested on everyday messages.</p>
      <div className="service-grid wa-grid">{built.map(c=><article key={c.title}><h3>{c.title}</h3><p>{c.desc}</p></article>)}</div>
    </section>

    <section>
      <h2>What it can grow into.</h2>
      <p>The same foundation can be shaped around other work. These are scoped and tested per project.</p>
      <div className="service-grid wa-grid">{possible.map(c=><article key={c.title}><h3>{c.title}</h3><p>{c.desc}</p></article>)}</div>
    </section>

    <section className="clip-purchase">
      <div>
        <h2>One tap between chat and record.</h2>
        <Flow steps={['Forward a message, voice note or file','The assistant pulls out the details','It checks for an existing client','You confirm or correct it','The record and files are saved']}/>
      </div>
      <div>
        <h3>Built with controls</h3>
        <ul className="clip-checks">
          <li>Nothing is saved until a person confirms</li>
          <li>Only approved numbers can use it</li>
          <li>Existing details are never overwritten</li>
          <li>Unsaved drafts are cleared within 24 hours</li>
        </ul>
      </div>
    </section>

    <section className="clip-final">
      <h2>What still gets retyped<br/>from your chats?</h2>
      <p>Answer two quick questions and get a suggested starting plan. Nothing is submitted or stored.</p>
      <Link className="button" href="/assessment">Plan your automation ↗</Link>
    </section>
  </Shell>;
}
