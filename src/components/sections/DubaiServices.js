import React from 'react';
import Button from '../ui/Button';

const DubaiServices = () => {
    const dubaiServices = [
        {
            title: "Beach Workouts",
            description: "Outdoor training sessions at Dubai's pristine beaches including Jumeirah Beach and Kite Beach.",
            icon: "🏖️",
            features: ["Sunrise sessions", "Functional training", "Group classes", "Photo-worthy locations"]
        },
        {
            title: "Marina Fitness",
            description: "High-end personal training in Dubai Marina's premium fitness facilities.",
            icon: "🏙️",
            features: ["State-of-the-art gyms", "Waterfront running", "Luxury amenities", "Flexible scheduling"]
        },
        {
            title: "Corporate Wellness",
            description: "On-site fitness programs for Dubai's business districts including DIFC and Business Bay.",
            icon: "💼",
            features: ["Office visits", "Team building", "Stress management", "Executive programs"]
        },
        {
            title: "Ramadan Fitness",
            description: "Specialized training programs adapted for the holy month, respecting local customs.",
            icon: "🌙",
            features: ["Pre-Iftar sessions", "Low-intensity workouts", "Nutrition guidance", "Cultural sensitivity"]
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-grey-800 mb-4">
                        Fitness Training
                        <span className="text-gold-500"> Tailored for Dubai</span>
                    </h2>
                    <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                        Experience fitness training that embraces Dubai's unique lifestyle, climate, and culture.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {dubaiServices.map((service, index) => (
                        <div key={index} className="bg-grey-100 rounded-xl p-6 hover:shadow-lg transition-shadow">
                            <div className="text-4xl mb-4">{service.icon}</div>
                            <h3 className="text-xl font-heading font-semibold text-grey-800 mb-3">
                                {service.title}
                            </h3>
                            <p className="text-grey-600 mb-4">
                                {service.description}
                            </p>
                            <ul className="space-y-2 mb-6">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-sm text-grey-600">
                                        <span className="text-gold-500 mr-2">✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Button variant="primary" size="lg">
                        Explore Dubai Training Options
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default DubaiServices;
