// app/contact/page.tsx
'use client';

import { FC } from 'react';
import Link from 'next/link';
// Updated icon imports for the footer
import { Search, ArrowRightCircle, Facebook, Twitter, Youtube, UploadCloud } from 'lucide-react';

//================================================================//
// 1. REUSABLE SUB-COMPONENTS
//================================================================//

/**
 * The Header component for the page, now with a search icon.
 */
const Header = () => (
  <header className="bg-white shadow-sm sticky top-0 z-50">
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center py-4">
        <Link href="/" className="flex items-center font-extrabold text-xl md:text-2xl tracking-tight">
          <span className="bg-red-500 text-white px-2 py-0.5 mr-1">THE</span>
          <span className="text-gray-800">BUILDER NETWORK</span>
        </Link>
        <nav className="flex items-center space-x-6 md:space-x-8">
          <Link href="/support" className="text-base font-medium text-gray-700 hover:text-blue-600">
            Home
          </Link>
          {/* Active link style for Contact Form */}
          <Link href="/contact" className="text-base font-medium text-blue-600 border-b-2 border-blue-600 pb-1">
            Contact Form
          </Link>
          <Search className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-800" />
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

// ++ START: UPDATED FOOTER COMPONENT ++
/**
 * The updated Footer component matching the new design.
 */
const Footer = () => (
    <footer className="bg-white border-t">
        <div className="max-w-screen-xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-12">

            {/* Top Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Column 1: About Links */}
                <div className="flex flex-col space-y-2">
                    <FooterLink text="About us" href="/about" /> {/* Made "About us" a link */}
                    <FooterLink text="Press and media" />
                    <FooterLink text="Vacancies" />
                    <FooterLink text="Quality Charter" />
                </div>

                {/* Column 2: Contact Link */}
                <div className="flex flex-col space-y-2">
                     <FooterLink text="Contact Form" href="/contact" /> {/* Made "Contact Form" a link */}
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
                            {/* Simple X for the new logo */}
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
// ++ END: UPDATED FOOTER COMPONENT ++


//================================================================//
// 2. MAIN PAGE COMPONENT
//================================================================//

const FormLabel: FC<{ htmlFor: string, text: string, required?: boolean }> = ({ htmlFor, text, required }) => (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 mb-1">
        {text} {required && <span className="text-red-500">*</span>}
    </label>
);

export default function ContactPage() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Handle form submission logic here
        alert('Form submitted!');
    };

    return (
        <div className="bg-gray-50 font-sans">
            <Header />
            
            <main className="py-12 md:py-20">
                <div className="max-w-3xl mx-auto px-4">
                    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
                        <div className="p-6 md:p-10">
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
                                Here to support you
                            </h1>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <FormLabel htmlFor="userType" text="Are you a tradesperson or a homeowner?" required />
                                    <select id="userType" name="userType" className="w-full p-3 text-black bg-gray-50 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                                        <option>Homeowner</option>
                                        <option>Tradesperson</option>
                                    </select>
                                </div>
                                
                                <div>
                                    <FormLabel htmlFor="topic" text="Choose a topic" required />
                                    <select id="topic" name="topic" className="w-full text-black p-3 bg-gray-50 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                                        <option>Select an Option</option>
                                        <option>General Inquiry</option>
                                        <option>Technical Support</option>
                                        <option>Billing Question</option>
                                    </select>
                                </div>

                                <div>
                                    <FormLabel htmlFor="email" text="Email Address" required />
                                    <input type="email" id="email" name="email" defaultValue="fahad@marvix.solutions" className="w-full p-3 text-black bg-gray-50 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                                </div>

                                <div>
                                    <FormLabel htmlFor="subject" text="Subject" required />
                                    <input type="text" id="subject" name="subject" className="w-full p-3 bg-gray-50 border text-black border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                                </div>

                                <div>
                                    <FormLabel htmlFor="description" text="Description" />
                                    <textarea id="description" name="description" rows={6} className="w-full p-3 text-black bg-gray-50 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Add a document (.pdf, .png, .jpg, .jpeg - max 10 MB)</label>
                                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                                        <div className="space-y-1 text-center">
                                            <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                                            <div className="flex text-sm text-gray-600">
                                                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                                                    <span>Upload Files</span>
                                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                                                </label>
                                                <p className="pl-1">Or drop files</p>
                                            </div>
                                            <p className="text-xs text-gray-500">PNG, JPG, PDF up to 10MB</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-center pt-4">
                                    <button type="submit" className="bg-purple-600 text-white font-semibold py-3 px-12 rounded-md hover:bg-purple-700 transition-colors duration-300">
                                        Send
                                    </button>
                                </div>
                            </form>
                        </div>
                         <div className="h-1.5 bg-blue-500"></div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}