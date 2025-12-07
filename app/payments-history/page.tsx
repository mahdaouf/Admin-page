// app/page.tsx
'use client';

// 1. ADDED IMPORTS for Link and usePathname
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useState, FC, ComponentProps, useRef, useEffect } from 'react';
import {
  UserCircle, Star, Briefcase, MessageSquare, FileText, UserCog, Bookmark,
  Send, Wrench, MessageSquareText, Bell, Scale, ClipboardList, Info, Tag,
  LogOut, Pencil, Paperclip, Eye, UserSquare,
  Lock, ArrowLeft, Mail, KeyRound, User, Home // Added Home icon
} from 'lucide-react';
import type { LucideProps } from 'lucide-react';

//================================================================//
// 1. HELPER & SUB-COMPONENTS
//================================================================//

interface NavItemProps {
  icon: FC<LucideProps>;
  text: string;
  active?: boolean;
  href?: string;
}

const NavItem: FC<NavItemProps> = ({ icon: Icon, text, active = false, href }) => {
  const classNames = `flex items-center px-4 py-2.5 text-sm font-medium rounded-lg cursor-pointer transition-colors ${
    active ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
  }`;

  const content = (
    <>
      <Icon className="mr-3 h-5 w-5 flex-shrink-0" aria-hidden="true" />
      <span className="flex-grow">{text}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classNames}>
        {content}
      </Link>
    );
  }

  return (
    <div className={classNames}>
      {content}
    </div>
  );
};

const NavHeader: FC<ComponentProps<'h2'>> = ({ children, className, ...props }) => (
  <h2 className={`px-4 pt-8 pb-2 text-xl font-bold text-black ${className}`} {...props}>{children}</h2>
);


//================================================================//
// 2. LAYOUT COMPONENTS
//================================================================//

const Sidebar = () => {
  const pathname = usePathname();
  return (
    <aside className="space-y-4">
      <div className="px-4">
        <div className="flex items-center space-x-3 mb-1">
          <UserCircle className="h-10 w-10 text-gray-400" strokeWidth={1}/>
          <div className="flex items-center space-x-2">
            <p className="text-lg font-bold text-gray-900">Fahad</p>
            <Pencil className="h-4 w-4 text-gray-500 cursor-pointer hover:text-gray-800" />
          </div>
        </div>
        <p className="text-sm text-gray-500 mb-4 ml-[52px] -mt-1">St James, London</p>
        <button className="w-full flex items-center justify-center space-x-2 border border-gray-300 text-sm font-semibold py-2 rounded-full hover:bg-gray-100 transition-colors">
          <Eye className="h-4 w-4" />
          <span>View profile</span>
        </button>
      </div>
      <div className="pt-4"><hr/></div>
      <div className="px-4 py-2 relative">
        <div className="flex items-center text-sm font-medium text-gray-800">
          <Paperclip className="h-5 w-5 text-gray-500 mr-3 -rotate-45"/>
          <span>Complete registration</span>
        </div>
        <p className="text-xs text-gray-500 ml-8">1 step left</p>
        <div className="absolute top-1/2 right-4 -translate-y-1/2 h-2 w-2 bg-red-500 rounded-full"></div>
      </div>
      <nav className="space-y-1">
        <NavItem icon={UserSquare} text="Company description" href="/profile-company" active={pathname === '/profile-company'} />
        <NavItem icon={Star} text="Reviews" href="/profile-review" active={pathname === '/profile-review'}/>
        <NavItem icon={Briefcase} text="Portfolio" href="/profile-portfolio" active={pathname === '/profile-portfolio'} />
        <NavItem icon={MessageSquare} text="Ask a trades' person" href="/profile-ask" active={pathname === '/profile-ask'}/>
        <NavHeader>Account</NavHeader>
        <NavItem icon={FileText} text="Contact details" href="/account-contact" active={pathname === '/account-contact'}/>
        <NavItem icon={UserCog} text="Manage account" href="/account-manage" active={pathname === '/account-manage'}/>
        <NavItem icon={Bookmark} text="Saved leads" href="/account-saved" active={pathname === '/account-saved'}/>
        <NavHeader>Job settings</NavHeader>
        <NavItem icon={Send} text="Work area" href="/jobs-area" active={pathname === '/jobs-area'}/>
        <NavItem icon={Wrench} text="Services" href="/jobs-services" active={pathname === '/jobs-services'}/>
        <NavItem icon={MessageSquareText} text="My message templates" href="/jobs-templates" active={pathname === '/jobs-templates'}/>
        <NavItem icon={Bell} text="Notifications" href="/jobs-notifications" active={pathname === '/jobs-notifications'}/>
        <NavHeader>Payments</NavHeader>
        <NavItem icon={Scale} text="Balance" href="/payments-balance" active={pathname === '/payments-balance'}/>
        <NavItem icon={ClipboardList} text="Payments" href="/payments-history" active={pathname === '/payments-history'}/>
        <NavHeader>Support</NavHeader>
        <NavItem icon={Info} text="Support center" href="/support" active={pathname === '/support'}/>
        <NavHeader>Discover</NavHeader>
        <NavItem icon={Tag} text="Trade Perks" href="/discover-perks" active={pathname === '/discover-perks'}/>
      </nav>
      <div className="pt-6">
        <a className="flex items-center px-4 py-2.5 text-sm font-medium text-red-600 cursor-pointer hover:bg-red-50 rounded-lg transition-colors">
          <LogOut className="mr-3 h-5 w-5" />
          <span>Log out</span>
        </a>
      </div>
    </aside>
  );
};

// ++ START: NEW COMPONENT FOR THE PAYMENT FORM ++
const AddPaymentMethodForm: FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="max-w-lg">
            <nav className="flex items-center text-sm text-gray-500 mb-8">
                <Home className="w-4 h-4 text-gray-400" />
                <span className="mx-2">/</span>
                <button onClick={onBack} className="hover:underline">Payments</button>
                <span className="mx-2">/</span>
                <span className="font-medium text-gray-700">Change payment details</span>
            </nav>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-8">
                Choose a new payment method
            </h1>
            
            <form onSubmit={(e) => e.preventDefault()}>
                <div className="flex justify-between items-center mb-2">
                    <label className="text-base font-semibold text-gray-800">Credit card</label>
                    <div className="flex items-center space-x-1">
                        {/* You can replace these with actual SVG icons */}
                        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/MasterCard_Logo.svg" alt="Mastercard" className="h-6" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-8" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/American_Express_logo_%282018%29.svg" alt="American Express" className="h-7" />
                    </div>
                </div>

                <div className="mb-4">
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
                        Card number <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        id="cardNumber"
                        placeholder="**** **** **** ****"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
                            Expiry date <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="expiryDate"
                            placeholder="MM / YY"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <div>
                        <label htmlFor="cvc" className="flex items-center text-sm font-medium text-gray-700 mb-1">
                            Card security code <span className="text-red-500 ml-1">*</span>
                            <Info className="w-4 h-4 text-gray-400 ml-2 cursor-pointer" />
                        </label>
                        <input
                            type="text"
                            id="cvc"
                            placeholder="CVC"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                </div>

                <div className="mt-8">
                    <button
                        type="submit"
                        className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Continue
                    </button>
                </div>
            </form>
        </div>
    );
};




const MainContent: FC<{ setView: (view: string) => void; isVerified: boolean }> = ({ setView, isVerified }) => {
  // New state to manage the visibility of the payment form
  const [showAddPaymentForm, setShowAddPaymentForm] = useState(false);
  
  // If the form should be shown, render it and pass a function to go back
  if (showAddPaymentForm) {
    return <AddPaymentMethodForm onBack={() => setShowAddPaymentForm(false)} />;
  }

  // If the account is verified but the form isn't shown yet, render the initial view
  if (isVerified) {
    return (
       <div className="max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900">
          Payments
        </h1>
        <div className="mt-8">
            <h2 className="text-xl font-bold text-gray-800">Payment details</h2>
            <p className="mt-4 text-gray-600">You haven't added a payment method yet.</p>
            <div className="mt-6">
                 {/* This button now triggers the form to show */}
                 <button 
                    onClick={() => setShowAddPaymentForm(true)}
                    className="w-full sm:w-auto bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors">
                    Add payment method
                 </button>
            </div>
        </div>
       </div>
    );
  }

  // Fallback for unverified users
  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900">
        Payments
      </h1>
      <div className="mt-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start">
            <div className="flex-shrink-0 bg-blue-100 p-3 rounded-lg">
              <Lock className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold text-gray-900">Verify account to access</h2>
              <p className="mt-1 text-sm text-gray-600">
                To access your information, please authenticate your account.
              </p>
            </div>
          </div>
          <div className="w-full sm:w-auto flex-shrink-0">
            <button 
              onClick={() => setView('verifyAccount')}
              className="w-full sm:w-auto bg-blue-600 text-white font-semibold py-2.5 px-5 rounded-lg hover:bg-blue-700 transition-colors">
              Verify account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


// Component for the multi-step verification flow
const VerifyAccountFlow: FC<{ setView: (view: string) => void; setIsVerified: (val: boolean) => void }> = ({ setView, setIsVerified }) => {
    const [authStep, setAuthStep] = useState(1);
    const [otp, setOtp] = useState<string[]>(new Array(5).fill(""));
    const [timer, setTimer] = useState(55);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        if (authStep === 2 && timer > 0) {
            const interval = setInterval(() => setTimer(prev => prev - 1), 1000);
            return () => clearInterval(interval);
        }
    }, [authStep, timer]);

    const handleOtpChange = (element: HTMLInputElement, index: number) => {
        if (isNaN(Number(element.value))) return;
        setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
        if (element.nextSibling && element.value) {
            (element.nextSibling as HTMLInputElement).focus();
        }
    };
    
    const handleVerify = () => {
        // In a real app, you'd verify the OTP here
        setIsVerified(true);
        setView('profile');
    };

    if (authStep === 1) { // Step 1: Login Options
        return (
            <div className="w-full max-w-md bg-white p-8 rounded-lg border border-gray-200 shadow-lg">
                 <button onClick={() => setView('profile')} className="flex items-center text-sm font-medium text-[#0866FF] hover:text-gray-900">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                 </button>
                 <div className="mt-6">
                    <h1 className="text-3xl font-bold text-gray-900">Login to The Builder Network</h1>
                    <div className="mt-4 flex items-center text-gray-500">
                        <User className="w-4 h-4 mr-2"/> <span>fahadmarvixediting@gmail.com</span>
                    </div>
                 </div>
                 <div className="mt-8 space-y-3">
                    <button onClick={() => setAuthStep(2)} className="w-full flex justify-between items-center text-left p-4 border rounded-lg hover:bg-gray-50">
                        <div className="flex items-center"><Mail className="w-5 h-5 mr-3 text-[#0866FF]"/><span className="font-medium text-[#0866FF]">Get a code via email</span></div>
                        <span className="text-[#0866FF]">&gt;</span>
                    </button>
                    <button className="w-full flex justify-between items-center text-left p-4 border rounded-lg hover:bg-gray-50">
                         <div className="flex items-center"><MessageSquare className="w-5 h-5 mr-3 text-[#0866FF]"/><span className="font-medium text-[#0866FF]">Get a code via SMS</span></div>
                         <span className="text-[#0866FF]">&gt;</span>
                    </button>
                    <button className="w-full flex justify-between items-center text-left p-4 border rounded-lg hover:bg-gray-50">
                         <div className="flex items-center"><KeyRound className="w-5 h-5 mr-3 text-[#0866FF]"/><span className="font-medium text-[#0866FF]">Enter your password</span></div>
                         <span className="text-[#0866FF]">&gt;</span>
                    </button>
                 </div>
            </div>
        );
    }
    
    if (authStep === 2) { // Step 2: Enter Code
        return (
             <div className="w-full max-w-md bg-white p-8 rounded-lg border border-gray-200 shadow-lg">
                 <button onClick={() => setAuthStep(1)} className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                 </button>
                 <div className="mt-6">
                    <h1 className="text-3xl font-bold text-gray-900">Enter the code</h1>
                    <p className="mt-4 text-gray-600">If there's an account linked to your email address, you will receive a code via email.</p>
                 </div>
                 <div className="mt-8">
                      <label className="text-sm font-medium text-gray-700">Enter the code below</label>
                      <div className="mt-2 flex justify-between gap-2">
                          {otp.map((data, index) => (
                              <input key={index} type="text" maxLength={1} value={data} onChange={e => handleOtpChange(e.target, index)} onFocus={e => e.target.select()} className="w-14 h-14 text-center text-2xl text-black border rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500" />
                          ))}
                      </div>
                 </div>
                 <div className="mt-6 text-center border-t pt-6">
                    <button className={`text-sm ${timer > 0 ? 'text-gray-500' : 'text-blue-600 hover:underline'}`} disabled={timer > 0} onClick={() => setTimer(55)}>
                        Resend code{timer > 0 && ` in ${timer} seconds`}
                    </button>
                 </div>
                 {/* Final Verify Button */}
                 <div className="mt-4">
                      <button onClick={handleVerify} className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors">Verify</button>
                 </div>
             </div>
        )
    }
    return null;
}

//================================================================//
// 3. MAIN PAGE EXPORT
//================================================================//

export default function ProfilePage() {
    const [view, setView] = useState('profile');
    const [isAccountVerified, setIsAccountVerified] = useState(false);

    if (view === 'verifyAccount') {
         return (
             <main className="min-h-screen font-sans bg-[#F1FAEE] grid place-items-center p-4">
                 <VerifyAccountFlow setView={setView} setIsVerified={setIsAccountVerified} />
             </main>
         );
    }
    
  return (
    <main className="min-h-screen font-sans bg-[#F1FAEE] text-gray-800">
      <div className="max-w-screen-xl mx-auto p-4 sm:p-6 lg:p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 px-4 sm:px-0">Profile</h1>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3 bg-[#F1FAEE] rounded-xl shadow-sm p-4">
            <Sidebar />
          </div>
          <div className="lg:col-span-9 bg-[#F1FAEE] rounded-xl shadow-sm p-8">
            <MainContent setView={setView} isVerified={isAccountVerified} />
          </div>
        </div>
      </div>
    </main>
  );
}