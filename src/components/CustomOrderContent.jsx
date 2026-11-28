'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiGlobe,
    FiSmartphone,
    FiCpu,
    FiCloud,
    FiShoppingBag,
    FiSettings,
    FiArrowRight,
    FiArrowLeft,
    FiCheckCircle,
    FiSend,
} from 'react-icons/fi';

import FAQ from './FAQ';
import SectionLabel from './SectionLabel';
import SectionTitle from './SectionTitle';
import ContactOptions from './ContactOptions';
import { trackEvent } from './AnalyticsProvider';
import { nameSchema, emailSchema, submitLead, SUPPORT_EMAIL } from '../lib/contact';

const projectTypes = [
    { icon: <FiGlobe />, title: 'Web Application', value: 'web-app', description: 'Custom web platforms and SaaS experiences', color: '#7c3aed' },
    { icon: <FiSmartphone />, title: 'Mobile App', value: 'mobile-app', description: 'Native-quality iOS and Android builds', color: '#7c3aed' },
    { icon: <FiCpu />, title: 'AI/ML Solution', value: 'ai-ml', description: 'Applied machine learning for real products', color: '#7c3aed' },
    { icon: <FiCloud />, title: 'Cloud Migration', value: 'cloud', description: 'Migrations, infra as code, and observability', color: '#7c3aed' },
    { icon: <FiShoppingBag />, title: 'E-Commerce', value: 'ecommerce', description: 'Commerce platforms built for conversion', color: '#7c3aed' },
    { icon: <FiSettings />, title: 'Enterprise System', value: 'enterprise', description: 'ERP, CRM, and mission-critical tooling', color: '#7c3aed' },
    { icon: <FiGlobe />, title: 'App Rescue or Audit', value: 'rescue', description: 'Take over or check an existing app', color: '#7c3aed' },
    { icon: <FiSettings />, title: 'Replace a Spreadsheet', value: 'spreadsheet', description: 'Move a file or Access database to the web', color: '#7c3aed' },
];

const budgetRanges = [
    { label: '$10K - $25K', value: '10-25' },
    { label: '$25K - $50K', value: '25-50' },
    { label: '$50K - $100K', value: '50-100' },
    { label: '$100K - $250K', value: '100-250' },
    { label: '$250K+', value: '250+' },
    { label: 'Not sure yet', value: 'unsure' },
];

const timelines = [
    { label: '1-3 months', value: '1-3' },
    { label: '3-6 months', value: '3-6' },
    { label: '6-12 months', value: '6-12' },
    { label: '12+ months', value: '12+' },
];

const steps = [
    { id: 1, label: 'Project' },
    { id: 2, label: 'Contact' },
    { id: 3, label: 'Scope' },
];

const MAX_DESCRIPTION_LENGTH = 5000;

const initialFormData = {
    projectType: '',
    name: '',
    email: '',
    company: '',
    phone: '',
    budget: '',
    timeline: '',
    description: '',
    website: '',
};

const firstErrorMessage = (schema, value) => {
    const result = schema.safeParse(value);
    return result.success ? '' : result.error.issues[0]?.message || 'Invalid value';
};

const inputClass = (hasError) =>
    `rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 ${hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
        : 'border-slate-200 focus:border-primary-600 focus:ring-primary-100'
    }`;

const fieldLabelClass = 'text-sm font-semibold text-slate-700';
const fieldErrorClass = 'text-sm text-red-600';

const CustomOrderContent = ({ initialBrief = '' }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState(() => ({ ...initialFormData, description: initialBrief }));
    const [touched, setTouched] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [submitFailed, setSubmitFailed] = useState(false);

    const totalSteps = steps.length;

    const selectedProject = projectTypes.find((type) => type.value === formData.projectType);
    const selectedBudget = budgetRanges.find((range) => range.value === formData.budget);
    const selectedTimeline = timelines.find((time) => time.value === formData.timeline);

    const nameError = firstErrorMessage(nameSchema, formData.name);
    const emailError = firstErrorMessage(emailSchema, formData.email);

    const shownError = (field, message) => (touched[field] && message ? message : '');
    const nameShown = shownError('name', nameError);
    const emailShown = shownError('email', emailError);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };


    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
    };

    const selectOption = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleNext = () => {
        if (step < totalSteps) setStep(step + 1);
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const isStepValid = () => {
        if (step === 1) return formData.projectType !== '';
        if (step === 2) return !nameError && !emailError;
        if (step === 3) {
            return Boolean(
                formData.budget &&
                formData.timeline &&
                formData.description.trim() &&
                formData.description.length <= MAX_DESCRIPTION_LENGTH
            );
        }
        return false;
    };

    const handleSubmit = async () => {
        if (submitting || !isStepValid()) return;
        setSubmitting(true);
        setSubmitFailed(false);

        const result = await submitLead({
            source: 'custom-order',
            name: formData.name.trim(),
            email: formData.email.trim(),
            company: formData.company.trim(),
            phone: formData.phone.trim(),
            projectType: selectedProject?.title || '',
            budget: selectedBudget?.label || '',
            timeline: selectedTimeline?.label || '',
            message: formData.description.trim(),
            website: formData.website,
        });

        setSubmitting(false);
        if (result.ok) {
            setSubmitted(true);
            // The server also answers ok when the honeypot is filled; that is not a lead.
            // Non-personal values only.
            if (!formData.website.trim()) {
                trackEvent('generate_lead', {
                    lead_source: 'custom-order',
                    project_type: selectedProject?.title || 'not_selected',
                    budget: selectedBudget?.label || 'not_selected',
                });
            }
        } else {
            setSubmitFailed(true);
        }
    };

    return (
        <div className="page-wrapper">
            {/* Tighter spacing below 640px so the first form choices show sooner. The ! overrides unlayered CSS. */}
            <section className="page-hero bg-slate-50 border-b border-slate-200 max-sm:!pt-[calc(var(--header-h)+1.25rem)] max-sm:!pb-6">
                <div className="content-container">
                    <div className="page-hero__content">
                        <div className="mb-4 max-sm:mb-3">
                            <SectionLabel>
                                <FiSend className="inline" /> Start a project
                            </SectionLabel>
                        </div>
                        <SectionTitle
                            normalText="Tell us what you're"
                            highlightText="building"
                            Tag="h1"
                            className="max-sm:!text-3xl max-sm:!mb-0"
                        />
                        <p className="page-hero__description max-sm:!text-base max-sm:!mb-0">
                            Share your idea and constraints. We reply within one business day.
                        </p>
                    </div>
                </div>
            </section>

            <section className="section-container max-sm:!pt-5">
                <div className="content-container max-w-6xl">
                    <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8">
                        {/* Form Card */}
                        <div className="bg-white border border-slate-200 rounded-3xl shadow-lg p-5 sm:p-6 md:p-8">
                            {submitted ? (
                                <div role="status" className="py-6 text-center space-y-6">
                                    <div className="mx-auto w-14 h-14 rounded-full bg-primary-600 text-white flex items-center justify-center text-2xl">
                                        <FiCheckCircle aria-hidden="true" />
                                    </div>
                                    <div className="space-y-2">
                                        <h2 className="text-2xl font-heading font-bold text-slate-900">Thanks — your brief is in.</h2>
                                        <p className="text-slate-600">We reply within one business day to arrange a free 30-minute discovery call.</p>
                                    </div>
                                    <div className="text-left max-w-md mx-auto rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-2 text-sm text-slate-700">
                                        <p><span className="font-semibold">Project:</span> {selectedProject?.title || 'Not set'}</p>
                                        <p><span className="font-semibold">Budget:</span> {selectedBudget?.label || 'Not set'}</p>
                                        <p><span className="font-semibold">Timeline:</span> {selectedTimeline?.label || 'Not set'}</p>
                                        <p><span className="font-semibold">Company:</span> {formData.company.trim() || 'Not set'}</p>
                                        <p><span className="font-semibold">Contact:</span> {formData.name.trim()} ({formData.email.trim()})</p>
                                    </div>
                                </div>
                            ) : (
                                <>
                            {/* Stepper */}
                            <div className="flex items-start sm:items-center gap-2 sm:gap-4 mb-5 sm:mb-8">
                                {steps.map((item, idx) => {
                                    const active = step === item.id;
                                    const done = step > item.id;
                                    return (
                                        <React.Fragment key={item.id}>
                                            <div
                                                className="flex flex-col sm:flex-row items-center gap-1 sm:gap-3"
                                                aria-current={active ? 'step' : undefined}
                                            >
                                                <div
                                                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-sm font-bold ${done ? 'bg-primary-600 text-white' : active ? 'border-2 border-primary-600 text-primary-700' : 'border border-slate-200 text-slate-500'
                                                        }`}
                                                >
                                                    {done ? <FiCheckCircle /> : item.id}
                                                </div>
                                                <span className={`text-sm font-semibold ${active ? 'text-primary-700' : 'text-slate-500'}`}>{item.label}</span>
                                            </div>
                                            {idx < totalSteps - 1 && (
                                                <div className="flex-1 h-px mt-5 sm:mt-0 bg-slate-200">
                                                    <div
                                                        className="h-px bg-primary-600 transition-all duration-500"
                                                        style={{ width: step > item.id ? '100%' : '0%' }}
                                                    />
                                                </div>
                                            )}
                                        </React.Fragment>
                                    );
                                })}
                            </div>

                            {/* Steps */}
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={step}
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -30 }}
                                    transition={{ duration: 0.25 }}
                                    className="space-y-8"
                                >
                                    {step === 1 && (
                                        <div>
                                            <h2 className="text-2xl font-heading font-bold text-slate-900 mb-2">Project focus</h2>
                                            <p className="text-slate-600 mb-6">Choose the direction that best matches what you need.</p>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                {projectTypes.map((type) => {
                                                    const selected = formData.projectType === type.value;
                                                    return (
                                                        <button
                                                            key={type.value}
                                                            type="button"
                                                            aria-pressed={selected}
                                                            onClick={() => selectOption('projectType', type.value)}
                                                            className={`text-left rounded-2xl border transition-all p-4 flex flex-col gap-2 hover:-translate-y-0.5 ${selected
                                                                ? 'border-primary-600 shadow-lg bg-gradient-to-br from-primary-500 to-primary-700 text-white'
                                                                : 'border-slate-200 bg-white hover:border-slate-300 shadow-sm'
                                                                }`}
                                                        >
                                                            <div
                                                                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${selected ? 'bg-white text-primary-700' : 'bg-primary-50 text-primary-700'
                                                                    }`}
                                                                style={{ color: selected ? undefined : type.color }}
                                                            >
                                                                {type.icon}
                                                            </div>
                                                            <div className="font-semibold">{type.title}</div>
                                                            <p className={`text-sm leading-relaxed ${selected ? 'text-white/90' : 'text-slate-600'}`}>{type.description}</p>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}

                                    {step === 2 && (
                                        <div className="space-y-6">
                                            <h2 className="text-2xl font-heading font-bold text-slate-900 mb-2">Your details</h2>
                                            <p className="text-slate-600">So we can reach you with the plan.</p>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div className="flex flex-col gap-2">
                                                    <label htmlFor="co-name" className={fieldLabelClass}>Name *</label>
                                                    <input
                                                        id="co-name"
                                                        type="text"
                                                        name="name"
                                                        autoComplete="name"
                                                        required
                                                        aria-required="true"
                                                        aria-invalid={nameShown ? 'true' : 'false'}
                                                        aria-describedby={nameShown ? 'co-name-error' : undefined}
                                                        value={formData.name}
                                                        onChange={handleInputChange}
                                                        onBlur={handleBlur}
                                                        className={inputClass(Boolean(nameShown))}
                                                        placeholder="Jane Doe"
                                                    />
                                                    {nameShown && <p id="co-name-error" className={fieldErrorClass}>{nameShown}</p>}
                                                </div>
                                                <div className="flex flex-col gap-2">
                                                    <label htmlFor="co-email" className={fieldLabelClass}>Email *</label>
                                                    <input
                                                        id="co-email"
                                                        type="email"
                                                        name="email"
                                                        autoComplete="email"
                                                        required
                                                        aria-required="true"
                                                        aria-invalid={emailShown ? 'true' : 'false'}
                                                        aria-describedby={emailShown ? 'co-email-error' : undefined}
                                                        value={formData.email}
                                                        onChange={handleInputChange}
                                                        onBlur={handleBlur}
                                                        className={inputClass(Boolean(emailShown))}
                                                        placeholder="jane@company.com"
                                                    />
                                                    {emailShown && <p id="co-email-error" className={fieldErrorClass}>{emailShown}</p>}
                                                </div>
                                                <div className="flex flex-col gap-2">
                                                    <label htmlFor="co-company" className={fieldLabelClass}>Company (optional)</label>
                                                    <input
                                                        id="co-company"
                                                        type="text"
                                                        name="company"
                                                        autoComplete="organization"
                                                        maxLength={100}
                                                        value={formData.company}
                                                        onChange={handleInputChange}
                                                        className={inputClass(false)}
                                                        placeholder="Company name"
                                                    />
                                                </div>
                                                <div className="flex flex-col gap-2">
                                                    <label htmlFor="co-phone" className={fieldLabelClass}>Phone</label>
                                                    <input
                                                        id="co-phone"
                                                        type="tel"
                                                        name="phone"
                                                        autoComplete="tel"
                                                        maxLength={40}
                                                        value={formData.phone}
                                                        onChange={handleInputChange}
                                                        className={inputClass(false)}
                                                        placeholder="+1 (555) 000-0000"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {step === 3 && (
                                        <div className="space-y-6">
                                            <h2 className="text-2xl font-heading font-bold text-slate-900 mb-2">Scope & timing</h2>
                                            <p className="text-slate-600">Help us understand budget guardrails and timelines.</p>
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <span id="co-budget-label" className={fieldLabelClass}>Budget *</span>
                                                    <div role="group" aria-labelledby="co-budget-label" className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                                                        {budgetRanges.map((range) => {
                                                            const selected = formData.budget === range.value;
                                                            return (
                                                                <button
                                                                    key={range.value}
                                                                    type="button"
                                                                    aria-pressed={selected}
                                                                    onClick={() => selectOption('budget', range.value)}
                                                                    className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${selected
                                                                        ? 'bg-gradient-to-r from-primary-500 to-primary-700 text-white border-primary-600 shadow-lg shadow-primary-500/30'
                                                                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                                                                        }`}
                                                                >
                                                                    {range.label}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <span id="co-timeline-label" className={fieldLabelClass}>Timeline *</span>
                                                    <div role="group" aria-labelledby="co-timeline-label" className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
                                                        {timelines.map((time) => {
                                                            const selected = formData.timeline === time.value;
                                                            return (
                                                                <button
                                                                    key={time.value}
                                                                    type="button"
                                                                    aria-pressed={selected}
                                                                    onClick={() => selectOption('timeline', time.value)}
                                                                    className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${selected
                                                                        ? 'bg-gradient-to-r from-primary-500 to-primary-700 text-white border-primary-600 shadow-lg shadow-primary-500/30'
                                                                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                                                                        }`}
                                                                >
                                                                    {time.label}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>

                                                <div className="flex flex-col gap-2">
                                                    <label htmlFor="co-description" className={fieldLabelClass}>What should we know? *</label>
                                                    <textarea
                                                        id="co-description"
                                                        name="description"
                                                        required
                                                        aria-required="true"
                                                        maxLength={MAX_DESCRIPTION_LENGTH}
                                                        value={formData.description}
                                                        onChange={handleInputChange}
                                                        rows={5}
                                                        className={`${inputClass(false)} resize-none`}
                                                        placeholder="Key goals, required platforms, success metrics, and any constraints."
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
                            <div aria-hidden="true" className="sr-only">
                                <label htmlFor="co-website">Website</label>
                                <input
                                    id="co-website"
                                    type="text"
                                    name="website"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={formData.website}
                                    onChange={handleInputChange}
                                />
                            </div>

                            {/* Navigation */}
                            <div className="mt-10 flex flex-col sm:flex-row sm:justify-between gap-3">
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    disabled={step === 1 || submitting}
                                    className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold border transition-all ${step === 1
                                        ? 'border-slate-200 text-slate-400 cursor-not-allowed bg-slate-50'
                                        : 'border-slate-300 text-slate-800 hover:border-primary-600 hover:text-primary-700 hover:-translate-y-0.5'
                                        }`}
                                >
                                    <FiArrowLeft /> Back
                                </button>

                                {step < totalSteps ? (
                                    <button
                                        type="button"
                                        onClick={handleNext}
                                        disabled={!isStepValid()}
                                        className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${!isStepValid()
                                            ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-primary-500 to-primary-700 text-white hover:-translate-y-0.5 shadow-lg shadow-primary-500/40'
                                            }`}
                                    >
                                        Next <FiArrowRight />
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleSubmit}
                                        disabled={!isStepValid() || submitting}
                                        aria-busy={submitting ? 'true' : 'false'}
                                        className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${!isStepValid() || submitting
                                            ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-primary-500 to-primary-700 text-white hover:-translate-y-0.5 shadow-lg shadow-primary-500/40'
                                            }`}
                                    >
                                        {submitting ? 'Sending…' : 'Submit request'} <FiSend />
                                    </button>
                                )}
                            </div>

                            {step === totalSteps && submitFailed && (
                                <div
                                    role="alert"
                                    className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                                >
                                    We could not send your request just now. Please try again, or email{' '}
                                    <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold underline">{SUPPORT_EMAIL}</a>.
                                </div>
                            )}

                            {step === totalSteps && (
                                <p className="mt-4 text-xs text-slate-500">
                                    By submitting you agree to our{' '}
                                    <a href="/privacy" className="underline hover:text-primary-700">Privacy Policy</a>.
                                </p>
                            )}
                                </>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-4">
                            <div className="bg-white text-slate-900 border border-slate-200 rounded-3xl p-6 shadow-xl shadow-slate-200/80">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-xl font-semibold">What happens next</h3>
                                    <span className="px-3 py-1 rounded-full bg-primary-50 text-primary-700 border border-primary-100 text-xs font-semibold">1 business day reply</span>
                                </div>
                                <ul className="space-y-3 text-sm text-slate-700">
                                    <li className="flex gap-2"><FiCheckCircle className="mt-1 text-primary-600" /> A reply within one business day</li>
                                    <li className="flex gap-2"><FiCheckCircle className="mt-1 text-primary-600" /> A free 30-minute discovery call</li>
                                    <li className="flex gap-2"><FiCheckCircle className="mt-1 text-primary-600" /> A proposal covering scope, timeline and investment</li>
                                    <li className="flex gap-2"><FiCheckCircle className="mt-1 text-primary-600" /> Work starts only once you approve it</li>
                                </ul>
                            </div>

                            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                                <h4 className="text-lg font-semibold text-slate-900 mb-3">Your selections</h4>
                                <div className="space-y-2 text-sm text-slate-700">
                                    <p><span className="font-semibold">Project:</span> {selectedProject?.title || 'Not set'}</p>
                                    <p><span className="font-semibold">Budget:</span> {selectedBudget?.label || 'Not set'}</p>
                                    <p><span className="font-semibold">Timeline:</span> {selectedTimeline?.label || 'Not set'}</p>
                                    <p><span className="font-semibold">Contact:</span> {formData.email.trim() || 'Not set'}</p>
                                </div>
                            </div>

                            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                                <h4 className="text-lg font-semibold text-slate-900 mb-2">Need a call instead?</h4>
                                <p className="text-sm text-slate-600 mb-4">Drop us a line at <a href="mailto:support@softdevin.com" className="text-slate-900 font-semibold underline">support@softdevin.com</a> and we will schedule a slot.</p>
                                <a
                                    href="mailto:support@softdevin.com"
                                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-primary-600 text-primary-700 font-semibold hover:-translate-y-0.5 transition-transform bg-primary-50"
                                >
                                    Email the team <FiArrowRight />
                                </a>
                                <ContactOptions className="mt-3" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <FAQ
                title="Common Questions About Working With Us"
                subtitle="Get answers to frequently asked questions about our process, timeline, and engagement models."
                className="bg-gradient-to-b from-slate-50 to-white border-t border-slate-200"
            />
        </div>
    );
};

export default CustomOrderContent;
