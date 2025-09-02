import React from 'react';
import Link from 'next/link';
import Button from '../ui/Button';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-24">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`
                }}
            ></div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-grey-800/70"></div>

            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 animate-pulse" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='3'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-8">
                <div className="max-w-4xl mx-auto">
                    <div className="animate-fadeInUp">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-white mb-4 md:mb-6 leading-tight">
                            Transform Your
                            <span className="text-gold-500 block animate-pulse">Body & Life</span>
                        </h1>

                        <p className="text-lg sm:text-xl md:text-2xl text-grey-100 mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
                            Achieve your fitness goals with personalized training programs designed just for you.
                            Professional guidance, proven results, lasting transformation.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center mb-8 md:mb-12 px-4">
                            <Link href="/booking">
                                <Button variant="primary" size="lg" className="w-full sm:w-auto transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl">
                                    Start Your Journey
                                </Button>
                            </Link>
                            <Link href="/success-stories">
                                <Button variant="outline" size="lg" className="w-full sm:w-auto transform hover:scale-105 transition-all duration-300">
                                    See Success Stories
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Enhanced Stats with Hover Effects */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 max-w-3xl mx-auto px-4">
                        <div className="text-center group cursor-pointer">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 group-hover:bg-white/20 transition-all duration-300 group-hover:transform group-hover:-translate-y-2">
                                <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-gold-500 mb-2 group-hover:scale-110 transition-transform duration-300">150+</div>
                                <div className="text-sm md:text-base text-grey-300 group-hover:text-white transition-colors duration-300">Clients Transformed</div>
                            </div>
                        </div>
                        <div className="text-center group cursor-pointer">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 group-hover:bg-white/20 transition-all duration-300 group-hover:transform group-hover:-translate-y-2">
                                <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-gold-500 mb-2 group-hover:scale-110 transition-transform duration-300">5+</div>
                                <div className="text-sm md:text-base text-grey-300 group-hover:text-white transition-colors duration-300">Years Experience</div>
                            </div>
                        </div>
                        <div className="text-center group cursor-pointer">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 group-hover:bg-white/20 transition-all duration-300 group-hover:transform group-hover:-translate-y-2">
                                <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-gold-500 mb-2 group-hover:scale-110 transition-transform duration-300">98%</div>
                                <div className="text-sm md:text-base text-grey-300 group-hover:text-white transition-colors duration-300">Success Rate</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white/70 rounded-full flex justify-center hover:border-gold-500 transition-colors duration-300 cursor-pointer">
                    <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
