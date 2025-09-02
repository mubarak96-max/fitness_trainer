import React from 'react';
import Link from 'next/link';
import Button from '../ui/Button';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-grey-800 to-black">
            {/* Background Image Overlay */}
            <div className="absolute inset-0 bg-black opacity-50"></div>

            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='3'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6">
                        Transform Your
                        <span className="text-gold-500 block">Body & Life</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-grey-100 mb-8 max-w-3xl mx-auto">
                        Achieve your fitness goals with personalized training programs designed just for you.
                        Professional guidance, proven results, lasting transformation.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                        <Link href="/booking">
                            <Button variant="primary" size="lg" className="w-full sm:w-auto">
                                Start Your Journey
                            </Button>
                        </Link>
                        <Link href="/success-stories">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                See Success Stories
                            </Button>
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-gold-500 mb-2">500+</div>
                            <div className="text-grey-300">Clients Transformed</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-gold-500 mb-2">5+</div>
                            <div className="text-grey-300">Years Experience</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-gold-500 mb-2">98%</div>
                            <div className="text-grey-300">Success Rate</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                    <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
