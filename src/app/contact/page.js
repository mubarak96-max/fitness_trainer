'use client';

import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        preferredContact: 'email',
        fitnessGoals: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('');

        try {
            // Simulate form submission
            await new Promise(resolve => setTimeout(resolve, 1000));

            setSubmitStatus('success');
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
                preferredContact: 'email',
                fitnessGoals: ''
            });
        } catch (error) {
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const contactMethods = [
        {
            title: "Phone",
            value: "(555) 123-4567",
            description: "Call or text for quick questions",
            icon: "📞",
            action: "tel:+15551234567"
        },
        {
            title: "Email",
            value: "info@fittrainerpro.com",
            description: "Detailed inquiries and consultations",
            icon: "✉️",
            action: "mailto:info@fittrainerpro.com"
        },
        {
            title: "Location",
            value: "123 Fitness St, Health City, HC 12345",
            description: "In-person training sessions",
            icon: "📍",
            action: "#map"
        }
    ];

    const faqs = [
        {
            question: "How do I get started?",
            answer: "Book a free consultation where we'll discuss your goals, assess your current fitness level, and create a personalized plan that fits your lifestyle."
        },
        {
            question: "What should I bring to my first session?",
            answer: "Comfortable workout clothes, athletic shoes, a water bottle, and a small towel. All other equipment will be provided."
        },
        {
            question: "Do you offer online training?",
            answer: "Yes! I offer virtual personal training sessions via video call, complete with customized workout plans and real-time coaching."
        },
        {
            question: "What if I need to cancel or reschedule?",
            answer: "I offer flexible scheduling with 24-hour notice for cancellations. Emergency situations are always understood and accommodated."
        },
        {
            question: "Do you work with beginners?",
            answer: "Absolutely! I specialize in working with people of all fitness levels, from complete beginners to experienced athletes."
        }
    ];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-16 lg:py-24 bg-gradient-to-br from-grey-800 via-black to-grey-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
                        Get in
                        <span className="text-gold-500 block">Touch</span>
                    </h1>
                    <p className="text-xl text-grey-100 mb-8 max-w-3xl mx-auto">
                        Ready to start your fitness journey? Have questions about my services?
                        I'm here to help and would love to hear from you.
                    </p>
                </div>
            </section>

            {/* Contact Methods */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-grey-800 mb-6">
                            Multiple Ways to Connect
                        </h2>
                        <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                            Choose the contact method that works best for you. I typically respond within 24 hours.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {contactMethods.map((method, index) => (
                            <Card key={index} className="text-center">
                                <div className="text-4xl mb-4">{method.icon}</div>
                                <h3 className="text-xl font-heading font-semibold text-grey-800 mb-2">
                                    {method.title}
                                </h3>
                                <a
                                    href={method.action}
                                    className="text-gold-600 font-medium text-lg hover:text-gold-700 transition-colors mb-2 block"
                                >
                                    {method.value}
                                </a>
                                <p className="text-grey-600">{method.description}</p>
                            </Card>
                        ))}
                    </div>

                    {/* Hours and Response Time */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Card>
                            <h3 className="text-xl font-heading font-semibold text-grey-800 mb-4">
                                📅 Training Hours
                            </h3>
                            <div className="space-y-2 text-grey-600">
                                <div className="flex justify-between">
                                    <span>Monday - Friday:</span>
                                    <span>6:00 AM - 8:00 PM</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Saturday:</span>
                                    <span>7:00 AM - 5:00 PM</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Sunday:</span>
                                    <span>8:00 AM - 4:00 PM</span>
                                </div>
                            </div>
                        </Card>

                        <Card>
                            <h3 className="text-xl font-heading font-semibold text-grey-800 mb-4">
                                ⏱️ Response Times
                            </h3>
                            <div className="space-y-2 text-grey-600">
                                <div className="flex justify-between">
                                    <span>Phone/Text:</span>
                                    <span>Within 2 hours</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Email:</span>
                                    <span>Within 24 hours</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Emergency:</span>
                                    <span>Immediate response</span>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section className="py-16 lg:py-24 bg-grey-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-grey-800 mb-6">
                            Send Me a Message
                        </h2>
                        <p className="text-xl text-grey-600">
                            Fill out the form below and I'll get back to you as soon as possible.
                        </p>
                    </div>

                    <Card className="p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Personal Information */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-grey-700 mb-2">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                                        placeholder="Your full name"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-grey-700 mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                                        placeholder="your.email@example.com"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-grey-700 mb-2">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                                        placeholder="(555) 123-4567"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="preferredContact" className="block text-sm font-medium text-grey-700 mb-2">
                                        Preferred Contact Method
                                    </label>
                                    <select
                                        id="preferredContact"
                                        name="preferredContact"
                                        value={formData.preferredContact}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                                    >
                                        <option value="email">Email</option>
                                        <option value="phone">Phone Call</option>
                                        <option value="text">Text Message</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-grey-700 mb-2">
                                    Subject
                                </label>
                                <select
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                                >
                                    <option value="">Select a subject</option>
                                    <option value="consultation">Free Consultation</option>
                                    <option value="personal-training">Personal Training Inquiry</option>
                                    <option value="group-training">Group Training Inquiry</option>
                                    <option value="nutrition">Nutrition Coaching</option>
                                    <option value="pricing">Pricing Information</option>
                                    <option value="other">Other Questions</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="fitnessGoals" className="block text-sm font-medium text-grey-700 mb-2">
                                    What are your fitness goals?
                                </label>
                                <input
                                    type="text"
                                    id="fitnessGoals"
                                    name="fitnessGoals"
                                    value={formData.fitnessGoals}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                                    placeholder="Weight loss, muscle building, general fitness, etc."
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-grey-700 mb-2">
                                    Message *
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={6}
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent resize-vertical"
                                    placeholder="Tell me about your fitness experience, goals, any questions you have, or anything else you'd like me to know..."
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="text-center">
                                {submitStatus === 'success' && (
                                    <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                                        Thank you for your message! I'll get back to you within 24 hours.
                                    </div>
                                )}

                                {submitStatus === 'error' && (
                                    <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                                        Sorry, there was an error sending your message. Please try again or contact me directly.
                                    </div>
                                )}

                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="lg"
                                    disabled={isSubmitting}
                                    className="w-full sm:w-auto"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="spinner mr-2"></div>
                                            Sending...
                                        </>
                                    ) : (
                                        'Send Message'
                                    )}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-grey-800 mb-6">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-xl text-grey-600">
                            Quick answers to common questions. Don't see what you're looking for? Send me a message!
                        </p>
                    </div>

                    <div className="space-y-6">
                        {faqs.map((faq, index) => (
                            <Card key={index} className="p-6">
                                <h3 className="text-lg font-heading font-semibold text-grey-800 mb-3">
                                    {faq.question}
                                </h3>
                                <p className="text-grey-600">{faq.answer}</p>
                            </Card>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <p className="text-grey-600 mb-4">
                            Still have questions?
                        </p>
                        <a
                            href="#contact-form"
                            className="text-gold-500 font-medium hover:text-gold-600 transition-colors"
                        >
                            Send me a message →
                        </a>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section id="map" className="py-16 lg:py-24 bg-grey-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-grey-800 mb-6">
                            Find Me
                        </h2>
                        <p className="text-xl text-grey-600">
                            Located in the heart of Health City, with convenient parking and easy access.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <Card className="p-6">
                                <h3 className="text-xl font-heading font-semibold text-grey-800 mb-4">
                                    📍 Training Location
                                </h3>
                                <div className="space-y-3 text-grey-600 mb-6">
                                    <p>
                                        <strong>Address:</strong><br />
                                        123 Fitness Street<br />
                                        Health City, HC 12345
                                    </p>
                                    <p>
                                        <strong>Parking:</strong> Free parking available
                                    </p>
                                    <p>
                                        <strong>Access:</strong> Ground floor, wheelchair accessible
                                    </p>
                                    <p>
                                        <strong>Nearby Landmarks:</strong> Next to Health Foods Market, across from City Park
                                    </p>
                                </div>
                                <a
                                    href="https://maps.google.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gold-500 font-medium hover:text-gold-600 transition-colors"
                                >
                                    Open in Google Maps →
                                </a>
                            </Card>
                        </div>

                        <div>
                            {/* Placeholder for map - in real implementation, you'd use Google Maps or similar */}
                            <div className="bg-grey-200 rounded-lg h-96 flex items-center justify-center">
                                <div className="text-center text-grey-500">
                                    <div className="text-4xl mb-4">🗺️</div>
                                    <p>Interactive Map</p>
                                    <p className="text-sm">Google Maps integration would go here</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
