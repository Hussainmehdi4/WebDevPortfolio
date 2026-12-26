import {
  Globe,
  UtensilsCrossed,
  Stethoscope,
  CalendarCheck,
  RefreshCw,
  Code2,
  Wrench,
} from 'lucide-react'

export const services = [
  {
    id: 'business-website',
    icon: Globe,
    title: 'Business Website Development',
    description:
      'Professional, mobile-first websites that establish your online presence, build credibility, and convert visitors into inquiries.',
    color: 'text-accent-DEFAULT',
    bgColor: 'bg-accent-muted',
  },
  {
    id: 'restaurant-cafe',
    icon: UtensilsCrossed,
    title: 'Restaurant & Café Websites',
    description:
      'Digital menus, WhatsApp ordering, table reservations, gallery sections, and business hours — everything a food business needs online.',
    color: 'text-orange-400',
    bgColor: 'bg-orange-400/10',
  },
  {
    id: 'clinic-dental',
    icon: Stethoscope,
    title: 'Clinic & Dental Websites',
    description:
      'Doctor profiles, treatment listings, appointment request forms, FAQ sections, and location info — designed for healthcare trust.',
    color: 'text-sky-400',
    bgColor: 'bg-sky-400/10',
  },
  {
    id: 'booking-systems',
    icon: CalendarCheck,
    title: 'Booking & Appointment Systems',
    description:
      'Simple, validated booking workflows that help your clients schedule appointments without phone calls.',
    color: 'text-violet-400',
    bgColor: 'bg-violet-400/10',
  },
  {
    id: 'website-redesign',
    icon: RefreshCw,
    title: 'Website Redesign',
    description:
      'Modernize your outdated website with improved usability, mobile responsiveness, and a design that reflects your brand quality.',
    color: 'text-amber-400',
    bgColor: 'bg-amber-400/10',
  },
  {
    id: 'custom-web-apps',
    icon: Code2,
    title: 'Custom Web Applications',
    description:
      'Dashboards, admin panels, business tools, and database-driven solutions built to your specific workflow and requirements.',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-400/10',
  },
  {
    id: 'maintenance',
    icon: Wrench,
    title: 'Website Maintenance',
    description:
      'Content updates, bug fixes, performance optimization, and ongoing support — so your website always stays fast and current.',
    color: 'text-rose-400',
    bgColor: 'bg-rose-400/10',
  },
]
