import React from 'react';

const CertificationBadges = () => {
    const certifications = [
        {
            name: "NASM-CPT",
            fullName: "National Academy of Sports Medicine",
            description: "Certified Personal Fitness Trainer",
            icon: "🏆",
            year: "2024"
        },
        {
            name: "ACSM",
            fullName: "American College of Sports Medicine",
            description: "Exercise Physiologist",
            icon: "⚕️",
            year: "2023"
        },
        {
            name: "FMS",
            fullName: "Functional Movement Screen",
            description: "Movement Specialist",
            icon: "🎯",
            year: "2024"
        },
        {
            name: "Nutrition",
            fullName: "Precision Nutrition",
            description: "Level 1 Certified",
            icon: "🥗",
            year: "2023"
        }
    ];

    return (
        <section className="py-16 bg-grey-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-grey-800 mb-4">
                        Certified
                        <span className="text-gold-500"> Professional</span>
                    </h2>
                    <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                        Backed by industry-leading certifications and continuous education
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {certifications.map((cert, index) => (
                        <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2">
                            <div className="text-center">
                                <div className="text-4xl mb-4">{cert.icon}</div>
                                <h3 className="text-xl font-heading font-bold text-grey-800 mb-2">
                                    {cert.name}
                                </h3>
                                <p className="text-gold-500 font-semibold mb-2">
                                    {cert.description}
                                </p>
                                <p className="text-sm text-grey-600 mb-2">
                                    {cert.fullName}
                                </p>
                                <div className="inline-block bg-gold-500 text-black px-3 py-1 rounded-full text-xs font-semibold">
                                    {cert.year}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <div className="inline-flex items-center bg-white rounded-lg px-6 py-4 shadow-lg">
                        <span className="text-2xl mr-3">📜</span>
                        <div className="text-left">
                            <p className="font-semibold text-grey-800">Continuing Education</p>
                            <p className="text-sm text-grey-600">20+ hours annually to stay current</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CertificationBadges;
