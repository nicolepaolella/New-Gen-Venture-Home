
import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

const expenseTypes = ["Gas/Fuel", "Tolls", "Electric Vehicle Charging", "Miscellaneous Expenses", "Team Outings/Meals"];

const statuses = [
  "Expense Report Submitted, Awaiting Manager Review",
  "Needs More Info",
  "Manager Approved, Awaiting Payroll Review",
  "Payroll Approved, Awaiting Reimbursement",
  "Reimbursed",
  "Rejected",
  "Unreported",
  "Reported",
  "Rejected Receipt"
];

const statusStyles = {
  "Expense Report Submitted, Awaiting Manager Review": "bg-sky-500/15 text-sky-200 border-sky-400/30",
  "Needs More Info": "bg-amber-500/15 text-amber-200 border-amber-400/30",
  "Manager Approved, Awaiting Payroll Review": "bg-emerald-500/15 text-emerald-200 border-emerald-400/30",
  "Payroll Approved, Awaiting Reimbursement": "bg-violet-500/15 text-violet-200 border-violet-400/30",
  "Reimbursed": "bg-fuchsia-500/15 text-fuchsia-200 border-fuchsia-400/30",
  "Rejected": "bg-rose-500/15 text-rose-200 border-rose-400/30",
  "Rejected Receipt": "bg-rose-500/15 text-rose-200 border-rose-400/30",
  "Unreported": "bg-cyan-500/15 text-cyan-200 border-cyan-400/30",
  "Reported": "bg-emerald-500/15 text-emerald-200 border-emerald-400/30",
};

const initialUsers = [
  { id: "USR-1001", name: "Alex Rivera", role: "Manager", manager: "Samantha Lee", team: "New Haven Sales Team", email: "alex@venturehome.com", status: "Active" },
  { id: "USR-1002", name: "Mia Collins", role: "Employee", manager: "Alex Rivera", team: "Hartford Sales Team", email: "mia@venturehome.com", status: "Invited" },
  { id: "USR-1003", name: "Jordan Matthews", role: "Employee", manager: "Alex Rivera", team: "Bridgeport Sales Team", email: "jordan@venturehome.com", status: "Active" },
];

const managerTeamMap = {
  "Alex Rivera": "Hartford Sales Team",
  "Samantha Lee": "New Haven Sales Team",
  "Payroll/Admin": "Payroll/Admin",
};

const currentUserProfile = {
  name: "Alex Rivera",
  role: "Manager",
  manager: "Samantha Lee",
  team: "New Haven Sales Team",
  email: "alex@venturehome.com",
};

const exportFields = [
  "Report ID", "Employee", "Manager", "Team / Location", "Report Name", "Created Date",
  "Receipt Date Range", "Submitted Date/Time", "Categories", "Receipt Count",
  "Report Total", "Reimbursable Amount", "Status", "Manager Decision",
  "Payroll Decision", "Reimbursement Date", "Receipt Links"
];

const initialReceipts = [
  { id: "RCT-9001", employee: "Alex Rivera", uploadDate: "2026-05-13", expenseDate: "2026-05-12", vendor: "Shell Gas", location: "New Haven, CT", category: "Gas/Fuel", amount: 86.42, paymentMethod: "Personal Card", fileName: "shell_receipt.jpg", status: "Unreported", note: "Auto-scanned gas receipt" },
  { id: "RCT-9002", employee: "Mia Collins", uploadDate: "2026-05-13", expenseDate: "2026-05-11", vendor: "ChargePoint", location: "Hartford, CT", category: "Electric Vehicle Charging", amount: 42.18, paymentMethod: "Personal Card", fileName: "chargepoint.pdf", status: "Unreported", note: "Digital confirmation detected" },
  { id: "RCT-9003", employee: "Jordan Matthews", uploadDate: "2026-05-10", expenseDate: "2026-05-08", vendor: "E-ZPass", location: "CT Turnpike", category: "Tolls", amount: 28.75, paymentMethod: "Personal Card", fileName: "ezpass_statement.pdf", status: "Unreported", note: "Toll breakdown attached" },
  { id: "RCT-9004", employee: "Sophia Bennett", uploadDate: "2026-05-06", expenseDate: "2026-05-05", vendor: "Barcelona Wine Bar", location: "Stamford, CT", category: "Team Outings/Meals", amount: 312.9, paymentMethod: "Personal Card", fileName: "meal_receipt.jpg", status: "Reported", note: "Already included on EXP-2026-1045" },
];

const initialReports = [
  { id: "EXP-2026-1048", employee: "Alex Rivera", manager: "Samantha Lee", location: "New Haven Sales Team", reportName: "May Mileage + Field Expenses", createdDate: "2026-05-13", dateRange: "May 8 - May 12, 2026", receiptIds: ["RCT-9001", "RCT-9003"], categories: "Gas/Fuel, Tolls", amount: 115.17, reimbursable: 115.17, status: "Expense Report Submitted, Awaiting Manager Review", risk: "Receipt rules verified", submitted: "May 13, 2026 9:12 AM", managerDecision: "Waiting", payrollDecision: "Not ready" },
  { id: "EXP-2026-1047", employee: "Mia Collins", manager: "Alex Rivera", location: "Hartford Sales Team", reportName: "EV Charging Reimbursement", createdDate: "2026-05-11", dateRange: "May 10, 2026", receiptIds: ["RCT-9002"], categories: "Electric Vehicle Charging", amount: 42.18, reimbursable: 42.18, status: "Needs More Info", risk: "Needs digital confirmation", submitted: "May 11, 2026 4:21 PM", managerDecision: "More info requested", payrollDecision: "Not ready" },
  { id: "EXP-2026-1046", employee: "Jordan Matthews", manager: "Alex Rivera", location: "Bridgeport Sales Team", reportName: "Client Travel + Fuel", createdDate: "2026-05-09", dateRange: "May 6 - May 8, 2026", receiptIds: ["RCT-9001", "RCT-9003"], categories: "Gas/Fuel, Tolls", amount: 164.82, reimbursable: 164.82, status: "Manager Approved, Awaiting Payroll Review", risk: "No duplicate expenses detected", submitted: "May 9, 2026 2:14 PM", managerDecision: "Approved May 10", payrollDecision: "Waiting for payroll review" },
  { id: "EXP-2026-1045", employee: "Sophia Bennett", manager: "Alex Rivera", location: "New Haven Sales Team", reportName: "Regional Team Meeting", createdDate: "2026-05-08", dateRange: "May 7, 2026", receiptIds: ["RCT-9004"], categories: "Team Outings/Meals", amount: 287.44, reimbursable: 287.44, status: "Payroll Approved, Awaiting Reimbursement", risk: "No flags", submitted: "May 8, 2026 11:02 AM", managerDecision: "Approved May 8", payrollDecision: "Approved May 11 · Awaiting reimbursement" },
  { id: "EXP-2026-1044", employee: "Mia Collins", manager: "Alex Rivera", location: "Hartford Sales Team", reportName: "Team Meal", createdDate: "2026-05-06", dateRange: "May 5, 2026", receiptIds: ["RCT-9004"], categories: "Team Outings/Meals", amount: 312.9, reimbursable: 0, status: "Reimbursed", risk: "No flags", submitted: "May 6, 2026 11:44 AM", managerDecision: "Approved May 7", payrollDecision: "Paid May 10" },
];

function cn(...classes) { return classes.filter(Boolean).join(" "); }
function money(value) { return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(value) || 0); }
function iconFor(category) {
  if (category === "Gas/Fuel") return "⛽";
  if (category === "Tolls") return "🛣️";
  if (category === "Electric Vehicle Charging") return "⚡";
  if (category === "Team Outings/Meals") return "🍽️";
  return "💳";
}
function receiptDateRange(receipts) {
  if (!receipts.length) return "No receipts selected";
  const dates = receipts.map((r) => r.expenseDate).sort();
  return dates[0] === dates[dates.length - 1] ? dates[0] : `${dates[0]} - ${dates[dates.length - 1]}`;
}

function Card({ children, className = "" }) {
  return <div className={cn("rounded-2xl border border-cyan-300/15 bg-slate-950/60 shadow-2xl backdrop-blur-xl", className)}>{children}</div>;
}
function Pill({ children, status }) {
  return <span className={cn("inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-medium", statusStyles[status] || statusStyles.Unreported)}>{children}</span>;
}
function Metric({ title, value, sub, icon, tone = "cyan" }) {
  const toneClass = tone === "violet" ? "from-violet-500/25 to-fuchsia-500/5 text-violet-200" : tone === "emerald" ? "from-emerald-500/20 to-cyan-500/5 text-emerald-200" : tone === "amber" ? "from-amber-500/20 to-orange-500/5 text-amber-200" : "from-cyan-500/20 to-blue-500/5 text-cyan-200";
  return (
    <Card className={cn("relative overflow-hidden bg-gradient-to-br p-5", toneClass)}>
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-current opacity-10 blur-2xl" />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</p>
          <p className="mt-2 text-2xl font-black text-white">{value}</p>
          <p className="mt-2 text-sm text-slate-400">{sub}</p>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-current/10 text-xl">{icon}</div>
      </div>
    </Card>
  );
}
function Field({ label, value, onChange, disabled = false, type = "text" }) {
  return (
    <label className="text-sm">
      <span className="mb-2 block text-slate-300">{label}</span>
      <input type={type} className={cn("field", disabled && "opacity-70")} disabled={disabled} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function Sidebar({ active, setActive, perspective }) {
  const employeeItems = ["Dashboard", "Receipt Library", "Create Expense Report", "Reports / Export", "Audit Trail", "Rules & Settings"];
  const managerItems = ["Dashboard", "Receipt Library", "Create Expense Report", "Approvals", "Reports / Export", "Audit Trail", "Rules & Settings"];
  const adminItems = ["Dashboard", "Payroll Review", "All Expense Reports", "Reports / Export", "Invite Users", "Users & Settings", "Developer Setup", "Audit Trail", "Rules & Settings"];
  const icons = { Dashboard: "▦", "Receipt Library": "📥", "Create Expense Report": "🧾", Approvals: "✅", "Reports / Export": "📊", "Audit Trail": "🕘", "Rules & Settings": "⚙️", "Payroll Review": "🛡️", "All Expense Reports": "📄", "Invite Users": "✉️", "Users & Settings": "👥", "Developer Setup": "🧩" };
  const items = perspective === "admin" ? adminItems : perspective === "manager" ? managerItems : employeeItems;
  return (
    <aside className="hidden min-h-screen w-72 shrink-0 border-r border-cyan-300/10 bg-slate-950/80 p-5 lg:block">
      <div className="mb-9 flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 text-2xl font-black text-white shadow-lg">V</div>
        <div><p className="text-lg font-black tracking-widest text-white">VENTURE</p><p className="-mt-1 text-lg font-black tracking-widest text-white">HOME</p></div>
      </div>
      <nav className="space-y-2">
        {items.map((label) => (
          <button key={label} onClick={() => setActive(label)} className={cn("flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition", active === label ? "border border-cyan-300/30 bg-gradient-to-r from-blue-600/50 to-cyan-500/20 text-white shadow-lg" : "text-slate-400 hover:bg-white/5 hover:text-white")}>
            <span className="flex items-center gap-3"><span>{icons[label]}</span>{label}</span><span>›</span>
          </button>
        ))}
      </nav>
      <Card className="mt-12 p-4"><p className="font-semibold text-white">🔐 Role-based access</p><p className="text-xs text-slate-400">Employee · Manager · Payroll/Admin</p></Card>
    </aside>
  );
}

function Topbar({ active, perspective, setPerspective, setActive }) {
  function switchRole(role) { setPerspective(role); setActive("Dashboard"); }
  return (
    <header className="sticky top-0 z-20 border-b border-cyan-300/10 bg-slate-950/75 px-4 py-4 backdrop-blur-xl md:px-8">
      <div className="flex items-center justify-between gap-4">
        <div><p className="text-xs uppercase tracking-widest text-cyan-300">Venture Home Expense OS</p><h1 className="text-2xl font-black text-white md:text-3xl">{perspective === "admin" && active === "Dashboard" ? "Admin Dashboard" : perspective === "manager" && active === "Dashboard" ? "Manager Dashboard" : active}</h1></div>
        <div className="hidden flex-1 items-center justify-end gap-4 md:flex">
          <div className="flex items-center rounded-2xl border border-cyan-300/15 bg-white/5 p-1">
            {["employee", "manager", "admin"].map((role) => (
              <button key={role} onClick={() => switchRole(role)} className={cn("rounded-xl px-4 py-2 text-sm font-bold capitalize transition", perspective === role ? (role === "employee" ? "bg-cyan-400" : role === "manager" ? "bg-violet-400" : "bg-emerald-300") + " text-slate-950" : "text-slate-300 hover:text-white")}>{role} View</button>
            ))}
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-cyan-300/15 bg-white/5 px-3 py-2"><div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-orange-200 to-sky-400 font-bold text-slate-950">A</div><div className="text-sm"><p className="font-semibold text-white">Alex Rivera</p><p className="text-xs text-emerald-300 capitalize">{perspective} View</p></div></div>
        </div>
      </div>
    </header>
  );
}

function QuickActions({ actions, setActive }) {
  return (
    <Card className="p-5">
      <div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-bold text-white">Quick Actions</h2><span className="text-cyan-300">✦</span></div>
      {actions.map((a) => (
        <button key={a.title} onClick={() => setActive(a.go)} className="mb-3 flex w-full items-center justify-between rounded-2xl border border-cyan-300/10 bg-white/[0.04] p-4 text-left hover:border-cyan-300/35">
          <span><p className="font-semibold text-white">{a.icon} {a.title}</p><p className="text-sm text-slate-400">{a.sub}</p></span><span>›</span>
        </button>
      ))}
    </Card>
  );
}

function Dashboard({ reports, receipts, setActive }) {
  const pending = reports.filter((r) => ["Expense Report Submitted, Awaiting Manager Review", "Manager Approved, Awaiting Payroll Review", "Needs More Info"].includes(r.status)).length;
  const reimbursed = reports.filter((r) => r.status === "Reimbursed").reduce((a, r) => a + r.reimbursable, 0);
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Metric title="Unreported Receipts" value={receipts.filter((r) => r.status === "Unreported").length} sub="Waiting in receipt library" icon="📥" />
        <Metric title="Reports This Month" value={money(reports.reduce((a, r) => a + r.amount, 0))} sub={`${reports.length} active reports`} icon="$" />
        <Metric title="Pending Reviews" value={pending} sub="Awaiting manager/payroll" icon="⏱" tone="violet" />
        <Metric title="Reimbursed" value={money(reimbursed)} sub="Completed payments" icon="✓" tone="emerald" />
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-5 text-lg font-bold text-white">Receipt-to-Report Workflow</h2>
          <div className="grid gap-3 md:grid-cols-4">
            {[["1","Upload anytime","Receipt goes into library"],["2","Auto-scan","Vendor/date/amount/category"],["3","Create report","Select unreported receipts"],["4","Submit","Manager then payroll approval"]].map((s) => (
              <div key={s[0]} className="rounded-2xl border border-cyan-300/15 bg-white/[0.03] p-4"><div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-cyan-400 font-black text-slate-950">{s[0]}</div><p className="font-semibold text-white">{s[1]}</p><p className="text-xs text-slate-400">{s[2]}</p></div>
            ))}
          </div>
        </Card>
        <QuickActions setActive={setActive} actions={[{title:"Upload / Autoscan Receipt", sub:"Save receipt to your library", icon:"📥", go:"Receipt Library"}, {title:"Create Expense Report", sub:"Select receipts and submit", icon:"+", go:"Create Expense Report"}, {title:"Download My Reports", sub:"Export my history", icon:"⬇", go:"Reports / Export"}]} />
      </div>
    </div>
  );
}

function ManagerDashboard({ reports, receipts, setActive }) {
  const teamReports = reports.filter((r) => r.manager === "Alex Rivera" || ["Expense Report Submitted, Awaiting Manager Review", "Needs More Info"].includes(r.status));
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Metric title="Team Reports Pending" value={teamReports.filter((r) => ["Expense Report Submitted, Awaiting Manager Review", "Needs More Info"].includes(r.status)).length} sub="Awaiting manager action" icon="✅" tone="violet" />
        <Metric title="Team Expense Total" value={money(teamReports.reduce((a,r)=>a+r.amount,0))} sub="Reports visible to manager" icon="$" />
        <Metric title="Approved / Reimbursed" value={teamReports.filter((r)=>["Manager Approved, Awaiting Payroll Review","Reimbursed"].includes(r.status)).length} sub="Completed manager reviews" icon="✓" tone="emerald" />
        <Metric title="My Receipts" value={receipts.filter((r)=>r.employee==="Alex Rivera" && r.status==="Unreported").length} sub="Manager's own library" icon="📥" />
      </div>
      <QuickActions setActive={setActive} actions={[{title:"Approve Team Reports", sub:"Review submitted reports", icon:"✅", go:"Approvals"}, {title:"Submit My Own Report", sub:"Managers submit expenses too", icon:"+", go:"Create Expense Report"}, {title:"Export Team Reports", sub:"Download team activity", icon:"⬇", go:"Reports / Export"}]} />
    </div>
  );
}

function AdminDashboard({ reports, setActive }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Metric title="Awaiting Payroll Approval" value={reports.filter((r)=>r.status==="Manager Approved, Awaiting Payroll Review").length} sub="Ready for admin review" icon="🛡️" tone="emerald" />
        <Metric title="Awaiting Reimbursement" value={reports.filter((r)=>r.status==="Payroll Approved, Awaiting Reimbursement").length} sub="Approved, not reimbursed" icon="💵" tone="violet" />
        <Metric title="Reimbursed" value={reports.filter((r)=>r.status==="Reimbursed").length} sub="Completed reimbursements" icon="✓" />
        <Metric title="Total Reports" value={reports.length} sub="Company-wide" icon="📄" tone="amber" />
      </div>
      <QuickActions setActive={setActive} actions={[{title:"Payroll Review Queue", sub:"Final review and reimbursements", icon:"🛡️", go:"Payroll Review"}, {title:"All Expense Reports", sub:"Search and override statuses", icon:"📄", go:"All Expense Reports"}, {title:"Invite Users", sub:"Create accounts and assign teams", icon:"✉️", go:"Invite Users"}, {title:"Developer Setup", sub:"Technical build blueprint", icon:"🧩", go:"Developer Setup"}]} />
    </div>
  );
}

function ReceiptLibrary({ receipts, addReceipt, updateReceipt }) {
  function autoscan() {
    const samples = [
      { vendor: "Mobil", category: "Gas/Fuel", amount: 64.27, location: "Wallingford, CT", fileName: "mobil_receipt.jpg" },
      { vendor: "Tesla Supercharger", category: "Electric Vehicle Charging", amount: 38.44, location: "Milford, CT", fileName: "tesla_charge.png" },
      { vendor: "E-ZPass", category: "Tolls", amount: 19.6, location: "I-95 CT", fileName: "ezpass_tolls.pdf" },
    ];
    const s = samples[Math.floor(Math.random()*samples.length)];
    addReceipt({ id: "RCT-" + Math.floor(Math.random()*9000+1000), employee: "Alex Rivera", uploadDate: "2026-05-13", expenseDate: "2026-05-13", vendor: s.vendor, location: s.location, category: s.category, amount: s.amount, paymentMethod: "Personal Card", fileName: s.fileName, status: "Unreported", note: "New receipt auto-scanned." });
  }
  const unreported = receipts.filter((r)=>r.status==="Unreported" || r.status==="Rejected Receipt");
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <Metric title="Unreported / Rejected Receipts" value={unreported.length} sub="Available for next report" icon="📥" />
        <Metric title="Available Total" value={money(unreported.reduce((a,r)=>a+r.amount,0))} sub="Not submitted yet" icon="$" tone="violet" />
      </div>
      <Card className="p-6"><div className="flex justify-between gap-4"><div><h2 className="text-xl font-black text-white">Receipt Library</h2><p className="text-sm text-slate-400">Upload receipts any time. Unreported/rejected receipts can be added to reports.</p></div><button onClick={autoscan} className="rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3 font-bold text-slate-950">Upload + Autoscan Receipt</button></div></Card>
      <Card className="overflow-hidden"><Table headers={["Receipt","Date","Vendor","Category","Location","Amount","Status","Action"]} rows={receipts.map((r)=>[
        <><p className="font-semibold text-white">{r.id}</p><p className="text-xs text-slate-500">{r.fileName}</p></>,
        r.expenseDate, r.vendor, <>{iconFor(r.category)} {r.category}</>, r.location, money(r.amount), <Pill status={r.status}>{r.status}</Pill>,
        <button onClick={()=>updateReceipt(r.id,{note:"Edited by employee after autoscan"})} className="rounded-xl border border-cyan-300/20 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-200">Edit Scan</button>
      ])}/></Card>
    </div>
  );
}

function CreateExpenseReport({ receipts, addReport, markReceiptsReported }) {
  const available = receipts.filter((r)=>["Unreported","Rejected Receipt"].includes(r.status));
  const [selected, setSelected] = useState(available.map((r)=>r.id));
  const [name, setName] = useState("May Field Expense Report");
  const selectedReceipts = available.filter((r)=>selected.includes(r.id));
  const total = selectedReceipts.reduce((a,r)=>a+r.amount,0);
  const reimb = selectedReceipts.filter((r)=>r.paymentMethod!=="Company Card").reduce((a,r)=>a+r.amount,0);
  const flags = useMemo(()=> {
    const list = [];
    const gasEv = selectedReceipts.filter((r)=>["Gas/Fuel","Electric Vehicle Charging"].includes(r.category)).reduce((a,r)=>a+r.amount,0);
    selectedReceipts.forEach((r)=> {
      if (r.category==="Gas/Fuel") list.push(`${r.id}: Receipt required for gas/fuel.`);
      if (r.category==="Electric Vehicle Charging") list.push(`${r.id}: Digital confirmation required for EV.`);
      if (r.category==="Tolls") list.push(`${r.id}: Toll breakdown required.`);
    });
    if (gasEv > 400) list.push("Monthly gas/EV combined limit warning: $400.");
    return list;
  }, [selectedReceipts]);
  function submit() {
    if (!selectedReceipts.length) return;
    const report = { id:"EXP-2026-"+Math.floor(Math.random()*9000+1000), employee:currentUserProfile.name, manager:currentUserProfile.manager, location:currentUserProfile.team, reportName:name, createdDate:"2026-05-13", dateRange:receiptDateRange(selectedReceipts), receiptIds:selectedReceipts.map(r=>r.id), categories:[...new Set(selectedReceipts.map(r=>r.category))].join(", "), amount:total, reimbursable:reimb, status:"Expense Report Submitted, Awaiting Manager Review", risk:flags[0] || "No flags", submitted:"Just now", managerDecision:"Waiting", payrollDecision:"Not ready" };
    addReport(report); markReceiptsReported(report.receiptIds); setSelected([]);
  }
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
      <Card className="p-6">
        <h2 className="mb-4 text-xl font-black text-white">Create Expense Report</h2>
        <div className="mb-6 grid gap-4 md:grid-cols-2">
          <Field label="Employee Name" value={currentUserProfile.name} disabled onChange={()=>{}} />
          <Field label="Report Name" value={name} onChange={setName} />
          <Field label="Approver / Manager" value={currentUserProfile.manager} disabled onChange={()=>{}} />
          <Field label="Sales Team" value={currentUserProfile.team} disabled onChange={()=>{}} />
        </div>
        <h3 className="mb-3 font-bold text-white">Select Unreported / Rejected Receipts</h3>
        <div className="space-y-3">
          {available.map((r)=>(
            <label key={r.id} className={cn("flex cursor-pointer items-center justify-between rounded-xl border p-4", selected.includes(r.id) ? "border-cyan-300/40 bg-cyan-500/10" : "border-white/5 bg-white/[0.03]")}>
              <span className="flex items-center gap-3"><input type="checkbox" checked={selected.includes(r.id)} onChange={()=>setSelected((cur)=>cur.includes(r.id)?cur.filter(x=>x!==r.id):cur.concat(r.id))}/><span>{iconFor(r.category)}</span><span><p className="font-semibold text-white">{r.vendor} · {money(r.amount)}</p><p className="text-xs text-slate-400">{r.expenseDate} · {r.fileName}</p></span></span><span className="text-xs text-cyan-300">{r.status}</span>
            </label>
          ))}
        </div>
      </Card>
      <Card className="p-5"><h3 className="mb-4 text-lg font-bold text-white">Report Summary</h3><div className="space-y-3">
        <Summary label="Selected Receipts" value={selectedReceipts.length}/>
        <Summary label="Auto Date Range" value={receiptDateRange(selectedReceipts)}/>
        <Summary label="Report Total" value={money(total)}/>
        <Summary label="Reimbursable Amount" value={money(reimb)}/>
        {flags.map((f)=><div key={f} className="rounded-xl border border-amber-300/20 bg-amber-500/10 p-3 text-sm text-amber-100">⚠ {f}</div>)}
        <button onClick={submit} className="mt-4 w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-4 text-lg font-black text-slate-950">Review Complete → Submit Expense Report</button>
      </div></Card>
    </div>
  );
}

function Summary({ label, value }) { return <div className="rounded-xl border border-cyan-300/15 bg-white/[0.03] p-4"><p className="text-xs text-slate-400">{label}</p><p className="text-xl font-black text-white">{value}</p></div>; }

function ReceiptModal({ receipt, onClose, onReject, onRestore, note, setNote }) {
  if (!receipt) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm">
      <div className="w-full max-w-4xl rounded-3xl border border-cyan-300/20 bg-slate-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-cyan-300/10 p-6"><div><h2 className="text-2xl font-black text-white">Receipt Preview</h2><p className="text-sm text-slate-400">{receipt.fileName}</p></div><button onClick={onClose} className="rounded-xl border border-rose-300/20 bg-rose-500/10 px-4 py-2 text-sm font-bold text-rose-100">✕ Close</button></div>
        <div className="grid gap-6 p-6 xl:grid-cols-[1fr_320px]">
          <div className="flex h-[500px] flex-col items-center justify-center rounded-2xl border border-dashed border-cyan-300/20 bg-white/[0.03] text-center">
            <div className="mb-6 text-7xl">🧾</div><p className="text-xl font-bold text-white">Sample Receipt Preview</p><p className="mt-3 text-sm text-slate-400">Uploaded receipt/PDF would display here.</p>
            <div className="mt-8 w-full max-w-sm rounded-2xl border border-cyan-300/15 bg-black/30 p-5 text-left"><p className="font-bold text-white">{receipt.vendor} <span className="float-right text-cyan-300">{money(receipt.amount)}</span></p><p className="mt-3 text-sm text-slate-300">Date: {receipt.expenseDate}<br/>Location: {receipt.location}<br/>Category: {receipt.category}</p></div>
          </div>
          <div className="space-y-4">
            <Card className="p-5"><h3 className="text-lg font-bold text-white">Auto-Scanned Data</h3><div className="mt-4 space-y-3 text-sm"><p>Vendor: <b>{receipt.vendor}</b></p><p>Date: <b>{receipt.expenseDate}</b></p><p>Amount: <b>{money(receipt.amount)}</b></p><p>Status: <Pill status={receipt.status}>{receipt.status}</Pill></p></div></Card>
            <Card className="p-5"><h3 className="text-lg font-bold text-white">Receipt Decision</h3><textarea className="field mt-4 min-h-28 text-sm" placeholder="Add rejection note" value={note} onChange={(e)=>setNote(e.target.value)} />
              {receipt.status==="Rejected Receipt" ? <button onClick={()=>onRestore(receipt)} className="mt-4 w-full rounded-xl border border-emerald-300/20 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-100">Restore Receipt</button> : <button onClick={()=>onReject(receipt)} className="mt-4 w-full rounded-xl border border-rose-300/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-100">Reject This Receipt</button>}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function Approvals({ reports, receipts, updateStatus, updateReceipt, updateReportReimbursable, mode = "manager" }) {
  const [tab, setTab] = useState("All");
  const [selectedId, setSelectedId] = useState(null);
  const [viewReceipt, setViewReceipt] = useState(null);
  const [notes, setNotes] = useState({});
  const [bulk, setBulk] = useState([]);
  const queue = reports.filter((r)=> {
    if (tab==="Awaiting Approval") return ["Expense Report Submitted, Awaiting Manager Review","Needs More Info","Manager Approved, Awaiting Payroll Review"].includes(r.status);
    if (tab==="Awaiting Reimbursement") return r.status==="Payroll Approved, Awaiting Reimbursement";
    if (tab==="Reimbursed") return r.status==="Reimbursed";
    return true;
  });
  const selected = queue.find((r)=>r.id===selectedId) || queue[0] || null;
  const related = selected ? receipts.filter((r)=>selected.receiptIds.includes(r.id)) : [];
  const rejectedTotal = related.filter((r)=>r.status==="Rejected Receipt").reduce((a,r)=>a+r.amount,0);
  const adjusted = related.filter((r)=>r.status!=="Rejected Receipt" && r.paymentMethod!=="Company Card").reduce((a,r)=>a+r.amount,0);
  function rejectReceipt(r) {
    const note = (notes[r.id] || "").trim();
    if (!note) { setNotes((n)=>({...n,[r.id]:"Please add a rejection note before rejecting."})); return; }
    updateReceipt(r.id,{status:"Rejected Receipt", note:`Rejected from ${selected.id}: ${note}`, rejectionNote:note});
    const newReimb = related.filter((x)=>x.id!==r.id && x.status!=="Rejected Receipt" && x.paymentMethod!=="Company Card").reduce((a,x)=>a+x.amount,0);
    updateReportReimbursable(selected.id,newReimb);
  }
  function restoreReceipt(r) { updateReceipt(r.id,{status:"Reported", note:"Included on submitted expense report", rejectionNote:""}); }
  const reimbursementQueue = queue.filter((r)=>r.status==="Payroll Approved, Awaiting Reimbursement");
  return (
    <div className="space-y-5">
      <Card className="overflow-hidden"><div className="border-b border-cyan-300/10 px-6 pt-5"><h2 className="text-2xl font-black text-white">Reports</h2><div className="mt-5 flex gap-6 border-b border-white/5 text-sm">{["All","Awaiting Approval","Awaiting Reimbursement","Reimbursed"].map((t)=><button key={t} onClick={()=>setTab(t)} className={cn("border-b-2 pb-3 font-medium", tab===t ? "border-cyan-300 text-white" : "border-transparent text-slate-400")}>{t}</button>)}</div></div></Card>
      {tab==="Awaiting Reimbursement" && <Card className="p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-bold text-white">Bulk Reimbursement Actions</h2><p className="text-sm text-slate-400">Select payroll-approved reports and mark reimbursed together.</p></div><div className="flex flex-wrap gap-3"><Pill status="Payroll Approved, Awaiting Reimbursement">{bulk.length} selected</Pill><button className="btn" onClick={()=>setBulk(reimbursementQueue.map(r=>r.id))}>Select All</button><button className="btn" onClick={()=>setBulk([])}>Clear</button><button className="rounded-xl border border-fuchsia-300/20 bg-fuchsia-500/15 px-4 py-2 text-sm font-bold text-fuchsia-100" onClick={()=>{bulk.forEach(id=>updateStatus(id,"Reimbursed")); setBulk([])}}>💵 Mark Selected Reimbursed</button></div></div></Card>}
      <div className="grid gap-5 xl:grid-cols-[420px_1fr]">
        <Card className="overflow-hidden"><div className="border-b border-cyan-300/10 p-5"><h2 className="text-lg font-bold text-white">{mode==="payroll" ? "Payroll Review Queue" : "Approval Queue"}</h2><p className="text-sm text-slate-400">Open a report before taking action.</p></div><div className="divide-y divide-white/5">{queue.length===0 && <div className="p-5 text-sm text-slate-400">No reports are currently in this queue.</div>}{queue.map((r)=><button key={r.id} onClick={()=>setSelectedId(r.id)} className={cn("w-full p-5 text-left hover:bg-white/[0.03]", selected?.id===r.id && "bg-cyan-500/10")}><div className="flex items-center justify-between gap-3"><span className="flex items-center gap-3">{tab==="Awaiting Reimbursement" && <input type="checkbox" checked={bulk.includes(r.id)} onClick={(e)=>e.stopPropagation()} onChange={()=>setBulk((b)=>b.includes(r.id)?b.filter(x=>x!==r.id):b.concat(r.id))}/>}<Pill status={r.status}>{r.status}</Pill></span><span className="text-xs text-slate-500">{r.id}</span></div><h3 className="mt-3 text-lg font-bold text-white">{r.reportName}</h3><p className="text-sm text-slate-400">{r.employee} · {money(r.amount)}</p></button>)}</div></Card>
        {selected ? <Card className="overflow-hidden"><div className="border-b border-cyan-300/10 p-6"><div className="flex justify-between gap-4"><div><Pill status={selected.status}>{selected.status}</Pill><h2 className="mt-3 text-2xl font-black text-white">{selected.reportName}</h2><p className="text-sm text-slate-400">{selected.employee} · {selected.location} · {selected.dateRange}</p></div><div className="text-right"><p className="text-xs text-slate-400">Adjusted Reimbursable</p><p className="text-3xl font-black text-white">{money(adjusted)}</p><p className="text-xs text-rose-300">Rejected: {money(rejectedTotal)}</p></div></div></div><div className="p-6"><h3 className="mb-4 text-lg font-bold text-white">Receipt Review</h3><div className="space-y-4">{related.map((r)=><div key={r.id} className="rounded-2xl border border-cyan-300/15 bg-white/[0.03] p-5"><div className="flex justify-between gap-4"><div><p className="font-bold text-white">{iconFor(r.category)} {r.vendor}</p><p className="text-xs text-slate-400">{r.id} · {r.fileName}</p><p className="mt-3 text-sm text-slate-300">{r.expenseDate} · {r.location} · {r.paymentMethod} · {money(r.amount)}</p>{r.status==="Rejected Receipt" && <p className="mt-3 rounded-xl border border-rose-300/20 bg-rose-500/10 p-3 text-sm text-rose-100">Rejected: {r.rejectionNote || r.note}</p>}</div><div className="flex flex-col items-end gap-3"><Pill status={r.status}>{r.status}</Pill><button onClick={()=>setViewReceipt(r)} className="rounded-xl border border-cyan-300/20 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200">View Receipt</button></div></div></div>)}</div><div className="mt-6 flex flex-wrap gap-3 border-t border-white/5 pt-6">{mode==="payroll" ? <><button onClick={()=>updateStatus(selected.id,"Payroll Approved, Awaiting Reimbursement")} className="btn good">Payroll Approve</button><button onClick={()=>updateStatus(selected.id,"Needs More Info")} className="btn warn">More Info</button><button onClick={()=>updateStatus(selected.id,"Rejected")} className="btn bad">Reject</button><button onClick={()=>updateStatus(selected.id,"Reimbursed")} className="rounded-xl border border-fuchsia-300/20 bg-fuchsia-500/15 px-4 py-3 text-sm font-bold text-fuchsia-100">💵 Mark Reimbursed</button></> : <><button onClick={()=>updateStatus(selected.id,"Manager Approved, Awaiting Payroll Review")} className="btn good">Approve Report</button><button onClick={()=>updateStatus(selected.id,"Needs More Info")} className="btn warn">Request More Info</button><button onClick={()=>updateStatus(selected.id,"Rejected")} className="btn bad">Reject Report</button></>}</div></div></Card> : <Card className="grid min-h-[500px] place-items-center"><p className="text-slate-400">No report selected.</p></Card>}
      </div>
      <ReceiptModal receipt={viewReceipt} onClose={()=>setViewReceipt(null)} note={viewReceipt ? notes[viewReceipt.id] || "" : ""} setNote={(v)=>viewReceipt && setNotes((n)=>({...n,[viewReceipt.id]:v}))} onReject={(r)=>{rejectReceipt(r); setViewReceipt(null)}} onRestore={(r)=>{restoreReceipt(r); setViewReceipt(null)}}/>
    </div>
  );
}

function Table({ headers, rows }) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[880px] text-left text-sm"><thead className="text-xs uppercase tracking-wider text-slate-500"><tr>{headers.map((h)=><th key={h} className="px-5 py-3">{h}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={i} className="border-t border-white/5 text-slate-300">{row.map((cell,j)=><td key={j} className="px-5 py-4">{cell}</td>)}</tr>)}</tbody></table></div>;
}

function AllExpenseReports({ reports, updateStatus }) {
  return <div className="space-y-5"><Card className="p-6"><h2 className="text-xl font-black text-white">All Expense Reports</h2><p className="text-sm text-slate-400">Admin view of every submission with status override.</p></Card><ReportTable reports={reports} updateStatus={updateStatus} admin /></div>;
}

function ReportTable({ reports, admin=false, updateStatus=()=>{} }) {
  return <Card className="overflow-hidden"><Table headers={["Report ID","Employee","Report","Date Range","Receipts","Categories","Amount","Status", admin ? "Admin Action" : "Risk"]} rows={reports.map((r)=>[r.id,r.employee,<><p className="font-semibold text-white">{r.reportName}</p><p className="text-xs text-slate-500">{r.location}</p></>,r.dateRange,r.receiptIds.length,r.categories,money(r.amount),<Pill status={r.status}>{r.status}</Pill>, admin ? <select className="field min-w-44" value={r.status} onChange={(e)=>updateStatus(r.id,e.target.value)}>{statuses.map((s)=><option key={s}>{s}</option>)}</select> : r.risk])}/></Card>;
}

function ReportsExport({ reports, perspective, receipts }) {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [fields, setFields] = useState(["Report ID","Employee","Manager","Team / Location","Report Name","Receipt Date Range","Report Total","Reimbursable Amount","Status"]);
  const filtered = reports.filter((r)=>!search || [r.employee,r.reportName,r.id].some((v)=>v.toLowerCase().includes(search.toLowerCase())));
  const selected = reports.find((r)=>r.id===selectedId);
  function val(r,f){ return {"Report ID":r.id,Employee:r.employee,Manager:r.manager,"Team / Location":r.location,"Report Name":r.reportName,"Created Date":r.createdDate,"Receipt Date Range":r.dateRange,"Submitted Date/Time":r.submitted,Categories:r.categories,"Receipt Count":r.receiptIds.length,"Report Total":r.amount,"Reimbursable Amount":r.reimbursable,Status:r.status,"Manager Decision":r.managerDecision,"Payroll Decision":r.payrollDecision,"Reimbursement Date":r.status==="Reimbursed"?"Reimbursed in payroll":"","Receipt Links":r.receiptIds.join(" | ")}[f] ?? ""; }
  const csv = "data:text/csv;charset=utf-8," + encodeURIComponent([fields.join(",")].concat(filtered.map((r)=>fields.map((f)=>val(r,f)).join(","))).join("\n"));
  if (perspective==="employee") return <Card className="p-8 text-center"><h2 className="text-2xl font-black text-white">Download My Expense Reports</h2><p className="mt-3 text-slate-400">Export a CSV containing only your own reports.</p><a href={csv} download="my-expense-reports.csv" className="mt-8 inline-flex rounded-2xl bg-gradient-to-r from-emerald-300 to-cyan-400 px-8 py-4 text-lg font-black text-slate-950">⬇ Download My Reports CSV</a></Card>;
  if (selected) {
    const recs = receipts.filter((r)=>selected.receiptIds.includes(r.id));
    return <div className="space-y-5"><button onClick={()=>setSelectedId(null)} className="btn">← Back to Reports Search</button><Card className="p-6"><div className="flex justify-between"><div><Pill status={selected.status}>{selected.status}</Pill><h2 className="mt-3 text-2xl font-black text-white">{selected.reportName}</h2><p className="text-sm text-slate-400">{selected.employee} · {selected.location} · {selected.dateRange}</p></div><div className="text-right"><p className="text-slate-400">Report Total</p><p className="text-3xl font-black text-white">{money(selected.amount)}</p></div></div></Card><Card className="p-5"><h3 className="mb-4 text-lg font-bold text-white">Expense Report Information</h3><div className="grid gap-4 md:grid-cols-2">{["employee","manager","location","createdDate","dateRange","submitted","categories"].map((k)=><div key={k}><p className="text-xs text-slate-500">{k}</p><p className="font-semibold text-white">{String(selected[k])}</p></div>)}</div></Card><Card className="p-5"><h3 className="mb-4 text-lg font-bold text-white">Receipts on this Report</h3><div className="space-y-3">{recs.map((r)=><div className="rounded-xl border border-cyan-300/15 bg-white/[0.03] p-4" key={r.id}><p className="font-bold text-white">{iconFor(r.category)} {r.vendor} · {money(r.amount)}</p><p className="text-xs text-slate-400">{r.id} · {r.fileName} · {r.expenseDate}</p></div>)}</div></Card></div>;
  }
  return <div className="space-y-5"><Card className="p-6"><h2 className="text-xl font-black text-white">Reports / Export</h2><p className="text-slate-400">Search by employee and click any report to open it.</p><div className="mt-5 grid gap-3 md:grid-cols-[1fr_auto]"><input className="field" placeholder="Search by employee, report name, or ID" value={search} onChange={(e)=>setSearch(e.target.value)}/><a href={csv} download="custom-expense-export.csv" className="rounded-2xl bg-gradient-to-r from-emerald-300 to-cyan-400 px-5 py-3 font-bold text-slate-950">⬇ Export Selected Fields CSV</a></div><div className="mt-5 grid gap-2 md:grid-cols-3 xl:grid-cols-4">{exportFields.map((f)=><label key={f} className="flex gap-2 rounded-xl border border-white/5 bg-white/[0.03] p-3 text-sm text-slate-200"><input type="checkbox" checked={fields.includes(f)} onChange={()=>setFields((cur)=>cur.includes(f)?cur.filter(x=>x!==f):cur.concat(f))}/>{f}</label>)}</div></Card><Card className="overflow-hidden"><Table headers={["Report ID","Employee","Report","Date Range","Receipts","Amount","Status"]} rows={filtered.map((r)=>[<button className="font-bold text-cyan-200 underline" onClick={()=>setSelectedId(r.id)}>{r.id}</button>,r.employee,r.reportName,r.dateRange,r.receiptIds.length,money(r.amount),<Pill status={r.status}>{r.status}</Pill>])}/></Card></div>;
}

function InviteUsers({ users, addUser }) {
  const [form,setForm] = useState({name:"", email:"", role:"Employee", manager:"Alex Rivera"});
  const team = managerTeamMap[form.manager] || "Team will be assigned from manager";
  function invite(){ if(!form.name||!form.email) return; addUser({id:"USR-"+Math.floor(Math.random()*9000+1000),...form,team,status:"Invited"}); setForm({name:"",email:"",role:"Employee",manager:"Alex Rivera"}); }
  return <div className="space-y-5"><Card className="p-6"><h2 className="text-xl font-black text-white">Invite Users</h2><p className="text-sm text-slate-400">Payroll/Admin creates accounts and sends invite links.</p></Card><Card className="p-6"><div className="grid gap-4 md:grid-cols-2"><Field label="Employee Name" value={form.name} onChange={(v)=>setForm({...form,name:v})}/><Field label="Email" value={form.email} onChange={(v)=>setForm({...form,email:v})}/><label><span className="mb-2 block text-slate-300">Role</span><select className="field" value={form.role} onChange={(e)=>setForm({...form,role:e.target.value})}><option>Employee</option><option>Manager</option><option>Payroll/Admin</option></select></label><label><span className="mb-2 block text-slate-300">Manager / Approver</span><select className="field" value={form.manager} onChange={(e)=>setForm({...form,manager:e.target.value})}>{Object.keys(managerTeamMap).map(m=><option key={m}>{m}</option>)}</select></label></div><div className="mt-5 rounded-xl border border-cyan-300/15 bg-white/[0.03] p-4"><p className="text-xs text-slate-400">Auto-assigned Team</p><p className="font-bold text-white">{team}</p></div><button onClick={invite} className="mt-6 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3 font-bold text-slate-950">Send Invite Link</button></Card><Card className="overflow-hidden"><Table headers={["Name","Email","Role","Manager","Team","Status"]} rows={users.map(u=>[u.name,u.email,u.role,u.manager,u.team,<Pill status={u.status==="Active"?"Reimbursed":"Unreported"}>{u.status}</Pill>])}/></Card></div>;
}

function UsersSettings() {
  return <div className="space-y-5"><Card className="p-6"><h2 className="text-xl font-black text-white">Users & Settings</h2><p className="text-sm text-slate-400">Admin setup for branding, users, teams, rules, and exports.</p></Card><div className="grid gap-5 xl:grid-cols-[420px_1fr]"><Card className="p-6"><h3 className="text-lg font-bold text-white">Company Logo</h3><label className="mt-5 grid cursor-pointer place-items-center rounded-2xl border border-dashed border-cyan-300/30 bg-cyan-500/5 p-8 text-center hover:bg-cyan-500/10"><span className="text-5xl">🏢</span><span className="mt-3 font-semibold text-white">Upload Logo</span><input type="file" className="hidden"/></label></Card><div className="grid gap-4 md:grid-cols-2">{["Manager → Team Mapping","Expense Categories","Approval Rules","CoAdvantage Quantum Export Setup"].map(x=><Card key={x} className="p-5"><h3 className="font-bold text-white">⚙️ {x}</h3><p className="mt-2 text-sm text-slate-400">Prototype admin configuration area.</p></Card>)}</div></div></div>;
}

function AuditTrail({ reports, receipts }) {
  const events = [];
  receipts.forEach((r,i)=>events.push({time:`${r.uploadDate} · ${["8:14 AM","9:36 AM","11:08 AM","2:42 PM"][i%4]}`,action:"Receipt Uploaded + Auto-scanned",item:`${r.id} · ${r.vendor}`,user:r.employee}));
  reports.forEach((r)=>{events.push({time:r.submitted,action:"Expense Report Created",item:`${r.id} · ${r.reportName}`,user:r.employee}); events.push({time:r.submitted,action:"Expense Report Submitted, Awaiting Manager Review",item:r.id,user:r.employee}); events.push({time:r.createdDate,action:r.status==="Rejected"?"Manager Rejected":"Manager Approved, Awaiting Payroll Review",item:r.id,user:r.manager});});
  return <Card className="overflow-hidden"><div className="p-6"><h2 className="text-xl font-black text-white">Audit Trail</h2><p className="text-sm text-slate-400">Timestamped activity history.</p></div><Table headers={["Timestamp","Action","Receipt / Report","User"]} rows={events.map(e=>[e.time,e.action,e.item,e.user])}/></Card>;
}

function DeveloperSetup() {
  const tables = ["users","teams","receipts","expense_reports","report_receipts","approvals","reimbursements","audit_logs","export_templates","notifications"];
  const checklist = ["Build responsive web app/PWA","Connect invite-link auth","Connect database/role permissions","Secure receipt/PDF storage forever","High-accuracy OCR provider","Real audit log entries","Custom CoAdvantage Quantum CSV exports","Email notifications","Duplicate + monthly limit warnings","End-to-end testing"];
  return <div className="space-y-5"><Card className="p-6"><h2 className="text-2xl font-black text-white">Developer Setup Blueprint</h2><p className="text-sm text-slate-400">Technical blueprint for turning this prototype into a real website/app.</p></Card><div className="grid gap-5 xl:grid-cols-3"><Metric title="Recommended Build" value="Next.js/React" sub="Web app + PWA first" icon="🌐"/><Metric title="Authentication" value="Invite Links" sub="Admin-created users" icon="🔐" tone="emerald"/><Metric title="Payroll Export" value="Custom CSV" sub="CoAdvantage Quantum" icon="📤" tone="violet"/></div><Card className="p-6"><h3 className="mb-4 text-lg font-bold text-white">Database Tables Needed</h3><div className="grid gap-3 md:grid-cols-2">{tables.map(t=><div key={t} className="rounded-xl border border-cyan-300/15 bg-white/[0.03] p-3 font-semibold text-white">{t}</div>)}</div></Card><Card className="p-6"><h3 className="mb-4 text-lg font-bold text-white">Launch Checklist</h3><div className="space-y-2">{checklist.map(c=><div key={c} className="rounded-xl border border-emerald-300/15 bg-emerald-500/5 p-3 text-sm text-slate-200">✓ {c}</div>)}</div></Card></div>;
}

function Rules() {
  const rules = ["Receipts can be uploaded anytime before report creation.","Unreported and Rejected receipts can be selected for reports.","Receipt required for gas/fuel.","Digital receipt required for EV charging.","Toll breakdown required for tolls.","All expense reports require manager approval.","$400 monthly combined warning for gas + EV.","Duplicate expense warning.","30-day late submission warning."];
  return <div className="grid gap-5 xl:grid-cols-2"><Card className="p-6"><h2 className="text-xl font-black text-white">Approval Rules</h2><div className="mt-5 space-y-3">{rules.map(r=><div key={r} className="rounded-xl border border-cyan-300/15 bg-white/[0.03] p-3 text-slate-200">✓ {r}</div>)}</div></Card><Card className="p-6"><h2 className="text-xl font-black text-white">Notification Settings</h2><div className="mt-5 space-y-3">{["Employee notified when manager approves.","Employee notified when payroll approves.","Manager notified when review needed.","Payroll alerted when reports ready."].map(n=><div key={n} className="rounded-xl border border-violet-300/15 bg-violet-500/5 p-3 text-slate-200">✉ {n}</div>)}</div></Card></div>;
}

function App() {
  const [active,setActive] = useState("Dashboard");
  const [perspective,setPerspective] = useState("employee");
  const [reports,setReports] = useState(initialReports);
  const [receipts,setReceipts] = useState(initialReceipts);
  const [users,setUsers] = useState(initialUsers);
  const addReport = (r)=>setReports(cur=>[r,...cur]);
  const updateStatus = (id,status)=>setReports(cur=>cur.map(r=>r.id===id?{...r,status}:r));
  const updateReportReimbursable = (id,reimbursable)=>setReports(cur=>cur.map(r=>r.id===id?{...r,reimbursable}:r));
  const addReceipt = (r)=>setReceipts(cur=>[r,...cur]);
  const updateReceipt = (id,updates)=>setReceipts(cur=>cur.map(r=>r.id===id?{...r,...updates}:r));
  const markReceiptsReported = (ids)=>setReceipts(cur=>cur.map(r=>ids.includes(r.id)?{...r,status:"Reported",note:"Included on submitted report"}:r));
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      <style>{`.field{width:100%;border-radius:.9rem;border:1px solid rgba(103,232,249,.16);background:rgba(255,255,255,.05);padding:.75rem .9rem;color:white;outline:none}.field option{background:#020617}.btn{display:inline-flex;align-items:center;gap:.4rem;border-radius:.9rem;padding:.7rem 1rem;font-size:.85rem;font-weight:700;border:1px solid rgba(255,255,255,.12)}.good{background:rgba(16,185,129,.14);color:#a7f3d0}.warn{background:rgba(245,158,11,.14);color:#fde68a}.bad{background:rgba(244,63,94,.14);color:#fecdd3}`}</style>
      <div className="pointer-events-none fixed inset-0 overflow-hidden"><div className="absolute left-1/3 top-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"/><div className="absolute right-10 top-36 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl"/></div>
      <div className="relative flex">
        <Sidebar active={active} setActive={setActive} perspective={perspective}/>
        <main className="min-w-0 flex-1">
          <Topbar active={active} perspective={perspective} setPerspective={setPerspective} setActive={setActive}/>
          <div className="p-4 md:p-8">
            {active==="Dashboard" && perspective==="employee" && <Dashboard reports={reports} receipts={receipts} setActive={setActive}/>}
            {active==="Dashboard" && perspective==="manager" && <ManagerDashboard reports={reports} receipts={receipts} setActive={setActive}/>}
            {active==="Dashboard" && perspective==="admin" && <AdminDashboard reports={reports} setActive={setActive}/>}
            {active==="Receipt Library" && <ReceiptLibrary receipts={receipts} addReceipt={addReceipt} updateReceipt={updateReceipt}/>}
            {active==="Create Expense Report" && <CreateExpenseReport receipts={receipts} addReport={addReport} markReceiptsReported={markReceiptsReported}/>}
            {active==="Approvals" && <Approvals reports={reports} receipts={receipts} updateStatus={updateStatus} updateReceipt={updateReceipt} updateReportReimbursable={updateReportReimbursable}/>}
            {active==="Payroll Review" && <Approvals mode="payroll" reports={reports} receipts={receipts} updateStatus={updateStatus} updateReceipt={updateReceipt} updateReportReimbursable={updateReportReimbursable}/>}
            {active==="All Expense Reports" && <AllExpenseReports reports={reports} updateStatus={updateStatus}/>}
            {active==="Invite Users" && <InviteUsers users={users} addUser={(u)=>setUsers(cur=>[u,...cur])}/>}
            {active==="Users & Settings" && <UsersSettings/>}
            {active==="Developer Setup" && <DeveloperSetup/>}
            {active==="Reports / Export" && <ReportsExport reports={reports} perspective={perspective} receipts={receipts}/>}
            {active==="Audit Trail" && <AuditTrail reports={reports} receipts={receipts}/>}
            {active==="Rules & Settings" && <Rules/>}
          </div>
        </main>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
