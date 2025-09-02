import React from 'react';
import Link from 'next/link';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

export const metadata = {
    title: "Fitness Programs - Transformation Challenges & Specialized Training | FitTrainer Pro",
    description: "Comprehensive fitness programs including 8-week transformations, strength building, athletic performance, and specialized training for all fitness levels.",
};

const ProgramsPage = () => {
    const transformationPrograms = [
        {
            title: "8-Week Transformation Challenge",
            subtitle: "Rapid results with sustainable habits",
            duration: "8 weeks",
            price: "$800",
            priceNote: "Payment plans available",
            description: "Intensive program designed to kickstart your fitness journey with dramatic but sustainable results.",
            includes: [
                "3x/week personal training sessions",
                "Customized nutrition plan",
                "Weekly progress assessments",
                "Body composition tracking",
                "24/7 support via app",
                "Meal prep guidance",
                "Supplement recommendations",
                "Workout plan for rest days"
            ],
            results: [
                "Average 15-25 lbs weight loss",
                "Significant strength gains",
                "Improved body composition",
                "Better energy levels",
                "Sustainable habit formation"
            ],
            ideal_for: "Quick start, special events, motivation boost",
            guarantee: "Results guaranteed or additional sessions free",
            icon: "🚀"
        },
        {
            title: "12-Week Complete Transformation",
            subtitle: "Comprehensive lifestyle change",
            duration: "12 weeks",
            price: "$1,400",
            priceNote: "Best value - save $200",
            description: "Complete transformation program that addresses fitness, nutrition, and lifestyle for lasting change.",
            includes: [
                "3x/week personal training sessions",
                "Comprehensive nutrition coaching",
                "Lifestyle coaching sessions",
                "Monthly body composition analysis",
                "Custom meal planning",
                "Mindset and motivation coaching",
                "Exercise library access",
                "Community support group access"
            ],
            results: [
                "30-40 lbs average weight loss",
                "Dramatic strength improvements",
                "Complete body recomposition",
                "Lifestyle habit integration",
                "Confidence transformation"
            ],
            ideal_for: "Major lifestyle change, long-term goals",
            guarantee: "100% satisfaction guarantee",
            icon: "⭐"
        }
    ];

    const specializedPrograms = [
        {
            title: "Strength & Muscle Building",
            subtitle: "Progressive strength development",
            duration: "8-16 weeks",
            focus: "Muscle hypertrophy and strength gains",
            description: "Systematic approach to building lean muscle mass and increasing strength through progressive overload.",
            features: [
                "Strength assessment and baseline testing",
                "Progressive overload programming",
                "Compound movement focus",
                "Nutrition for muscle building",
                "Recovery optimization",
                "Performance tracking"
            ],
            ideal_for: "Muscle building, strength goals, athletic performance",
            icon: "💪"
        },
        {
            title: "Weight Loss Focused",
            subtitle: "Sustainable fat loss approach",
            duration: "12-24 weeks",
            focus: "Fat loss while preserving muscle",
            description: "Evidence-based approach to losing weight and keeping it off through sustainable habits.",
            features: [
                "Metabolic assessment",
                "Caloric deficit strategy",
                "Cardio and resistance training",
                "Hunger management techniques",
                "Meal timing optimization",
                "Plateau-busting strategies"
            ],
            ideal_for: "Weight loss, body recomposition, health improvement",
            icon: "⚖️"
        },
        {
            title: "Athletic Performance",
            subtitle: "Sport-specific training",
            duration: "Ongoing",
            focus: "Performance enhancement",
            description: "Tailored training programs for athletes looking to improve their competitive performance.",
            features: [
                "Sport-specific movement analysis",
                "Power and agility development",
                "Injury prevention protocols",
                "Competition preparation",
                "Recovery and regeneration",
                "Mental performance coaching"
            ],
            ideal_for: "Competitive athletes, recreational sports",
            icon: "🏃‍♂️"
        },
        {
            title: "Functional Fitness",
            subtitle: "Real-world movement preparation",
            duration: "8-12 weeks",
            focus: "Daily life improvement",
            description: "Training that improves your ability to perform everyday activities with ease and confidence.",
            features: [
                "Movement quality assessment",
                "Functional movement patterns",
                "Core stability training",
                "Balance and coordination",
                "Flexibility and mobility",
                "Pain prevention strategies"
            ],
            ideal_for: "Everyday fitness, injury prevention, aging well",
            icon: "🧘‍♂️"
        },
        {
            title: "Senior Fitness",
            subtitle: "Active aging program",
            duration: "Ongoing",
            focus: "Maintaining independence and vitality",
            description: "Safe, effective fitness program designed specifically for adults 55 and older.",
            features: [
                "Fall prevention training",
                "Bone density improvement",
                "Cardiovascular health focus",
                "Flexibility and mobility work",
                "Social interaction opportunities",
                "Medical condition considerations"
            ],
            ideal_for: "Adults 55+, active aging, health maintenance",
            icon: "🧓"
        },
        {
            title: "Post-Pregnancy Recovery",
            subtitle: "Safe return to fitness",
            duration: "6-12 weeks",
            focus: "Core rehabilitation and fitness return",
            description: "Specialized program for new mothers to safely return to fitness after childbirth.",
            features: [
                "Diastasis recti assessment",
                "Core rehabilitation exercises",
                "Pelvic floor strengthening",
                "Gradual fitness progression",
                "Flexible scheduling options",
                "Understanding and support"
            ],
            ideal_for: "New mothers, postpartum recovery",
            icon: "🤱"
        }
    ];

    const comparisonTable = [
        {
            feature: "Duration",
            transformation8: "8 weeks",
            transformation12: "12 weeks",
            specialized: "Varies"
        },
        {
            feature: "Personal Training Sessions",
            transformation8: "24 sessions",
            transformation12: "36 sessions",
            specialized: "Custom"
        },
        {
            feature: "Nutrition Coaching",
            transformation8: "Basic plan",
            transformation12: "Comprehensive",
            specialized: "As needed"
        },
        {
            feature: "Progress Tracking",
            transformation8: "Weekly",
            transformation12: "Bi-weekly",
            specialized: "Custom"
        },
        {
            feature: "24/7 Support",
            transformation8: "✓",
            transformation12: "✓",
            specialized: "During program"
        },
        {
            feature: "Community Access",
            transformation8: "Basic",
            transformation12: "Full access",
            specialized: "Optional"
        }
    ];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-16 lg:py-24 bg-gradient-to-br from-grey-800 via-black to-grey-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
                        Transformation
                        <span className="text-gold-500 block">Programs</span>
                    </h1>
                    <p className="text-xl text-grey-100 mb-8 max-w-3xl mx-auto">
                        Comprehensive fitness programs designed to deliver real results. Choose from
                        transformation challenges or specialized programs tailored to your specific goals.
                    </p>
                    <Link href="/booking">
                        <Button variant="primary" size="lg">
                            Find Your Program
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Transformation Programs */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-grey-800 mb-6">
                            Transformation Challenges
                        </h2>
                        <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                            Intensive programs that deliver rapid, sustainable results through a combination
                            of personal training, nutrition coaching, and lifestyle support.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {transformationPrograms.map((program, index) => (
                            <Card key={index} className={`p-8 ${index === 1 ? 'border-2 border-gold-500 relative' : ''}`}>
                                {index === 1 && (
                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                        <span className="bg-gold-500 text-black px-4 py-1 rounded-full text-sm font-semibold">
                                            Most Popular
                                        </span>
                                    </div>
                                )}

                                <div className="text-center mb-6">
                                    <div className="text-6xl mb-4">{program.icon}</div>
                                    <h3 className="text-2xl font-heading font-bold text-grey-800 mb-2">
                                        {program.title}
                                    </h3>
                                    <p className="text-xl text-gold-600 font-medium mb-4">{program.subtitle}</p>
                                    <div className="flex items-center justify-center gap-4 mb-4">
                                        <span className="text-3xl font-bold text-grey-800">{program.price}</span>
                                        <span className="text-grey-600">({program.duration})</span>
                                    </div>
                                    <p className="text-sm text-green-600 font-medium">{program.priceNote}</p>
                                </div>

                                <p className="text-grey-600 mb-6 text-center">{program.description}</p>

                                <div className="mb-6">
                                    <h4 className="font-heading font-semibold text-grey-800 mb-3">What's Included:</h4>
                                    <ul className="space-y-2">
                                        {program.includes.map((item, itemIndex) => (
                                            <li key={itemIndex} className="flex items-start text-grey-600">
                                                <span className="text-gold-500 mr-2 mt-1">✓</span>
                                                <span className="text-sm">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mb-6">
                                    <h4 className="font-heading font-semibold text-grey-800 mb-3">Expected Results:</h4>
                                    <ul className="space-y-2">
                                        {program.results.map((result, resultIndex) => (
                                            <li key={resultIndex} className="flex items-start text-grey-600">
                                                <span className="text-gold-500 mr-2 mt-1">★</span>
                                                <span className="text-sm">{result}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-grey-50 p-4 rounded-lg mb-6">
                                    <p className="text-sm text-grey-600">
                                        <strong>Ideal for:</strong> {program.ideal_for}
                                    </p>
                                    <p className="text-sm text-green-600 font-medium mt-2">
                                        {program.guarantee}
                                    </p>
                                </div>

                                <Link href="/booking">
                                    <Button
                                        variant={index === 1 ? "primary" : "outline"}
                                        size="lg"
                                        className="w-full"
                                    >
                                        Start This Program
                                    </Button>
                                </Link>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specialized Programs */}
            <section className="py-16 lg:py-24 bg-grey-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-grey-800 mb-6">
                            Specialized Training Programs
                        </h2>
                        <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                            Targeted programs designed for specific goals, populations, and fitness needs.
                            Each program is customized to your individual requirements.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {specializedPrograms.map((program, index) => (
                            <Card key={index} className="text-center h-full flex flex-col">
                                <div className="text-4xl mb-4">{program.icon}</div>
                                <h3 className="text-xl font-heading font-semibold text-grey-800 mb-2">
                                    {program.title}
                                </h3>
                                <p className="text-gold-600 font-medium mb-3">{program.subtitle}</p>
                                <p className="text-grey-600 mb-4 flex-grow">{program.description}</p>

                                <div className="text-left mb-6">
                                    <div className="text-sm font-medium text-grey-800 mb-2">
                                        Duration: {program.duration}
                                    </div>
                                    <div className="text-sm font-medium text-grey-800 mb-3">
                                        Focus: {program.focus}
                                    </div>

                                    <h4 className="font-semibold text-grey-800 mb-2">Key Features:</h4>
                                    <ul className="text-sm space-y-1">
                                        {program.features.map((feature, featureIndex) => (
                                            <li key={featureIndex} className="flex items-start text-grey-600">
                                                <span className="text-gold-500 mr-2">•</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="text-sm text-grey-600 mb-4">
                                    <strong>Ideal for:</strong> {program.ideal_for}
                                </div>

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

            {/* Program Comparison */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-grey-800 mb-6">
                            Program Comparison
                        </h2>
                        <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                            Compare our transformation programs to find the one that best fits your goals and timeline.
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
                            <thead className="bg-grey-800 text-white">
                                <tr>
                                    <th className="px-6 py-4 text-left font-heading font-semibold">Feature</th>
                                    <th className="px-6 py-4 text-center font-heading font-semibold">8-Week Challenge</th>
                                    <th className="px-6 py-4 text-center font-heading font-semibold">12-Week Complete</th>
                                    <th className="px-6 py-4 text-center font-heading font-semibold">Specialized</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-grey-200">
                                {comparisonTable.map((row, index) => (
                                    <tr key={index} className={index % 2 === 0 ? 'bg-grey-50' : 'bg-white'}>
                                        <td className="px-6 py-4 font-medium text-grey-800">{row.feature}</td>
                                        <td className="px-6 py-4 text-center text-grey-600">{row.transformation8}</td>
                                        <td className="px-6 py-4 text-center text-grey-600">{row.transformation12}</td>
                                        <td className="px-6 py-4 text-center text-grey-600">{row.specialized}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Success Metrics */}
            <section className="py-16 lg:py-24 bg-grey-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-grey-800 mb-6">
                            Program Success Metrics
                        </h2>
                        <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                            Real results from real clients who completed our transformation programs.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <Card className="text-center">
                            <div className="text-4xl font-bold text-gold-500 mb-2">94%</div>
                            <div className="text-grey-600">Complete their program</div>
                        </Card>
                        <Card className="text-center">
                            <div className="text-4xl font-bold text-gold-500 mb-2">22 lbs</div>
                            <div className="text-grey-600">Average weight loss</div>
                        </Card>
                        <Card className="text-center">
                            <div className="text-4xl font-bold text-gold-500 mb-2">85%</div>
                            <div className="text-grey-600">Maintain results 1 year later</div>
                        </Card>
                        <Card className="text-center">
                            <div className="text-4xl font-bold text-gold-500 mb-2">98%</div>
                            <div className="text-grey-600">Would recommend to others</div>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 lg:py-24 bg-gradient-to-r from-black via-grey-800 to-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
                        Ready to Transform Your Life?
                    </h2>
                    <p className="text-xl text-grey-100 mb-8 max-w-3xl mx-auto">
                        Choose your program and start your transformation today. Every journey begins with a single step.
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

export default ProgramsPage;
