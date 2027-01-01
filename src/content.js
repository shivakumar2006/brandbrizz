// Naam, number aur saara text yahin se badlo
export const brand = { name: 'BrandBrizz Digital Studio', whatsapp: '919999999999', email: 'hello@example.com' }

export const services = [
  { title: 'Websites that sell', text: 'Fast, mobile-first sites and landing pages that explain your offer and turn visitors into enquiries.', items: ['Business websites', 'Landing pages', 'Online stores'], color: 'bg-rose' },
  { title: 'AI automations', text: 'Repetitive work like data entry, follow-ups and reports runs on its own, with a person approving what matters.', items: ['Lead qualification', 'Document handling', 'Daily reports'], color: 'bg-lime' },
  { title: 'WhatsApp systems', text: 'Customers get instant answers, bookings and reminders on the app they already use.', items: ['Auto replies', 'Booking and orders', 'Payment reminders'], color: 'bg-cobalt text-white' },
  { title: 'Meta ads', text: 'Facebook and Instagram campaigns that send interested people straight to your WhatsApp or landing page.', items: ['Campaign setup', 'Ad creatives and copy', 'Tracking and reports'], color: 'bg-white' },
]

export const steps = [
  ['Discovery call', 'We learn how your business gets customers and where time is wasted.'],
  ['Written proposal', 'Scope, timeline and a fixed price, before any work starts.'],
  ['Build in the open', 'You see a working preview early and give feedback as we go.'],
  ['Launch and support', 'We ship, train your team and stay around to fix and improve.'],
]

export const plans = [
  { name: 'Launch', for: 'New businesses getting online', items: ['Up to 5 pages', 'WhatsApp chat button', 'Basic SEO setup'] },
  { name: 'Grow', for: 'Businesses drowning in enquiries', items: ['Website or landing page', 'WhatsApp auto replies and booking', 'Meta ads setup', 'Lead tracking sheet'] },
  { name: 'Automate', for: 'Teams with repetitive operations', items: ['Custom AI workflows', 'Connect your existing tools', 'Monthly improvements'] },
]

export const chat = [
  ['in', 'Hi, do you have a slot for Saturday?'],
  ['out', 'Yes! 11:00 or 4:30 are open. Which one works?'],
  ['in', '4:30 please'],
  ['out', 'Booked for Saturday, 4:30. I will remind you an hour before.'],
]

export const links = [['Services', '#services'], ['Use cases', '#usecases'], ['Process', '#process'], ['Packages', '#packages'], ['FAQ', '#faq']]

// Apne real profile links daalo. Khaali chhodoge to footer me nahi dikhega
export const socials = [['Instagram', ''], ['LinkedIn', ''], ['GitHub', '']]

export const usecases = {
  'Clinics and salons': { before: 'Calls get missed while you are with a customer.', after: 'WhatsApp offers open slots, books them and sends a reminder.', build: ['Booking flow', 'Reminders', 'Service and price page'] },
  'Shops and D2C': { before: 'The same price and stock questions arrive all day.', after: 'Common questions get instant replies and orders are collected in one list.', build: ['Product catalogue', 'Order capture', 'Payment links'] },
  'Coaching and education': { before: 'Admission enquiries sit unanswered and go cold.', after: 'Each enquiry is answered, tagged and followed up until someone calls.', build: ['Course landing page', 'Lead follow-ups', 'Demo class booking'] },
  'Real estate': { before: 'Your team spends hours on buyers who are only browsing.', after: 'A short chat asks budget and location first, so agents call serious leads.', build: ['Listing pages', 'Lead qualification', 'Site visit scheduling'] },
}

export const faqs = [
  ['How much will it cost?', 'It depends on scope. After the discovery call you get a written proposal with a fixed price, before any work starts.'],
  ['How long does a project take?', 'A simple site is usually quicker than a custom automation. Your proposal states the timeline for your project.'],
  ['Do I need technical knowledge?', 'No. Tell us how your business works today. We handle the setup and show your team how to use it.'],
  ['Are there running costs?', 'Usually yes: domain, hosting, WhatsApp or AI usage fees, and your ad spend if you run ads. We list them in the proposal.'],
  ['Will a bot handle everything?', 'No. Routine questions are automated, and anything unusual is handed to a person on your team.'],
]
