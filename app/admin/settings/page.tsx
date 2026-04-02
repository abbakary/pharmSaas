'use client';

import { useState } from 'react';
import { AdminHeader } from '@/components/pharmacy/admin-header';
import { AdminSidebar } from '@/components/pharmacy/admin-sidebar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Settings,
  Store,
  Users,
  Shield,
  Bell,
  CreditCard,
  Trash2,
  Plus,
  Edit2,
  X,
  Save,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

// Mock pharmacy data
const pharmacyData = {
  id: 'p1',
  name: 'HealthFirst Pharmacy',
  address: '123 Main Street, Downtown',
  phone: '+1 234 567 8900',
  email: 'contact@healthfirst.com',
  isActive: true,
  settings: {
    currency: 'USD',
    timezone: 'America/New_York',
    lowStockThreshold: 10,
    enableTheftDetection: true,
  },
};

const staffMembers = [
  {
    id: 'u2',
    name: 'Sarah Manager',
    email: 'sarah@pharmacya.com',
    role: 'admin',
    status: 'active',
    joinedDate: '2024-02-15',
  },
  {
    id: 'staff1',
    name: 'John Cashier',
    email: 'john@pharmacya.com',
    role: 'staff',
    status: 'active',
    joinedDate: '2024-04-01',
  },
  {
    id: 'staff2',
    name: 'Maria Inventory',
    email: 'maria@pharmacya.com',
    role: 'staff',
    status: 'inactive',
    joinedDate: '2024-05-10',
  },
];

export default function AdminSettingsPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [editedPharmacy, setEditedPharmacy] = useState(pharmacyData);
  const [selectedTab, setSelectedTab] = useState<
    'general' | 'staff' | 'notifications' | 'theftdetection' | 'payment'
  >('general');
  const [openDialog, setOpenDialog] = useState(false);

  const handleSavePharmacy = () => {
    setIsEditing(false);
    // In a real app, this would save to backend
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar activeRoute="settings" />

      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader title="Settings" />

        <main className="flex-1 overflow-auto">
          <div className="max-w-6xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
                <p className="text-gray-600 mt-1">
                  Manage your pharmacy configuration
                </p>
              </div>
              {!isEditing && (
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit Pharmacy Info
                </Button>
              )}
            </div>

            {/* Tabs */}
            <div className="mb-6 border-b border-gray-200">
              <div className="flex gap-8 overflow-x-auto">
                {(
                  [
                    'general',
                    'staff',
                    'notifications',
                    'theftdetection',
                    'payment',
                  ] as const
                ).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTab(tab)}
                    className={`px-4 py-3 font-medium border-b-2 transition-colors whitespace-nowrap ${
                      selectedTab === tab
                        ? 'border-teal-600 text-teal-600'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {tab === 'general' && (
                      <>
                        <Store className="w-4 h-4 inline mr-2" />
                        General
                      </>
                    )}
                    {tab === 'staff' && (
                      <>
                        <Users className="w-4 h-4 inline mr-2" />
                        Staff
                      </>
                    )}
                    {tab === 'notifications' && (
                      <>
                        <Bell className="w-4 h-4 inline mr-2" />
                        Notifications
                      </>
                    )}
                    {tab === 'theftdetection' && (
                      <>
                        <Shield className="w-4 h-4 inline mr-2" />
                        Theft Detection
                      </>
                    )}
                    {tab === 'payment' && (
                      <>
                        <CreditCard className="w-4 h-4 inline mr-2" />
                        Payment
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* General Settings */}
            {selectedTab === 'general' && (
              <div className="max-w-2xl">
                <Card className="p-6 mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Pharmacy Information
                  </h2>

                  <div className="space-y-6">
                    {/* Pharmacy Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Pharmacy Name
                      </label>
                      {isEditing ? (
                        <Input
                          value={editedPharmacy.name}
                          onChange={(e) =>
                            setEditedPharmacy({
                              ...editedPharmacy,
                              name: e.target.value,
                            })
                          }
                        />
                      ) : (
                        <p className="text-gray-900 font-medium">
                          {pharmacyData.name}
                        </p>
                      )}
                    </div>

                    {/* Address */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address
                      </label>
                      {isEditing ? (
                        <Input
                          value={editedPharmacy.address}
                          onChange={(e) =>
                            setEditedPharmacy({
                              ...editedPharmacy,
                              address: e.target.value,
                            })
                          }
                        />
                      ) : (
                        <p className="text-gray-900">{pharmacyData.address}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      {isEditing ? (
                        <Input
                          value={editedPharmacy.phone}
                          onChange={(e) =>
                            setEditedPharmacy({
                              ...editedPharmacy,
                              phone: e.target.value,
                            })
                          }
                        />
                      ) : (
                        <p className="text-gray-900">{pharmacyData.phone}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      {isEditing ? (
                        <Input
                          type="email"
                          value={editedPharmacy.email}
                          onChange={(e) =>
                            setEditedPharmacy({
                              ...editedPharmacy,
                              email: e.target.value,
                            })
                          }
                        />
                      ) : (
                        <p className="text-gray-900">{pharmacyData.email}</p>
                      )}
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex gap-3 mt-8">
                      <Button onClick={handleSavePharmacy} className="flex-1">
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setIsEditing(false)}
                        className="flex-1"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                    </div>
                  )}
                </Card>

                {/* Configuration */}
                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">
                    Configuration
                  </h3>

                  <div className="space-y-6">
                    {/* Currency */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Currency
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                        <option>USD ($)</option>
                        <option>EUR (€)</option>
                        <option>GBP (£)</option>
                        <option>TZS (TSh)</option>
                      </select>
                    </div>

                    {/* Timezone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Timezone
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                        <option>America/New_York</option>
                        <option>America/Chicago</option>
                        <option>America/Los_Angeles</option>
                        <option>Europe/London</option>
                        <option>Africa/Dar_es_Salaam</option>
                      </select>
                    </div>

                    {/* Low Stock Threshold */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Low Stock Threshold (units)
                      </label>
                      <Input
                        type="number"
                        value={pharmacyData.settings.lowStockThreshold}
                        readOnly
                      />
                      <p className="text-sm text-gray-500 mt-2">
                        Alert when inventory drops below this level
                      </p>
                    </div>
                  </div>

                  <Button className="w-full mt-6">Save Configuration</Button>
                </Card>
              </div>
            )}

            {/* Staff Management */}
            {selectedTab === 'staff' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Staff Members
                  </h2>
                  <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Staff Member
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Staff Member</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <Input placeholder="Full Name" />
                        <Input type="email" placeholder="Email Address" />
                        <select className="w-full px-3 py-2 border rounded-md">
                          <option>Select Role</option>
                          <option>Admin</option>
                          <option>Staff</option>
                          <option>Cashier</option>
                        </select>
                        <Input placeholder="Phone Number" />
                        <Button className="w-full">Add Staff Member</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="space-y-4">
                  {staffMembers.map(staff => (
                    <Card key={staff.id} className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-gray-900">
                              {staff.name}
                            </h3>
                            <Badge
                              className={
                                staff.status === 'active'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-800'
                              }
                            >
                              {staff.status}
                            </Badge>
                            <Badge variant="outline">
                              {staff.role === 'admin' ? 'Manager' : 'Staff'}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">{staff.email}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            Joined {new Date(staff.joinedDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Notifications */}
            {selectedTab === 'notifications' && (
              <div className="max-w-2xl">
                <Card className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Notification Preferences
                  </h2>

                  <div className="space-y-6">
                    {[
                      {
                        title: 'Low Stock Alerts',
                        desc: 'Get notified when products run low',
                        enabled: true,
                      },
                      {
                        title: 'Suspicious Activity',
                        desc: 'Alerts for potential theft or unusual patterns',
                        enabled: true,
                      },
                      {
                        title: 'Expiring Products',
                        desc: 'Notifications when products are expiring soon',
                        enabled: true,
                      },
                      {
                        title: 'New Orders',
                        desc: 'Alerts when customers place new orders',
                        enabled: true,
                      },
                      {
                        title: 'Daily Reports',
                        desc: 'Receive daily sales and inventory reports',
                        enabled: false,
                      },
                    ].map((notif, idx) => (
                      <label
                        key={idx}
                        className="flex items-center p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={notif.enabled}
                          onChange={() => {}}
                          className="w-4 h-4 rounded"
                        />
                        <div className="ml-4 flex-1">
                          <p className="font-medium text-gray-900">
                            {notif.title}
                          </p>
                          <p className="text-sm text-gray-600">
                            {notif.desc}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>

                  <Button className="w-full mt-6">Save Preferences</Button>
                </Card>
              </div>
            )}

            {/* Theft Detection */}
            {selectedTab === 'theftdetection' && (
              <div className="max-w-2xl">
                <Card className="p-6 bg-amber-50 border-amber-200 mb-6">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Theft Detection System Status
                  </h3>
                  <Badge className="mt-3 bg-green-100 text-green-800">
                    Enabled & Active
                  </Badge>
                </Card>

                <Card className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Detection Rules
                  </h2>

                  <div className="space-y-6">
                    {[
                      {
                        title: 'Bulk Purchase Detection',
                        desc: 'Alert when single customer purchases excessive quantity',
                        limit: '50 units',
                        enabled: true,
                      },
                      {
                        title: 'Stock Mismatch',
                        desc: 'Monitor discrepancies between sales and inventory',
                        limit: '10% variance',
                        enabled: true,
                      },
                      {
                        title: 'Unusual Patterns',
                        desc: 'Detect abnormal sales behavior for specific products',
                        limit: '300% increase',
                        enabled: true,
                      },
                      {
                        title: 'High-Value Item Tracking',
                        desc: 'Extra monitoring for expensive medicines',
                        limit: '$50+ items',
                        enabled: false,
                      },
                    ].map((rule, idx) => (
                      <div
                        key={idx}
                        className="border rounded-lg p-4 hover:bg-gray-50"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-gray-900">
                                {rule.title}
                              </h3>
                              {rule.enabled && (
                                <Badge className="bg-green-100 text-green-800">
                                  Active
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">
                              {rule.desc}
                            </p>
                            <p className="text-xs text-gray-500 mt-2">
                              Threshold: {rule.limit}
                            </p>
                          </div>
                          <Button variant="ghost" size="sm">
                            <Edit2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button className="w-full mt-6">Configure Rules</Button>
                </Card>
              </div>
            )}

            {/* Payment Settings */}
            {selectedTab === 'payment' && (
              <div className="max-w-2xl">
                <Card className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Payment Methods
                  </h2>

                  <div className="space-y-4 mb-6">
                    {[
                      { name: 'Cash', enabled: true },
                      { name: 'Card Payment', enabled: true },
                      { name: 'Mobile Money', enabled: true },
                      { name: 'M-Pesa', enabled: false },
                      { name: 'Credit Terms', enabled: false },
                    ].map((method, idx) => (
                      <label
                        key={idx}
                        className="flex items-center p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={method.enabled}
                          onChange={() => {}}
                          className="w-4 h-4 rounded"
                        />
                        <span className="ml-4 text-gray-900 font-medium">
                          {method.name}
                        </span>
                      </label>
                    ))}
                  </div>

                  <Button className="w-full">Save Payment Settings</Button>
                </Card>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
