import React from 'react';
import Link from 'next/link';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

export const metadata = {
    title: "About - Professional Personal Fitness Trainer with 5+ Years Experience | FitTrainer Pro",
    description: "Learn about my journey as a certified personal fitness trainer. 5+ years experience, 500+ clients transformed. Discover my personal fitness trainer philosophy and approach to fitness.",
};

const AboutPage = () => {
    const certifications = [
        {
            title: "NASM Certified Personal Fitness Trainer",
            organization: "National Academy of Sports Medicine",
            year: "2019",
            icon: "🏆"
        },
        {
            title: "Precision Nutrition Level 1",
            organization: "Precision Nutrition",
            year: "2020",
            icon: "🥗"
        },
        {
            title: "Corrective Exercise Specialist",
            organization: "NASM",
            year: "2021",
            icon: "⚡"
        },
        {
            title: "Youth Exercise Specialist",
            organization: "NASM",
            year: "2022",
            icon: "👨‍👩‍👧‍👦"
        }
    ];

    const philosophyPoints = [
        {
            title: "Individualized Approach",
            description: "Every person is unique, and so should be their fitness journey. I create personalized programs that fit your lifestyle, goals, and preferences.",
            icon: "🎯"
        },
        {
            title: "Sustainable Habits",
            description: "Quick fixes don't last. I focus on building sustainable habits that you can maintain for life, not just temporary changes.",
            icon: "🌱"
        },
        {
            title: "Holistic Wellness",
            description: "True fitness encompasses more than just exercise. I address nutrition, recovery, stress management, and mental health.",
            icon: "🧘‍♂️"
        },
        {
            title: "Progressive Development",
            description: "Gradual, consistent progress is key. I ensure you're constantly challenged while avoiding injury and burnout.",
            icon: "📈"
        }
    ];

    const timeline = [
        {
            year: "2018",
            title: "Started Fitness Journey",
            description: "Began personal transformation after struggling with weight and confidence issues."
        },
        {
            year: "2019",
            title: "Became Certified",
            description: "Earned NASM Personal Training certification and started helping friends and family."
        },
        {
            year: "2020",
            title: "Launched Practice",
            description: "Started professional training practice, focusing on weight loss and strength building."
        },
        {
            year: "2021",
            title: "Specialized Training",
            description: "Added corrective exercise specialty to help clients with movement issues and injuries."
        },
        {
            year: "2022",
            title: "Expanded Services",
            description: "Added nutrition coaching and group training programs to serve more diverse needs."
        },
        {
            year: "2025",
            title: "500+ Transformations",
            description: "Reached milestone of helping over 500 clients achieve their fitness goals."
        }
    ];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-16 lg:py-24 bg-gradient-to-br from-grey-800 via-black to-grey-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
                                Meet Your
                                <span className="text-gold-500 block">Fitness Partner</span>
                            </h1>
                            <p className="text-xl text-grey-100 mb-8">
                                Hi, I'm Alex Johnson, your dedicated personal fitness trainer with over 5 years of experience
                                helping people transform their lives through fitness. As your personal fitness trainer, my mission is to make fitness
                                accessible, enjoyable, and sustainable for everyone.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link href="/booking">
                                    <Button variant="primary" size="lg">
                                        Work With Me
                                    </Button>
                                </Link>
                                <Link href="/contact">
                                    <Button variant="outline" size="lg">
                                        Get In Touch
                                    </Button>
                                </Link>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="bg-gold-500 rounded-2xl p-8 text-center">
                                <div className="text-8xl mb-4">💪</div>
                                <h3 className="text-2xl font-heading font-bold text-black mb-2">Alex Johnson</h3>
                                <p className="text-black font-medium">Certified Personal Fitness Trainer</p>
                                <p className="text-black">NASM-CPT • Precision Nutrition L1</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Personal Story */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-grey-800 mb-6">
                            My Fitness Journey
                        </h2>
                        <p className="text-xl text-grey-600">
                            Like many of my clients, I wasn't always fit. Here's how my personal transformation
                            led me to help others achieve theirs.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                        <div>
                            <h3 className="text-2xl font-heading font-semibold text-grey-800 mb-4">
                                The Struggle Was Real
                            </h3>
                            <p className="text-grey-600 mb-4">
                                Five years ago, I was 40 pounds overweight, struggling with low energy, and lacking
                                confidence. I tried every diet and workout plan I could find, but nothing stuck.
                                I was frustrated, discouraged, and ready to give up.
                            </p>
                            <p className="text-grey-600 mb-4">
                                That's when I realized the problem wasn't with the programs—it was with the approach.
                                I needed something sustainable, personalized, and realistic for my lifestyle.
                            </p>
                        </div>
                        <div className="bg-grey-100 p-8 rounded-2xl text-center">
                            <div className="text-6xl mb-4">📉</div>
                            <h4 className="text-xl font-heading font-semibold text-grey-800 mb-2">
                                Before My Transformation
                            </h4>
                            <p className="text-grey-600">Overweight, low energy, low confidence</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="lg:order-2">
                            <h3 className="text-2xl font-heading font-semibold text-grey-800 mb-4">
                                The Breakthrough
                            </h3>
                            <p className="text-grey-600 mb-4">
                                Everything changed when I found a trainer who understood that fitness isn't one-size-fits-all.
                                They helped me create a plan that worked with my schedule, preferences, and goals.
                            </p>
                            <p className="text-grey-600 mb-4">
                                Within six months, I lost 40 pounds, gained incredible strength, and most importantly,
                                developed a love for fitness that has lasted. This experience inspired me to become
                                a trainer myself and help others find their own path to health.
                            </p>
                        </div>
                        <div className="bg-gold-500 p-8 rounded-2xl text-center lg:order-1">
                            <div className="text-6xl mb-4">📈</div>
                            <h4 className="text-xl font-heading font-semibold text-black mb-2">
                                After Transformation
                            </h4>
                            <p className="text-black">Strong, energetic, confident, passionate about fitness</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Training Philosophy */}
            <section className="py-16 lg:py-24 bg-grey-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-grey-800 mb-6">
                            My Training Philosophy
                        </h2>
                        <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                            Based on my personal experience and years of working with diverse clients,
                            I've developed a philosophy that puts YOU at the center of everything.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {philosophyPoints.map((point, index) => (
                            <Card key={index} className="text-center">
                                <div className="text-4xl mb-4">{point.icon}</div>
                                <h3 className="text-xl font-heading font-semibold text-grey-800 mb-4">
                                    {point.title}
                                </h3>
                                <p className="text-grey-600">
                                    {point.description}
                                </p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certifications */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-grey-800 mb-6">
                            Certifications & Credentials
                        </h2>
                        <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                            I'm committed to continuous learning and staying current with the latest
                            fitness and nutrition science to provide you with the best possible guidance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {certifications.map((cert, index) => (
                            <Card key={index} className="text-center">
                                <div className="text-4xl mb-4">{cert.icon}</div>
                                <h3 className="text-lg font-heading font-semibold text-grey-800 mb-2">
                                    {cert.title}
                                </h3>
                                <p className="text-grey-600 text-sm mb-2">{cert.organization}</p>
                                <p className="text-gold-500 font-medium">{cert.year}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-16 lg:py-24 bg-grey-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-grey-800 mb-6">
                            My Journey Timeline
                        </h2>
                        <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                            From personal struggle to helping hundreds transform their lives.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        {timeline.map((item, index) => (
                            <div key={index} className="flex items-start mb-8 last:mb-0">
                                <div className="flex-shrink-0 w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center text-black font-bold text-lg mr-6">
                                    {item.year}
                                </div>
                                <div className="flex-grow">
                                    <h3 className="text-xl font-heading font-semibold text-grey-800 mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-grey-600">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 lg:py-24 bg-gradient-to-r from-black via-grey-800 to-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
                        Ready to Start Your Own Transformation?
                    </h2>
                    <p className="text-xl text-grey-100 mb-8 max-w-3xl mx-auto">
                        I've been where you are, and I know the path forward. Let me help you create
                        a sustainable fitness journey that fits your life and goals.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/booking">
                            <Button variant="primary" size="lg">
                                Book Free Consultation
                            </Button>
                        </Link>
                        <Link href="/success-stories">
                            <Button variant="outline" size="lg">
                                See Client Results
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
