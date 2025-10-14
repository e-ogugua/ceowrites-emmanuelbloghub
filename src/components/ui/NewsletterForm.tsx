'use client';

import { useState } from 'react';
import { Mail, CheckCircle, AlertCircle } from 'lucide-react';

interface NewsletterFormProps {
  variant?: 'hero' | 'footer' | 'sidebar';
  className?: string;
}

export function NewsletterForm({ variant = 'hero', className = '' }: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<string[]>([]);

  const validateEmail = (email: string): string[] => {
    const errors: string[] = [];

    if (!email.trim()) {
      errors.push('Email is required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('Please enter a valid email address');
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateEmail(email);
    setErrors(validationErrors);

    if (validationErrors.length > 0) {
      return;
    }

    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to subscribe');
      }

      setStatus('success');
      setMessage(data.message || 'Thank you for subscribing! Check your email for confirmation.');
      setEmail('');

    } catch (error) {
      console.error('Newsletter subscription error:', error);
      setStatus('error');
      setMessage(
        error instanceof Error ? error.message : 'Something went wrong. Please try again.'
      );
    }
  };

  const variants = {
    hero: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white',
    footer: 'bg-gray-50 dark:bg-gray-800',
    sidebar: 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
  };

  const inputVariants = {
    hero: 'bg-white/20 border-white/30 text-white placeholder-white/70 focus:bg-white/30',
    footer: 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600',
    sidebar: 'bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600'
  };

  return (
    <div className={`rounded-xl p-6 ${variants[variant]} ${className}`}>
      <div className="text-center">
        <Mail className={`w-8 h-8 mx-auto mb-4 ${variant === 'hero' ? 'text-white/90' : 'text-blue-600 dark:text-blue-400'}`} />

        <h3 className={`text-xl font-bold mb-2 ${variant === 'hero' ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
          Stay Updated
        </h3>

        <p className={`text-sm mb-6 ${variant === 'hero' ? 'text-white/90' : 'text-gray-600 dark:text-gray-300'}`}>
          Get weekly insights on business strategy, technology trends, and leadership delivered to your inbox.
        </p>

        <form onSubmit={handleSubmit} className="max-w-sm mx-auto">
          <div className="space-y-4">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.length > 0) {
                    setErrors([]);
                  }
                }}
                placeholder="Enter your email address"
                className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  inputVariants[variant]
                } ${errors.length > 0 ? 'border-red-500 focus:ring-red-500' : ''}`}
                disabled={status === 'loading'}
              />
              {errors.length > 0 && (
                <div className="absolute -bottom-6 left-0 text-sm text-red-600 dark:text-red-400">
                  {errors[0]}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed ${
                variant === 'hero'
                  ? 'bg-white text-blue-600 hover:bg-gray-100'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {status === 'loading' ? (
                <div className="flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                  Subscribing...
                </div>
              ) : status === 'success' ? (
                <div className="flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Subscribed!
                </div>
              ) : (
                'Subscribe'
              )}
            </button>

            {message && (
              <div className={`flex items-center justify-center p-3 rounded-lg text-sm ${
                status === 'success'
                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              }`}>
                {status === 'success' ? (
                  <CheckCircle className="w-4 h-4 mr-2 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
                )}
                {message}
              </div>
            )}
          </div>
        </form>

        <p className={`text-xs mt-4 ${variant === 'hero' ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'}`}>
          No spam. Unsubscribe anytime. Join 10,000+ professionals.
        </p>
      </div>
    </div>
  );
}
