import React from 'react';
import { engagementSteps, communicationSummary } from '../../data/services';

// The numbered engagement process. `notes` adds a service-specific line under matching steps.
const EngagementSteps = ({ notes = {}, steps = engagementSteps }) => (
    <>
        <ol className="space-y-4">
            {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                    <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-50 border border-primary-100 text-sm font-semibold text-primary-700"
                    >
                        {index + 1}
                    </span>
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">{step.title}</h3>
                        <p className="mb-0 text-slate-600 leading-relaxed">
                            {step.text}
                            {notes[step.noteKey] ? ` ${notes[step.noteKey]}` : ''}
                        </p>
                    </div>
                </li>
            ))}
        </ol>
        <p className="mt-6 mb-0 text-slate-700 leading-relaxed">{communicationSummary}</p>
    </>
);

export default EngagementSteps;
