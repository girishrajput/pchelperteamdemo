import React from 'react';
import Link from 'next/link';

type InnerHeaderProps = {
    title: string;
    subtitle: string;
    breadcrumb?: string;
};

const InnerHeader = ({ title, subtitle, breadcrumb }: InnerHeaderProps) => {
    return (
        <section className="relative bg-black py-10 px-6 text-center text-white overflow-hidden">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
            
            {/* Content Container */}
            <div className="relative z-10 max-w-5xl mx-auto">
                {breadcrumb && (
                    <nav aria-label="Breadcrumb" className="mb-3 text-sm text-gray-light">
                        <Link prefetch={false} href="/" className="hover:text-white transition-colors">
                            Home
                        </Link>
                        <span className="mx-2 text-primary">/</span>
                        <span className="text-white font-medium">{breadcrumb}</span>
                    </nav>
                )}
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-lg md:text-xl text-gray-light italic">
                        {subtitle}
                    </p>
                )}
            </div>
        </section>
    );
};

export default InnerHeader;
