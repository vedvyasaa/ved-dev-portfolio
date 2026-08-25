'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(20, 'Message must be at least 20 characters').max(1000, 'Message is too long'),
});

type FormData = z.infer<typeof schema>;
type Status = 'idle' | 'loading' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  }

  const inputBase =
    'w-full px-4 py-3 rounded-lg text-sm transition-all duration-200 outline-none';
  const inputStyle = {
    background: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5"
      noValidate
      aria-label="Contact form"
    >
      {/* Name */}
      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          Name <span aria-hidden style={{ color: 'var(--accent)' }}>*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          className={inputBase}
          style={inputStyle}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          {...register('name')}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--accent)';
            e.target.style.boxShadow = '0 0 0 3px var(--accent-dim)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = errors.name ? 'var(--error)' : 'var(--border)';
            e.target.style.boxShadow = 'none';
          }}
        />
        {errors.name && (
          <p id="name-error" className="mt-1.5 text-xs flex items-center gap-1" style={{ color: 'var(--error)' }}>
            <AlertCircle size={12} />
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="contact-email"
          className="block text-sm font-medium mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          Email <span aria-hidden style={{ color: 'var(--accent)' }}>*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          placeholder="your@email.com"
          className={inputBase}
          style={inputStyle}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          {...register('email')}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--accent)';
            e.target.style.boxShadow = '0 0 0 3px var(--accent-dim)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = errors.email ? 'var(--error)' : 'var(--border)';
            e.target.style.boxShadow = 'none';
          }}
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-xs flex items-center gap-1" style={{ color: 'var(--error)' }}>
            <AlertCircle size={12} />
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          Message <span aria-hidden style={{ color: 'var(--accent)' }}>*</span>
        </label>
        <textarea
          id="contact-message"
          rows={6}
          placeholder="What's on your mind?"
          className={inputBase}
          style={{ ...inputStyle, resize: 'vertical', minHeight: '140px' }}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          {...register('message')}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--accent)';
            e.target.style.boxShadow = '0 0 0 3px var(--accent-dim)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = errors.message ? 'var(--error)' : 'var(--border)';
            e.target.style.boxShadow = 'none';
          }}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs flex items-center gap-1" style={{ color: 'var(--error)' }}>
            <AlertCircle size={12} />
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Status messages */}
      {status === 'success' && (
        <div
          className="flex items-start gap-3 p-4 rounded-lg text-sm"
          style={{ background: 'rgba(63,185,80,0.1)', border: '1px solid rgba(63,185,80,0.2)' }}
          role="alert"
          aria-live="polite"
        >
          <CheckCircle size={16} style={{ color: 'var(--success)', flexShrink: 0, marginTop: 1 }} />
          <div>
            <p className="font-medium" style={{ color: 'var(--success)' }}>Message sent!</p>
            <p style={{ color: 'var(--text-secondary)' }}>I'll get back to you as soon as possible.</p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          className="flex items-start gap-3 p-4 rounded-lg text-sm"
          style={{ background: 'rgba(248,81,73,0.1)', border: '1px solid rgba(248,81,73,0.2)' }}
          role="alert"
          aria-live="polite"
        >
          <AlertCircle size={16} style={{ color: 'var(--error)', flexShrink: 0, marginTop: 1 }} />
          <div>
            <p className="font-medium" style={{ color: 'var(--error)' }}>Something went wrong</p>
            <p style={{ color: 'var(--text-secondary)' }}>Please try again or email me directly.</p>
          </div>
        </div>
      )}

      {/* Submit */}
      <button
        id="contact-submit"
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ background: 'var(--accent)', color: '#fff' }}
      >
        {status === 'loading' ? (
          <>
            <Loader size={15} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={15} />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
