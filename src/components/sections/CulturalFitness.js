import React from 'react';

const CulturalFitness = () => {
    const culturalFeatures = [
        {
            title: "Ladies-Only Sessions",
            description: "Private training sessions in comfortable, respectful environments for women.",
            icon: "👩‍🏋️",
            benefits: ["Privacy guaranteed", "Female-friendly spaces", "Modest workout attire", "Flexible scheduling"]
        },
        {
            title: "Multilingual Training",
            description: "Personal training in Arabic, English, Hindi, Urdu, and other languages.",
            icon: "🗣️",
            benefits: ["Native language comfort", "Cultural understanding", "Clear communication", "Diverse expertise"]
        },
        {
            title: "Climate-Adapted Programs",
            description: "Workouts designed for Dubai's hot climate with indoor and early morning options.",
            icon: "🌡️",
            benefits: ["Heat-safe scheduling", "Hydration focus", "AC environments", "Seasonal adjustments"]
        },
        {
            title: "Expat-Friendly Approach",
            description: "Understanding the unique fitness needs of Dubai's international community.",
            icon: "🌍",
            benefits: ["Cultural sensitivity", "Flexible timing", "International standards", "Community building"]
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-grey-100 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-grey-800 mb-4">
                        Fitness for
                        <span className="text-gold-500"> Every Culture</span>
                    </h2>
                    <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                        Respectful, inclusive fitness training that honors Dubai's diverse community and values.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {culturalFeatures.map((feature, index) => (
                        <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                            <div className="flex items-start space-x-4">
                                <div className="text-3xl">{feature.icon}</div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-heading font-semibold text-grey-800 mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-grey-600 mb-4">
                                        {feature.description}
                                    </p>
                                    <ul className="space-y-2">
                                        {feature.benefits.map((benefit, idx) => (
                                            <li key={idx} className="flex items-center text-sm text-grey-600">
                                                <span className="text-gold-500 mr-2">•</span>
                                                {benefit}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 bg-gold-500 rounded-2xl p-8 text-center">
                    <h3 className="text-2xl font-heading font-bold text-black mb-4">
                        Book Your Culturally-Aware Consultation
                    </h3>
                    <p className="text-black/80 mb-6 max-w-2xl mx-auto">
                        Let's discuss your fitness goals in a way that respects your cultural preferences and lifestyle.
                    </p>
                    <button className="bg-black text-gold-500 px-8 py-3 rounded-lg font-semibold hover:bg-grey-800 transition-colors">
                        Schedule Free Consultation
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CulturalFitness;
