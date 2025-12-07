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
  CloudUpload, ChevronRight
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


// UPDATED: MainContent now handles add, edit, and delete for templates
const MainContent = () => {
  type Template = { name: string; message: string };
  
  const [mode, setMode] = useState<'list' | 'add' | 'edit'>('list');
  const [templates, setTemplates] = useState<Template[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // State for the form inputs
  const [templateName, setTemplateName] = useState('');
  const [templateMessage, setTemplateMessage] = useState('');

  const resetForm = () => {
    setTemplateName('');
    setTemplateMessage('');
    setEditingIndex(null);
    setMode('list');
  };

  const handleAddNew = () => {
    setTemplateName('');
    setTemplateMessage('');
    setMode('add');
  };

  const handleEdit = (index: number) => {
    const templateToEdit = templates[index];
    setTemplateName(templateToEdit.name);
    setTemplateMessage(templateToEdit.message);
    setEditingIndex(index);
    setMode('edit');
  };
  
  const handleSave = () => {
    if (!templateName.trim() || !templateMessage.trim()) {
      alert("Please fill in both fields.");
      return;
    }

    const newTemplate: Template = { name: templateName, message: templateMessage };
    
    if (mode === 'add') {
      setTemplates([...templates, newTemplate]);
    } else if (mode === 'edit' && editingIndex !== null) {
      const updatedTemplates = [...templates];
      updatedTemplates[editingIndex] = newTemplate;
      setTemplates(updatedTemplates);
    }
    
    resetForm();
  };

  const handleDelete = () => {
    if (editingIndex === null) return;
    const updatedTemplates = templates.filter((_, index) => index !== editingIndex);
    setTemplates(updatedTemplates);
    resetForm();
  };

  // If in 'add' or 'edit' mode, render the form
  if (mode === 'add' || mode === 'edit') {
    return (
      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold text-gray-900">
          {mode === 'add' ? 'Add a new template' : 'Edit a template'}
        </h1>
        <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label htmlFor="template-name" className="block text-sm font-medium text-gray-700">
              Template name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="template-name"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              className="mt-1 block h-8 w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="template-message" className="block text-sm font-medium text-gray-700">
              Template message <span className="text-red-500">*</span>
            </label>
            <textarea
              id="template-message"
              rows={5}
              value={templateMessage}
              onChange={(e) => setTemplateMessage(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            ></textarea>
          </div>

          <div className="flex items-start rounded-md bg-gray-50 p-4">
            <Info className="h-5 w-5 flex-shrink-0 text-gray-400" aria-hidden="true" />
            <div className="ml-3">
              <p className="text-sm text-gray-600">
                You may not share your contact details (phone, email, website) prior to being shortlisted. If you do, it will be flagged and your account may be subject to review.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center pt-4 gap-4">
            <div>
              {mode === 'edit' && (
                <button type="button" onClick={handleDelete} className="text-sm font-semibold text-red-600 hover:text-red-800">
                  Delete template
                </button>
              )}
            </div>
            <div className="flex items-center gap-x-4">
              <button
                type="button"
                onClick={resetForm}
                className="w-full sm:w-auto justify-center rounded-lg border border-gray-300 bg-white px-6 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="w-full sm:w-auto justify-center rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </form>
      </div>
    );
  }

  // Otherwise, render the list view
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold text-gray-900">
        Message templates
      </h1>
      
      <p className="mt-4 text-gray-600 leading-relaxed">
        Save time by creating your own message templates. Use these to express interest, 
        send estimates, request reviews and more...
      </p>

      {templates.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-bold text-gray-800">Your templates' list</h2>
          <div className="mt-4 border-t border-b border-gray-200 divide-y divide-gray-200">
            {templates.map((template, index) => (
              <div key={index} onClick={() => handleEdit(index)} className="flex justify-between items-center py-4 group cursor-pointer">
                <div>
                  <p className="font-semibold text-gray-800">{template.name}</p>
                  <p className="text-sm text-gray-500 truncate max-w-md">{template.message}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      )}
      
      <div className="mt-8">
        <button 
          onClick={handleAddNew}
          className="bg-blue-600 text-white font-semibold py-2.5 px-5 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          Add a new template
        </button>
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