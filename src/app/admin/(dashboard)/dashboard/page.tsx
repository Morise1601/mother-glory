'use client';

import React from 'react';
import Link from 'next/link';

const stats = [
  { title: 'Total Submissions', value: '1,284', change: '+12%', icon: '📊', color: '#6366F1' },
  { title: 'Active Programs', value: '24', change: 'Static', icon: '📝', color: '#F59E0B' },
  { title: 'Gallery Media', value: '856', change: '+45', icon: '🖼️', color: '#3B82F6' },
  { title: 'Active Students', value: '3,120', change: '+8%', icon: '👥', color: '#10B981' },
];

const inquiries = [
  { name: 'Aman Sharma', email: 'aman.s@email.com', program: 'NEET Regular', date: '2 hours ago', status: 'PENDING' },
  { name: 'Priya Rai', email: 'p.rai99@email.com', program: 'NEET Foundation', date: '5 hours ago', status: 'PROCESSED' },
  { name: 'Rahul Kumar', email: 'rahul.k@email.com', program: 'NEET Repeater', date: 'Yesterday', status: 'CONTACTED' },
];

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  PROCESSED: 'bg-green-100 text-green-700',
  CONTACTED: 'bg-blue-100 text-blue-700',
};

export default function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold text-primary">Overview</h1>
          <p className="text-text-muted mt-1">Welcome back — academic session 2024 is active.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 shadow-sm">
            <span className="text-gray-400">🔍</span>
            <input type="text" placeholder="Search records..." className="outline-none text-sm w-40 bg-transparent text-text-main" />
            <span className="text-xs font-bold text-gray-300 bg-gray-100 px-1.5 py-0.5 rounded-md">⌘K</span>
          </div>
          <button className="relative w-10 h-10 bg-white border border-gray-200 rounded-xl shadow-sm flex items-center justify-center text-lg hover:border-primary/30 transition-colors">
            🔔
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-sm cursor-pointer">
            JT
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ background: `${stat.color}18` }}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider text-text-muted uppercase">{stat.title}</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-heading font-extrabold text-text-main">{stat.value}</span>
                <span className={`text-xs font-bold ${stat.change.includes('+') ? 'text-green-500' : 'text-text-muted'}`}>
                  {stat.change}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chart + Insight Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Placeholder */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-bold text-text-main text-lg">Inquiry Trends</h3>
            <div className="flex gap-2">
              {['Weekly', 'Monthly'].map((t, i) => (
                <button key={t} className={`text-xs font-bold px-4 py-2 rounded-lg transition-colors ${i === 0 ? 'bg-primary text-white' : 'text-text-muted hover:bg-gray-100'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          {/* Simple bar chart visualization */}
          <div className="flex items-end justify-between gap-2 h-40 px-2">
            {[40, 65, 85, 55, 90, 70, 60].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-lg bg-primary/20 hover:bg-primary transition-colors duration-200 cursor-pointer"
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between px-2 mt-2">
            {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((d) => (
              <span key={d} className="text-xs text-text-muted font-medium flex-1 text-center">{d}</span>
            ))}
          </div>
        </div>

        {/* Insight Card */}
        <div className="bg-primary rounded-2xl p-8 flex flex-col justify-between text-white">
          <span className="text-xs font-bold tracking-widest text-accent uppercase mb-4">Quick Insight</span>
          <div>
            <h4 className="text-xl font-heading font-bold leading-snug mb-4">Wednesday peak detected in inquiries.</h4>
            <p className="text-white/70 text-sm leading-relaxed mb-6">Consider scheduling staff meetings on Tuesdays to prepare for the mid-week surge in student counseling requests.</p>
          </div>
          <button className="bg-accent text-primary font-bold text-sm py-3 px-5 rounded-xl hover:bg-accent/90 transition-colors">
            View Full Report
          </button>
        </div>
      </div>

      {/* Recent Inquiries Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h3 className="font-heading font-bold text-text-main text-lg">Recent Inquiries</h3>
          <button className="text-xs font-bold text-primary hover:text-accent transition-colors flex items-center gap-1">
            VIEW ALL <span>➔</span>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Student Name', 'Program Interest', 'Date Received', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-xs font-bold tracking-wider text-text-muted uppercase px-6 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {inquiries.map((iq) => (
                <tr key={iq.email} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0">
                        {iq.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-text-main">{iq.name}</p>
                        <p className="text-xs text-text-muted">{iq.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-text-muted">{iq.program}</td>
                  <td className="px-6 py-4 text-text-muted">{iq.date}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${statusColors[iq.status]}`}>
                      {iq.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-primary hover:text-accent transition-colors font-bold text-lg">•••</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {[
          { icon: '🖼️', title: 'Update Gallery', desc: 'Upload latest event photos' },
          { icon: '📚', title: 'Add Course', desc: 'Define new curriculum modules' },
        ].map((cta) => (
          <button key={cta.title} className="flex items-center justify-between p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 group text-left">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/5 group-hover:bg-primary/10 flex items-center justify-center text-2xl transition-colors">
                {cta.icon}
              </div>
              <div>
                <p className="font-bold text-text-main">{cta.title}</p>
                <p className="text-sm text-text-muted">{cta.desc}</p>
              </div>
            </div>
            <span className="text-primary group-hover:text-accent group-hover:translate-x-1 transition-all">➔</span>
          </button>
        ))}
      </div>

      {/* Footer */}
      <footer className="flex flex-col sm:flex-row justify-between items-center pt-4 pb-2 border-t border-gray-100 gap-3">
        <p className="text-xs text-text-muted">© 2024 Mother Glory Educational Institute. All rights reserved.</p>
        <div className="flex gap-4">
          {['Privacy Policy', 'Support', 'Documentation'].map((l) => (
            <Link key={l} href="#" className="text-xs font-bold text-text-muted hover:text-primary transition-colors uppercase tracking-wider">
              {l}
            </Link>
          ))}
        </div>
      </footer>
    </div>
  );
}
