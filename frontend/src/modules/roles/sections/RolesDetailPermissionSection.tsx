"use client";

import { useState } from "react";
import { Shield, ShieldCheck, Save, Loader2, Search, CheckSquare, Square, ChevronRight, LayoutGrid } from "lucide-react";
import { Role } from "@/types/role";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/store/useAppStore";

interface Permission {
  id: string;
  name: string;
  slug: string;
  group: string;
}

const mockPermissions: Permission[] = [
  { id: "1", name: "View Users", slug: "user.view", group: "User Management" },
  { id: "2", name: "Create User", slug: "user.create", group: "User Management" },
  { id: "3", name: "Edit User", slug: "user.edit", group: "User Management" },
  { id: "4", name: "Delete User", slug: "user.delete", group: "User Management" },
  
  { id: "5", name: "View Roles", slug: "role.view", group: "Role Management" },
  { id: "6", name: "Create Role", slug: "role.create", group: "Role Management" },
  { id: "7", name: "Edit Role", slug: "role.edit", group: "Role Management" },
  { id: "8", name: "Delete Role", slug: "role.delete", group: "Role Management" },
  
  { id: "9", name: "View Transactions", slug: "transaction.view", group: "Transactions" },
  { id: "10", name: "Approve Transaction", slug: "transaction.approve", group: "Transactions" },
  { id: "11", name: "Reject Transaction", slug: "transaction.reject", group: "Transactions" },
  { id: "12", name: "Export Transactions", slug: "transaction.export", group: "Transactions" },
];

interface RolesDetailPermissionSectionProps {
  role: Role;
}

export function RolesDetailPermissionSection({ role }: RolesDetailPermissionSectionProps) {
  const { showSnackbar } = useAppStore();
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>(["1", "2", "5", "9"]);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  const groups = Array.from(new Set(mockPermissions.map(p => p.group)));

  const togglePermission = (id: string) => {
    setSelectedPermissions(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const toggleGroup = (group: string) => {
    const groupPermissions = mockPermissions.filter(p => p.group === group);
    const allSelected = groupPermissions.every(p => selectedPermissions.includes(p.id));
    
    if (allSelected) {
      setSelectedPermissions(prev => prev.filter(id => !groupPermissions.some(gp => gp.id === id)));
    } else {
      const newIds = groupPermissions.map(p => p.id).filter(id => !selectedPermissions.includes(id));
      setSelectedPermissions(prev => [...prev, ...newIds]);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSaving(false);
    showSnackbar("Permissions updated successfully", "success");
  };

  const filteredPermissions = mockPermissions.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.group.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Search and Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search permissions or modules..."
            className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-12 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <Button 
            variant="secondary" 
            onClick={() => setSelectedPermissions([])}
          >
            Clear All
          </Button>
          <Button 
            onClick={handleSave} 
            disabled={saving}
            className="min-w-[140px]"
          >
            {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5 mr-2" />}
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map(group => {
          const groupPerms = filteredPermissions.filter(p => p.group === group);
          if (groupPerms.length === 0) return null;
          
          const allSelected = groupPerms.every(p => selectedPermissions.includes(p.id));
          const someSelected = groupPerms.some(p => selectedPermissions.includes(p.id));

          return (
            <Card key={group} className="overflow-hidden p-0 border-none shadow-sm">
              <div className="bg-slate-50 px-5 py-4 flex items-center justify-between border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-lg border border-slate-100 shadow-sm">
                    <LayoutGrid className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="font-bold text-slate-800 text-sm">{group}</h3>
                </div>
                <button 
                  onClick={() => toggleGroup(group)}
                  className={`p-1 rounded transition-colors ${allSelected ? "text-primary" : "text-slate-300 hover:text-slate-400"}`}
                >
                  {allSelected ? <CheckSquare className="w-5 h-5" /> : someSelected ? <CheckSquare className="w-5 h-5 opacity-50" /> : <Square className="w-5 h-5" />}
                </button>
              </div>
              <div className="p-2 divide-y divide-slate-50">
                {groupPerms.map(permission => {
                  const isSelected = selectedPermissions.includes(permission.id);
                  return (
                    <button
                      key={permission.id}
                      onClick={() => togglePermission(permission.id)}
                      className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50/50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all ${
                          isSelected 
                          ? "bg-primary border-primary text-white" 
                          : "border-slate-300 bg-white group-hover:border-slate-400"
                        }`}>
                          {isSelected && <ShieldCheck className="w-3 h-3" />}
                        </div>
                        <span className={`text-sm transition-colors ${isSelected ? "text-slate-900 font-medium" : "text-slate-500"}`}>
                          {permission.name}
                        </span>
                      </div>
                      <ChevronRight className={`w-4 h-4 text-slate-300 transition-opacity ${isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} />
                    </button>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>
      
      {filteredPermissions.length === 0 && (
        <div className="py-20 text-center bg-white rounded-2xl border border-dashed border-slate-200">
          <Shield className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <p className="text-slate-400 font-manrope">No permissions found matching your search.</p>
        </div>
      )}
    </div>
  );
}
