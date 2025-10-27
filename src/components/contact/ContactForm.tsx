'use client';

import React, { useState, useCallback, memo } from 'react';
import { Mail, Phone, Send, Clock, CheckCircle } from 'lucide-react';

// Memoized form field component for performance optimization
const FormField = memo(({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  rows
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  rows?: number;
}) => (
  <div className="mb-6">
    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {type === 'textarea' ? (
      <textarea
        rows={rows || 4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-colors"
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-colors"
      />
    )}
  </div>
));

FormField.displayName = 'FormField';

// Memoized FAQ item component
const FAQItem = memo(({
  question,
  answer,
  isOpen,
  onToggle
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <div className="border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">
    <button
      onClick={onToggle}
      className="w-full text-left flex items-center justify-between py-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
    >
      <span className="text-lg font-medium text-gray-900 dark:text-white">{question}</span>
      <span className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`}>▼</span>
    </button>
    {isOpen && (
      <p className="text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">{answer}</p>
    )}
  </div>
));

FAQItem.displayName = 'FAQItem';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
  projectType?: string;
  inquiryType?: string;
}

interface ContactFormProps {
  variant?: 'default' | 'modal';
}

export default function ContactForm({ variant = 'default' }: ContactFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
    company: '',
    projectType: '',
    inquiryType: '',
  });

  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [openFAQs, setOpenFAQs] = useState<number[]>([]);

  // Memoized form submission handler
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');

    try {
      // Simulate API call - replace with actual implementation
      await new Promise(resolve => setTimeout(resolve, 2000));
      setFormStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        company: '',
        projectType: '',
        inquiryType: '',
      });
    } catch {
      setFormStatus('error');
    }
  }, []);

  // Memoized form field update handler
  const updateFormField = useCallback((field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  // Memoized FAQ toggle handler
  const toggleFAQ = useCallback((index: number) => {
    setOpenFAQs(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  }, []);

  const faqs = [
    {
      question: "How quickly do you respond to inquiries?",
      answer: "I typically respond within 24 hours during business days. For urgent project inquiries, I aim to respond within 4-6 hours."
    },
    {
      question: "What types of projects do you work on?",
      answer: "I specialize in web applications, e-commerce platforms, fintech solutions, and business automation tools. I work with startups and established businesses across various industries."
    },
    {
      question: "Do you offer ongoing maintenance and support?",
      answer: "Yes, I provide comprehensive maintenance packages, including regular updates, security monitoring, performance optimization, and technical support."
    },
    {
      question: "What's your typical project timeline?",
      answer: "Project timelines vary based on complexity. Simple websites take 2-4 weeks, while complex applications can take 3-6 months. I provide detailed timelines during consultation."
    },
    {
      question: "Do you work with international clients?",
      answer: "Absolutely! I work with clients globally and am comfortable with different time zones. Most communication happens via email, video calls, and project management tools."
    }
  ];

  if (variant === 'modal') {
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField
            label="Name"
            value={formData.name}
            onChange={(value) => updateFormField('name', value)}
            placeholder="Your full name"
            required
          />
          <FormField
            label="Email"
            type="email"
            value={formData.email}
            onChange={(value) => updateFormField('email', value)}
            placeholder="your.email@example.com"
            required
          />
          <FormField
            label="Message"
            type="textarea"
            value={formData.message}
            onChange={(value) => updateFormField('message', value)}
            placeholder="Tell me about your project..."
            required
            rows={4}
          />
          <button
            type="submit"
            disabled={formStatus === 'submitting'}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {formStatus === 'submitting' ? (
              <>Sending...</>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send Message
              </>
            )}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <Mail className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Email</h3>
          <p className="text-gray-600 dark:text-gray-300">emmanuel@example.com</p>
        </div>
        <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <Phone className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Phone</h3>
          <p className="text-gray-600 dark:text-gray-300">+1 (555) 123-4567</p>
        </div>
        <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <Clock className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Response Time</h3>
          <p className="text-gray-600 dark:text-gray-300">Within 24 hours</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Send a Message</h2>

        {formStatus === 'success' && (
          <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-400 dark:border-green-600 rounded-lg flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
            <span className="text-green-800 dark:text-green-200">Message sent successfully! I&apos;ll get back to you soon.</span>
          </div>
        )}

        {formStatus === 'error' && (
          <div className="mb-6 p-4 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 rounded-lg">
            <span className="text-red-800 dark:text-red-200">Something went wrong. Please try again or contact me directly.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              label="Name"
              value={formData.name}
              onChange={(value) => updateFormField('name', value)}
              placeholder="Your full name"
              required
            />
            <FormField
              label="Email"
              type="email"
              value={formData.email}
              onChange={(value) => updateFormField('email', value)}
              placeholder="your.email@example.com"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              label="Subject"
              value={formData.subject}
              onChange={(value) => updateFormField('subject', value)}
              placeholder="What's this about?"
              required
            />
            <FormField
              label="Company"
              value={formData.company || ''}
              onChange={(value) => updateFormField('company', value)}
              placeholder="Your company (optional)"
            />
          </div>

          <FormField
            label="Message"
            type="textarea"
            value={formData.message}
            onChange={(value) => updateFormField('message', value)}
            placeholder="Tell me about your project or inquiry..."
            required
            rows={6}
          />

          <button
            type="submit"
            disabled={formStatus === 'submitting'}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {formStatus === 'submitting' ? (
              <>Sending...</>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send Message
              </>
            )}
          </button>
        </form>
      </div>

      {/* FAQ Section */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openFAQs.includes(index)}
              onToggle={() => toggleFAQ(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
