import React from 'react';
import Link from 'next/link';
import { GlassCard } from '@developer-hub/liquid-glass';
import Image from 'next/image';

interface HeaderProps {
    title?: string;
    
}

const Header: React.FC<HeaderProps> = ({ title = 'Drow Digital' }) => {
    return (
        
        <header className="fixed top-0 left-0 right-0 z-50 text-white px-8 py-4 flex items-center justify-between">
            <Image src="/assets/DrowDigital-logo.webp" alt={title} width={180} height={80}/>
            <nav>
                <ul className="flex gap-8">
                    <li>
                        <Link href="/about" className="hover:text-gray-300 transition-colors">
                            About
                        </Link>
                    </li>
                    <li>
                        <Link href="/solutions" className="hover:text-gray-300 transition-colors">
                            Solutions
                        </Link>
                    </li>
                    <li>
                        <Link href="/contact-us" className="hover:text-gray-300 transition-colors">
                            Contact Us
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
        
    );
};

export default Header;