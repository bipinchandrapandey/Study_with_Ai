import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Github, Mail, MapPin, Phone, Palette, ChevronDown, ChevronUp } from "lucide-react";
import { useBackground } from "../common/BackgroundContext";

export default function Footer() {
    const { currentTheme, setCurrentTheme, BACKGROUND_THEMES } = useBackground() || {};
    const [showThemeSelector, setShowThemeSelector] = useState(false);
    const currentYear = new Date().getFullYear();

    const footerLinks = [
        {
            title: "Product",
            links: [
                { label: "Features", href: "/features" },
                { label: "Pricing", href: "#" },
                { label: "Documentation", href: "#" },
                { label: "Changelog", href: "#" },
            ],
        },
        {
            title: "Company",
            links: [
                { label: "About", href: "#" },
                { label: "Careers", href: "/careers" },
                { label: "Hiring", href: "/hiring" },
                { label: "Blog", href: "/blog" },
                { label: "Press", href: "#" },
            ],
        },
        {
            title: "Resources",
            links: [
                { label: "Help Center", href: "#" },
                { label: "Community", href: "#" },
                { label: "Contact", href: "#" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
            ],
        },
        {
            title: "Explore",
            links: [
                { label: "Explore Topics", href: "/explore" },
                { label: "Showcase", href: "#" },
                { label: "Templates", href: "#" },
                { label: "Integrations", href: "#" },
                { label: "Partners", href: "#" },
                { label: "Roadmap", href: "#" },
            ],
        },
    ];

    const socialLinks = [
        { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" },
        { icon: <Facebook className="w-5 h-5" />, href: "#", label: "Facebook" },
        { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" },
        { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
        { icon: <Youtube className="w-5 h-5" />, href: "#", label: "YouTube" },
        { icon: <Github className="w-5 h-5" />, href: "#", label: "GitHub" },
    ];

    return (
        <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Top section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
                    {/* Brand column */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-xl">S</span>
                            </div>
                            <span className="font-bold text-2xl text-white">Study_With_AI</span>
                        </Link>
                        <p className="text-gray-400 mb-6 max-w-md">
                            The #1 AI study tool that helps you ace your exams & crush your homework 10x faster. Join thousands of students who are learning smarter.
                        </p>
                        <div className="flex items-center gap-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-300 hover:text-white transition-all hover:-translate-y-1"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {footerLinks.map((column) => (
                        <div key={column.title}>
                            <h3 className="text-white font-bold text-lg mb-6">{column.title}</h3>
                            <ul className="space-y-3">
                                {column.links.map((link) => (
                                    <li key={link.label}>
                                        {link.href.startsWith('/') ? (
                                            <Link
                                                to={link.href}
                                                className="text-gray-400 hover:text-white transition-colors hover:pl-2 block"
                                            >
                                                {link.label}
                                            </Link>
                                        ) : (
                                            <a
                                                href={link.href}
                                                className="text-gray-400 hover:text-white transition-colors hover:pl-2 block"
                                            >
                                                {link.label}
                                            </a>
                                        )}
                                    </li>
                                ))}
                                {column.title === "Explore" && (
                                    <>
                                        <li>
                                            <button
                                                onClick={() => setShowThemeSelector(!showThemeSelector)}
                                                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors hover:pl-2 w-full text-left"
                                            >
                                                <Palette className="w-4 h-4" />
                                                <span>Background Option</span>
                                                {showThemeSelector ? (
                                                    <ChevronUp className="w-4 h-4 ml-auto" />
                                                ) : (
                                                    <ChevronDown className="w-4 h-4 ml-auto" />
                                                )}
                                            </button>
                                        </li>
                                        {showThemeSelector && BACKGROUND_THEMES && setCurrentTheme && (
                                            <li className="mt-4 pl-6">
                                                <div className="text-gray-400 text-sm mb-2">
                                                    Select Your Premium 3D Theme
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {BACKGROUND_THEMES.map((theme) => (
                                                        <button
                                                            key={theme.id}
                                                            onClick={() => setCurrentTheme(theme.id)}
                                                            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 border ${
                                                                currentTheme === theme.id
                                                                ? 'bg-white text-gray-900 border-white shadow-[0_0_10px_rgba(255,255,255,0.3)] scale-105'
                                                                : 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700 hover:text-gray-200'
                                                            }`}
                                                        >
                                                            {theme.name}
                                                        </button>
                                                    ))}
                                                </div>
                                            </li>
                                        )}
                                    </>
                                )}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 mt-12 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="text-gray-400 text-sm">
                            © {currentYear} Study_With_ai. All rights reserved.
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                            <a href="#" className="text-gray-400 hover:text-white transition">Privacy Policy</a>
                            <a href="#" className="text-gray-400 hover:text-white transition">Terms of Service</a>
                            <a href="#" className="text-gray-400 hover:text-white transition">Cookie Policy</a>
                            <a href="#" className="text-gray-400 hover:text-white transition">Sitemap</a>
                        </div>
                    </div>
                    <div className="mt-6 text-center md:text-left text-gray-500 text-xs">
                        <p>Study_With_ai is a product of Innovate Learning Inc. • 123 Education Street, San Francisco, CA 94107</p>
                        <p className="mt-2">Contact: <a href="mailto:hello@studleyai.com" className="underline">hello@Study_With_ai.com</a> • Phone: +1 (555) 123-4567</p>
                    </div>
                </div>


                {/* Badge */}
                <div className="mt-12 flex justify-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700">
                        <span className="text-xs text-gray-400">Trusted by</span>
                        <span className="text-white font-medium">students</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
