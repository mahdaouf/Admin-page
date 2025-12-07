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
  CloudUpload // Added the CloudUpload icon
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

interface RadioOptionProps extends ComponentProps<'input'> {
    label: string;
}
const RadioOption: FC<RadioOptionProps> = ({ id, label, ...props }) => (
    <label htmlFor={id} className={`p-4 border rounded-lg cursor-pointer flex justify-between items-center transition-all duration-200 ${props.checked ? 'border-blue-600 ring-2 ring-blue-200 bg-blue-50/50' : 'border-gray-300 bg-white'}`}>
        <span className="font-medium text-black">{label}</span>
        <div className="relative flex items-center justify-center h-5 w-5">
            <input id={id} type="radio" className="opacity-0 absolute peer" {...props}/>
            <span className={`h-5 w-5 block rounded-full border-2 transition-colors ${props.checked ? 'border-blue-600' : 'border-gray-400'}`}></span>
            {props.checked && <span className="absolute h-2.5 w-2.5 block rounded-full bg-blue-600 transition-transform"></span>}
        </div>
    </label>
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

//================================================================//
// NEW SUB-COMPONENTS FOR THE SERVICES PAGE
//================================================================//

const ToggleSwitch: FC<{ checked: boolean; onChange: () => void; id: string }> = ({ checked, onChange, id }) => (
    <label htmlFor={id} className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" id={id} checked={checked} onChange={onChange} className="sr-only peer" />
      <div className="w-14 h-7 bg-gray-300 rounded-full peer peer-checked:bg-[#A1C5FF] transition-colors"></div>
      <div className={`absolute left-1 top-1 bg-[#F1FAEE] rounded-full h-5 w-5 transition-transform peer-checked:translate-x-7`}></div>
    </label>
);

const ServiceRow: FC<{ title: string; description: string; id: string; checked: boolean; onToggle: () => void; }> = ({ title, description, id, checked, onToggle }) => (
    <div className="flex justify-between items-center py-5 border-b border-gray-200/90">
      <div>
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        <p className="text-md text-gray-500 mt-1">{description}</p>
      </div>
      <ToggleSwitch id={id} checked={checked} onChange={onToggle} />
    </div>
);

//================================================================//
// UPDATED MainContent TO SHOW THE SERVICES PAGE
//================================================================//
const MainContent = () => {
    const [services, setServices] = useState({
        designer: true,
        technician: true,
    });

    const handleToggle = (service: keyof typeof services) => {
        setServices(prev => ({ ...prev, [service]: !prev[service] }));
    };

    return (
        <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-gray-900">Services</h1>
            <p className="mt-2 text-lg text-gray-600">
                We'll show you leads based on the services you offer.
            </p>

            <div className="mt-12">
                <ServiceRow 
                    title="Architectural Designer"
                    description="Architecture"
                    id="designer-toggle"
                    checked={services.designer}
                    onToggle={() => handleToggle('designer')}
                />
                <ServiceRow 
                    title="Architectural Technician"
                    description="CAD / Drawings"
                    id="technician-toggle"
                    checked={services.technician}
                    onToggle={() => handleToggle('technician')}
                />
            </div>

            <p className="mt-10 text-md text-gray-600">
                To change or add trades, contact us.
            </p>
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