// src/components/Footer.tsx
import { Facebook, Instagram, Twitter, Github, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FooterDefault() {
    return (
        <>
            {/* Container geral */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* 1) Tagline */}
                <div className="text-center mb-8">
                    <p className="text-slate-200">
                        Making the world a better place through constructing elegant hierarchies.
                    </p>
                </div>

                {/* 2) Ícones sociais */}
                <div className="flex justify-center space-x-6 mb-12">
                    <a
                        href="https://www.facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        <Facebook className="h-6 w-6" />
                    </a>
                    <a
                        href="https://www.instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        <Instagram className="h-6 w-6" />
                    </a>
                    <a
                        href="https://twitter.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        <Twitter className="h-6 w-6" />
                    </a>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        <Github className="h-6 w-6" />
                    </a>
                    <a
                        href="https://www.youtube.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        <Youtube className="h-6 w-6" />
                    </a>
                </div>

                {/* 3) Grid de links (4 colunas) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    {/* Solutions */}
                    <div>
                        <h3 className="text-slate-100 font-semibold mb-4">Solutions</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/marketing"
                                    className="hover:text-white transition-colors"
                                >
                                    Marketing
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/analytics"
                                    className="hover:text-white transition-colors"
                                >
                                    Analytics
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/automation"
                                    className="hover:text-white transition-colors"
                                >
                                    Automation
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/commerce"
                                    className="hover:text-white transition-colors"
                                >
                                    Commerce
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/insights"
                                    className="hover:text-white transition-colors"
                                >
                                    Insights
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-slate-100 font-semibold mb-4">Support</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/submit-ticket"
                                    className="hover:text-white transition-colors"
                                >
                                    Submit ticket
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/documentation"
                                    className="hover:text-white transition-colors"
                                >
                                    Documentation
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/guides"
                                    className="hover:text-white transition-colors"
                                >
                                    Guides
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-slate-100 font-semibold mb-4">Company</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/about"
                                    className="hover:text-white transition-colors"
                                >
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/blog"
                                    className="hover:text-white transition-colors"
                                >
                                    Blog
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/jobs"
                                    className="hover:text-white transition-colors"
                                >
                                    Jobs
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/press"
                                    className="hover:text-white transition-colors"
                                >
                                    Press
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="text-slate-100 font-semibold mb-4">Legal</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/terms"
                                    className="hover:text-white transition-colors"
                                >
                                    Terms of service
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/privacy"
                                    className="hover:text-white transition-colors"
                                >
                                    Privacy policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/license"
                                    className="hover:text-white transition-colors"
                                >
                                    License
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
}