import React from 'react';
import Link from 'next/link';
import Button from '../ui/Button';

const CTA = () => {
    return (
        <section className="py-16 lg:py-24 bg-gradient-to-r from-black via-grey-800 to-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    {/* Main CTA Content */}
                    <div className="mb-8">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
                            Ready to Transform Your Life with a Personal Fitness Trainer?
                        </h2>
                        <p className="text-xl md:text-2xl text-grey-100 mb-8 max-w-3xl mx-auto">
                            Take the first step towards your fitness goals with a free consultation from your dedicated personal fitness trainer.
                            Let's create a personalized plan that works for your lifestyle.
                        </p>
                    </div>

                    {/* Benefits Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-4xl mx-auto">
                        <div className="text-center">
                            <div className="text-4xl mb-4">🎯</div>
                            <h3 className="text-xl font-heading font-semibold text-gold-500 mb-2">
                                Personalized Plan
                            </h3>
                            <p className="text-grey-300">
                                Custom workout and nutrition plan designed specifically for your goals and lifestyle.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl mb-4">📈</div>
                            <h3 className="text-xl font-heading font-semibold text-gold-500 mb-2">
                                Proven Results
                            </h3>
                            <p className="text-grey-300">
                                Track your progress with measurable goals and celebrate every milestone achieved.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl mb-4">🤝</div>
                            <h3 className="text-xl font-heading font-semibold text-gold-500 mb-2">
                                Ongoing Support
                            </h3>
                            <p className="text-grey-300">
                                Continuous guidance, motivation, and adjustments to keep you on track.
                            </p>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                        <Link href="/booking">
                            <Button variant="primary" size="lg" className="w-full sm:w-auto">
                                Book Free Consultation
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                Ask Questions First
                            </Button>
                        </Link>
                    </div>

                    {/* Trust Indicators */}
                    <div className="border-t border-grey-600 pt-8">
                        <p className="text-grey-400 mb-4">
                            Join hundreds of satisfied clients who have already transformed their lives
                        </p>
                        <div className="flex flex-wrap justify-center items-center gap-8 text-grey-400">
                            <div className="flex items-center">
                                <span className="text-gold-500 mr-2">✓</span>
                                Certified Professional Trainer
                            </div>
                            <div className="flex items-center">
                                <span className="text-gold-500 mr-2">✓</span>
                                5+ Years Experience
                            </div>
                            <div className="flex items-center">
                                <span className="text-gold-500 mr-2">✓</span>
                                500+ Success Stories
                            </div>
                            <div className="flex items-center">
                                <span className="text-gold-500 mr-2">✓</span>
                                Flexible Scheduling
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;
