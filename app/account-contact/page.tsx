// app/page.tsx
'use client'; 

// 1. ADDED IMPORTS for Link and usePathname
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useState, FC, ComponentProps, useEffect } from 'react';
import { 
  UserCircle, Star, Briefcase, MessageSquare, FileText, UserCog, Bookmark, 
  Send, Wrench, MessageSquareText, Bell, Scale, ClipboardList, Info, Tag, 
  LogOut, Pencil, Paperclip, Eye, UserSquare,
  ChevronLeft, BookUser, Contact, Car, History, Loader2 // Added new icons for the flow
} from 'lucide-react';
import type { LucideProps } from 'lucide-react';

//================================================================//
// 1. HELPER & SUB-COMPONENTS
//================================================================//

// 2. UPDATED NavItemProps to include href
interface NavItemProps {
  icon: FC<LucideProps>;
  text: string;
  active?: boolean;
  href?: string;
}

interface NavHeaderProps {
  text: string;
}

// 3. UPDATED NavItem component to use Next.js Link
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

const NavHeader: FC<NavHeaderProps> = ({ text }) => (
  <h2 className="px-4 pt-8 pb-2 text-xl font-bold text-black">{text}</h2>
);

// UPDATED RadioOption to accept an Icon
interface RadioOptionProps extends ComponentProps<'input'> {
    label: string;
    icon: FC<LucideProps>;
}
const RadioOption: FC<RadioOptionProps> = ({ id, label, icon: Icon, ...props }) => (
    <label htmlFor={id} className={`p-4 border rounded-lg cursor-pointer flex justify-between items-center transition-all duration-200 ${props.checked ? 'border-blue-600 ring-2 ring-blue-200 bg-blue-50/50' : 'border-gray-300 bg-white'}`}>
        <div className="flex items-center">
            <Icon className="h-5 w-5 mr-3 text-gray-600" />
            <span className="font-medium text-black">{label}</span>
        </div>
        <div className="relative flex items-center justify-center h-5 w-5">
            <input id={id} type="radio" className="opacity-0 absolute peer" {...props}/>
            <span className={`h-5 w-5 block rounded-full border-2 transition-colors ${props.checked ? 'border-blue-600' : 'border-gray-400'}`}></span>
            {props.checked && <span className="absolute h-2.5 w-2.5 block rounded-full bg-blue-600 transition-transform"></span>}
        </div>
    </label>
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
        <NavHeader text="Account" />
        <NavItem icon={FileText} text="Contact details" href="/account-contact" active={pathname === '/account-contact'}/>
        <NavItem icon={UserCog} text="Manage account" href="/account-manage" active={pathname === '/account-manage'}/>
        <NavItem icon={Bookmark} text="Saved leads" href="/account-saved" active={pathname === '/account-saved'}/>
        <NavHeader text="Job settings" />
        <NavItem icon={Send} text="Work area" href="/jobs-area" active={pathname === '/jobs-area'}/>
        <NavItem icon={Wrench} text="Services" href="/jobs-services" active={pathname === '/jobs-services'}/>
        <NavItem icon={MessageSquareText} text="My message templates" href="/jobs-templates" active={pathname === '/jobs-templates'}/>
        <NavItem icon={Bell} text="Notifications" href="/jobs-notifications" active={pathname === '/jobs-notifications'}/>
        <NavHeader text="Payments" />
        <NavItem icon={Scale} text="Balance" href="/payments-balance" active={pathname === '/payments-balance'}/>
        <NavItem icon={ClipboardList} text="Payments" href="/payments-history" active={pathname === '/payments-history'}/>
        <NavHeader text="Support" />
        <NavItem icon={Info} text="Support center" href="/support" active={pathname === '/support'}/>
        <NavHeader text="Discover" />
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

const ContactDetailsContent: FC<{ setView: (view: string) => void }> = ({ setView }) => {
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold text-gray-900">Contact details</h1>
      <div className="mt-8 space-y-6">
        <div>
          <p className="text-sm font-semibold text-black">Trading name</p>
          <p className="mt-1 text-gray-800">MARVIX SOLUTIONS</p>
          <p className="text-sm text-gray-800">7822031678</p>
        </div>
        <hr/>
        <div>
          <div className="flex justify-between items-center">
            <p className="text-sm font-semibold text-black">Name</p>
            <button className="flex items-center text-sm font-medium text-black hover:text-black-400">
              <Pencil className="w-4 h-4 mr-1.5" />
              Edit
            </button>
          </div>
          <p className="mt-3 text-gray-800">fahad ahmed</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-black mt-3">Address</p>
          <p className="mt-3 text-gray-800">TOWN HALL EXTENSION, ALBERT SQUARE, MANCHESTER, M60 2LA</p>
          <p className="text-sm text-gray-800">M11AE Manchester</p>
        </div>
        <hr/>
        <div>
          <div className="flex items-center space-x-3">
            <h2 className="text-base font-semibold text-gray-800">ID Status</h2>
            <span className="px-2.5 py-0.5 text-xs font-medium text-red-800 bg-red-100 rounded-full">Action required</span>
          </div>
          <div className="mt-4 text-gray-600 space-y-4 text-sm">
            <p>Identity verification is one of the ways we keep The Builder Network secure. <br/>Upload a copy of<br/> your ID so we can check it's really you.</p>
            <div>
              <p>Types of ID we accept:</p>
              <ul className="list-disc list-inside space-y-1 mt-1">
                <li>Passport</li>
                <li>Driving licence</li>
                <li>National ID card</li>
              </ul>
            </div>
            <p>We're committed to respecting your privacy and will always handle your data fairly and legally. Please see our{' '}
              <a href="#" className="text-blue-600 underline hover:text-blue-800">privacy policy</a>{' '} for more information.</p>
          </div>
        </div>
        <div className="mt-6 pt-4">
          <button onClick={() => setView('identityConfirmation')} className="bg-blue-600 text-white font-semibold py-2.5 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
            Upload ID
          </button>
        </div>
      </div>
    </div>
  );
};

// Identity Confirmation Component with all steps
const IdentityConfirmation: FC<{ setView: (view: string) => void }> = ({ setView }) => {
    const [selectedId, setSelectedId] = useState('');
    const [idStep, setIdStep] = useState(1);

    useEffect(() => {
        if (idStep === 3) { // Simulate checking process
            const timer = setTimeout(() => setIdStep(4), 2500);
            return () => clearTimeout(timer);
        }
    }, [idStep]);

    const handleIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedId(e.target.value);
    };

    // Step 1: Choose ID Type
    if (idStep === 1) {
        return (
            <div className="max-w-md w-full p-4">
                <div>
                    <button onClick={() => setView('profile')} className="p-1 -ml-1 text-gray-600 hover:text-gray-900">
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                </div>
                <div className="mt-6"><h1 className="text-3xl font-bold text-gray-900">Confirm your identity</h1></div>
                <div className="mt-12">
                    <h2 className="text-lg font-semibold text-gray-800">Which ID do you have?</h2>
                    <p className="mt-1 text-sm text-gray-600">Choose one from the following options:</p>
                </div>
                <div className="mt-6 space-y-4">
                    <RadioOption id="passport" label="Passport" icon={BookUser} value="passport" checked={selectedId === 'passport'} onChange={handleIdChange} />
                    <RadioOption id="idcard" label="Identity card" icon={Contact} value="idcard" checked={selectedId === 'idcard'} onChange={handleIdChange} />
                    <RadioOption id="drivers" label="Driver's licence" icon={Car} value="drivers" checked={selectedId === 'drivers'} onChange={handleIdChange} />
                </div>
                <div className="mt-8"><a href="#" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-gray-900"><Info className="w-4 h-4 mr-2" />Why do we need your identity?</a></div>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                    <button onClick={() => setView('profile')} className="font-semibold text-blue-600 hover:text-blue-800 px-4 py-2">Upload later</button>
                    <button onClick={() => setIdStep(2)} disabled={!selectedId} className={`rounded-lg px-6 py-2.5 font-semibold text-white shadow-sm transition-colors ${!selectedId ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}>Continue</button>
                </div>
            </div>
        );
    }
    
    // Step 2: Upload Screen
    if (idStep === 2) {
        return (
             <div className="max-w-md w-full p-4">
                <div>
                    <button onClick={() => setIdStep(1)} className="p-1 -ml-1 text-gray-600 hover:text-gray-900">
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                </div>
                <div className="mt-6"><h1 className="text-3xl font-bold text-gray-900">Confirm your identity</h1></div>
                <div className="mt-12">
                    <p className="text-sm text-gray-600">Make sure your entire ID is clear, well-lit and fits inside the frame.</p>
                </div>
                <div className="mt-8 w-full h-64 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                    {/* This would be a camera view or file drop zone in a real app */}
                     <button className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700">
                        <Pencil className="w-5 h-5" />
                    </button>
                </div>
                <div className="mt-8">
                     <button onClick={() => setIdStep(3)} className="w-full rounded-lg px-6 py-2.5 font-semibold text-white shadow-sm bg-blue-600 hover:bg-blue-700">Submit</button>
                </div>
            </div>
        )
    }

    // Step 3: Checking Identity (Loading)
    if (idStep === 3) {
        return (
            <div className="text-center">
                <Loader2 className="h-8 w-8 text-blue-600 animate-spin mx-auto" />
                <h1 className="mt-4 text-2xl font-bold text-gray-900">Checking your identity</h1>
                <p className="mt-2 text-sm text-gray-500">This may take a minute...</p>
            </div>
        )
    }

    // Step 4: We're reviewing your ID
    if (idStep === 4) {
        return (
            <div className="max-w-md w-full p-4">
                <div>
                    <button onClick={() => setView('profile')} className="p-1 -ml-1 text-gray-600 hover:text-gray-900">
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                </div>
                <div className="text-center mt-12">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-200">
                         <History className="h-8 w-8 text-gray-600" />
                    </div>
                    <h1 className="mt-6 text-2xl font-bold text-gray-900">We're reviewing your ID</h1>
                    <p className="mt-2 text-sm text-gray-500 max-w-sm mx-auto">Our team is reviewing your ID and will contact you if needed. You can continue your registration in the meantime.</p>
                    <div className="mt-8">
                        <button onClick={() => setView('profile')} className="rounded-lg px-8 py-2.5 font-semibold text-white shadow-sm bg-blue-600 hover:bg-blue-700">Continue</button>
                    </div>
                </div>
            </div>
        )
    }

    return null; // Fallback
};

//================================================================//
// 3. MAIN PAGE EXPORT
//================================================================//

export default function ProfilePage() {
    const [view, setView] = useState('profile');

    if (view === 'identityConfirmation') {
        return (
            <main className="min-h-screen font-sans bg-[#F1FAEE] grid place-items-center p-4">
                <IdentityConfirmation setView={setView} />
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
            <ContactDetailsContent setView={setView} />
          </div>
        </div>
      </div>
    </main>
  );
}