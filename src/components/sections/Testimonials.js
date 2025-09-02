'use client';

import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        {
            name: 'Sarah Johnson',
            age: 28,
            program: 'Weight Loss Transformation',
            quote: "I lost 30 pounds in 4 months and gained so much confidence. The personalized approach made all the difference!",
            result: 'Lost 30 lbs',
            rating: 5,
            image: '👩‍💼'
        },
        {
            name: 'Mike Chen',
            age: 35,
            program: 'Strength Building',
            quote: "Increased my deadlift by 100 pounds and finally achieved the physique I always wanted. Amazing guidance!",
            result: '+100 lbs deadlift',
            rating: 5,
            image: '👨‍💻'
        },
        {
            name: 'Lisa Rodriguez',
            age: 42,
            program: 'Post-Pregnancy Fitness',
            quote: "Got back in shape after having twins. The support and understanding made this journey possible.",
            result: 'Back to pre-pregnancy fitness',
            rating: 5,
            image: '👩‍🍳'
        },
        {
            name: 'David Thompson',
            age: 52,
            program: 'Senior Fitness',
            quote: "Never thought I could be this fit at 52. Improved mobility, strength, and energy levels dramatically.",
            result: 'Improved mobility & strength',
            rating: 5,
            image: '👨‍🔬'
        }
    ];

    // Auto-advance testimonials
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) =>
                prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
            );
        }, 5000);

        return () => clearInterval(timer);
    }, [testimonials.length]);

    const StarRating = ({ rating }) => {
        return (
            <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                    <span
                        key={i}
                        className={`text-2xl ${i < rating ? 'text-gold-500' : 'text-grey-300'}`}
                    >
                        ★
                    </span>
                ))}
            </div>
        );
    };

    return (
        <section className="py-16 lg:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-grey-800 mb-4">
                        Success Stories
                    </h2>
                    <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                        Real people, real results. See how our clients have transformed their lives through dedicated training and support.
                    </p>
                </div>

                {/* Main Testimonial */}
                <div className="max-w-4xl mx-auto mb-12">
                    <Card className="text-center" padding="p-8">
                        <div className="text-6xl mb-6">{testimonials[currentIndex].image}</div>
                        <StarRating rating={testimonials[currentIndex].rating} />
                        <blockquote className="text-xl md:text-2xl text-grey-700 font-medium mb-6 italic">
                            "{testimonials[currentIndex].quote}"
                        </blockquote>
                        <div className="border-t border-grey-200 pt-6">
                            <div className="font-heading font-semibold text-xl text-grey-800">
                                {testimonials[currentIndex].name}
                            </div>
                            <div className="text-grey-600 mb-2">
                                Age {testimonials[currentIndex].age} • {testimonials[currentIndex].program}
                            </div>
                            <div className="inline-block bg-gold-500 text-black px-4 py-2 rounded-full font-medium">
                                {testimonials[currentIndex].result}
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Testimonial Navigation */}
                <div className="flex justify-center space-x-2 mb-8">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-3 h-3 rounded-full transition-colors ${index === currentIndex ? 'bg-gold-500' : 'bg-grey-300'
                                }`}
                        />
                    ))}
                </div>

                {/* Testimonial Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className={`cursor-pointer transition-all duration-300 ${index === currentIndex ? 'scale-105' : 'opacity-70 hover:opacity-100'
                                }`}
                            onClick={() => setCurrentIndex(index)}
                        >
                            <Card className="text-center" padding="p-4">
                                <div className="text-3xl mb-2">{testimonial.image}</div>
                                <div className="font-semibold text-grey-800">{testimonial.name}</div>
                                <div className="text-sm text-grey-600">{testimonial.program}</div>
                                <div className="text-sm text-gold-600 font-medium mt-1">
                                    {testimonial.result}
                                </div>
                            </Card>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="text-center mt-12">
                    <p className="text-grey-600 mb-4">
                        Ready to write your own success story?
                    </p>
                    <a
                        href="/success-stories"
                        className="text-gold-500 font-medium hover:text-gold-600 transition-colors"
                    >
                        View All Success Stories →
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
