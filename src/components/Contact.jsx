'use client';

// Contact.jsx
import { useState, useSyncExternalStore } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FiCheckCircle } from 'react-icons/fi';
import SectionLabel from './SectionLabel';
import ContactOptions from './ContactOptions';
import { trackEvent } from './AnalyticsProvider';
import { servicesinfo } from '../export';
import { briefSchema, submitLead, SUPPORT_EMAIL } from '../lib/contact';

const serviceOptions = [...servicesinfo.map((service) => service.title), 'App Rescue or Audit', 'Replace a Spreadsheet', 'Not sure yet'];

const baseInputClass =
  'w-full bg-white px-4 py-3 rounded-xl text-slate-900 placeholder:text-slate-400 border focus:outline-none focus:ring-2';

const inputClass = (hasError) =>
  `${baseInputClass} ${hasError
    ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
    : 'border-slate-200 focus:border-primary-500 focus:ring-primary-100'
  }`;

const labelClass = 'text-sm font-semibold text-slate-700';
const errorClass = 'text-sm text-red-600';

const subscribeNoop = () => () => {};

const Contact = () => {
  // The form is in the server HTML, so keep it inert until React can handle the submit.
  const hydrated = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const [submitted, setSubmitted] = useState(false);
  const [submitFailed, setSubmitFailed] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(briefSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
      website: '',
    },
  });

  const onSubmit = async (values) => {
    setSubmitFailed(false);
    const result = await submitLead({ ...values, source: 'home' });
    if (result.ok) {
      setSubmitted(true);
      // Non-personal values only. The honeypot cannot reach this point: briefSchema rejects it.
      trackEvent('generate_lead', {
        lead_source: 'home',
        service: values.service || 'not_selected',
      });
    } else {
      setSubmitFailed(true);
    }
  };

  return (
    <section
      id="contact"
      className="section-container bg-gradient-to-b from-white via-slate-50 to-white text-slate-900 border-t border-slate-200"
    >
      <div className="content-container grid lg:grid-cols-2 gap-10 items-start">
        <div className="space-y-4 text-slate-900">
          <SectionLabel>Partnership Inquiry</SectionLabel>
          <h2 className="section-heading text-left">
            Let&rsquo;s engineer your next breakthrough
          </h2>
          <p className="text-slate-700 text-lg">
            Share your technical requirements or business goals. We will read your brief and reply within one business day.
          </p>
          <div className="flex flex-col gap-2 text-slate-700">
            <span>Gulberg Greens, Islamabad</span>
            <a className="hover:text-primary-700 transition-colors" href="tel:+923365690614">+92 336 5690614</a>
            <a className="hover:text-primary-700 transition-colors" href="mailto:support@softdevin.com">support@softdevin.com</a>
          </div>
          <ContactOptions />
        </div>

        <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200 p-6 sm:p-8 md:p-10 space-y-5 border border-slate-200">
          <h2 id="brief-heading" className="text-2xl font-heading font-bold text-slate-900">Send a quick brief</h2>

          {submitted ? (
            <div
              role="status"
              className="rounded-2xl border border-primary-100 bg-primary-50 p-6 flex gap-4 items-start"
            >
              <FiCheckCircle className="mt-1 text-2xl text-primary-600 shrink-0" aria-hidden="true" />
              <p className="text-lg text-slate-900">
                Thanks — your brief is in. We reply within one business day.
              </p>
            </div>
          ) : (
            <form
              noValidate
              method="post"
              onSubmit={handleSubmit(onSubmit)}
              aria-labelledby="brief-heading"
            >
              <fieldset disabled={!hydrated} className="min-w-0 space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="brief-name" className={labelClass}>Full name *</label>
                    <input
                      id="brief-name"
                      className={inputClass(Boolean(errors.name))}
                      type="text"
                      autoComplete="name"
                      placeholder="Full name"
                      aria-required="true"
                      aria-invalid={errors.name ? 'true' : 'false'}
                      aria-describedby={errors.name ? 'brief-name-error' : undefined}
                      {...register('name')}
                    />
                    {errors.name && (
                      <p id="brief-name-error" className={errorClass}>{errors.name.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="brief-email" className={labelClass}>Work email *</label>
                    <input
                      id="brief-email"
                      className={inputClass(Boolean(errors.email))}
                      type="email"
                      autoComplete="email"
                      placeholder="Email address"
                      aria-required="true"
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'brief-email-error' : undefined}
                      {...register('email')}
                    />
                    {errors.email && (
                      <p id="brief-email-error" className={errorClass}>{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="brief-phone" className={labelClass}>Phone (optional)</label>
                    <input
                      id="brief-phone"
                      className={inputClass(Boolean(errors.phone))}
                      type="tel"
                      autoComplete="tel"
                      maxLength={40}
                      placeholder="Phone (optional)"
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      aria-describedby={errors.phone ? 'brief-phone-error' : undefined}
                      {...register('phone')}
                    />
                    {errors.phone && (
                      <p id="brief-phone-error" className={errorClass}>{errors.phone.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="brief-service" className={labelClass}>Service (optional)</label>
                    <select
                      id="brief-service"
                      className={inputClass(Boolean(errors.service))}
                      aria-invalid={errors.service ? 'true' : 'false'}
                      aria-describedby={errors.service ? 'brief-service-error' : undefined}
                      {...register('service')}
                    >
                      <option value="" disabled>Select service</option>
                      {serviceOptions.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="brief-service-error" className={errorClass}>{errors.service.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="brief-message" className={labelClass}>Project details (optional)</label>
                  <textarea
                    id="brief-message"
                    maxLength={5000}
                    className={`${inputClass(Boolean(errors.message))} min-h-[140px] resize-none`}
                    placeholder="Tell us about the project, the goal, and what success looks like."
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'brief-message-error' : undefined}
                    {...register('message')}
                  ></textarea>
                  {errors.message && (
                    <p id="brief-message-error" className={errorClass}>{errors.message.message}</p>
                  )}
                </div>

                {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
                <div aria-hidden="true" className="sr-only">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register('website')}
                  />
                </div>

                {submitFailed && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    We could not send your brief just now. Please try again, or email{' '}
                    <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold underline">{SUPPORT_EMAIL}</a>.
                  </div>
                )}

                <button
                  className="w-full bg-gradient-to-r from-primary-500 to-primary-700 text-white px-6 py-4 rounded-xl font-semibold hover:-translate-y-0.5 transition-transform shadow-lg shadow-primary-500/40 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending…' : 'Send brief'}
                </button>

                <p className="text-xs text-slate-500">
                  By sending this you agree to our{' '}
                  <a href="/privacy" className="underline hover:text-primary-700">Privacy Policy</a>.
                </p>
              </fieldset>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
