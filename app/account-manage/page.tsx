// app/page.tsx
'use client'; 

// 1. ADDED IMPORTS for Link and usePathname
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useState, FC, ComponentProps } from 'react';
import { 
  UserCircle, Star, Briefcase, MessageSquare, FileText, UserCog, Bookmark, 
  Send, Wrench, MessageSquareText, Bell, Scale, ClipboardList, Info, Tag, 
  LogOut, Pencil, Paperclip, Eye, UserSquare,
  CloudUpload,
  Trash2, ChevronRight, ChevronLeft // Added ChevronLeft for back button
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


//================================================================//
// 2. LAYOUT COMPONENTS (Sidebar & Main Content)
//================================================================//

const Sidebar = () => {
  // 4. USE usePathname to get the current URL
  const pathname = usePathname();

  return (
    <aside className="space-y-4">
      {/* Profile Section */}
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

      {/* 5. UPDATED Navigation Links with href and dynamic active state */}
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


// UPDATED: MainContent now handles the delete account flow
const MainContent = () => {
    const [view, setView] = useState<'manage' | 'confirmDelete'>('manage');
    const [selectedOption, setSelectedOption] = useState('');

    const handleOptionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedOption(e.target.value);
    };

    if (view === 'confirmDelete') {
        return (
            <div className="max-w-2xl">
                <button onClick={() => setView('manage')} className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-800 mb-6">
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Manage account
                </button>

                <h1 className="text-3xl font-bold text-gray-900">
                    Are you sure you want to delete your account?
                </h1>

                {/* CORRECTED: Replaced custom component with simpler radio buttons to match the image */}
                <div className="mt-8 space-y-6">
                    {/* Option 1 */}
                    <div className="relative flex items-start">
                        <div className="flex h-6 items-center">
                            <input
                                id="option-keep"
                                name="deactivation-option"
                                type="radio"
                                value="keep"
                                checked={selectedOption === 'keep'}
                                onChange={handleOptionChange}
                                className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-600"
                            />
                        </div>
                        <div className="ml-3 text-sm leading-6">
                            <label htmlFor="option-keep" className="font-medium text-gray-900 cursor-pointer">
                                Keep my account but stop notifications
                            </label>
                            <p id="option-keep-description" className="text-gray-500">
                                Got enough work at the moment? You can turn off notifications and come back when you need us later.
                            </p>
                        </div>
                    </div>

                    {/* Option 2 */}
                    <div className="relative flex items-start">
                        <div className="flex h-6 items-center">
                            <input
                                id="option-delete"
                                name="deactivation-option"
                                type="radio"
                                value="delete"
                                checked={selectedOption === 'delete'}
                                onChange={handleOptionChange}
                                className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-600"
                            />
                        </div>
                        <div className="ml-3 text-sm leading-6">
                            <label htmlFor="option-delete" className="font-medium text-gray-900 cursor-pointer">
                                Delete my account
                            </label>
                            <p id="option-delete-description" className="text-gray-500">
                                Your profile and personal information will be deleted permanently and you will no longer be able to access your account.
                                For more information about how we handle your data, please read our{' '}
                                <a href="#" className="underline text-blue-600 hover:text-blue-800">Privacy Policy</a>.
                            </p>
                        </div>
                    </div>
                </div>


                <div className="mt-8">
                    <button
                        disabled={!selectedOption}
                        className={`w-auto rounded-md px-8 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors ${
                            !selectedOption ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                    >
                        Continue
                    </button>
                </div>
            </div>
        );
    }

  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-bold text-gray-900">
        Manage account
      </h1>

      <div className="mt-8">
        <button onClick={() => setView('confirmDelete')} className="w-full flex justify-between items-center py-4 group text-left">
          <div className="flex items-center">
            <Trash2 className="w-5 h-5 mr-3 text-red-600" aria-hidden="true" />
            <span className="text-red-600 font-medium">Delete account</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600" aria-hidden="true" />
        </button>
        <hr />
      </div>
    </div>
  );
};


//================================================================//
// 3. MAIN PAGE EXPORT
//================================================================//

export default function ProfilePage() {
  return (
    <main className="min-h-screen font-sans bg-[#F1FAEE] text-gray-800">
      <div className="max-w-screen-xl mx-auto p-4 sm:p-6 lg:p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 px-4 sm:px-0">Profile</h1>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Sidebar Area with white card background */}
          <div className="lg:col-span-3 bg-[#F1FAEE] rounded-xl shadow-sm p-4">
            <Sidebar />
          </div>

          {/* Main Content Area with white card background */}
          <div className="lg:col-span-9 bg-[#F1FAEE] rounded-xl shadow-sm p-8">
            <MainContent />
          </div>

        </div>
      </div>
    </main>
  );
}