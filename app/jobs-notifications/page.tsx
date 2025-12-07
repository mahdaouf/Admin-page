// app/page.tsx
'use client'; 

// 1. ADDED IMPORTS for Link and usePathname
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useState, FC, ComponentProps } from 'react';
import { 
  UserCircle, Star, Briefcase, MessageSquare, FileText, UserCog, Bookmark, 
  Send, Wrench, MessageSquareText, Bell, Scale, ClipboardList, Info, Tag, 
  LogOut, Pencil, Paperclip, Eye, UserSquare,Check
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
        <NavItem icon={Scale} text="Balance" href="/payments-balance" active={pathname === '/payments-balance'}/ >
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
      <div className="w-14 h-7 bg-gray-300 rounded-full peer peer-checked:bg-blue-500 transition-colors"></div>
      <div className={`absolute left-1 top-1 bg-white rounded-full h-5 w-5 transition-transform peer-checked:translate-x-7`}></div>
    </label>
);

const ToggleSetting: FC<{ label: string, id: string, checked: boolean, onChange: () => void }> = ({ label, id, checked, onChange }) => (
    <div className="flex justify-between items-center">
        <span className="text-gray-700">{label}</span>
        <ToggleSwitch id={id} checked={checked} onChange={onChange} />
    </div>
);

const PreferenceRow: FC<{ title: string; description: string; children: React.ReactNode }> = ({ title, description, children }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-6 border-b border-gray-200/80 items-start">
        <div>
            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
            <p className="mt-1 text-sm text-gray-500">{description}</p>
        </div>
        <div className="md:ml-auto space-y-4 w-full md:w-52">
            {children}
        </div>
    </div>
);

const SectionHeader: FC<{ title: string }> = ({ title }) => (
    <h2 className="text-2xl font-bold text-gray-800 pt-10 pb-4">{title}</h2>
);


// UPDATED: MainContent now shows the "Notifications" page
const MainContent = () => {
    const [settings, setSettings] = useState({
        newLeads: true,
        dailySummary: true,
        invitesEmail: true,
        invitesSms: false,
        messages: false,
        closedJobs: true,
        hiredStatus: true,
        marketing: true,
        specialOffersEmail: true,
        specialOffersCall: false,
        research: true,
    });

    const handleToggle = (key: keyof typeof settings) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="max-w-4xl">
            <h1 className="text-4xl font-bold text-gray-900">Notifications</h1>
            <p className="mt-2 text-md text-gray-600">
                Personalize your notification preferences at any time. See our <a href="#" className="text-blue-600 underline">privacy policy</a>.
            </p>

            <div className="mt-6">
                <SectionHeader title="Lead and job updates" />
                
                <PreferenceRow title="New leads" description="Relevant leads as soon as they are posted.">
                    <ToggleSetting label="Email" id="newLeads" checked={settings.newLeads} onChange={() => handleToggle('newLeads')} />
                </PreferenceRow>

                <PreferenceRow title="Daily lead summary" description="Summary of relevant leads in the last 24 hours.">
                    <ToggleSetting label="Email" id="dailySummary" checked={settings.dailySummary} onChange={() => handleToggle('dailySummary')} />
                </PreferenceRow>
                
                <PreferenceRow title="Invites from customers" description="A customer invites you to talk about a lead.">
                    <ToggleSetting label="Email" id="invitesEmail" checked={settings.invitesEmail} onChange={() => handleToggle('invitesEmail')} />
                    <ToggleSetting label="SMS" id="invitesSms" checked={settings.invitesSms} onChange={() => handleToggle('invitesSms')} />
                </PreferenceRow>

                <PreferenceRow title="Messages and job status" description="New messages, new contacts, being hired, job completion and reviews.">
                    <ToggleSetting label="Email" id="messages" checked={settings.messages} onChange={() => handleToggle('messages')} />
                </PreferenceRow>
                
                <PreferenceRow title="Closed Jobs" description="Closed jobs and unsuccessful hires.">
                    <ToggleSetting label="Email" id="closedJobs" checked={settings.closedJobs} onChange={() => handleToggle('closedJobs')} />
                </PreferenceRow>

                <PreferenceRow title="Hired status" description="Let us know if you were hired.">
                    <ToggleSetting label="Email" id="hiredStatus" checked={settings.hiredStatus} onChange={() => handleToggle('hiredStatus')} />
                </PreferenceRow>


                <SectionHeader title="Marketing communications" />

                <div className="py-6 border-b border-gray-200/80">
                    <label htmlFor="marketing" className="flex items-start cursor-pointer group">
                        <input type="checkbox" id="marketing" checked={settings.marketing} onChange={() => handleToggle('marketing')} className="sr-only peer" />
                        <div className="w-6 h-6 mt-1 border-2 border-gray-400 rounded flex items-center justify-center transition-colors peer-checked:bg-blue-600 peer-checked:border-blue-600 group-hover:border-gray-500">
                           {settings.marketing && <Check className="w-4 h-4 text-white" />}
                        </div>
                        <span className="ml-3 text-lg font-semibold text-gray-800">Receive marketing communications</span>
                    </label>
                </div>


                <SectionHeader title="Special offers and promotions" />

                <PreferenceRow title="Special offers and promotions" description="Receive our offers, feedback requests, surveys, product news and leading services.">
                    <ToggleSetting label="Email" id="specialOffersEmail" checked={settings.specialOffersEmail} onChange={() => handleToggle('specialOffersEmail')} />
                    <ToggleSetting label="Call" id="specialOffersCall" checked={settings.specialOffersCall} onChange={() => handleToggle('specialOffersCall')} />
                </PreferenceRow>
                

                <SectionHeader title="Help us improve" />

                <PreferenceRow title="Research" description="Participate in paid and unpaid research.">
                    <ToggleSetting label="Email" id="research" checked={settings.research} onChange={() => handleToggle('research')} />
                </PreferenceRow>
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