import React from 'react';
import Link from 'next/link';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'About', href: '/about' },
        { name: 'Services', href: '/services' },
        { name: 'Programs', href: '/programs' },
        { name: 'Success Stories', href: '/success-stories' },
        { name: 'Resources', href: '/resources' },
        { name: 'FAQ', href: '/faq' }
    ];

    const socialLinks = [
        { name: 'Instagram', href: '#', icon: 'instagram' },
        { name: 'Facebook', href: '#', icon: 'facebook' },
        { name: 'YouTube', href: '#', icon: 'youtube' },
        { name: 'Twitter', href: '#', icon: 'twitter' }
    ];

    const SocialIcon = ({ icon }) => {
        const iconPaths = {
            instagram: "M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.321-1.295C3.897 14.789 3.365 13.443 3.365 11.987c0-1.297.49-2.448 1.295-3.321C5.564 7.435 6.91 6.903 8.449 6.903c1.297 0 2.448.49 3.321 1.295.904.904 1.436 2.25 1.436 3.789 0 1.297-.49 2.448-1.295 3.321-.904.904-2.25 1.436-3.789 1.436z",
            facebook: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
            youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
            twitter: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"
        };

        return (
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d={iconPaths[icon]} />
            </svg>
        );
    };

    return (
        <footer className="bg-grey-800 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-2xl font-heading font-bold text-gold-500 mb-4">
                            FitTrainer  Pro
                        </h3>
                        <p className="text-grey-400 mb-6 max-w-md">
                            Transform your life with personalized fitness training. Professional, certified, and dedicated to helping you achieve your fitness goals.
                        </p>
                        <div className="space-y-2">
                            <p className="flex items-center text-grey-400">
                                <span className="mr-2">📞</span>
                                +971 50 123 4567
                            </p>
                            <p className="flex items-center text-grey-400">
                                <span className="mr-2">✉️</span>
                                trainer@fitdubai.ae
                            </p>
                            <p className="flex items-center text-grey-400">
                                <span className="mr-2">📍</span>
                                Dubai Marina, UAE
                            </p>
                            <p className="flex items-center text-grey-400">
                                <span className="mr-2">🕐</span>
                                6 AM - 10 PM (Sat-Thu)
                            </p>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-heading font-semibold text-gold-500 mb-4">
                            Quick Links
                        </h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-grey-400 hover:text-gold-500 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-heading font-semibold text-gold-500 mb-4">
                            Stay Updated
                        </h4>
                        <p className="text-grey-400 mb-4">
                            Get fitness tips and updates delivered to your inbox.
                        </p>
                        <form className="space-y-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-3 py-2 bg-grey-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-gold-500"
                            />
                            <button
                                type="submit"
                                className="w-full bg-gold-500 text-black px-4 py-2 rounded-md font-medium hover:bg-gold-600 transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-grey-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <div className="text-grey-400 text-sm mb-4 md:mb-0">
                        © {currentYear} FitTrainer Pro. All rights reserved.
                    </div>

                    {/* Social Links */}
                    <div className="flex space-x-4">
                        {socialLinks.map((social) => (
                            <a
                                key={social.name}
                                href={social.href}
                                className="text-grey-400 hover:text-gold-500 transition-colors"
                                aria-label={social.name}
                            >
                                <SocialIcon icon={social.icon} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
