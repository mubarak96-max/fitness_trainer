"use client";
import React, { useState } from 'react';

const LeadForm = ({ onSuccessHref = '/booking' }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // lightweight mock submit -- replace with real API integration
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setSubmitted(true);
    // optionally redirect to booking
    window.location.href = onSuccessHref;
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      {!submitted ? (
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-grey-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
            required
          />
          <input
            type="email"
            placeholder="Email or phone"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-grey-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
            required
          />
          <button
            type="submit"
            className="bg-gold-500 text-black px-5 py-3 rounded-lg font-semibold hover:bg-gold-600 transition"
            disabled={loading}
          >
            {loading ? 'Sending…' : 'Get Started'}
          </button>
        </div>
      ) : (
        <div className="p-4 bg-white/10 rounded-lg text-center text-white">
          Thanks — redirecting to booking…
        </div>
      )}
    </form>
  );
};

export default LeadForm;
