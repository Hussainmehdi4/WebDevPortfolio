import { z } from 'zod'

export const businessTypes = [
  'Restaurant / Café',
  'Dental Clinic',
  'Medical Clinic',
  'Salon / Barbershop',
  'Real Estate',
  'Other',
]

export const serviceOptions = [
  'Business Website',
  'Restaurant / Café Website',
  'Clinic / Dental Website',
  'Booking System',
  'Website Redesign',
  'Custom Web Application',
  'Website Maintenance',
]

export const budgetOptions = [
  'Under $300',
  '$300 – $600',
  '$600 – $1,000',
  '$1,000 – $2,000',
  '$2,000+',
  'Not sure yet',
]

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Please enter a valid email address').max(254),
  businessName: z.string().trim().max(120).optional().default(''),
  businessType: z.enum(businessTypes, {
    errorMap: () => ({ message: 'Please select your business type' }),
  }),
  serviceNeeded: z.enum(serviceOptions, {
    errorMap: () => ({ message: 'Please describe the service you need' }),
  }),
  budget: z.enum(budgetOptions).or(z.literal('')).optional().default(''),
  projectDetails: z.string().trim().min(20, 'Please provide at least 20 characters about your project').max(5000),
  website: z.string().max(0, 'Bot detected').optional().default(''),
})
