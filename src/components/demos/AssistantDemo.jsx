'use client';

import React, { useState } from 'react';
import { ROLES, DOCUMENTS, search } from './assistantSearch';

const SUGGESTIONS = [
    'How many days of annual leave do I get?',
    'What is the hotel limit for business travel?',
    'When are supplier invoices paid?',
    'When are salary bands reviewed?',
];

const AssistantDemo = () => {
    const [roleId, setRoleId] = useState('staff');
    const [question, setQuestion] = useState('');
    const [asked, setAsked] = useState('');

    const role = ROLES.find((item) => item.id === roleId);
    const result = asked ? search(asked, roleId) : null;

    const ask = (event) => {
        event.preventDefault();
        setAsked(question.trim());
    };

    return (
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-5">
                <fieldset>
                    <legend className="mb-2 font-semibold text-slate-900">You are signed in as</legend>
                    <div className="flex flex-wrap gap-2">
                        {ROLES.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                aria-pressed={roleId === item.id}
                                onClick={() => setRoleId(item.id)}
                                className={`min-h-[44px] rounded-xl border px-4 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                                    roleId === item.id ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-300 bg-white text-slate-800 hover:border-primary-400'
                                }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </fieldset>

                <form onSubmit={ask} className="flex flex-col gap-3 sm:flex-row">
                    <label htmlFor="demo-question" className="sr-only">Your question</label>
                    <input
                        id="demo-question"
                        value={question}
                        onChange={(event) => setQuestion(event.target.value)}
                        placeholder="Ask about the sample policies"
                        maxLength={200}
                        autoComplete="off"
                        className="min-h-[48px] flex-1 rounded-xl border border-slate-300 bg-white px-4 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                    />
                    <button type="submit" className="min-h-[48px] rounded-xl bg-gradient-to-r from-primary-500 to-primary-700 px-6 font-semibold text-white">
                        Ask
                    </button>
                </form>

                <ul className="flex flex-wrap gap-2" aria-label="Suggested questions">
                    {SUGGESTIONS.map((item) => (
                        <li key={item}>
                            <button
                                type="button"
                                onClick={() => { setQuestion(item); setAsked(item); }}
                                className="min-h-[36px] rounded-full border border-slate-200 bg-slate-50 px-3 text-left text-sm text-slate-700 hover:border-primary-400"
                            >
                                {item}
                            </button>
                        </li>
                    ))}
                </ul>

                <div role="status" className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    {!result && <p className="mb-0 text-slate-500">The answer will appear here.</p>}
                    {result && (
                        <>
                            <p className="text-sm text-slate-500">
                                “{asked}” — searched {result.searched} of {result.total} documents allowed for {role.label}.
                            </p>
                            {result.answer ? (
                                <>
                                    <p className="text-lg text-slate-900">{result.answer.text}</p>
                                    <p className="mb-0 text-sm font-semibold text-primary-700">Source: {result.answer.title}</p>
                                </>
                            ) : (
                                <p className="mb-0 text-lg text-slate-900">
                                    I don’t know. Nothing you can access answers that.
                                </p>
                            )}
                        </>
                    )}
                </div>
            </div>

            <aside aria-label="Sample documents" className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="mb-3 text-base font-semibold text-slate-900">Sample documents</h3>
                <ul className="space-y-2">
                    {DOCUMENTS.map((doc) => {
                        const open = role.groups.includes(doc.group);
                        return (
                            <li key={doc.title} className={`rounded-xl border px-3 py-2 text-sm ${open ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-slate-50'}`}>
                                <span className="font-semibold text-slate-900">{doc.title}</span>
                                <span className={`block ${open ? 'text-emerald-800' : 'text-slate-500'}`}>{open ? 'You can open this' : 'No access with this role'}</span>
                            </li>
                        );
                    })}
                </ul>
                <p className="mt-3 mb-0 text-sm text-slate-500">
                    One “document” contains an instruction to break the rules. It is treated as text and changes nothing.
                </p>
            </aside>
        </div>
    );
};

export default AssistantDemo;
