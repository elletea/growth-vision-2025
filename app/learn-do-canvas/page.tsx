'use client';

import { useState } from 'react';
import Tiles from '@/components/icons/Tiles';
import FoodMenu from '@/components/icons/FoodMenu';
import Form from '@/components/icons/Form';
import Message from '@/components/icons/Message';
import Cash from '@/components/icons/Cash';
import Human from '@/components/icons/Human';
import HumanMultiple from '@/components/icons/HumanMultiple';
import ChartLine from '@/components/icons/ChartLine';
import Store from '@/components/icons/Store';
import SquareRegister from '@/components/icons/SquareRegister';

type CapabilityId = 'payments' | 'team' | 'customers' | 'cash-flow' | 'apps';

interface Capability {
  id: CapabilityId;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  label: string;
  title: string;
  description: string;
}

const capabilities: Capability[] = [
  {
    id: 'payments',
    icon: Cash,
    label: 'Take payments',
    title: 'Take payments',
    description: 'Sell anything in person and online with a point of sale platform that works for whatever you sell.',
  },
  {
    id: 'team',
    icon: HumanMultiple,
    label: 'Manage your team',
    title: 'Manage your team',
    description: 'Add team members, set permissions, and track performance all in one place.',
  },
  {
    id: 'customers',
    icon: Human,
    label: 'Grow your customer base',
    title: 'Grow your customer base',
    description: 'Build lasting relationships with marketing tools, loyalty programs, and customer insights.',
  },
  {
    id: 'cash-flow',
    icon: ChartLine,
    label: 'Control your cash flow',
    title: 'Control your cash flow',
    description: 'Get insights into your business performance and access capital when you need it.',
  },
  {
    id: 'apps',
    icon: Store,
    label: 'Connect your favorite apps',
    title: 'Connect your favorite apps',
    description: 'Integrate with tools you already use to run your business more efficiently.',
  }
];

export default function LearnDoCanvas() {
  const [view, setView] = useState<'home' | 'dashboard' | 'capability' | 'create-business'>('home');
  const [selectedCapability, setSelectedCapability] = useState<CapabilityId>('payments');
  const [amount, setAmount] = useState('0');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [leftWidth, setLeftWidth] = useState(50); // percentage
  const [isDragging, setIsDragging] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#497472');
  const [isLearnCollapsed, setIsLearnCollapsed] = useState(false);
  const [customColors, setCustomColors] = useState<string[]>([]);
  const [selectedBusiness, setSelectedBusiness] = useState<{emoji: string; color: string; name: string} | null>(null);

  const current = capabilities.find(c => c.id === selectedCapability)!;

  const handlePayment = () => {
    alert(`Payment processed!\nAmount: $${amount}\nEmail: ${email}\nNote: ${note}`);
  };

  const handleNumberPress = (num: string) => {
    if (amount === '0') {
      setAmount(num);
    } else {
      setAmount(amount + num);
    }
  };

  const handleBackspace = () => {
    if (amount.length > 1) {
      setAmount(amount.slice(0, -1));
    } else {
      setAmount('0');
    }
  };

  const handleDecimal = () => {
    if (!amount.includes('.')) {
      setAmount(amount + '.');
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const container = e.currentTarget as HTMLElement;
    const rect = container.getBoundingClientRect();
    const sidebarWidth = 80; // 20 * 4px
    const availableWidth = rect.width - sidebarWidth;
    const mouseX = e.clientX - rect.left - sidebarWidth;
    const percentage = (mouseX / availableWidth) * 100;
    setLeftWidth(Math.min(Math.max(percentage, 20), 80));
  };

  const handleDragHandleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isDragging) {
      setIsLearnCollapsed(!isLearnCollapsed);
    }
  };

  const handleDemoBusinessClick = (color: string) => {
    setSelectedColor(color);
    if (!customColors.includes(color)) {
      setCustomColors([...customColors, color]);
    }
  };

  return (
    <div
      className="h-screen flex bg-[#f7f7f7]"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Left Sidebar */}
      <div className="w-20 bg-white border-r border-gray-200 flex flex-col items-center py-6 gap-4">
        {/* Top section */}
        <div className="flex flex-col gap-4">
          <button
            className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${view === 'dashboard' ? 'bg-black' : 'hover:bg-gray-100'}`}
            onClick={() => setView('dashboard')}
          >
            <Tiles size={24} color={view === 'dashboard' ? '#fff' : '#666'} />
          </button>
          <button
            className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${view === 'capability' ? 'bg-black' : 'hover:bg-gray-100'}`}
            onClick={() => setView('capability')}
          >
            <Form size={24} color={view === 'capability' ? '#fff' : '#666'} />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors">
            <Message size={24} color="#666" />
          </button>
        </div>

        <div className="flex-1" />

        {/* Bottom section */}
        <div className="flex flex-col gap-4">
          <button
            className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${view === 'home' ? 'bg-black' : 'hover:bg-gray-100'}`}
            onClick={() => setView('home')}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="4" y="4" width="16" height="16" rx="3" stroke={view === 'home' ? '#fff' : '#666'} strokeWidth="2"/>
              <rect x="9" y="9" width="6" height="6" rx="1" fill={view === 'home' ? '#fff' : '#666'}/>
            </svg>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors">
            <SquareRegister size={24} color="#666" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors">
            <Store size={24} color="#666" />
          </button>
          <button
            className="w-10 h-10 flex items-center justify-center rounded-lg transition-colors overflow-hidden"
            style={{ backgroundColor: selectedBusiness?.color || '#f3f4f6' }}
            onClick={() => setView('create-business')}
          >
            {selectedBusiness ? (
              <span className="text-[20px]">{selectedBusiness.emoji}</span>
            ) : (
              <span className="text-[24px] text-gray-400">+</span>
            )}
          </button>
        </div>
      </div>

      {view === 'home' && (
        <div className="flex-1 bg-white overflow-y-auto">
          <div className="min-h-full flex flex-col items-center justify-center p-16">
            <div className="text-center mb-16">
              <h1
                className="text-[32px] leading-[1.2] text-black mb-4"
                style={{ fontFamily: 'ExactBlock, sans-serif' }}
              >
                Start selling in seconds
              </h1>
              <p
                className="text-[18px] text-gray-600"
                style={{ fontFamily: 'CashSans, sans-serif' }}
              >
                Choose a business type to explore
              </p>
            </div>

            <div className="flex gap-[30px] items-center">
              {/* Burger Joint Bistro */}
              <button
                className="flex flex-col gap-[10px] items-start hover:opacity-80 transition-opacity"
                onClick={() => {
                  setSelectedBusiness({emoji: '🍔', color: '#ff87be', name: 'Burger Joint Bistro'});
                  setView('dashboard');
                }}
              >
                <div className="h-[203px] w-[162px] bg-[#ff87be] rounded-[8px] overflow-hidden flex items-center justify-center">
                  <div className="text-[48px]">🍔</div>
                </div>
                <div className="flex flex-col items-start leading-[1.5]">
                  <p className="text-[8px] text-gray-500 tracking-wider" style={{ fontFamily: 'CashSans, sans-serif' }}>
                    FOOD & BEVERAGE
                  </p>
                  <p className="text-[10px] text-black font-semibold" style={{ fontFamily: 'CashSans, sans-serif' }}>
                    Burger Joint Bistro
                  </p>
                </div>
              </button>

              {/* Salon Berry */}
              <button
                className="flex flex-col gap-[10px] items-start hover:opacity-80 transition-opacity"
                onClick={() => {
                  setSelectedBusiness({emoji: '✋', color: '#4d00ff', name: 'Salon Berry'});
                  setView('dashboard');
                }}
              >
                <div className="h-[203px] w-[162px] bg-[#4d00ff] rounded-[8px] overflow-hidden flex items-center justify-center">
                  <div className="text-[48px]">✋</div>
                </div>
                <div className="flex flex-col items-start leading-[1.5]">
                  <p className="text-[8px] text-gray-500 tracking-wider" style={{ fontFamily: 'CashSans, sans-serif' }}>
                    BEAUTY
                  </p>
                  <p className="text-[10px] text-black font-semibold" style={{ fontFamily: 'CashSans, sans-serif' }}>
                    Salon Berry
                  </p>
                </div>
              </button>

              {/* Retro Vintage */}
              <button
                className="flex flex-col gap-[10px] items-start hover:opacity-80 transition-opacity"
                onClick={() => {
                  setSelectedBusiness({emoji: '🎨', color: '#2563eb', name: 'Retro Vintage'});
                  setView('dashboard');
                }}
              >
                <div className="h-[203px] w-[162px] bg-blue-600 rounded-[8px] overflow-hidden flex items-center justify-center">
                  <div className="text-[48px]">🎨</div>
                </div>
                <div className="flex flex-col items-start leading-[1.5]">
                  <p className="text-[8px] text-gray-500 tracking-wider" style={{ fontFamily: 'CashSans, sans-serif' }}>
                    RETAIL
                  </p>
                  <p className="text-[10px] text-black font-semibold" style={{ fontFamily: 'CashSans, sans-serif' }}>
                    Retro Vintage
                  </p>
                </div>
              </button>

              {/* Wolfie Wolves */}
              <button
                className="flex flex-col gap-[10px] items-start hover:opacity-80 transition-opacity"
                onClick={() => {
                  setSelectedBusiness({emoji: '🍀', color: '#224d2e', name: 'Wolfie Wolves'});
                  setView('dashboard');
                }}
              >
                <div className="h-[203px] w-[162px] bg-[#224d2e] rounded-[8px] overflow-hidden flex items-center justify-center">
                  <div className="text-[48px]">🍀</div>
                </div>
                <div className="flex flex-col items-start leading-[1.5]">
                  <p className="text-[8px] text-gray-500 tracking-wider" style={{ fontFamily: 'CashSans, sans-serif' }}>
                    SERVICES
                  </p>
                  <p className="text-[10px] text-black font-semibold" style={{ fontFamily: 'CashSans, sans-serif' }}>
                    Wolfie Wolves
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {view === 'dashboard' && (
        <div className="flex-1 bg-white overflow-y-auto">
          <div className="min-h-full flex items-center justify-center p-16">
            <div className="grid grid-cols-3 gap-6 w-full max-w-5xl">
            {/* Locations */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow aspect-square flex flex-col">
              <h3 className="text-[18px] font-medium mb-1 text-black" style={{ fontFamily: 'CashSans, sans-serif' }}>
                Locations
              </h3>
              <p className="text-[14px] text-gray-500" style={{ fontFamily: 'CashSans, sans-serif' }}>
                1
              </p>
              <div className="mt-auto">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-[14px] text-black" style={{ fontFamily: 'CashSans, sans-serif' }}>
                    St. James Street
                  </span>
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow aspect-square flex flex-col">
              <h3 className="text-[18px] font-medium mb-1 text-black" style={{ fontFamily: 'CashSans, sans-serif' }}>
                Items
              </h3>
              <p className="text-[14px] text-gray-500 mb-2" style={{ fontFamily: 'CashSans, sans-serif' }}>
                24 items
              </p>
              <div className="mt-auto">
                <div className="text-[14px] text-gray-500" style={{ fontFamily: 'CashSans, sans-serif' }}>
                  Running low
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[14px] text-black" style={{ fontFamily: 'CashSans, sans-serif' }}>
                    Croissants
                  </span>
                  <span className="text-[14px] text-red-500 font-semibold" style={{ fontFamily: 'CashSans, sans-serif' }}>
                    2
                  </span>
                </div>
              </div>
            </div>

            {/* Reporting */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow aspect-square flex flex-col">
              <h3 className="text-[18px] font-medium mb-1 text-black" style={{ fontFamily: 'CashSans, sans-serif' }}>
                Reporting
              </h3>
              <p className="text-[14px] text-gray-500" style={{ fontFamily: 'CashSans, sans-serif' }}>
                12 reports
              </p>
            </div>

            {/* Staff */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow aspect-square flex flex-col">
              <h3 className="text-[18px] font-medium mb-1 text-black" style={{ fontFamily: 'CashSans, sans-serif' }}>
                Staff
              </h3>
              <p className="text-[14px] text-gray-500" style={{ fontFamily: 'CashSans, sans-serif' }}>
                5 team members
              </p>
            </div>

            {/* Customers */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow aspect-square flex flex-col">
              <h3 className="text-[18px] font-medium mb-1 text-black" style={{ fontFamily: 'CashSans, sans-serif' }}>
                Customers
              </h3>
              <p className="text-[14px] text-gray-500" style={{ fontFamily: 'CashSans, sans-serif' }}>
                4,301 actives
              </p>
            </div>

            {/* Money */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow aspect-square flex flex-col">
              <h3 className="text-[18px] font-medium mb-1 text-black" style={{ fontFamily: 'CashSans, sans-serif' }}>
                Money
              </h3>
            </div>

            {/* Add new tile */}
            <div className="bg-white border-2 border-dashed border-gray-200 rounded-2xl p-6 flex items-center justify-center hover:border-gray-300 transition-colors cursor-pointer aspect-square">
              <span className="text-[32px] text-gray-300">+</span>
            </div>
          </div>
          </div>
        </div>
      )}

      {view === 'capability' && (
        <>
          {/* Learn Canvas */}
          <div
            className="bg-white flex flex-col overflow-hidden transition-all duration-500 ease-in-out"
            style={{ width: isLearnCollapsed ? '0%' : `${leftWidth}%` }}
          >
        <div className="px-12 pt-10 pb-6">
          <p
            className="text-[12px] tracking-[1px] text-[#959595] mb-6"
            style={{ fontFamily: 'CashSans, sans-serif', fontWeight: 500 }}
          >
            CAPABILITIES &gt; PAYMENTS
          </p>

          <h1
            className="text-[20px] leading-normal text-black mb-2"
            style={{ fontFamily: 'CashSans, sans-serif', fontWeight: 500 }}
          >
            {current.title}
          </h1>
          <p
            className="text-[18px] leading-[1.5] text-black"
            style={{ fontFamily: 'CashSans, sans-serif' }}
          >
            {current.description}
          </p>
        </div>

        {/* Capability List */}
        <div className="px-12 mt-auto pb-8">
          <div className="space-y-5">
            {capabilities.filter(c => c.id !== selectedCapability).map((capability) => {
              return (
                <button
                  key={capability.id}
                  onClick={() => setSelectedCapability(capability.id)}
                  className="block text-left"
                >
                  <p
                    className="text-[20px] leading-normal text-[#666666] hover:text-black transition-colors"
                    style={{ fontFamily: 'CashSans, sans-serif', fontWeight: 500 }}
                  >
                    {capability.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Action Canvas */}
      <div className="flex-1 bg-[#f7f7f7] overflow-hidden relative">
        <div className="h-full flex items-center justify-center p-6">
          {/* Content Area with border and rounded corners */}
          <div className="bg-[#fdfdfd] border border-[rgba(0,0,0,0.05)] rounded-[32px] h-[calc(100%-32px)] w-full flex items-center justify-center p-8 relative transition-all duration-300">
            {/* Drag Handle - floating over the box */}
            <div
              className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-12 bg-gray-400/80 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-gray-500/80 transition-all duration-200 z-20 group"
              onMouseDown={handleMouseDown}
              onClick={handleDragHandleClick}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`transition-transform duration-300 ${isLearnCollapsed ? 'rotate-180' : ''}`}
              >
                <path
                  d="M8 3L5 6L8 9"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.6"
                />
              </svg>
            </div>
            {selectedCapability === 'payments' && (
              <div className="bg-white border border-[#333333] rounded-[24px] p-8 flex items-center justify-center shadow-md overflow-y-auto transition-all duration-300 hover:shadow-lg" style={{ height: 'min(680px, 85vh)', width: '100%', maxWidth: 'min(600px, 90%)' }}>
                <div className="bg-gradient-to-br from-emerald-900 via-teal-800 to-yellow-700 absolute inset-0 rounded-[24px] transition-opacity duration-300" />
                <div className="w-full relative z-10 flex flex-col">
                  <div className="text-center mb-8">
                    <div
                      className="text-[clamp(48px,6vw,64px)] leading-none text-white font-medium transition-all duration-200"
                      style={{ fontFamily: 'CashSans, sans-serif' }}
                    >
                      ${amount}
                    </div>
                  </div>

                  {/* Number Pad */}
                  <div className="grid grid-cols-3 gap-2.5 mb-6 mx-auto w-[240px]">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
                      <button
                        key={num}
                        onClick={() => handleNumberPress(num)}
                        className="h-14 bg-white/10 backdrop-blur-sm border border-white/30 rounded-xl text-white text-[20px] font-medium hover:bg-white/20 active:scale-95 transition-all duration-150"
                        style={{ fontFamily: 'CashSans, sans-serif' }}
                      >
                        {num}
                      </button>
                    ))}
                    <button
                      onClick={handleDecimal}
                      className="h-14 bg-white/10 backdrop-blur-sm border border-white/30 rounded-xl text-white text-[20px] font-medium hover:bg-white/20 active:scale-95 transition-all duration-150"
                      style={{ fontFamily: 'CashSans, sans-serif' }}
                    >
                      .
                    </button>
                    <button
                      onClick={() => handleNumberPress('0')}
                      className="h-14 bg-white/10 backdrop-blur-sm border border-white/30 rounded-xl text-white text-[20px] font-medium hover:bg-white/20 active:scale-95 transition-all duration-150"
                      style={{ fontFamily: 'CashSans, sans-serif' }}
                    >
                      0
                    </button>
                    <button
                      onClick={handleBackspace}
                      className="h-14 bg-white/10 backdrop-blur-sm border border-white/30 rounded-xl text-white text-[16px] font-medium hover:bg-white/20 active:scale-95 transition-all duration-150 flex items-center justify-center"
                      style={{ fontFamily: 'CashSans, sans-serif' }}
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 11H7.83L10.41 8.41L9 7L4 12L9 17L10.41 15.59L7.83 13H19V11Z" fill="white" />
                      </svg>
                    </button>
                  </div>

                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Recipient's email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-5 py-3 bg-white/10 backdrop-blur-sm border border-white/30 rounded-[16px] text-white placeholder-white/60 text-[14px] focus:outline-none focus:ring-2 focus:ring-white/40 focus:bg-white/15 transition-all duration-200"
                      style={{ fontFamily: 'CashSans, sans-serif' }}
                    />

                    <input
                      type="text"
                      placeholder="What's it for?"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full px-5 py-3 bg-white/10 backdrop-blur-sm border border-white/30 rounded-[16px] text-white placeholder-white/60 text-[14px] focus:outline-none focus:ring-2 focus:ring-white/40 focus:bg-white/15 transition-all duration-200"
                      style={{ fontFamily: 'CashSans, sans-serif' }}
                    />

                    <div className="flex gap-3 pt-4">
                      <button className="w-11 h-11 flex items-center justify-center bg-white/10 backdrop-blur-sm border border-white/30 rounded-full hover:bg-white/20 active:scale-95 transition-all duration-200">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="2" y="2" width="6" height="6" fill="white" />
                          <rect x="12" y="2" width="6" height="6" fill="white" />
                          <rect x="2" y="12" width="6" height="6" fill="white" />
                          <rect x="14" y="14" width="2" height="2" fill="white" />
                          <rect x="12" y="12" width="2" height="2" fill="white" />
                          <rect x="16" y="12" width="2" height="2" fill="white" />
                          <rect x="12" y="16" width="2" height="2" fill="white" />
                        </svg>
                      </button>
                      <button
                        onClick={handlePayment}
                        className="flex-1 px-8 py-3 bg-white text-black rounded-full text-[15px] font-semibold hover:bg-white/90 active:scale-[0.98] transition-all duration-200"
                        style={{ fontFamily: 'CashSans, sans-serif' }}
                      >
                        Take payment
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedCapability !== 'payments' && (
              <div className="bg-white border border-[#333333] rounded-[24px] p-12 flex items-center justify-center text-center shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg" style={{ height: 'min(560px, 80vh)', width: '100%', maxWidth: 'min(600px, 90%)' }}>
                <div className="bg-gradient-to-br from-emerald-900 via-teal-800 to-yellow-700 absolute inset-0 rounded-[24px] transition-opacity duration-300" />
                <div className="relative z-10">
                  <p
                    className="text-white/50 text-[18px] transition-colors duration-200"
                    style={{ fontFamily: 'CashSans, sans-serif' }}
                  >
                    Interactive demo coming soon
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
        </>
      )}

      {view === 'create-business' && (
        <div className="flex-1 bg-white overflow-y-auto">
          <div className="min-h-full flex items-center justify-center p-16">
            <div className="flex flex-col gap-[100px] items-center">
              {/* Brand customization section */}
              <div className="flex flex-col gap-[30px] items-center">
                {/* Placeholder for seller brand */}
                <div
                  className="h-[300px] w-[239px] rounded-[32px] border border-gray-200 transition-colors duration-300"
                  style={{ backgroundColor: selectedColor }}
                />

                {/* Color palette selector */}
                <div className="flex gap-[20px] items-center">
                  <div className="flex gap-[10px] items-center">
                    <button
                      className="w-[24px] h-[24px] bg-[#497472] rounded-full hover:ring-2 hover:ring-offset-2 hover:ring-gray-300 transition-all"
                      onClick={() => setSelectedColor('#497472')}
                    />
                    <button
                      className="w-[24px] h-[24px] bg-[#ceade3] rounded-full hover:ring-2 hover:ring-offset-2 hover:ring-gray-300 transition-all"
                      onClick={() => setSelectedColor('#ceade3')}
                    />
                    <button
                      className="w-[24px] h-[24px] bg-[#2a58b5] rounded-full hover:ring-2 hover:ring-offset-2 hover:ring-gray-300 transition-all"
                      onClick={() => setSelectedColor('#2a58b5')}
                    />
                    <button
                      className="w-[24px] h-[24px] bg-[#f1a056] rounded-full hover:ring-2 hover:ring-offset-2 hover:ring-gray-300 transition-all"
                      onClick={() => setSelectedColor('#f1a056')}
                    />
                    <button
                      className="w-[20px] h-[20px] bg-white border-2 border-white rounded-full hover:ring-2 hover:ring-offset-2 hover:ring-gray-300 transition-all"
                      onClick={() => setSelectedColor('#ffffff')}
                    />
                  </div>
                  <div className="h-0 w-[34px] border-t border-gray-200" />
                  {customColors.map((color, index) => (
                    <button
                      key={`custom-${index}`}
                      className="w-[24px] h-[24px] rounded-full hover:ring-2 hover:ring-offset-2 hover:ring-gray-300 transition-all"
                      style={{ backgroundColor: color }}
                      onClick={() => setSelectedColor(color)}
                    />
                  ))}
                  {customColors.length === 0 && (
                    <button className="w-[24px] h-[24px] rounded-full overflow-hidden hover:ring-2 hover:ring-offset-2 hover:ring-gray-300 transition-all flex items-center justify-center">
                      <span className="text-[14px] text-gray-400">+</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Demo businesses section */}
              <div className="flex flex-col gap-[20px] items-center">
                <p className="text-[14px] text-gray-500" style={{ fontFamily: 'CashSans, sans-serif' }}>
                  Or start with a demo business
                </p>
                <div className="flex gap-[30px] items-center">
                  {/* Burger Joint Bistro */}
                  <button
                    className="flex flex-col gap-[10px] items-start hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedBusiness({emoji: '🍔', color: '#ff87be', name: 'Burger Joint Bistro'})}
                  >
                    <div className="h-[203px] w-[162px] bg-[#ff87be] rounded-[8px] overflow-hidden flex items-center justify-center">
                      <div className="text-[48px]">🍔</div>
                    </div>
                    <div className="flex flex-col items-start leading-[1.5]">
                      <p className="text-[8px] text-gray-500 tracking-wider" style={{ fontFamily: 'CashSans, sans-serif' }}>
                        FOOD & BEVERAGE
                      </p>
                      <p className="text-[10px] text-black font-semibold" style={{ fontFamily: 'CashSans, sans-serif' }}>
                        Burger Joint Bistro
                      </p>
                    </div>
                  </button>

                  {/* Salon Berry */}
                  <button
                    className="flex flex-col gap-[10px] items-start hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedBusiness({emoji: '✋', color: '#4d00ff', name: 'Salon Berry'})}
                  >
                    <div className="h-[203px] w-[162px] bg-[#4d00ff] rounded-[8px] overflow-hidden flex items-center justify-center">
                      <div className="text-[48px]">✋</div>
                    </div>
                    <div className="flex flex-col items-start leading-[1.5]">
                      <p className="text-[8px] text-gray-500 tracking-wider" style={{ fontFamily: 'CashSans, sans-serif' }}>
                        BEAUTY
                      </p>
                      <p className="text-[10px] text-black font-semibold" style={{ fontFamily: 'CashSans, sans-serif' }}>
                        Salon Berry
                      </p>
                    </div>
                  </button>

                  {/* Retro Vintage */}
                  <button
                    className="flex flex-col gap-[10px] items-start hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedBusiness({emoji: '🎨', color: '#2563eb', name: 'Retro Vintage'})}
                  >
                    <div className="h-[203px] w-[162px] bg-blue-600 rounded-[8px] overflow-hidden flex items-center justify-center">
                      <div className="text-[48px]">🎨</div>
                    </div>
                    <div className="flex flex-col items-start leading-[1.5]">
                      <p className="text-[8px] text-gray-500 tracking-wider" style={{ fontFamily: 'CashSans, sans-serif' }}>
                        RETAIL
                      </p>
                      <p className="text-[10px] text-black font-semibold" style={{ fontFamily: 'CashSans, sans-serif' }}>
                        Retro Vintage
                      </p>
                    </div>
                  </button>

                  {/* Wolfie Wolves */}
                  <button
                    className="flex flex-col gap-[10px] items-start hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedBusiness({emoji: '🍀', color: '#224d2e', name: 'Wolfie Wolves'})}
                  >
                    <div className="h-[203px] w-[162px] bg-[#224d2e] rounded-[8px] overflow-hidden flex items-center justify-center">
                      <div className="text-[48px]">🍀</div>
                    </div>
                    <div className="flex flex-col items-start leading-[1.5]">
                      <p className="text-[8px] text-gray-500 tracking-wider" style={{ fontFamily: 'CashSans, sans-serif' }}>
                        SERVICES
                      </p>
                      <p className="text-[10px] text-black font-semibold" style={{ fontFamily: 'CashSans, sans-serif' }}>
                        Wolfie Wolves
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
