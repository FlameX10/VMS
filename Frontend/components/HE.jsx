import React, { useMemo, useState } from 'react';
import { Users, MailCheck, Clock, ClipboardList, Send, Search, Download } from 'lucide-react';

// Component for List of Visitors Visiting with search and export
const VisitorsList = ({ search, setSearch, visitors, exportCsv }) => {
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return visitors;
    return visitors.filter(v =>
      v.name.toLowerCase().includes(q) || v.purpose.toLowerCase().includes(q) || v.status.toLowerCase().includes(q)
    );
  }, [search, visitors]);

  return (
    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-96 overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-700">Today's Visitors (Meeting with Host Employee)</h3>
        <button onClick={exportCsv} className="text-xs flex items-center gap-2 px-3 py-1 rounded-lg border hover:bg-gray-50">
          <Download className="w-4 h-4"/> Export CSV
        </button>
      </div>
      <div className="mb-4 relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, purpose or status"
          className="w-full pl-9 p-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="space-y-4">
        {filtered.map((v, idx) => (
          <div key={idx} className={`flex justify-between items-center p-4 bg-white rounded-lg shadow-md border-l-4 ${v.status === 'CHECKED IN' ? 'border-green-500' : 'border-yellow-500'}`}>
            <div>
              <p className="font-bold text-gray-900">{idx + 1}. {v.name}</p>
              <p className="text-sm text-gray-500">Purpose: {v.purpose} | Time: {v.time}</p>
            </div>
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${v.status === 'CHECKED IN' ? 'text-green-700 bg-green-100' : 'text-yellow-700 bg-yellow-100'}`}>{v.status}</span>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-sm text-gray-500">No results</div>}
      </div>
    </div>
  );
};

// Component for Confirmation Mail of Visit
const ConfirmationMail = ({ activeItem }) => (
  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-96 overflow-y-auto">
    <h3 className="text-xl font-semibold text-gray-700 mb-4">Send Confirmation Emails</h3>
    <p className="text-gray-500">
      Functionality to access and resend pre-visit confirmation emails to registered visitors with meeting details.
    </p>
    <button onClick={() => alert('Confirmation email has been resent to selected visitors.')} className="mt-6 w-full bg-blue-500 text-white p-3 rounded-xl hover:bg-blue-700 transition">
      Resend Confirmation Email
    </button>
  </div>
);

// Component for Meeting Status Update
const MeetingStatus = ({ activeItem }) => (
  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-96 overflow-y-auto">
    <h3 className="text-xl font-semibold text-gray-700 mb-4">Update Meeting Status</h3>
    <p className="text-gray-500">
      Update the status of your current meetings (e.g., started, delayed, completed) for Security Guard (SG) awareness.
    </p>
    <select className="mt-4 w-full p-3 border rounded-lg">
      <option value="started">Started</option>
      <option value="delayed">Delayed</option>
      <option value="completed">Completed</option>
    </select>
    <button onClick={() => alert('Meeting status updated successfully.')} className="mt-6 w-full bg-blue-500 text-white p-3 rounded-xl hover:bg-blue-700 transition">
      Update Status
    </button>
  </div>
);

// Component for List of Pending Visitors Approval
const PendingVisitors = ({ activeItem }) => (
  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-96 overflow-y-auto">
    <h3 className="text-xl font-semibold text-gray-700 mb-4">Pending Visitor Approvals</h3>
    <p className="text-gray-500">
      Review and approve/reject visitors who require your authorization for entry.
    </p>
    <div className="flex justify-between items-center p-4 bg-white rounded-lg shadow-md border-l-4 border-blue-500">
      <div>
        <p className="font-bold text-gray-900">John Doe</p>
        <p className="text-sm text-gray-500">Purpose: Client Meeting | Time: 04:00 PM</p>
      </div>
      <div>
        <button onClick={() => alert('Visitor approved.')} className="text-xs font-bold text-green-700 px-3 py-1 bg-green-100 rounded-full mr-2">Approve</button>
        <button onClick={() => alert('Visitor rejected.')} className="text-xs font-bold text-red-700 px-3 py-1 bg-red-100 rounded-full">Reject</button>
      </div>
    </div>
  </div>
);

// Component for Initiating Visitor List
const InitiateVisitor = ({ activeItem }) => (
  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-96 overflow-y-auto">
    <h3 className="text-xl font-semibold text-gray-700 mb-4">Initiate New Visitor List</h3>
    <p className="text-gray-500">
      Start the process for a new set of visitors by submitting their details to the system.
    </p>
    <div className="space-y-4">
      <input type="text" placeholder="Visitor Name" className="w-full p-3 border rounded-lg" />
      <input type="text" placeholder="Purpose of Visit" className="w-full p-3 border rounded-lg" />
      <input type="time" placeholder="Meeting Time" className="w-full p-3 border rounded-lg" />
      <button onClick={() => alert('Visitor details submitted.')} className="mt-6 w-full bg-purple-500 text-white p-3 rounded-xl hover:bg-purple-700 transition">
        Submit Visitor Details
      </button>
    </div>
  </div>
);

// Main Content Component
const MainContent = ({ activeItem, state }) => {
  return (
    <div className="bg-white p-6 md:p-10 rounded-2xl shadow-xl h-full flex flex-col">
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <h1 className="text-3xl font-extrabold text-gray-800">{activeItem.name}</h1>
        <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
          Host Employee View
        </span>
      </div>
      <div className="flex-grow space-y-6">
        <div className="p-4 bg-blue-50 border-l-4 border-blue-400 rounded-lg">
          <p className="text-blue-800 text-base italic">{activeItem.content}</p>
        </div>
        {activeItem.name === "List of visitors visiting" && (
          <VisitorsList
            search={state.search}
            setSearch={state.setSearch}
            visitors={state.visitors}
            exportCsv={state.exportCsv}
          />
        )}
        {activeItem.name === "Confirmation mail of visit" && <ConfirmationMail activeItem={activeItem} />}
        {activeItem.name === "Meeting status updation" && <MeetingStatus activeItem={activeItem} />}
        {activeItem.name === "List of pending visitors approval" && <PendingVisitors activeItem={activeItem} />}
        {activeItem.name === "Initiating visitor list" && <InitiateVisitor activeItem={activeItem} />}
      </div>
    </div>
  );
};

// Sidebar Item Component
const SidebarItem = ({ item, activeItem, setActiveItem }) => {
  const IconComponent = item.icon;
  const isActive = activeItem.name === item.name;

  return (
    <button
      onClick={() => setActiveItem(item)}
      className={`w-full flex items-center p-3 rounded-xl transition duration-200 ease-in-out text-left group
        ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50' : 'text-gray-700 hover:bg-gray-100'}`}
    >
      <IconComponent className={`w-5 h-5 mr-3 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-blue-600'}`} />
      <span className="text-sm font-medium">{item.name}</span>
    </button>
  );
};

// Main App Component
const App = () => {
  const sidebarItems = [
    { name: "List of visitors visiting", icon: Users, content: "View all expected and currently checked-in visitors scheduled to meet with you today." },
    { name: "Confirmation mail of visit", icon: MailCheck, content: "Access and resend pre-visit confirmation emails to registered visitors with meeting details." },
    { name: "Meeting status updation", icon: Clock, content: "Update the status of your current meetings (e.g., started, delayed, completed) for Security Guard (SG) awareness." },
    { name: "List of pending visitors approval", icon: ClipboardList, content: "Review and approve/reject visitors who require your authorization for entry." },
    { name: "Initiating visitor list", icon: Send, content: "Start the process for a new set of visitors by submitting their details to the system." },
  ];

  const [activeItem, setActiveItem] = useState(sidebarItems[0]);
  const [search, setSearch] = useState('');
  const [visitors] = useState([
    { name: 'Omar Hassan', purpose: 'Project Review', time: '10:00 AM', status: 'CHECKED IN' },
    { name: 'Sarah Lee', purpose: 'Supplier Negotiation', time: '02:30 PM', status: 'SCHEDULED' },
  ]);

  const exportCsv = () => {
    const headers = ['Name', 'Purpose', 'Time', 'Status'];
    const rows = visitors.map(v => [v.name, v.purpose, v.time, v.status]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'he-visitors.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const state = { search, setSearch, visitors, exportCsv };

  return (
    <div className="min-h-screen bg-gray-100 font-sans flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-72 bg-white p-4 md:p-6 flex-shrink-0">
        <div className="text-2xl font-black text-gray-900 mb-8 border-b-4 border-purple-500 pb-3">
          Dashboard for Host Employee
        </div>
        <nav className="space-y-2">
          {sidebarItems.map((item, index) => (
            <SidebarItem key={index} item={item} activeItem={activeItem} setActiveItem={setActiveItem} />
          ))}
        </nav>
        <div className="mt-8 pt-4 border-t text-sm text-gray-400">
          Visitor Management Control
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-4 md:p-8">
        <MainContent activeItem={activeItem} state={state} />
      </div>
    </div>
  );
};

export default App;