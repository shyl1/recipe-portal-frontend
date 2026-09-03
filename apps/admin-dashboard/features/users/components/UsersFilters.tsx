"use client";

export function UsersFilters() {
  return (
    <div className="flex items-center gap-4">
      <input
        placeholder="Search users..."
        className="rounded-lg border px-4 py-2"
      />

      <select className="rounded-lg border px-4 py-2">
        <option value="">All Roles</option>
        <option value="Admin">Admin</option>
        <option value="Editor">Editor</option>
        <option value="User">User</option>
      </select>

      <select className="rounded-lg border px-4 py-2">
        <option value="">All Status</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>
    </div>
  );
}