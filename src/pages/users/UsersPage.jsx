import React, { useState } from "react";
import { Plus, Edit2, Trash2, Filter, X } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import { mockUsersData } from "../../data/mockUsersData";

const UsersPage = ({ isDark }) => {
  const [users, setUsers] = useState(mockUsersData);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState("all");
  const [editingUser, setEditingUser] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUserData, setNewUserData] = useState({
    name: "",
    email: "",
    company: "",
    plan: "Starter",
    status: "Active",
    joinDate: new Date().toISOString().split("T")[0],
    revenue: "$0",
  });
  const itemsPerPage = 8;

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" || u.status.toLowerCase() === filter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  // ============ DELETE USER ============
  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  // ============ EDIT USER ============
  const handleEditClick = (user) => {
    setEditingUser(user.id);
    setEditFormData({ ...user });
  };

  const handleSaveEdit = () => {
    setUsers(users.map((u) => (u.id === editingUser ? editFormData : u)));
    setEditingUser(null);
    setEditFormData({});
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
    setEditFormData({});
  };

  // ============ ADD NEW USER ============
  const handleAddUser = () => {
    if (!newUserData.name || !newUserData.email || !newUserData.company) {
      alert("Please fill in all required fields");
      return;
    }

    const newUser = {
      id: Math.max(...users.map((u) => u.id), 0) + 1,
      ...newUserData,
    };

    setUsers([...users, newUser]);
    setShowAddModal(false);
    setNewUserData({
      name: "",
      email: "",
      company: "",
      plan: "Starter",
      status: "Active",
      joinDate: new Date().toISOString().split("T")[0],
      revenue: "$0",
    });
  };

  const handleCancelAdd = () => {
    setShowAddModal(false);
    setNewUserData({
      name: "",
      email: "",
      company: "",
      plan: "Starter",
      status: "Active",
      joinDate: new Date().toISOString().split("T")[0],
      revenue: "$0",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Users Management</h1>
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
          >
            {users.length} total users
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} className="mr-2" /> Add New User
        </Button>
      </div>

      <Card isDark={isDark}>
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Input
            isDark={isDark}
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="flex gap-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className={`px-4 py-2.5 border rounded-lg ${
                isDark
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-white border-gray-300"
              }`}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <Button variant="secondary">
              <Filter size={18} />
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr
                className={`border-b ${
                  isDark ? "border-gray-700" : "border-gray-200"
                }`}
              >
                <th className="text-left py-3 px-4 font-bold">User</th>
                <th className="text-left py-3 px-4 font-bold">Email</th>
                <th className="text-left py-3 px-4 font-bold">Company</th>
                <th className="text-left py-3 px-4 font-bold">Plan</th>
                <th className="text-left py-3 px-4 font-bold">Status</th>
                <th className="text-left py-3 px-4 font-bold">Revenue</th>
                <th className="text-left py-3 px-4 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.map((user) => (
                <tr
                  key={user.id}
                  className={`border-b ${
                    isDark
                      ? "border-gray-700 hover:bg-gray-700"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <td className="py-3 px-4 font-medium">{user.name}</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                    {user.email}
                  </td>
                  <td className="py-3 px-4">{user.company}</td>
                  <td className="py-3 px-4">
                    <Badge variant="default">{user.plan}</Badge>
                  </td>
                  <td className="py-3 px-4">
                    <Badge
                      variant={user.status === "Active" ? "success" : "danger"}
                    >
                      {user.status}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 font-semibold">{user.revenue}</td>
                  <td className="py-3 px-4 flex gap-2">
                    <button
                      onClick={() => handleEditClick(user)}
                      className="p-1 hover:bg-blue-600 hover:text-white rounded transition-colors"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="p-1 hover:bg-red-600 hover:text-white rounded transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-700">
          <span
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
          >
            Page {currentPage} of {totalPages} ({filteredUsers.length} results)
          </span>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                setCurrentPage(Math.min(totalPages, currentPage + 1))
              }
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      </Card>

      {/* ============ ADD USER MODAL ============ */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <Card isDark={isDark}>
            <div className="w-96 space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Add New User</h2>
                <button
                  onClick={handleCancelAdd}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={24} />
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Name *</label>
                <Input
                  isDark={isDark}
                  placeholder="John Doe"
                  value={newUserData.name}
                  onChange={(e) =>
                    setNewUserData({ ...newUserData, name: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email *
                </label>
                <Input
                  isDark={isDark}
                  type="email"
                  placeholder="john@example.com"
                  value={newUserData.email}
                  onChange={(e) =>
                    setNewUserData({ ...newUserData, email: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Company *
                </label>
                <Input
                  isDark={isDark}
                  placeholder="Tech Corp"
                  value={newUserData.company}
                  onChange={(e) =>
                    setNewUserData({
                      ...newUserData,
                      company: e.target.value,
                    })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Plan</label>
                <select
                  value={newUserData.plan}
                  onChange={(e) =>
                    setNewUserData({ ...newUserData, plan: e.target.value })
                  }
                  className={`w-full px-4 py-2.5 border rounded-lg ${
                    isDark
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300"
                  }`}
                >
                  <option>Starter</option>
                  <option>Pro</option>
                  <option>Business</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <select
                  value={newUserData.status}
                  onChange={(e) =>
                    setNewUserData({ ...newUserData, status: e.target.value })
                  }
                  className={`w-full px-4 py-2.5 border rounded-lg ${
                    isDark
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300"
                  }`}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="flex gap-2 mt-6 pt-4 border-t border-gray-700">
                <Button variant="primary" onClick={handleAddUser}>
                  Add User
                </Button>
                <Button variant="secondary" onClick={handleCancelAdd}>
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ============ EDIT USER MODAL ============ */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <Card isDark={isDark}>
            <div className="w-96 space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Edit User</h2>
                <button
                  onClick={handleCancelEdit}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={24} />
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <Input
                  isDark={isDark}
                  value={editFormData.name}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, name: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  isDark={isDark}
                  type="email"
                  value={editFormData.email}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, email: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Company
                </label>
                <Input
                  isDark={isDark}
                  value={editFormData.company}
                  onChange={(e) =>
                    setEditFormData({
                      ...editFormData,
                      company: e.target.value,
                    })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Plan</label>
                <select
                  value={editFormData.plan}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, plan: e.target.value })
                  }
                  className={`w-full px-4 py-2.5 border rounded-lg ${
                    isDark
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300"
                  }`}
                >
                  <option>Starter</option>
                  <option>Pro</option>
                  <option>Business</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <select
                  value={editFormData.status}
                  onChange={(e) =>
                    setEditFormData({
                      ...editFormData,
                      status: e.target.value,
                    })
                  }
                  className={`w-full px-4 py-2.5 border rounded-lg ${
                    isDark
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300"
                  }`}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="flex gap-2 mt-6 pt-4 border-t border-gray-700">
                <Button variant="primary" onClick={handleSaveEdit}>
                  Save Changes
                </Button>
                <Button variant="secondary" onClick={handleCancelEdit}>
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default UsersPage;
