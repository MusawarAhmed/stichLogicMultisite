'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { 
  Users, UserPlus, Search, ArrowLeft, RefreshCw, Trash2, ShieldCheck, Mail
} from 'lucide-react';
import { dbGetUsers, dbSaveUser, dbDeleteUser } from '@/lib/db';
import { ActionButton, notify } from '@/components/UIFeedback';

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Student');

  const loadUsers = useCallback(async () => {
    setLoading(true);
    const data = await dbGetUsers();
    setUsers(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);
    const newUser = {
      name,
      email,
      role,
      status: 'Active',
      joined: new Date().toISOString().slice(0, 10)
    };

    const updated = await dbSaveUser(newUser);
    setUsers(updated);
    setIsSubmitting(false);
    setIsModalOpen(false);
    setName('');
    setEmail('');
    notify(`User "${name}" invited & saved to database!`, 'success');
  };

  const handleToggleStatus = async (user: any) => {
    const nextStatus = user.status === 'Active' ? 'Suspended' : 'Active';
    const updatedUser = { ...user, status: nextStatus };
    const updatedList = await dbSaveUser(updatedUser);
    setUsers(updatedList);
    notify(`User ${user.name} status updated to ${nextStatus}`, 'info');
  };

  const handleDeleteUser = async (id: string, userName: string) => {
    if (!confirm(`Delete user ${userName}?`)) return;
    const updated = await dbDeleteUser(id);
    setUsers(updated);
    notify(`User ${userName} deleted`, 'info');
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#2A2A2D]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link href="/admin" className="text-xs font-mono text-[#4ADE80] hover:underline flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" />
              BACK TO ADMIN
            </Link>
          </div>
          <h1 className="text-2xl md:text-3xl font-light text-slate-900 dark:text-white">
            User Management & Authorization
          </h1>
          <p className="text-xs font-mono text-slate-500 dark:text-[#888] mt-1">
            USER DIRECTORY & ROLE ASSIGNMENT
          </p>
        </div>

        <div className="flex gap-3">
          <ActionButton variant="secondary" onClick={loadUsers}>
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </ActionButton>
          <ActionButton variant="primary" onClick={() => setIsModalOpen(true)}>
            <UserPlus className="w-3.5 h-3.5" />
            Invite New User
          </ActionButton>
        </div>
      </div>

      {/* METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-4 rounded-lg shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Total Registered Accounts</span>
            <Users className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            {users.length}
          </div>
          <div className="text-[10px] text-emerald-500 font-semibold mt-1">Active User Accounts</div>
        </div>

        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-4 rounded-lg shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Admins & Moderators</span>
            <ShieldCheck className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            {users.filter(u => u.role === 'Admin').length} Admins
          </div>
          <div className="text-[10px] text-blue-500 font-semibold mt-1">Full System Access</div>
        </div>

        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-4 rounded-lg shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Students & Learners</span>
            <Mail className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            {users.filter(u => u.role === 'Student').length} Students
          </div>
          <div className="text-[10px] text-purple-500 font-semibold mt-1">LMS Access Enabled</div>
        </div>
      </div>

      {/* USERS TABLE */}
      <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 dark:border-[#1F1F22] flex flex-col sm:flex-row justify-between items-center gap-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">User Directory</h2>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#4ADE80]"
              />
            </div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-1.5 text-xs text-slate-700 dark:text-[#AAA] focus:outline-none"
            >
              <option value="All">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Student">Student</option>
              <option value="User">User</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-[#1A1A1D] text-slate-500 dark:text-[#555]">
              <tr>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">USER_ID</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">USER INFO</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">ROLE</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">STATUS (1-CLICK TOGGLE)</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">JOINED</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D] text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1F1F22] text-slate-700 dark:text-[#AAA]">
              {loading ? (
                <tr><td colSpan={6} className="p-6 text-center text-slate-400">Loading user directory...</td></tr>
              ) : filteredUsers.length === 0 ? (
                <tr><td colSpan={6} className="p-6 text-center text-slate-400">No users found.</td></tr>
              ) : (
                filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-[#1C1C1F] transition-colors">
                    <td className="p-4 font-bold text-slate-900 dark:text-white">{u.id}</td>
                    <td className="p-4">
                      <div className="font-sans font-semibold text-slate-900 dark:text-white">{u.name}</div>
                      <div className="text-[10px] text-slate-400 dark:text-[#777]">{u.email}</div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        u.role === 'Admin' ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20' :
                        u.role === 'Student' ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20' :
                        'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleToggleStatus(u)}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-transform active:scale-95 cursor-pointer ${
                          u.status === 'Active'
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                        }`}
                      >
                        ● {u.status} &rarr;
                      </button>
                    </td>
                    <td className="p-4 text-slate-400 dark:text-[#777]">{u.joined}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDeleteUser(u.id, u.name)}
                        className="text-rose-500 hover:text-rose-700 dark:hover:text-rose-400 p-1"
                        title="Delete User"
                      >
                        <Trash2 className="w-4 h-4 inline" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* INVITE USER MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg p-6 w-full max-w-md shadow-xl">
            <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Invite New User</h2>
            <form onSubmit={handleAddUser} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">FULL NAME</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#4ADE80]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">EMAIL ADDRESS</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#4ADE80]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">ROLE</label>
                <select
                  value={role}
                  onChange={e => setRole(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Student">Student</option>
                  <option value="Admin">Admin</option>
                  <option value="User">User</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-[#AAA] dark:hover:text-white"
                >
                  Cancel
                </button>
                <ActionButton type="submit" loading={isSubmitting} variant="primary">
                  Send Invitation
                </ActionButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
