'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShopHeader } from '@/components/shop/shop-header';
import { BottomNav } from '@/components/shop/bottom-nav';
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
  ChevronLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Heart,
  Clock,
  LogOut,
  Edit2,
  Save,
  X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

// Mock user data
const userData = {
  id: 'c1',
  name: 'Alice Customer',
  email: 'alice@email.com',
  phone: '+1 555 123 4567',
  avatar: '/avatars/customer.jpg',
  addresses: [
    {
      id: 'addr1',
      fullName: 'Alice Customer',
      type: 'Home',
      street: '789 Elm Street, Apt 4B',
      city: 'Downtown',
      landmark: 'Near Central Park',
      isDefault: true,
    },
    {
      id: 'addr2',
      fullName: 'Alice Customer',
      type: 'Work',
      street: '456 Office Plaza',
      city: 'Business District',
      landmark: 'Near Metro Station',
      isDefault: false,
    },
  ],
  savedItems: [
    {
      id: 'prod1',
      name: 'Paracetamol 500mg',
      category: 'medicines',
      price: 8.99,
    },
    {
      id: 'prod5',
      name: 'Moisturizing Face Cream',
      category: 'cosmetics',
      price: 24.99,
    },
  ],
  preferences: {
    notifications: true,
    newsletter: true,
    promotions: true,
  },
};

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState(userData);
  const [selectedTab, setSelectedTab] = useState<
    'personal' | 'addresses' | 'saved' | 'preferences'
  >('personal');

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, this would save to the backend
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <ShopHeader />

      <main className="max-w-4xl mx-auto px-4 py-6 pb-28">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/shop"
            className="flex items-center text-teal-600 hover:text-teal-700 mb-4"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Shop</span>
          </Link>

          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900">My Account</h1>
            {!isEditing && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
              >
                <Edit2 className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <div className="flex gap-8 overflow-x-auto">
            {(['personal', 'addresses', 'saved', 'preferences'] as const).map(
              tab => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`px-4 py-3 font-medium border-b-2 transition-colors whitespace-nowrap ${
                    selectedTab === tab
                      ? 'border-teal-600 text-teal-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab === 'personal' && 'Personal Info'}
                  {tab === 'addresses' && 'Addresses'}
                  {tab === 'saved' && 'Saved Items'}
                  {tab === 'preferences' && 'Preferences'}
                </button>
              )
            )}
          </div>
        </div>

        {/* Personal Info Tab */}
        {selectedTab === 'personal' && (
          <div className="max-w-2xl">
            <Card className="p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Personal Information
              </h2>

              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Full Name
                  </label>
                  {isEditing ? (
                    <Input
                      value={editedData.name}
                      onChange={(e) =>
                        setEditedData({
                          ...editedData,
                          name: e.target.value,
                        })
                      }
                    />
                  ) : (
                    <p className="text-gray-900">{userData.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email Address
                  </label>
                  {isEditing ? (
                    <Input
                      type="email"
                      value={editedData.email}
                      onChange={(e) =>
                        setEditedData({
                          ...editedData,
                          email: e.target.value,
                        })
                      }
                    />
                  ) : (
                    <p className="text-gray-900">{userData.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Phone Number
                  </label>
                  {isEditing ? (
                    <Input
                      type="tel"
                      value={editedData.phone}
                      onChange={(e) =>
                        setEditedData({
                          ...editedData,
                          phone: e.target.value,
                        })
                      }
                    />
                  ) : (
                    <p className="text-gray-900">{userData.phone}</p>
                  )}
                </div>

                {/* Member Since */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Clock className="w-4 h-4 inline mr-2" />
                    Member Since
                  </label>
                  <p className="text-gray-900">June 2024</p>
                </div>
              </div>

              {isEditing && (
                <div className="flex gap-3 mt-8">
                  <Button onClick={handleSave} className="flex-1">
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

            {/* Security */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Security</h3>
              <Button variant="outline" className="w-full">
                Change Password
              </Button>
            </Card>
          </div>
        )}

        {/* Addresses Tab */}
        {selectedTab === 'addresses' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Saved Addresses
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm">Add New Address</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Address</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Input placeholder="Full Name" />
                    <Input placeholder="Street Address" />
                    <Input placeholder="City" />
                    <Input placeholder="Landmark (optional)" />
                    <select className="w-full px-3 py-2 border rounded-md">
                      <option>Home</option>
                      <option>Work</option>
                      <option>Other</option>
                    </select>
                    <Button className="w-full">Add Address</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-4">
              {userData.addresses.map(addr => (
                <Card key={addr.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900">
                          {addr.type}
                        </h3>
                        {addr.isDefault && (
                          <Badge className="bg-teal-100 text-teal-800">
                            Default
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600">
                        Delete
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600">
                    <p className="font-medium text-gray-900">
                      {addr.fullName}
                    </p>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <div>
                        <p>{addr.street}</p>
                        <p>{addr.city}</p>
                        {addr.landmark && (
                          <p className="text-gray-500">
                            Landmark: {addr.landmark}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Saved Items Tab */}
        {selectedTab === 'saved' && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Saved Items
            </h2>

            {userData.savedItems.length > 0 ? (
              <div className="space-y-4">
                {userData.savedItems.map(item => (
                  <Card key={item.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {item.category}
                        </p>
                      </div>
                      <div className="text-right mr-4">
                        <p className="font-semibold text-gray-900">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-teal-600 hover:bg-teal-700">
                          Add to Cart
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Heart className="w-4 h-4 text-red-600 fill-red-600" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center">
                <Heart className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No saved items yet</p>
              </Card>
            )}
          </div>
        )}

        {/* Preferences Tab */}
        {selectedTab === 'preferences' && (
          <div className="max-w-2xl">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Notification Preferences
              </h2>

              <div className="space-y-6">
                {[
                  {
                    key: 'notifications',
                    title: 'Order Updates',
                    desc: 'Get notified about your order status',
                  },
                  {
                    key: 'newsletter',
                    title: 'Newsletter',
                    desc: 'Receive our weekly health tips',
                  },
                  {
                    key: 'promotions',
                    title: 'Promotions & Offers',
                    desc: 'Get notified about special discounts',
                  },
                ].map(pref => (
                  <label
                    key={pref.key}
                    className="flex items-center p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={
                        userData.preferences[
                          pref.key as keyof typeof userData.preferences
                        ]
                      }
                      onChange={() => {}}
                      className="w-4 h-4 rounded"
                    />
                    <div className="ml-4 flex-1">
                      <p className="font-medium text-gray-900">{pref.title}</p>
                      <p className="text-sm text-gray-600">{pref.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </Card>

            {/* Sign Out */}
            <Button
              variant="destructive"
              className="w-full mt-6"
              asChild
            >
              <Link href="/login">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Link>
            </Button>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
