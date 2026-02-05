import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Button from './Button';
import emoji from '../assets/emoji.png';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: 'Buy', href: '#' },
        { name: 'Sell', href: '#' },
        { name: 'Rent', href: '#' },
        { name: 'Mortgages', href: '#' },
        { name: 'Find agent', href: '#' },
        { name: 'New Projects', href: '#' },
        { name: 'Help', href: '#' },
    ];

    return (
        <nav className="bg-secondary-focus text-white w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <div className="w-10 h-10 rounded bg-gradient-to-br from-danger to-pink-500 flex items-center justify-center p-0.5">
                            <img src={emoji} alt="Logo" className="w-full h-full object-cover rounded" />
                        </div>
                        <span className="font-display font-bold text-xl tracking-tight">CrespiProject</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {links.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white/10 transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="hidden md:flex items-center gap-3">
                        <Button variant="ghost" className="text-white hover:bg-white/10 hover:text-white">Login</Button>
                        <Button variant="primary">Sign up</Button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md hover:bg-white/10 hover:text-white focus:outline-none"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10"
                            >
                                {link.name}
                            </a>
                        ))}
                        <div className="mt-4 flex flex-col gap-2 px-3">
                            <Button variant="ghost" className="justify-start text-white hover:bg-white/10">Login</Button>
                            <Button variant="primary" className="justify-center">Sign up</Button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
