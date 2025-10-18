import React, { useMemo, useState } from 'react';
import { Users, CheckCircle, User, FileText, ToggleLeft, BarChart, Search, Download } from 'lucide-react';

// Component for List of Host Employee
const SM_HES = [
  { id: 'HE123', name: 'Jane Smith', department: 'HR', active: true },
  { id: 'HE456', name: 'Michael Brown', department: 'IT', active: false },
  { id: 'HE789', name: 'Priya Verma', department: 'Finance', active: true },
];

const HostEmployeeList = ({ search, setSearch, data, toggleActive, exportCsv }) => {
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return data;
    return data.filter(h => h.name.toLowerCase().includes(q) || h.id.toLowerCase().includes(q) || h.department.toLowerCase().includes(q));
  }, [search, data]);

  return (
    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-96 overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-700">Host Employees</h3>
        <button onClick={exportCsv} className="text-xs flex items-center gap-2 px-3 py-1 rounded-lg border hover:bg-gray-50">
          <Download className="w-4 h-4"/> Export CSV
        </button>
      </div>
      <div className="mb-4 relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, ID or department"
          className="w-full pl-9 p-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="space-y-4">
        {filtered.map((he, idx) => (
          <div key={he.id} className={`flex justify-between items-center p-4 bg-white rounded-lg shadow-md border-l-4 ${he.active ? 'border-blue-500' : 'border-yellow-500'}`}>
            <div>
              <p className="font-bold text-gray-900">{idx + 1}. {he.name}</p>
              <p className="text-sm text-gray-500">Department: {he.department} | ID: {he.id}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${he.active ? 'text-blue-700 bg-blue-100' : 'text-yellow-700 bg-yellow-100'}`}>{he.active ? 'ACTIVE' : 'INACTIVE'}</span>
              <button onClick={() => toggleActive(he.id)} className="text-xs px-3 py-1 border rounded-lg hover:bg-gray-50">Toggle</button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-sm text-gray-500">No results</div>}
      </div>
    </div>
  );
};

// Component for Approval Button for Information
const ApprovalButton = ({ activeItem }) => (
  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-96 overflow-y-auto">
    <h3 className="text-xl font-semibold text-gray-700 mb-4">Approve Visitor Information</h3>
    <div className="space-y-4">
      <div className="flex justify-between items-center p-4 bg-white rounded-lg shadow-md border-l-4 border-blue-500">
        <div>
          <p className="font-bold text-gray-900">Omar Hassan</p>
          <p className="text-sm text-gray-500">Purpose: Project Review | Time: 10:00 AM</p>
        </div>
        <div>
          <button onClick={() => alert('Information approved.')} className="text-xs font-bold text-green-700 px-3 py-1 bg-green-100 rounded-full mr-2">Approve</button>
          <button onClick={() => alert('Information rejected.')} className="text-xs font-bold text-red-700 px-3 py-1 bg-red-100 rounded-full">Reject</button>
        </div>
      </div>
    </div>
  </div>
);

// Component for Number of Visitors for Day
const VisitorCount = ({ counts, openBreakdown, refreshCounts }) => (
  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-96 overflow-y-auto">
    <h3 className="text-xl font-semibold text-gray-700 mb-4">Number of Visitors Today</h3>
    <div className="space-y-4">
      <p className="text-3xl font-bold text-gray-800">{counts.total} Visitors</p>
      <p className="text-gray-500">Approved: {counts.approved} • Pending: {counts.pending} • Rejected: {counts.rejected}</p>
      <div className="grid grid-cols-2 gap-2">
        <button onClick={refreshCounts} className="w-full bg-blue-500 text-white p-3 rounded-xl hover:bg-blue-700 transition">Refresh</button>
        <button onClick={openBreakdown} className="w-full bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition">View Detailed Breakdown</button>
      </div>
    </div>
  </div>
);

// Component for Pending POPs
const PendingPOPs = ({ activeItem }) => (
  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-96 overflow-y-auto">
    <h3 className="text-xl font-semibold text-gray-700 mb-4">Pending Proof of Permissions</h3>
    <div className="space-y-4">
      <div className="flex justify-between items-center p-4 bg-white rounded-lg shadow-md border-l-4 border-yellow-500">
        <div>
          <p className="font-bold text-gray-900">Sarah Lee</p>
          <p className="text-sm text-gray-500">Purpose: Supplier Negotiation | POP ID: 789</p>
        </div>
        <button className="text-xs font-bold text-blue-700 px-3 py-1 bg-blue-100 rounded-full">Review POP</button>
      </div>
    </div>
  </div>
);

// Component for Visitor Status of the Day (On/Off)
const VisitorStatus = ({ activeItem }) => (
  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-96 overflow-y-auto">
    <h3 className="text-xl font-semibold text-gray-700 mb-4">Visitor Status Control</h3>
    <div className="space-y-4">
      <p className="text-gray-500">Toggle visitor entry status for the day.</p>
      <div className="flex items-center">
        <input type="checkbox" id="visitor-status" className="mr-2" />
        <label htmlFor="visitor-status" className="text-gray-700">Visitor Entry: <span className="font-bold">ON</span></label>
      </div>
      <button onClick={() => alert('Visitor entry status updated.')} className="mt-6 w-full bg-teal-500 text-white p-3 rounded-xl hover:bg-teal-700 transition">
        Update Status
      </button>
    </div>
  </div>
);

// Component for Reports
const Reports = ({ activeItem }) => (
  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-96 overflow-y-auto">
    <h3 className="text-xl font-semibold text-gray-700 mb-4">Visitor Reports</h3>
    <div className="space-y-4">
      <p className="text-gray-500">Generate and view reports for visitor activity.</p>
      <select className="w-full p-3 border rounded-lg">
        <option value="daily">Daily Report</option>
        <option value="weekly">Weekly Report</option>
        <option value="monthly">Monthly Report</option>
      </select>
      <button className="mt-6 w-full bg-teal-500 text-white p-3 rounded-xl hover:bg-teal-700 transition">
        Generate Report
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
          Security Manager View
        </span>
      </div>
      <div className="flex-grow space-y-6">
        <div className="p-4 bg-blue-50 border-l-4 border-blue-400 rounded-lg">
          <p className="text-blue-800 text-base italic">{activeItem.content}</p>
        </div>
        {activeItem.name === "List of Host Employee" && (
          <HostEmployeeList
            search={state.search}
            setSearch={state.setSearch}
            data={state.hostEmployees}
            toggleActive={state.toggleActive}
            exportCsv={state.exportCsv}
          />
        )}
        {activeItem.name === "Approval Button for Information" && <ApprovalButton activeItem={activeItem} />}
        {activeItem.name === "No of Visitor for Day" && (
          <VisitorCount counts={state.counts} openBreakdown={state.openBreakdown} refreshCounts={state.refreshCounts} />
        )}
        {activeItem.name === "Pending POPs" && <PendingPOPs activeItem={activeItem} />}
        {activeItem.name === "Visitor Status of the Day (On/Off)" && <VisitorStatus activeItem={activeItem} />}
        {activeItem.name === "Reports" && <Reports activeItem={activeItem} />}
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
    { name: "List of Host Employee", icon: User, content: "View all registered host employees." },
    { name: "Approval Button for Information", icon: CheckCircle, content: "Approve or reject visitor information submitted for entry." },
    { name: "No of Visitor for Day", icon: Users, content: "View the total number of visitors scheduled for today." },
    { name: "Pending POPs", icon: FileText, content: "Review pending Proof of Permissions for visitors." },
    { name: "Visitor Status of the Day (On/Off)", icon: ToggleLeft, content: "Toggle visitor entry status for the day." },
    { name: "Reports", icon: BarChart, content: "Generate and view reports for visitor activities." },
  ];

  const [activeItem, setActiveItem] = useState(sidebarItems[0]);
  const [search, setSearch] = useState('');
  const [hostEmployees, setHostEmployees] = useState(SM_HES);
  const [counts, setCounts] = useState({ total: 25, approved: 15, pending: 8, rejected: 2 });
  const [showBreakdown, setShowBreakdown] = useState(false);

  const toggleActive = (id) => {
    setHostEmployees(prev => prev.map(h => h.id === id ? { ...h, active: !h.active } : h));
  };

  const exportCsv = () => {
    const headers = ['ID', 'Name', 'Department', 'Active'];
    const rows = hostEmployees.map(h => [h.id, h.name, h.department, h.active ? 'Yes' : 'No']);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sm-host-employees.csv';
    a.click();
    URL.revokeObjectURL(url);
  };
  const refreshCounts = () => setCounts(c => ({ ...c }));
  const openBreakdown = () => setShowBreakdown(true);
  const closeBreakdown = () => setShowBreakdown(false);

  const state = { search, setSearch, hostEmployees, toggleActive, exportCsv, counts, refreshCounts, openBreakdown };

  return (
    <div className="min-h-screen bg-gray-100 font-sans flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-72 bg-white p-4 md:p-6 flex-shrink-0">
        <div className="text-2xl font-black text-gray-900 mb-8 border-b-4 border-blue-500 pb-3">
          Dashboard for Security Manager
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
      {showBreakdown && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-800">Visitor Breakdown</h3>
              <button onClick={closeBreakdown} className="px-3 py-1 rounded-lg border hover:bg-gray-50">Close</button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 border rounded-xl">
                <div className="text-sm text-gray-500">Approved</div>
                <div className="text-2xl font-bold text-gray-800">{counts.approved}</div>
              </div>
              <div className="p-4 bg-yellow-50 border rounded-xl">
                <div className="text-sm text-gray-500">Pending</div>
                <div className="text-2xl font-bold text-gray-800">{counts.pending}</div>
              </div>
              <div className="p-4 bg-red-50 border rounded-xl">
                <div className="text-sm text-gray-500">Rejected</div>
                <div className="text-2xl font-bold text-gray-800">{counts.rejected}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;