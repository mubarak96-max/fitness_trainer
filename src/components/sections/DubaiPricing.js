import React from 'react';
import Button from '../ui/Button';

const DubaiPricing = () => {
    const packages = [
        {
            name: "Essential",
            price: "350",
            currency: "AED",
            period: "per session",
            description: "Perfect for getting started with professional guidance",
            features: [
                "1-on-1 personal training (60 min)",
                "Basic fitness assessment",
                "Workout plan included",
                "Flexible scheduling",
                "Dubai Marina location"
            ],
            popular: false,
            cta: "Start Training"
        },
        {
            name: "Premium",
            price: "1,200",
            currency: "AED",
            period: "per week (4 sessions)",
            description: "Most popular choice for serious fitness goals",
            features: [
                "4 personal training sessions",
                "Comprehensive health assessment",
                "Nutrition consultation",
                "Beach workout options",
                "Progress tracking app",
                "WhatsApp support",
                "Multiple location access"
            ],
            popular: true,
            cta: "Most Popular"
        },
        {
            name: "Elite",
            price: "4,500",
            currency: "AED",
            period: "per month",
            description: "Complete transformation with VIP treatment",
            features: [
                "Unlimited training sessions",
                "Personal nutritionist",
                "Lifestyle coaching",
                "Home/office visits",
                "Luxury gym partnerships",
                "24/7 support",
                "Monthly body composition analysis",
                "Supplement guidance",
                "Recovery sessions"
            ],
            popular: false,
            cta: "Go Elite"
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-grey-100 to-sand-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-grey-800 mb-4">
                        Dubai Fitness
                        <span className="text-gold-500"> Investment Plans</span>
                    </h2>
                    <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                        Premium personal training packages designed for Dubai's lifestyle. All prices in AED.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {packages.map((pkg, index) => (
                        <div key={index} className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all ${pkg.popular ? 'ring-2 ring-gold-500 transform scale-105' : ''
                            }`}>
                            {pkg.popular && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                    <span className="bg-gold-500 text-black px-4 py-1 rounded-full text-sm font-semibold">
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            <div className="text-center mb-6">
                                <h3 className="text-2xl font-heading font-bold text-grey-800 mb-2">
                                    {pkg.name}
                                </h3>
                                <div className="mb-2">
                                    <span className="text-4xl font-bold text-gold-500">{pkg.price}</span>
                                    <span className="text-grey-600 ml-1">{pkg.currency}</span>
                                </div>
                                <p className="text-grey-600 text-sm">{pkg.period}</p>
                                <p className="text-grey-600 mt-2">{pkg.description}</p>
                            </div>

                            <ul className="space-y-3 mb-8">
                                {pkg.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start">
                                        <span className="text-gold-500 mr-2 mt-1">✓</span>
                                        <span className="text-grey-600">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                variant={pkg.popular ? "primary" : "outline"}
                                size="lg"
                                className="w-full"
                            >
                                {pkg.cta}
                            </Button>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <div className="bg-white rounded-xl p-6 shadow-lg max-w-2xl mx-auto">
                        <h3 className="text-xl font-heading font-semibold text-grey-800 mb-3">
                            🇦🇪 Special Dubai Resident Offers
                        </h3>
                        <p className="text-grey-600 mb-4">
                            Emirates ID holders get 15% off first month • Corporate packages available for businesses in DIFC, Business Bay & Dubai Marina
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button variant="secondary" size="md">
                                Resident Discount
                            </Button>
                            <Button variant="outline" size="md">
                                Corporate Inquiry
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DubaiPricing;
