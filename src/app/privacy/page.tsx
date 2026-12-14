import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How CEO Writes handles information when you visit, make an enquiry or follow links.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-12 leading-relaxed sm:px-8">
      <h1 className="text-3xl font-bold">Privacy at CEO Writes</h1>
      <p>CEO Writes is published by Emmanuel Ogugua. This notice explains what information the site handles and how to contact us about it.</p>
      <h2 className="text-xl font-semibold">When you contact us</h2>
      <p>The contact form asks for your name, email, subject and message. You can add information about your company or enquiry. We use the information you provide to read, route and respond to your request. If you enter an email address in the newsletter form, we use it to handle that request and send the updates you asked for. The site uses email services to deliver these messages. Please do not send passwords, payment-card details or identity documents through these forms.</p>
      <h2 className="text-xl font-semibold">Hosting and preferences</h2>
      <p>Our hosting provider may process information such as your IP address, browser and request time to deliver the site, diagnose errors and help protect it. Your browser may store preferences such as light or dark mode.</p>
      <h2 className="text-xl font-semibold">Advertising and links to other sites</h2>
      <p>If we enable Google advertising, Google and its partners may place or read cookies, or use web beacons, IP addresses and other identifiers to deliver and measure ads. Where required, a consent prompt will let you make or change choices about advertising. Learn more about <a className="underline" href="https://policies.google.com/technologies/partner-sites">how Google uses information on partner sites</a> and your <a className="underline" href="https://myadcenter.google.com/">Google ad choices</a>.</p>
      <p>Some articles may link to Selar or other external sites. Those sites have their own privacy notices and may handle purchases or signups directly. Where a link could earn us a commission, we disclose it near the recommendation.</p>
      <h2 className="text-xl font-semibold">Your choices and questions</h2>
      <p>To ask about information you gave us, request a correction or deletion, or ask to stop receiving updates, <Link className="underline" href="/contact">contact CEO Writes</Link>. You can also clear or restrict site storage in your browser settings.</p>
    </article>
  );
}
