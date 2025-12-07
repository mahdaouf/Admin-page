// app/page.tsx (or your support page file)
'use client';

import { FC, useState } from 'react';
import Link from 'next/link';
// Icon imports for the footer
import { ArrowRightCircle, Facebook, Twitter, Youtube } from 'lucide-react';

//================================================================//
// 1. REUSABLE SUB-COMPONENTS
//================================================================//

/**
 * A reusable card for each topic in the support center grid.
 */
const SupportTopicCard: FC<{ title: string; href?: string }> = ({ title, href = '#' }) => (
  <Link href={href} className="block h-full">
    <div className="bg-[#f7f9f5] p-6 rounded-lg shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full flex items-center justify-center text-center">
      <span className="text-lg font-semibold text-gray-800">{title}</span>
    </div>
  </Link>
);

/**
 * The Header component for the page.
 */
const Header = () => (
  <header className="bg-white shadow-sm sticky top-0 z-50">
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center py-4">
        <Link href="/" className="flex items-center font-extrabold text-xl md:text-2xl tracking-tight">
          <span className="bg-red-500 text-white px-2 py-0.5 mr-1">THE</span>
          <span className="text-gray-800">BUILDER NETWORK</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/" className="text-base font-medium text-blue-600 border-b-2 border-blue-600 pb-1">
            Home
          </Link>
          <Link href="/contact" className="text-base font-medium text-gray-700 hover:text-blue-600">
            Contact Form
          </Link>
        </nav>
      </div>
    </div>
  </header>
);

/**
 * A reusable link component for the footer.
 */
const FooterLink: FC<{ text: string; href?: string }> = ({ text, href = '#' }) => (
  <Link href={href} className="text-sm text-gray-600 hover:text-gray-900 underline">
    {text}
  </Link>
);

// ++ START: CORRECTED FOOTER COMPONENT ++
/**
 * The updated Footer component where "About us" and "Contact Form" are links.
 */
const Footer = () => (
    <footer className="bg-white border-t">
        <div className="max-w-screen-xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-12">

            {/* Top Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Column 1: About Links - CORRECTED */}
                <div className="flex flex-col space-y-2">
                    <FooterLink text="About us" />
                    <FooterLink text="Press and media" />
                    <FooterLink text="Vacancies" />
                    <FooterLink text="Quality Charter" />
                </div>

                {/* Column 2: Contact Link - CORRECTED */}
                <div className="flex flex-col space-y-2">
                     <FooterLink text="Contact Form" href="/contact" />
                </div>

                {/* Column 3: Professional Box */}
                <div className="bg-gray-50 p-6 rounded-lg flex flex-col justify-between min-h-[120px]">
                    <div>
                        <h3 className="font-semibold text-gray-800 mb-2">Are you a professional?</h3>
                        <Link href="/signup" className="flex items-center text-blue-600 font-semibold hover:underline">
                            <ArrowRightCircle className="w-6 h-6 mr-2" />
                            Sign Up
                        </Link>
                    </div>
                    <div className="flex items-center space-x-2 self-end">
                         <a href="#" aria-label="Facebook" className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-blue-700">
                            <Facebook className="w-4 h-4" />
                        </a>
                        <a href="#" aria-label="Twitter/X" className="bg-gray-800 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-black">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16"><path d="M9.293 6.707 14.586 0H13.207L8.5 5.487 4.793 0H0l5.515 8.026L0 16h1.39l4.93-5.727L11.207 16H16l-6.707-9.293Z"/></svg>
                        </a>
                        <a href="#" aria-label="Youtube" className="bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-600">
                            <Youtube className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>

            {/* Middle Section: Group Info */}
            <div className="text-left">
                <p className="mb-4 text-sm text-gray-500">Part of the Instapro Group and Angi family</p>
                <div className="text-xs text-gray-500 leading-relaxed">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span>USA: <a href="#" className="underline hover:no-underline">HomeAdvisor</a> & <a href="#" className="underline hover:no-underline">Angi</a> & <a href="#" className="underline hover:no-underline">Instapro</a></span>
                        <span>Canada: <a href="#" className="underline hover:no-underline">HomeStars</a></span>
                        <span>UK: <a href="#" className="underline hover:no-underline">The Builder Network</a></span>
                        <span>The Netherlands: <a href="#" className="underline hover:no-underline">Werkspot</a></span>
                        <span>France: <a href="#" className="underline hover:no-underline">Travaux</a></span>
                        <span>Germany: <a href="#" className="underline hover:no-underline">MyHammer</a></span>
                        <span>Austria: <a href="#" className="underline hover:no-underline">MyHammer</a></span>
                        <span>Italy: <a href="#" className="underline hover:no-underline">instapro</a></span>
                    </div>
                </div>
            </div>
            
            <div className="border-t pt-8">
                {/* Bottom Section: Legal Links */}
                <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 mb-4 md:mb-0">
                        <FooterLink text="Services" />
                        <FooterLink text="Activity prices" />
                        <FooterLink text="Privacy Policy" />
                        <FooterLink text="Cookies" />
                        <FooterLink text="Terms and conditions" />
                    </div>
                    <p className="text-xs text-right">Copyright© Instapro Group - 2025</p>
                </div>
            </div>
        </div>
    </footer>
);
// ++ END: CORRECTED FOOTER COMPONENT ++


//================================================================//
// 2. MAIN PAGE EXPORT
//================================================================//

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('homeowner');

  const tradespersonTopics = [
    "About Our Fees", "Joining The Builder Network", "Tips For Your Success On Instapro",
    "Account Settings", "Reviews", "Technical Help",
    "Billing", "Showing Interest & Shortlisting", "Digital Service Act",
    "Report Illegal Content"
  ];

  const homeownerTopics = [
    "My Jobs", "Leaving Reviews", "Technical Help",
    "Shortlisting Tradespeople", "Disputes And Problems", "Digital Service Act",
    "Choosing The Right Tradesperson", "Trade Screening", "Report Illegal Content"
  ];
  
  const topicsToDisplay = activeTab === 'tradesperson' ? tradespersonTopics : homeownerTopics;

  return (
    <div className="bg-white font-sans">
      <Header />

      <main>
        {/* Hero Section */}
        <div className="bg-blue-600 h-40 md:h-56 bg-[repeating-linear-gradient(45deg,rgba(255,252,252,0.05),rgba(255,255,255,0.05)_15px,transparent_15px,transparent_30px)]" />

        {/* Support Content Section */}
        <div className="max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8 -mt-24 pb-16">
            <div className="bg-white p-6 md:p-10 rounded-lg shadow-lg">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Support centre
                </h1>
                
                <div className="flex border-b mb-10">
                    <button 
                        onClick={() => setActiveTab('tradesperson')}
                        className={`py-3 px-4 font-semibold text-lg transition-colors duration-300 ${
                            activeTab === 'tradesperson' 
                            ? 'text-blue-600 border-b-2 border-blue-600' 
                            : 'text-gray-500 hover:text-gray-800'
                        }`}
                    >
                        Tradesperson
                    </button>
                    <button 
                        onClick={() => setActiveTab('homeowner')}
                        className={`py-3 px-4 font-semibold text-lg transition-colors duration-300 ${
                            activeTab === 'homeowner' 
                            ? 'text-blue-600 border-b-2 border-blue-600' 
                            : 'text-gray-500 hover:text-gray-800'
                        }`}
                    >
                        Homeowner
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {topicsToDisplay.map(topic => (
                        <SupportTopicCard key={topic} title={topic} />
                    ))}
                </div>
            </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}