import React from 'react';
import Link from 'next/link';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

export const metadata = {
    title: "Personal Training Services - Weight Loss, Strength Training & More | FitTrainer Pro",
    description: "Comprehensive fitness services including personal training, group classes, nutrition coaching, and specialized programs. Find the perfect training option for your goals.",
};

const ServicesPage = () => {
    const mainServices = [
        {
            id: "personal-training",
            title: "Personal Training",
            subtitle: "One-on-one customized fitness coaching",
            description: "Get personalized attention and a workout plan designed specifically for your goals, fitness level, and schedule.",
            price: "Starting at $80/session",
            duration: "60 minutes",
            features: [
                "Customized workout plans",
                "Proper form instruction",
                "Progress tracking",
                "Flexible scheduling",
                "Nutritional guidance",
                "Injury prevention focus"
            ],
            benefits: [
                "Faster results with personalized approach",
                "Reduce injury risk with proper technique",
                "Stay motivated with accountability",
                "Adapt workouts to your preferences"
            ],
            ideal_for: "Beginners, busy professionals, specific goals, injury recovery",
            icon: "💪"
        },
        {
            id: "group-training",
            title: "Group Training",
            subtitle: "Small group fitness with personal attention",
            description: "Experience the energy of group workouts while still receiving personalized coaching and modifications.",
            price: "Starting at $35/session",
            duration: "45-60 minutes",
            features: [
                "Small groups (2-6 people)",
                "Variety of workout styles",
                "Individual modifications",
                "Social motivation",
                "Cost-effective option",
                "Flexible class times"
            ],
            benefits: [
                "More affordable than personal training",
                "Motivation from training partners",
                "Variety keeps workouts interesting",
                "Still receive personal attention"
            ],
            ideal_for: "Social exercisers, budget-conscious, motivation seekers",
            icon: "👥"
        },
        {
            id: "nutrition-coaching",
            title: "Nutrition Coaching",
            subtitle: "Sustainable nutrition guidance",
            description: "Learn how to fuel your body properly with personalized nutrition coaching that fits your lifestyle.",
            price: "Starting at $150/month",
            duration: "Ongoing support",
            features: [
                "Personalized meal plans",
                "Macro tracking guidance",
                "Supplement recommendations",
                "Lifestyle integration",
                "Weekly check-ins",
                "Recipe suggestions"
            ],
            benefits: [
                "Learn sustainable eating habits",
                "Understand your body's needs",
                "No restrictive dieting",
                "Long-term lifestyle changes"
            ],
            ideal_for: "Weight loss goals, performance optimization, healthy lifestyle",
            icon: "🥗"
        }
    ];

    const specializedPrograms = [
        {
            title: "Weight Loss Transformation",
            description: "Comprehensive 12-week program combining training and nutrition",
            duration: "12 weeks",
            includes: ["3x/week training", "Nutrition coaching", "Progress tracking", "24/7 support"],
            icon: "⚖️"
        },
        {
            title: "Strength Building",
            description: "Progressive strength training for muscle building and power",
            duration: "8-16 weeks",
            includes: ["Strength assessment", "Progressive overload", "Technique focus", "Performance tracking"],
            icon: "🏋️‍♂️"
        },
        {
            title: "Athletic Performance",
            description: "Sport-specific training for competitive athletes",
            duration: "Ongoing",
            includes: ["Sport analysis", "Performance testing", "Injury prevention", "Competition prep"],
            icon: "🏃‍♂️"
        },
        {
            title: "Senior Fitness",
            description: "Safe, effective fitness for adults 55+",
            duration: "Flexible",
            includes: ["Mobility focus", "Balance training", "Fall prevention", "Low-impact options"],
            icon: "🧓"
        },
        {
            title: "Post-Pregnancy",
            description: "Safe return to fitness after childbirth",
            duration: "6-12 weeks",
            includes: ["Core rehabilitation", "Safe progressions", "Flexible scheduling", "Understanding support"],
            icon: "🤱"
        },
        {
            title: "Corporate Wellness",
            description: "On-site fitness programs for businesses",
            duration: "Ongoing",
            includes: ["Group classes", "Health screenings", "Wellness education", "Flexible scheduling"],
            icon: "🏢"
        }
    ];

    const pricingPackages = [
        {
            name: "Starter",
            sessions: "4 sessions/month",
            price: "$300",
            savings: "",
            features: ["Personal training", "Workout plan", "Progress tracking", "Text support"],
            popular: false
        },
        {
            name: "Transformation",
            sessions: "8 sessions/month",
            price: "$580",
            savings: "Save $60",
            features: ["Personal training", "Nutrition coaching", "Meal planning", "Weekly check-ins", "24/7 support"],
            popular: true
        },
        {
            name: "Elite",
            sessions: "12 sessions/month",
            price: "$840",
            savings: "Save $120",
            features: ["Personal training", "Nutrition coaching", "Supplement plan", "Body composition analysis", "Priority scheduling"],
            popular: false
        }
    ];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-16 lg:py-24 bg-gradient-to-br from-grey-800 via-black to-grey-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
                        Professional Fitness
                        <span className="text-gold-500 block">Services</span>
                    </h1>
                    <p className="text-xl text-grey-100 mb-8 max-w-3xl mx-auto">
                        Choose from a comprehensive range of fitness services designed to help you
                        reach your goals faster and more effectively than going it alone.
                    </p>
                    <Link href="/booking">
                        <Button variant="primary" size="lg">
                            Book Free Consultation
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Main Services */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-grey-800 mb-6">
                            Core Training Services
                        </h2>
                        <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                            Our main services are designed to provide you with the support, guidance, and
                            accountability you need to achieve lasting results.
                        </p>
                    </div>

                    <div className="space-y-16">
                        {mainServices.map((service, index) => (
                            <div key={service.id} id={service.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                                }`}>
                                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                                    <div className="text-6xl mb-6">{service.icon}</div>
                                    <h3 className="text-3xl font-heading font-bold text-grey-800 mb-2">
                                        {service.title}
                                    </h3>
                                    <p className="text-xl text-gold-600 font-medium mb-4">{service.subtitle}</p>
                                    <p className="text-grey-600 mb-6 text-lg">{service.description}</p>

                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="bg-gold-500 text-black px-4 py-2 rounded-lg font-semibold">
                                            {service.price}
                                        </div>
                                        <div className="text-grey-600">
                                            {service.duration}
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <h4 className="font-heading font-semibold text-grey-800 mb-3">Ideal for:</h4>
                                        <p className="text-grey-600">{service.ideal_for}</p>
                                    </div>

                                    <Link href="/booking">
                                        <Button variant="outline" size="lg">
                                            Get Started
                                        </Button>
                                    </Link>
                                </div>

                                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                                    <Card className="p-8">
                                        <h4 className="text-xl font-heading font-semibold text-grey-800 mb-4">
                                            What's Included
                                        </h4>
                                        <ul className="space-y-3 mb-6">
                                            {service.features.map((feature, featureIndex) => (
                                                <li key={featureIndex} className="flex items-center text-grey-600">
                                                    <span className="text-gold-500 mr-3">✓</span>
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>

                                        <h4 className="text-xl font-heading font-semibold text-grey-800 mb-4">
                                            Key Benefits
                                        </h4>
                                        <ul className="space-y-3">
                                            {service.benefits.map((benefit, benefitIndex) => (
                                                <li key={benefitIndex} className="flex items-center text-grey-600">
                                                    <span className="text-gold-500 mr-3">★</span>
                                                    {benefit}
                                                </li>
                                            ))}
                                        </ul>
                                    </Card>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specialized Programs */}
            <section className="py-16 lg:py-24 bg-grey-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-grey-800 mb-6">
                            Specialized Programs
                        </h2>
                        <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                            Targeted programs designed for specific goals, populations, and circumstances.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {specializedPrograms.map((program, index) => (
                            <Card key={index} className="text-center h-full flex flex-col">
                                <div className="text-4xl mb-4">{program.icon}</div>
                                <h3 className="text-xl font-heading font-semibold text-grey-800 mb-3">
                                    {program.title}
                                </h3>
                                <p className="text-grey-600 mb-4 flex-grow">
                                    {program.description}
                                </p>
                                <div className="text-gold-600 font-medium mb-4">
                                    Duration: {program.duration}
                                </div>
                                <ul className="text-left space-y-2 mb-6">
                                    {program.includes.map((item, itemIndex) => (
                                        <li key={itemIndex} className="flex items-center text-grey-600 text-sm">
                                            <span className="text-gold-500 mr-2">✓</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <Link href="/contact">
                                    <Button variant="outline" size="md" className="w-full mt-auto">
                                        Learn More
                                    </Button>
                                </Link>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Packages */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-grey-800 mb-6">
                            Training Packages
                        </h2>
                        <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                            Choose a package that fits your commitment level and budget. All packages include personalized attention and support.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {pricingPackages.map((pkg, index) => (
                            <Card key={index} className={`text-center relative ${pkg.popular ? 'border-2 border-gold-500 transform scale-105' : ''
                                }`}>
                                {pkg.popular && (
                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                        <span className="bg-gold-500 text-black px-4 py-1 rounded-full text-sm font-semibold">
                                            Most Popular
                                        </span>
                                    </div>
                                )}

                                <h3 className="text-2xl font-heading font-bold text-grey-800 mb-2">
                                    {pkg.name}
                                </h3>
                                <p className="text-grey-600 mb-4">{pkg.sessions}</p>

                                <div className="mb-4">
                                    <span className="text-4xl font-bold text-grey-800">{pkg.price}</span>
                                    <span className="text-grey-600">/month</span>
                                </div>

                                {pkg.savings && (
                                    <div className="text-green-600 font-medium mb-6">{pkg.savings}</div>
                                )}

                                <ul className="space-y-3 mb-8">
                                    {pkg.features.map((feature, featureIndex) => (
                                        <li key={featureIndex} className="flex items-center text-grey-600">
                                            <span className="text-gold-500 mr-3">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <Link href="/booking">
                                    <Button
                                        variant={pkg.popular ? "primary" : "outline"}
                                        size="lg"
                                        className="w-full"
                                    >
                                        Choose Plan
                                    </Button>
                                </Link>
                            </Card>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <p className="text-grey-600 mb-4">
                            Not sure which package is right for you?
                        </p>
                        <Link href="/booking">
                            <Button variant="ghost" size="lg">
                                Book a Free Consultation →
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 lg:py-24 bg-gradient-to-r from-black via-grey-800 to-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
                        Ready to Get Started?
                    </h2>
                    <p className="text-xl text-grey-100 mb-8 max-w-3xl mx-auto">
                        Take the first step towards your fitness goals. Book a free consultation
                        to discuss your needs and find the perfect service for you.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/booking">
                            <Button variant="primary" size="lg">
                                Book Free Consultation
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button variant="outline" size="lg">
                                Ask Questions First
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServicesPage;
