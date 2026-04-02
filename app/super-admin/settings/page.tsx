'use client';

import { useState } from 'react';
import { SuperAdminSidebar } from '@/components/pharmacy/super-admin-sidebar';
import { AdminHeader } from '@/components/pharmacy/admin-header';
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
  Settings,
  Building2,
  CreditCard,
  Lock,
  Bell,
  Users,
  Globe,
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function SuperAdminSettingsPage() {
  const [selectedTab, setSelectedTab] = useState<
    'platform' | 'billing' | 'security' | 'integrations' | 'users'
  >('platform');
  const [openDialog, setOpenDialog] = useState(false);

  const platformSettings = {
    platformName: 'Smart Pharmacy SaaS',
    version: '1.0.0',
    environment: 'Production',
    maxPharmacies: 100,
    supportEmail: 'support@smartpharmacy.com',
  };

  const billingSettings = {
    billingCycle: 'Monthly',
    currency: 'USD',
    taxRate: '10%',
    paymentProcessor: 'Stripe',
  };

  const integrations = [
    {
      id: 'stripe',
      name: 'Stripe',
      status: 'connected',
      category: 'Payment',
    },
    {
      id: 'cloudinary',
      name: 'Cloudinary',
      status: 'connected',
      category: 'Image Storage',
    },
    {
      id: 'sendgrid',
      name: 'SendGrid',
      status: 'connected',
      category: 'Email',
    },
    {
      id: 'twilio',
      name: 'Twilio',
      status: 'pending',
      category: 'SMS',
    },
  ];

  const superAdminUsers = [
    {
      id: 'u1',
      name: 'John Admin',
      email: 'super@pharmacy.com',
      role: 'Super Admin',
      status: 'active',
    },
    {
      id: 'u4',
      name: 'Alice Support',
      email: 'support@pharmacy.com',
      role: 'Support Manager',
      status: 'active',
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <SuperAdminSidebar activeRoute="settings" />

      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader title="Platform Settings" />

        <main className="flex-1 overflow-auto">
          <div className="max-w-6xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">
                Platform Settings
              </h1>
              <p className="text-gray-600 mt-1">
                Manage your SaaS platform configuration
              </p>
            </div>

            {/* Tabs */}
            <div className="mb-6 border-b border-gray-200">
              <div className="flex gap-8 overflow-x-auto">
                {(
                  [
                    'platform',
                    'billing',
                    'security',
                    'integrations',
                    'users',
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
                    {tab === 'platform' && (
                      <>
                        <Globe className="w-4 h-4 inline mr-2" />
                        Platform
                      </>
                    )}
                    {tab === 'billing' && (
                      <>
                        <CreditCard className="w-4 h-4 inline mr-2" />
                        Billing
                      </>
                    )}
                    {tab === 'security' && (
                      <>
                        <Lock className="w-4 h-4 inline mr-2" />
                        Security
                      </>
                    )}
                    {tab === 'integrations' && (
                      <>
                        <Settings className="w-4 h-4 inline mr-2" />
                        Integrations
                      </>
                    )}
                    {tab === 'users' && (
                      <>
                        <Users className="w-4 h-4 inline mr-2" />
                        Users
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Platform Settings */}
            {selectedTab === 'platform' && (
              <div className="max-w-2xl">
                <Card className="p-6 mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    General Configuration
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Platform Name
                      </label>
                      <Input
                        value={platformSettings.platformName}
                        readOnly
                        className="bg-gray-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Version
                      </label>
                      <div className="flex items-center gap-2">
                        <Input
                          value={platformSettings.version}
                          readOnly
                          className="bg-gray-50"
                        />
                        <Badge className="bg-green-100 text-green-800">
                          Latest
                        </Badge>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Environment
                      </label>
                      <Input
                        value={platformSettings.environment}
                        readOnly
                        className="bg-gray-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Max Pharmacies
                      </label>
                      <Input
                        type="number"
                        value={platformSettings.maxPharmacies}
                        readOnly
                        className="bg-gray-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Support Email
                      </label>
                      <Input
                        type="email"
                        value={platformSettings.supportEmail}
                        readOnly
                        className="bg-gray-50"
                      />
                    </div>
                  </div>

                  <Button className="w-full mt-6">Update Settings</Button>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">
                    Maintenance Mode
                  </h3>
                  <label className="flex items-center p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked={false}
                      className="w-4 h-4 rounded"
                    />
                    <span className="ml-4 text-gray-900">
                      Enable maintenance mode (disable all pharmacy access)
                    </span>
                  </label>
                </Card>
              </div>
            )}

            {/* Billing Settings */}
            {selectedTab === 'billing' && (
              <div className="max-w-2xl">
                <Card className="p-6 mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Billing Configuration
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Billing Cycle
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                        <option>Monthly</option>
                        <option>Quarterly</option>
                        <option>Annual</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Currency
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                        <option>USD</option>
                        <option>EUR</option>
                        <option>GBP</option>
                        <option>TZS</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tax Rate (%)
                      </label>
                      <Input type="number" value="10" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Payment Processor
                      </label>
                      <Input
                        value={billingSettings.paymentProcessor}
                        readOnly
                        className="bg-gray-50"
                      />
                    </div>
                  </div>

                  <Button className="w-full mt-6">Save Billing Settings</Button>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">
                    Pricing Plans
                  </h3>
                  <Button className="w-full">Manage Pricing Plans</Button>
                </Card>
              </div>
            )}

            {/* Security Settings */}
            {selectedTab === 'security' && (
              <div className="max-w-2xl space-y-6">
                <Card className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Security Settings
                  </h2>

                  <div className="space-y-6">
                    {[
                      {
                        title: 'Two-Factor Authentication',
                        desc: 'Require 2FA for all super admins',
                        enabled: true,
                      },
                      {
                        title: 'API Rate Limiting',
                        desc: 'Limit API requests to prevent abuse',
                        enabled: true,
                      },
                      {
                        title: 'IP Whitelisting',
                        desc: 'Restrict admin access to specific IPs',
                        enabled: false,
                      },
                      {
                        title: 'Session Timeout',
                        desc: 'Auto-logout after 30 minutes of inactivity',
                        enabled: true,
                      },
                    ].map((setting, idx) => (
                      <label
                        key={idx}
                        className="flex items-center p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={setting.enabled}
                          onChange={() => {}}
                          className="w-4 h-4 rounded"
                        />
                        <div className="ml-4 flex-1">
                          <p className="font-medium text-gray-900">
                            {setting.title}
                          </p>
                          <p className="text-sm text-gray-600">
                            {setting.desc}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>

                  <Button className="w-full mt-6">Save Security Settings</Button>
                </Card>

                <Card className="p-6 border-red-200 bg-red-50">
                  <h3 className="font-semibold text-red-900 mb-4">
                    Danger Zone
                  </h3>
                  <Button variant="destructive" className="w-full">
                    Reset All Data
                  </Button>
                </Card>
              </div>
            )}

            {/* Integrations */}
            {selectedTab === 'integrations' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Third-Party Integrations
                  </h2>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Integration
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {integrations.map(integration => (
                    <Card key={integration.id} className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {integration.name}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {integration.category}
                          </p>
                        </div>
                        <Badge
                          className={
                            integration.status === 'connected'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }
                        >
                          {integration.status === 'connected'
                            ? 'Connected'
                            : 'Pending'}
                        </Badge>
                      </div>

                      <div className="flex gap-2">
                        {integration.status === 'connected' ? (
                          <>
                            <Button variant="outline" size="sm" className="flex-1">
                              <Edit2 className="w-4 h-4 mr-2" />
                              Configure
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </>
                        ) : (
                          <Button className="w-full">Connect</Button>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Users Management */}
            {selectedTab === 'users' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Platform Users
                  </h2>
                  <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Add User
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Platform User</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <Input placeholder="Full Name" />
                        <Input type="email" placeholder="Email Address" />
                        <select className="w-full px-3 py-2 border rounded-md">
                          <option>Select Role</option>
                          <option>Super Admin</option>
                          <option>Support Manager</option>
                          <option>Analyst</option>
                        </select>
                        <Button className="w-full">Add User</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="space-y-4">
                  {superAdminUsers.map(user => (
                    <Card key={user.id} className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">
                            {user.name}
                          </h3>
                          <p className="text-sm text-gray-600">{user.email}</p>
                          <div className="mt-2 flex gap-2">
                            <Badge>{user.role}</Badge>
                            <Badge className="bg-green-100 text-green-800">
                              {user.status}
                            </Badge>
                          </div>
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
          </div>
        </main>
      </div>
    </div>
  );
}
