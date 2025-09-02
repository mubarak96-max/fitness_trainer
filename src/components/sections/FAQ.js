'use client';

import React, { useState } from 'react';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "How often should I train with a personal fitness trainer?",
            answer: "For optimal results, I recommend 2-3 sessions per week with your personal fitness trainer. This allows for proper recovery while maintaining consistent progress. We can adjust frequency based on your goals, schedule, and fitness level."
        },
        {
            question: "What should I expect in my first session?",
            answer: "Your first session includes a comprehensive fitness assessment, goal discussion, movement screening, and a sample workout. We'll also discuss nutrition basics and create your personalized training plan."
        },
        {
            question: "Do I need to bring anything to my sessions?",
            answer: "Just bring a water bottle, towel, and comfortable workout clothes. I provide all equipment, and we can train at my studio, your preferred gym, or even outdoors."
        },
        {
            question: "How long before I see results?",
            answer: "Most clients notice improved energy and strength within 2-3 weeks. Visible physical changes typically appear after 4-6 weeks of consistent training and proper nutrition."
        },
        {
            question: "Can you help with nutrition guidance?",
            answer: "Absolutely! As a certified nutrition coach, I provide meal planning, dietary guidance, and sustainable eating strategies that complement your training program."
        },
        {
            question: "What if I have injuries or physical limitations?",
            answer: "I specialize in working with various physical limitations. We'll modify exercises to work around injuries while strengthening weak areas and improving overall function safely."
        },
        {
            question: "How do you track my progress?",
            answer: "I use multiple tracking methods: body measurements, progress photos, strength benchmarks, fitness assessments, and a detailed workout log to monitor your improvement."
        },
        {
            question: "What are your cancellation policies?",
            answer: "I require 24-hour notice for cancellations. Emergency cancellations are handled case-by-case. I offer flexible rescheduling to accommodate your busy lifestyle."
        }
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-grey-800 mb-4">
                        Frequently Asked
                        <span className="text-gold-500"> Questions</span>
                    </h2>
                    <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                        Get answers to common questions about personal training
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border border-grey-200 rounded-lg overflow-hidden">
                            <button
                                className="w-full px-6 py-4 text-left bg-grey-100 hover:bg-grey-200 transition-colors focus:outline-none focus:bg-grey-200"
                                onClick={() => toggleFAQ(index)}
                            >
                                <div className="flex justify-between items-center">
                                    <h3 className="text-lg font-semibold text-grey-800">
                                        {faq.question}
                                    </h3>
                                    <span className={`text-gold-500 text-2xl transition-transform duration-200 ${openIndex === index ? 'transform rotate-45' : ''
                                        }`}>
                                        +
                                    </span>
                                </div>
                            </button>
                            {openIndex === index && (
                                <div className="px-6 py-4 bg-white">
                                    <p className="text-grey-600 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <div className="bg-gold-500 rounded-xl p-8">
                        <h3 className="text-2xl font-heading font-bold text-black mb-4">
                            Still Have Questions?
                        </h3>
                        <p className="text-black/80 mb-6">
                            I'm here to help! Get in touch for personalized answers.
                        </p>
                        <button className="bg-black text-gold-500 px-8 py-3 rounded-lg font-semibold hover:bg-grey-800 transition-colors">
                            Contact Me Directly
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
