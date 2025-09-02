import React from 'react';

const SuccessMetrics = () => {
    const metrics = [
        {
            number: "150+",
            label: "Lives Transformed",
            description: "Clients who achieved their goals",
            icon: "💪"
        },
        {
            number: "2,500+",
            label: "Pounds Lost",
            description: "Combined weight loss success",
            icon: "⚖️"
        },
        {
            number: "98%",
            label: "Success Rate",
            description: "Clients reaching their targets",
            icon: "🎯"
        },
        {
            number: "95%",
            label: "Client Retention",
            description: "Continue training after 3 months",
            icon: "🤝"
        }
    ];

    const testimonialHighlights = [
        {
            result: "Lost 45 lbs in 6 months",
            client: "Sarah M.",
            achievement: "Marathon Finisher"
        },
        {
            result: "Gained 15 lbs muscle mass",
            client: "Ahmed K.",
            achievement: "Strength Doubled"
        },
        {
            result: "Reversed pre-diabetes",
            client: "Lisa R.",
            achievement: "Health Transformation"
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-grey-800 to-black text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                        Proven
                        <span className="text-gold-500"> Results</span>
                    </h2>
                    <p className="text-xl text-grey-100 max-w-3xl mx-auto">
                        Numbers don't lie. Here's the impact we've made together.
                    </p>
                </div>

                {/* Main Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {metrics.map((metric, index) => (
                        <div key={index} className="text-center">
                            <div className="bg-grey-600/30 rounded-2xl p-8 hover:bg-grey-600/50 transition-all duration-300">
                                <div className="text-4xl mb-4">{metric.icon}</div>
                                <div className="text-4xl md:text-5xl font-bold text-gold-500 mb-2">
                                    {metric.number}
                                </div>
                                <h3 className="text-xl font-heading font-semibold mb-2">
                                    {metric.label}
                                </h3>
                                <p className="text-grey-300 text-sm">
                                    {metric.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Success Stories Highlights */}
                <div className="border-t border-grey-600 pt-16">
                    <h3 className="text-2xl font-heading font-bold text-center mb-12">
                        Recent Success Highlights
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonialHighlights.map((story, index) => (
                            <div key={index} className="bg-gold-500 text-black rounded-xl p-6 text-center">
                                <h4 className="font-bold text-lg mb-2">{story.result}</h4>
                                <p className="font-semibold mb-1">{story.client}</p>
                                <p className="text-sm opacity-80">{story.achievement}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-12">
                    <button className="bg-gold-500 text-black px-8 py-4 rounded-lg font-semibold hover:bg-gold-600 transition-colors">
                        Start Your Success Story
                    </button>
                </div>
            </div>
        </section>
    );
};

export default SuccessMetrics;
