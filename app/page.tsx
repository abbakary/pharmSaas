'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  ShoppingCart,
  BarChart3,
  Shield,
  Zap,
  Users,
  MapPin,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

export default function LandingPage() {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginType, setLoginType] = useState<'customer' | 'admin' | 'super'>('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (type: 'customer' | 'admin' | 'super') => {
    // Mock navigation
    if (type === 'customer') {
      window.location.href = '/shop';
    } else if (type === 'admin') {
      window.location.href = '/admin/dashboard';
    } else {
      window.location.href = '/super-admin';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-gray-900">
              SmartPharmacy
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={() => {
                setLoginType('customer');
                setShowLoginModal(true);
              }}
            >
              Customer Login
            </Button>
            <Button
              onClick={() => {
                setLoginType('admin');
                setShowLoginModal(true);
              }}
            >
              Staff Portal
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            The Complete Pharmacy
            <span className="block text-teal-600">Management Platform</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Everything you need to run a successful pharmacy: inventory management,
            theft detection, customer experience, and business intelligence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => {
                setLoginType('customer');
                setShowLoginModal(true);
              }}
            >
              Shop Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                setLoginType('admin');
                setShowLoginModal(true);
              }}
            >
              Admin Dashboard
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Powerful Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <ShoppingCart className="w-8 h-8" />,
                title: 'PWA Customer App',
                desc: 'Installable app-like experience. Works offline with push notifications.',
              },
              {
                icon: <BarChart3 className="w-8 h-8" />,
                title: 'Smart Analytics',
                desc: 'Real-time insights into sales, inventory, and customer behavior.',
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'Theft Detection',
                desc: 'AI-powered system to identify suspicious patterns and stock mismatches.',
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'Multi-Tenant SaaS',
                desc: 'Manage multiple pharmacies from a single platform.',
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: 'Real-Time Alerts',
                desc: 'Instant notifications for low stock, expiring products, and suspicious activity.',
              },
              {
                icon: <MapPin className="w-8 h-8" />,
                title: 'Location Intelligence',
                desc: 'Understand customer hotspots and optimize delivery routes.',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-lg border border-gray-200 hover:border-teal-600 transition-colors"
              >
                <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-lg flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Pharmacy Setup',
                desc: 'Create your pharmacy account and configure your inventory system.',
                action: 'Staff Portal',
              },
              {
                step: '2',
                title: 'Customer Shopping',
                desc: 'Customers browse and order medicines via the PWA app or web.',
                action: 'Shop App',
              },
              {
                step: '3',
                title: 'Real-Time Management',
                desc: 'Track inventory, monitor alerts, and analyze business performance.',
                action: 'Dashboard',
              },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="flex flex-col h-full">
                  <div className="w-12 h-12 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-6">{item.desc}</p>
                  <Button variant="outline" className="mt-auto">
                    {item.action}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                {idx < 2 && (
                  <div className="hidden md:block absolute -right-4 top-8 text-teal-300 text-3xl">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Why Choose SmartPharmacy?
          </h2>

          <div className="space-y-4">
            {[
              'Affordable pricing for pharmacies of all sizes',
              'Industry-leading theft detection and security',
              'Offline support for unreliable internet areas',
              'Mobile-first design for busy pharmacists',
              'Real-time inventory tracking and alerts',
              '24/7 customer support',
              'Built for East African markets (M-Pesa, Tigo Pesa)',
              'Easy staff training with intuitive interface',
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-white p-4 rounded-lg">
                <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0" />
                <span className="text-gray-900">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-teal-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Transform Your Pharmacy?
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Join pharmacies across Africa who are already using SmartPharmacy to
            improve their operations and customer experience.
          </p>
          <Button
            size="lg"
            className="bg-white text-teal-600 hover:bg-gray-100"
            onClick={() => {
              setLoginType('admin');
              setShowLoginModal(true);
            }}
          >
            Get Started Free
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {loginType === 'customer' && 'Customer Login'}
              {loginType === 'admin' && 'Staff Portal'}
              {loginType === 'super' && 'Super Admin'}
            </h2>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <Button
              className="w-full mb-4"
              onClick={() => handleLogin(loginType)}
            >
              Sign In
            </Button>

            {loginType === 'customer' && (
              <p className="text-center text-sm text-gray-600 mb-4">
                Don't have an account?{' '}
                <button className="text-teal-600 hover:underline font-medium">
                  Create one
                </button>
              </p>
            )}

            <div className="flex gap-2 mb-6">
              <Button
                variant={loginType === 'customer' ? 'default' : 'outline'}
                className="flex-1"
                onClick={() => setLoginType('customer')}
              >
                Customer
              </Button>
              <Button
                variant={loginType === 'admin' ? 'default' : 'outline'}
                className="flex-1"
                onClick={() => setLoginType('admin')}
              >
                Staff
              </Button>
              <Button
                variant={loginType === 'super' ? 'default' : 'outline'}
                className="flex-1"
                onClick={() => setLoginType('super')}
              >
                Admin
              </Button>
            </div>

            <Button
              variant="outline"
              className="w-full"
              onClick={() => setShowLoginModal(false)}
            >
              Close
            </Button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-4">SmartPharmacy</h4>
              <p className="text-sm">
                The complete pharmacy management platform.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <p className="text-center text-sm">
              © 2024 SmartPharmacy. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
