import React from 'react';
import Link from 'next/link';
import Card from '../ui/Card';
import Button from '../ui/Button';

const ServicesOverview = () => {
    const services = [
        {
            title: 'Personal Fitness Training',
            description: 'One-on-one personal fitness trainer sessions tailored to your specific goals, fitness level, and preferences.',
            features: ['Customized workout plans', 'Proper form guidance', 'Flexible scheduling', 'Progress tracking'],
            icon: '💪',
            href: '/services#personal-training'
        },
        {
            title: 'Group Training',
            description: 'Small group sessions that combine personal attention with the motivation of training with others.',
            features: ['Small class sizes', 'Variety of workouts', 'Social motivation', 'Cost effective'],
            icon: '👥',
            href: '/services#group-training'
        },
        {
            title: 'Nutrition Coaching',
            description: 'Comprehensive nutrition guidance to fuel your workouts and support your lifestyle goals.',
            features: ['Meal planning', 'Macro coaching', 'Lifestyle integration', 'Ongoing support'],
            icon: '🥗',
            href: '/services#nutrition-coaching'
        }
    ];

    return (
        <section className="py-16 lg:py-24 bg-grey-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-grey-800 mb-4">
                        Professional Fitness Services
                    </h2>
                    <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                        Choose from a range of personalized fitness services designed to help you reach your goals faster and more effectively.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {services.map((service, index) => (
                        <Card key={index} className="text-center h-full flex flex-col">
                            <div className="text-4xl mb-4">{service.icon}</div>
                            <h3 className="text-2xl font-heading font-semibold text-grey-800 mb-4">
                                {service.title}
                            </h3>
                            <p className="text-grey-600 mb-6 flex-grow">
                                {service.description}
                            </p>

                            {/* Features List */}
                            <ul className="text-left space-y-2 mb-6">
                                {service.features.map((feature, featureIndex) => (
                                    <li key={featureIndex} className="flex items-center text-grey-600">
                                        <span className="text-gold-500 mr-2">✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Link href={service.href}>
                                <Button variant="outline" size="md" className="w-full">
                                    Learn More
                                </Button>
                            </Link>
                        </Card>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="text-center">
                    <h3 className="text-2xl font-heading font-semibold text-grey-800 mb-4">
                        Ready to Start Your Transformation?
                    </h3>
                    <p className="text-grey-600 mb-6">
                        Book a free consultation to discuss your goals and find the perfect program for you.
                    </p>
                    <Link href="/booking">
                        <Button variant="primary" size="lg">
                            Book Free Consultation
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ServicesOverview;
