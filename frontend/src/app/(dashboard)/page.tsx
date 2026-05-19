"use client";

import { BaseLayout } from "@/components/layout/BaseLayout";
import { Card } from "@/components/ui/Card";
import { Table, TableColumn } from "@/components/ui/Table";
import { Inbox, XCircle, CheckCircle, ArrowRight } from "lucide-react";

interface Activity extends Record<string, unknown> {
  id: string;
  operator: { name: string; initials: string };
  status: "Completed" | "Pending" | "Rejected";
  timestamp: string;
  value: string;
}

const mockActivities: Activity[] = [
  {
    id: "#TR-8921",
    operator: { name: "John Doe", initials: "JD" },
    status: "Completed",
    timestamp: "2 mins ago",
    value: "$1,240.00",
  },
  {
    id: "#TR-8920",
    operator: { name: "Sarah Williams", initials: "SW" },
    status: "Pending",
    timestamp: "14 mins ago",
    value: "$842.10",
  },
  {
    id: "#TR-8919",
    operator: { name: "Marcus King", initials: "MK" },
    status: "Rejected",
    timestamp: "1 hour ago",
    value: "$2,100.50",
  },
];

const activityColumns: TableColumn<Activity>[] = [
  {
    key: "id",
    label: "Entry ID",
    render: (value) => <span className="font-bold text-slate-900">{String(value)}</span>,
  },
  {
    key: "operator",
    label: "Operator",
    render: (_, row) => (
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-primary">
          {row.operator.initials}
        </div>
        <span className="text-sm text-slate-600">{row.operator.name}</span>
      </div>
    ),
  },
  {
    key: "status",
    label: "Status",
    render: (value) => {
      const statusStr = String(value);
      let colorClass = "bg-slate-50 text-slate-600";
      if (statusStr === "Completed") colorClass = "bg-green-50 text-green-600";
      if (statusStr === "Pending") colorClass = "bg-blue-50 text-blue-600";
      if (statusStr === "Rejected") colorClass = "bg-red-50 text-red-600";

      return (
        <span className={`px-3 py-1 ${colorClass} text-[11px] font-bold rounded-full`}>
          {statusStr}
        </span>
      );
    },
  },
  {
    key: "timestamp",
    label: "Timestamp",
    render: (value) => <span className="text-slate-500">{String(value)}</span>,
  },
  {
    key: "value",
    label: "Value",
    align: "right",
    render: (value) => <span className="font-bold text-slate-900">{String(value)}</span>,
  },
];

export default function DashboardPage() {
  return (
    <BaseLayout pageTitle="Overview">
      {/* Summary Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 xl:my-4 xl:gap-4 my-2 gap-2">
        {/* Total Entries */}
        <Card hoverable className="group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
              <Inbox className="w-6 h-6" />
            </div>
            <span className="text-[12px] font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">+12.5%</span>
          </div>
          <p className="text-slate-500 text-label-sm uppercase tracking-wider mb-1">Total Entries</p>
          <h3 className="text-headline-xl text-slate-900">42,892</h3>
        </Card>

        {/* Total Reject */}
        <Card hoverable className="group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-red-50 rounded-xl text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
              <XCircle className="w-6 h-6" />
            </div>
            <span className="text-[12px] font-bold text-red-500 bg-red-50 px-2 py-1 rounded-full">-2.4%</span>
          </div>
          <p className="text-slate-500 text-label-sm uppercase tracking-wider mb-1">Total Reject</p>
          <h3 className="text-headline-xl text-slate-900">1,204</h3>
        </Card>

        {/* Total Approve */}
        <Card hoverable className="group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <CheckCircle className="w-6 h-6" />
            </div>
            <span className="text-[12px] font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">+18.2%</span>
          </div>
          <p className="text-slate-500 text-label-sm uppercase tracking-wider mb-1">Total Approve</p>
          <h3 className="text-headline-xl text-slate-900">38,415</h3>
        </Card>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 xl:my-4 xl:gap-4 my-2 gap-2">
        {/* Total Entries */}
        <Card hoverable className="group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
              <Inbox className="w-6 h-6" />
            </div>
            <span className="text-[12px] font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">+12.5%</span>
          </div>
          <p className="text-slate-500 text-label-sm uppercase tracking-wider mb-1">Total Entries</p>
          <h3 className="text-headline-xl text-slate-900">42,892</h3>
        </Card>

        {/* Total Reject */}
        <Card hoverable className="group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-red-50 rounded-xl text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
              <XCircle className="w-6 h-6" />
            </div>
            <span className="text-[12px] font-bold text-red-500 bg-red-50 px-2 py-1 rounded-full">-2.4%</span>
          </div>
          <p className="text-slate-500 text-label-sm uppercase tracking-wider mb-1">Total Reject</p>
          <h3 className="text-headline-xl text-slate-900">1,204</h3>
        </Card>

        {/* Total Approve */}
        <Card hoverable className="group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <CheckCircle className="w-6 h-6" />
            </div>
            <span className="text-[12px] font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">+18.2%</span>
          </div>
          <p className="text-slate-500 text-label-sm uppercase tracking-wider mb-1">Total Approve</p>
          <h3 className="text-headline-xl text-slate-900">38,415</h3>
        </Card>
      </div>

      {/* Main Analytics Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Wide Line Chart Container */}
        <Card className="lg:col-span-2">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h2 className="text-headline-md text-slate-900">Performance Trends</h2>
              <p className="text-body-md text-slate-500">Activity volume across all channels</p>
            </div>
            <div className="flex bg-[#F2F2F7] p-1 rounded-full">
              <button className="px-4 py-1.5 text-xs font-bold rounded-full transition-all bg-white shadow-sm text-primary">Daily</button>
              <button className="px-4 py-1.5 text-xs font-bold rounded-full transition-all text-slate-500 hover:text-slate-900">Monthly</button>
              <button className="px-4 py-1.5 text-xs font-bold rounded-full transition-all text-slate-500 hover:text-slate-900">Yearly</button>
            </div>
          </div>

          {/* Visual Chart Representation (CSS Only) */}
          <div className="relative h-[320px] w-full flex items-end justify-between px-2">
            <div className="absolute inset-0 flex flex-col justify-between py-2">
              <div className="border-b border-slate-50 w-full h-0"></div>
              <div className="border-b border-slate-50 w-full h-0"></div>
              <div className="border-b border-slate-50 w-full h-0"></div>
              <div className="border-b border-slate-50 w-full h-0"></div>
              <div className="border-b border-slate-100 w-full h-0"></div>
            </div>

            {/* Line Path Simulation */}
            <svg className="absolute inset-0 w-full h-full preserve-3d" fill="none" viewBox="0 0 800 300">
              <path d="M0,250 Q100,220 200,100 T400,150 T600,50 T800,80" fill="none" stroke="url(#gradient-line)" strokeLinecap="round" strokeWidth="4"></path>
              <path d="M0,250 Q100,220 200,100 T400,150 T600,50 T800,80 V300 H0 Z" fill="url(#gradient-area)" opacity="0.1"></path>
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="gradient-line" x1="0" x2="800" y1="0" y2="0">
                  <stop stopColor="#007AFF"></stop>
                  <stop offset="1" stopColor="#6664e4"></stop>
                </linearGradient>
                <linearGradient gradientUnits="userSpaceOnUse" id="gradient-area" x1="0" x2="0" y1="0" y2="300">
                  <stop stopColor="#007AFF"></stop>
                  <stop offset="1" stopColor="#ffffff" stopOpacity="0"></stop>
                </linearGradient>
              </defs>
            </svg>

            {/* Data Points */}
            <div className="z-10 w-full flex justify-between items-end pb-8 opacity-50">
              <span className="text-[10px] font-bold text-slate-400">MON</span>
              <span className="text-[10px] font-bold text-slate-400">TUE</span>
              <span className="text-[10px] font-bold text-slate-400">WED</span>
              <span className="text-[10px] font-bold text-slate-400">THU</span>
              <span className="text-[10px] font-bold text-slate-400">FRI</span>
              <span className="text-[10px] font-bold text-slate-400">SAT</span>
              <span className="text-[10px] font-bold text-slate-400">SUN</span>
            </div>
          </div>
        </Card>

        {/* Pie Chart / Distribution Container */}
        <Card className="flex flex-col">
          <h2 className="text-headline-md text-slate-900 mb-2">Category Split</h2>
          <p className="text-body-md text-slate-500 mb-8">Data distribution by type</p>
          <div className="flex-1 flex flex-col items-center justify-center">
            {/* Custom CSS Pie Chart */}
            <div className="relative w-48 h-48 rounded-full border-[24px] border-slate-100 flex items-center justify-center mb-8">
              <div className="absolute inset-0 rounded-full border-[24px] border-primary border-t-transparent border-l-transparent -rotate-45"></div>
              <div className="absolute inset-0 rounded-full border-[24px] border-tertiary-container border-b-transparent border-r-transparent rotate-12"></div>
              <div className="text-center">
                <span className="text-headline-xl text-slate-900">88%</span>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Efficiency</p>
              </div>
            </div>
            {/* Legend */}
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                  <span className="text-sm font-medium text-slate-600">Approved</span>
                </div>
                <span className="text-sm font-bold text-slate-900">65%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-tertiary-container"></div>
                  <span className="text-sm font-medium text-slate-600">Pending</span>
                </div>
                <span className="text-sm font-bold text-slate-900">23%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <span className="text-sm font-medium text-slate-600">Rejected</span>
                </div>
                <span className="text-sm font-bold text-slate-900">12%</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Transactions / Table View */}
      <Card className="mt-gutter">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-headline-md text-slate-900">Recent Activity</h2>
          <button className="text-sm font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <Table
          columns={activityColumns}
          data={mockActivities}
          keyField="id"
        />
      </Card>
    </BaseLayout>
  );
}
