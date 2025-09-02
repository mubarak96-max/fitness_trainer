'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from './Button';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navigation = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Services', href: '/services' },
        { name: 'Programs', href: '/programs' },
        { name: 'Success Stories', href: '/success-stories' },
        { name: 'Resources', href: '/resources' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <header className={`fixed w-full z-50 transition-all duration-300 ${
            isScrolled 
                ? 'bg-white shadow-lg' 
                : 'bg-white/10 backdrop-blur-sm shadow-sm'
            }`}>
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <span className={`text-2xl font-heading font-bold transition-colors drop-shadow-lg ${
                            isScrolled ? 'text-gold-500' : 'text-white'
                            }`} style={{ textShadow: isScrolled ? 'none' : '2px 2px 4px rgba(0,0,0,0.5)' }}>
                            FitTrainer Pro
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`font-body font-medium transition-colors hover:text-gold-500 drop-shadow-lg ${
                                    pathname === item.href
                                        ? 'text-gold-500'
                                        : isScrolled
                                            ? 'text-grey-800'
                                            : 'text-white'
                                    }`}
                                style={{ 
                                    textShadow: isScrolled || pathname === item.href 
                                        ? 'none' 
                                        : '1px 1px 2px rgba(0,0,0,0.7)' 
                                }}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <Link href="/booking">
                            <Button variant="primary" size="md">
                                Book Free Consultation
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className={`p-2 rounded-md transition-colors drop-shadow-lg ${
                                isScrolled ? 'text-grey-800' : 'text-white'
                                }`}
                            style={{ 
                                filter: isScrolled ? 'none' : 'drop-shadow(1px 1px 2px rgba(0,0,0,0.7))' 
                            }}
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden">
                        <div className="px-2 pt-2 pb-3 space-y-1 bg-white rounded-lg shadow-lg mt-2">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors hover:text-gold-500 hover:bg-grey-100 ${pathname === item.href ? 'text-gold-500 bg-grey-100' : 'text-grey-800'
                                        }`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="px-3 py-2">
                                <Link href="/booking">
                                    <Button variant="primary" size="md" className="w-full">
                                        Book Free Consultation
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Header;
