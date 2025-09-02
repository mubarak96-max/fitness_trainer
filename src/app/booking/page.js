'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const BookingPage = () => {
    const [selectedService, setSelectedService] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        fitnessLevel: '',
        goals: '',
        experience: '',
        injuries: '',
        availability: '',
        specialRequests: ''
    });

    const services = [
        {
            id: 'consultation',
            name: 'Free Consultation',
            duration: '30 minutes',
            price: 'Free',
            description: 'Perfect for getting started - discuss goals and create a plan'
        },
        {
            id: 'personal-training',
            name: 'Personal Training Session',
            duration: '60 minutes',
            price: '$80',
            description: 'One-on-one training session'
        },
        {
            id: 'group-training',
            name: 'Group Training Session',
            duration: '45 minutes',
            price: '$35',
            description: 'Small group training (2-6 people)'
        },
        {
            id: 'nutrition-consultation',
            name: 'Nutrition Consultation',
            duration: '45 minutes',
            price: '$60',
            description: 'Personalized nutrition planning and guidance'
        }
    ];

    const timeSlots = [
        '6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
        '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
        '6:00 PM', '7:00 PM'
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real application, this would submit to a booking system
        alert('Booking request submitted! You will receive a confirmation email shortly.');
    };

    const getNextWeekDates = () => {
        const dates = [];
        const today = new Date();

        for (let i = 1; i <= 14; i++) { // Next 2 weeks
            const date = new Date(today);
            date.setDate(today.getDate() + i);

            // Skip Sundays (day 0)
            if (date.getDay() !== 0) {
                dates.push({
                    value: date.toISOString().split('T')[0],
                    display: date.toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'short',
                        day: 'numeric'
                    })
                });
            }
        }

        return dates;
    };

    const availableDates = getNextWeekDates();

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-16 lg:py-24 bg-gradient-to-br from-grey-800 via-black to-grey-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
                        Book Your
                        <span className="text-gold-500 block">Session</span>
                    </h1>
                    <p className="text-xl text-grey-100 mb-8 max-w-3xl mx-auto">
                        Ready to start your fitness journey? Book your session below and take the first step
                        towards achieving your goals.
                    </p>
                </div>
            </section>

            {/* Booking Form */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit} className="space-y-8">

                        {/* Step 1: Select Service */}
                        <Card className="p-8">
                            <h2 className="text-2xl font-heading font-bold text-grey-800 mb-6">
                                Step 1: Choose Your Service
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {services.map((service) => (
                                    <div
                                        key={service.id}
                                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${selectedService === service.id
                                                ? 'border-gold-500 bg-gold-50'
                                                : 'border-grey-200 hover:border-gold-300'
                                            }`}
                                        onClick={() => setSelectedService(service.id)}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="font-heading font-semibold text-grey-800">
                                                {service.name}
                                            </h3>
                                            <span className="text-gold-600 font-bold">{service.price}</span>
                                        </div>
                                        <p className="text-sm text-grey-600 mb-2">{service.description}</p>
                                        <p className="text-sm text-grey-500">{service.duration}</p>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Step 2: Select Date and Time */}
                        <Card className="p-8">
                            <h2 className="text-2xl font-heading font-bold text-grey-800 mb-6">
                                Step 2: Choose Date & Time
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-grey-700 mb-3">
                                        Select Date
                                    </label>
                                    <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto">
                                        {availableDates.map((date) => (
                                            <button
                                                key={date.value}
                                                type="button"
                                                className={`p-3 text-left border rounded-lg transition-all ${selectedDate === date.value
                                                        ? 'border-gold-500 bg-gold-50 text-gold-800'
                                                        : 'border-grey-200 hover:border-gold-300'
                                                    }`}
                                                onClick={() => setSelectedDate(date.value)}
                                            >
                                                {date.display}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-grey-700 mb-3">
                                        Select Time
                                    </label>
                                    <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                                        {timeSlots.map((time) => (
                                            <button
                                                key={time}
                                                type="button"
                                                className={`p-2 text-center border rounded-lg transition-all ${selectedTime === time
                                                        ? 'border-gold-500 bg-gold-50 text-gold-800'
                                                        : 'border-grey-200 hover:border-gold-300'
                                                    }`}
                                                onClick={() => setSelectedTime(time)}
                                            >
                                                {time}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Step 3: Personal Information */}
                        <Card className="p-8">
                            <h2 className="text-2xl font-heading font-bold text-grey-800 mb-6">
                                Step 3: Your Information
                            </h2>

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
                                        className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500"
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
                                        className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500"
                                        placeholder="your.email@example.com"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-grey-700 mb-2">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500"
                                        placeholder="(555) 123-4567"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="fitnessLevel" className="block text-sm font-medium text-grey-700 mb-2">
                                        Current Fitness Level
                                    </label>
                                    <select
                                        id="fitnessLevel"
                                        name="fitnessLevel"
                                        value={formData.fitnessLevel}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500"
                                    >
                                        <option value="">Select your level</option>
                                        <option value="beginner">Beginner (little to no exercise)</option>
                                        <option value="intermediate">Intermediate (some regular exercise)</option>
                                        <option value="advanced">Advanced (regular, intense exercise)</option>
                                        <option value="athlete">Athlete/Competitive</option>
                                    </select>
                                </div>
                            </div>

                            <div className="mt-6">
                                <label htmlFor="goals" className="block text-sm font-medium text-grey-700 mb-2">
                                    What are your main fitness goals?
                                </label>
                                <textarea
                                    id="goals"
                                    name="goals"
                                    rows={3}
                                    value={formData.goals}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500"
                                    placeholder="e.g., lose weight, build muscle, improve endurance, general fitness..."
                                />
                            </div>

                            <div className="mt-6">
                                <label htmlFor="experience" className="block text-sm font-medium text-grey-700 mb-2">
                                    Previous training experience
                                </label>
                                <textarea
                                    id="experience"
                                    name="experience"
                                    rows={2}
                                    value={formData.experience}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500"
                                    placeholder="Tell me about your fitness background..."
                                />
                            </div>

                            <div className="mt-6">
                                <label htmlFor="injuries" className="block text-sm font-medium text-grey-700 mb-2">
                                    Any injuries or physical limitations?
                                </label>
                                <textarea
                                    id="injuries"
                                    name="injuries"
                                    rows={2}
                                    value={formData.injuries}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500"
                                    placeholder="Please describe any current or past injuries, physical limitations, or health concerns..."
                                />
                            </div>

                            <div className="mt-6">
                                <label htmlFor="specialRequests" className="block text-sm font-medium text-grey-700 mb-2">
                                    Special requests or questions
                                </label>
                                <textarea
                                    id="specialRequests"
                                    name="specialRequests"
                                    rows={2}
                                    value={formData.specialRequests}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500"
                                    placeholder="Anything else you'd like me to know before our session?"
                                />
                            </div>
                        </Card>

                        {/* Booking Summary */}
                        <Card className="p-8 bg-grey-50">
                            <h2 className="text-2xl font-heading font-bold text-grey-800 mb-6">
                                Booking Summary
                            </h2>

                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-grey-600">Service:</span>
                                    <span className="font-medium">
                                        {selectedService ? services.find(s => s.id === selectedService)?.name : 'Not selected'}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-grey-600">Date:</span>
                                    <span className="font-medium">
                                        {selectedDate ? availableDates.find(d => d.value === selectedDate)?.display : 'Not selected'}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-grey-600">Time:</span>
                                    <span className="font-medium">{selectedTime || 'Not selected'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-grey-600">Duration:</span>
                                    <span className="font-medium">
                                        {selectedService ? services.find(s => s.id === selectedService)?.duration : 'N/A'}
                                    </span>
                                </div>
                                <div className="flex justify-between border-t pt-3">
                                    <span className="text-grey-800 font-semibold">Total:</span>
                                    <span className="font-bold text-xl text-gold-600">
                                        {selectedService ? services.find(s => s.id === selectedService)?.price : '$0'}
                                    </span>
                                </div>
                            </div>
                        </Card>

                        {/* Submit Button */}
                        <div className="text-center">
                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                disabled={!selectedService || !selectedDate || !selectedTime || !formData.name || !formData.email || !formData.phone}
                                className="w-full sm:w-auto"
                            >
                                Book My Session
                            </Button>
                            <p className="text-sm text-grey-600 mt-4">
                                You'll receive a confirmation email with session details and next steps.
                            </p>
                        </div>
                    </form>
                </div>
            </section>

            {/* What to Expect */}
            <section className="py-16 lg:py-24 bg-grey-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-grey-800 mb-6">
                            What to Expect
                        </h2>
                        <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                            Here's what you can expect from your session and how to prepare.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Card className="text-center">
                            <div className="text-4xl mb-4">📋</div>
                            <h3 className="text-xl font-heading font-semibold text-grey-800 mb-4">
                                Before Your Session
                            </h3>
                            <ul className="text-grey-600 space-y-2 text-left">
                                <li>• Confirmation email with details</li>
                                <li>• Pre-session questionnaire</li>
                                <li>• What to bring checklist</li>
                                <li>• Location and parking info</li>
                            </ul>
                        </Card>

                        <Card className="text-center">
                            <div className="text-4xl mb-4">🏋️‍♂️</div>
                            <h3 className="text-xl font-heading font-semibold text-grey-800 mb-4">
                                During Your Session
                            </h3>
                            <ul className="text-grey-600 space-y-2 text-left">
                                <li>• Goal discussion and assessment</li>
                                <li>• Customized workout plan</li>
                                <li>• Proper form instruction</li>
                                <li>• Modifications as needed</li>
                            </ul>
                        </Card>

                        <Card className="text-center">
                            <div className="text-4xl mb-4">📈</div>
                            <h3 className="text-xl font-heading font-semibold text-grey-800 mb-4">
                                After Your Session
                            </h3>
                            <ul className="text-grey-600 space-y-2 text-left">
                                <li>• Session summary and notes</li>
                                <li>• Homework exercises</li>
                                <li>• Next steps discussion</li>
                                <li>• Follow-up support</li>
                            </ul>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Contact Info */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-grey-800 mb-6">
                        Questions About Booking?
                    </h2>
                    <p className="text-xl text-grey-600 mb-8">
                        Need help choosing the right service or have questions about scheduling?
                        I'm here to help!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/contact">
                            <Button variant="outline" size="lg">
                                Contact Me First
                            </Button>
                        </Link>
                        <a href="tel:+15551234567">
                            <Button variant="ghost" size="lg">
                                Call: (555) 123-4567
                            </Button>
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BookingPage;
