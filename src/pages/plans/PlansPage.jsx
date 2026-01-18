import React, { useState } from "react";
import { Edit2, CheckCircle, X } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { mockPlansData } from "../../data/mockPlansData";

const PlansPage = ({ isDark }) => {
  const [plans, setPlans] = useState(mockPlansData);
  const [editingPlanId, setEditingPlanId] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  // ============ EDIT PLAN ============
  const handleEditClick = (plan) => {
    setEditingPlanId(plan.id);
    setEditFormData({ ...plan });
  };

  const handleSaveEdit = () => {
    setPlans(plans.map((p) => (p.id === editingPlanId ? editFormData : p)));
    setEditingPlanId(null);
    setEditFormData({});
  };

  const handleCancelEdit = () => {
    setEditingPlanId(null);
    setEditFormData({});
  };

  // ============ ADD FEATURE ============
  const handleAddFeature = () => {
    if (!editFormData.newFeature) return;
    setEditFormData({
      ...editFormData,
      features: [...editFormData.features, editFormData.newFeature],
      newFeature: "",
    });
  };

  // ============ REMOVE FEATURE ============
  const handleRemoveFeature = (index) => {
    setEditFormData({
      ...editFormData,
      features: editFormData.features.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Subscription Plans</h1>
        <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          Manage your pricing tiers
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card key={plan.id} isDark={isDark}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  ${plan.price}
                  <span className="text-sm text-gray-500">/mo</span>
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleEditClick(plan)}
              >
                <Edit2 size={16} />
              </Button>
            </div>

            <div className="space-y-3 mt-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  Active Users
                </span>
                <span className="font-bold">{plan.activeUsers}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  Max Users
                </span>
                <span className="font-bold">{plan.users.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  Storage
                </span>
                <span className="font-bold">{plan.storage}GB</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-700">
              <h4 className="font-bold text-sm mb-3">Features</h4>
              <ul className="space-y-2">
                {plan.features.map((f, i) => (
                  <li key={i} className="text-sm flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-600" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>

      {/* ============ EDIT PLAN MODAL ============ */}
      {editingPlanId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <Card isDark={isDark}>
            <div className="w-96 max-h-96 overflow-y-auto space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">
                  Edit {editFormData.name} Plan
                </h2>
                <button
                  onClick={handleCancelEdit}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={24} />
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Plan Name
                </label>
                <Input
                  isDark={isDark}
                  value={editFormData.name}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, name: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Price ($/month)
                </label>
                <Input
                  isDark={isDark}
                  type="number"
                  value={editFormData.price}
                  onChange={(e) =>
                    setEditFormData({
                      ...editFormData,
                      price: parseInt(e.target.value),
                    })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Max Users
                </label>
                <Input
                  isDark={isDark}
                  type="number"
                  value={editFormData.users}
                  onChange={(e) =>
                    setEditFormData({
                      ...editFormData,
                      users: parseInt(e.target.value),
                    })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Storage (GB)
                </label>
                <Input
                  isDark={isDark}
                  type="number"
                  value={editFormData.storage}
                  onChange={(e) =>
                    setEditFormData({
                      ...editFormData,
                      storage: parseInt(e.target.value),
                    })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Active Users
                </label>
                <Input
                  isDark={isDark}
                  type="number"
                  value={editFormData.activeUsers}
                  onChange={(e) =>
                    setEditFormData({
                      ...editFormData,
                      activeUsers: parseInt(e.target.value),
                    })
                  }
                />
              </div>

              {/* Features Management */}
              <div className="border-t border-gray-700 pt-4">
                <label className="block text-sm font-medium mb-2">
                  Features
                </label>
                <div className="space-y-2 mb-3">
                  {editFormData.features &&
                    editFormData.features.map((feature, index) => (
                      <div
                        key={index}
                        className={`flex justify-between items-center p-2 rounded ${
                          isDark ? "bg-gray-700" : "bg-gray-100"
                        }`}
                      >
                        <span className="text-sm">{feature}</span>
                        <button
                          onClick={() => handleRemoveFeature(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                </div>

                <div className="flex gap-2 mb-3">
                  <Input
                    isDark={isDark}
                    placeholder="Add new feature..."
                    value={editFormData.newFeature || ""}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        newFeature: e.target.value,
                      })
                    }
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleAddFeature}
                  >
                    Add
                  </Button>
                </div>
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

export default PlansPage;
