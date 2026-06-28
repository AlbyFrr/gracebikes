import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Bike3D from './components/Bike3D';
import { 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X, 
  Wrench, 
  Search, 
  Award, 
  Info,
  Calendar,
  Layers,
  Fuel,
  Compass,
  Sliders,
  Check,
  Sun,
  Moon
} from 'lucide-react';

// Mock Inventory Data (Technical metallic specs)
const BIKES = [
  {
    id: 1,
    name: 'BMW R 1250 GS Adventure',
    category: 'Adventure',
    year: 2023,
    price: '₹23,40,000',
    color: 'Triple Black Edition',
    mileage: '4,200 km',
    engine: '1254 cc',
    power: '136 HP',
    transmission: '6-speed manual',
    owners: 1,
    specs: {
      ecu: 'Checked & Calibrated',
      tires: 'Metzeler Karoo 3 (90% life)',
      service: 'Done at BMW Motorrad Chennai (May 2026)',
      warranty: 'BMW Premium Selection Warranty (12 months)'
    }
  },
  {
    id: 2,
    name: 'Kawasaki Ninja ZX-10R',
    category: 'Superbike',
    year: 2022,
    price: '₹18,50,000',
    color: 'Lime Green / Carbon Gray',
    mileage: '6,800 km',
    engine: '998 cc',
    power: '203 HP',
    transmission: '6-speed manual with Quickshifter',
    owners: 1,
    specs: {
      ecu: 'Stock ECU, Diagnostic Clean',
      tires: 'Pirelli Diablo Supercorsa SP V3 (85% life)',
      service: 'Done at Kawasaki Chennai (March 2026)',
      warranty: 'Showroom Engine Warranty (6 months)'
    }
  },
  {
    id: 3,
    name: 'Harley-Davidson Fat Boy 114',
    category: 'Cruiser',
    year: 2021,
    price: '₹16,80,000',
    color: 'Vivid Black / Chrome Trim',
    mileage: '8,100 km',
    engine: '1868 cc',
    power: '94 HP',
    transmission: '6-speed cruise drive',
    owners: 2,
    specs: {
      ecu: 'FuelPak FP3 Tuned',
      tires: 'Michelin Scorcher 11 (80% life)',
      service: 'Done at HD Chennai (April 2026)',
      warranty: 'Showroom Engine Warranty (6 months)'
    }
  },
  {
    id: 4,
    name: 'Ducati Monster 937',
    category: 'Premium Commuter',
    year: 2023,
    price: '₹11,20,000',
    color: 'Ducati Red',
    mileage: '3,100 km',
    engine: '937 cc',
    power: '111 HP',
    transmission: '6-speed with Quickshifter',
    owners: 1,
    specs: {
      ecu: 'Diagnostic Clear, Updated Map',
      tires: 'Pirelli Diablo Rosso IV (90% life)',
      service: 'Done at Ducati Bengaluru (Feb 2026)',
      warranty: 'Factory Warranty active till Dec 2026'
    }
  },
  {
    id: 5,
    name: 'Triumph Bonneville T120',
    category: 'Cruiser',
    year: 2022,
    price: '₹9,80,000',
    color: 'Jet Black & Fusion White',
    mileage: '10,500 km',
    engine: '1200 cc',
    power: '80 HP',
    transmission: '6-speed manual',
    owners: 1,
    specs: {
      ecu: 'Stock Map, Diagnostic Clean',
      tires: 'Pirelli Phantom Sportscomp (75% life)',
      service: 'Done at Triumph Chennai (Jan 2026)',
      warranty: 'Showroom Engine Warranty (6 months)'
    }
  },
  {
    id: 6,
    name: 'KTM 390 Adventure',
    category: 'Adventure',
    year: 2022,
    price: '₹3,20,000',
    color: 'Factory Orange / Blue',
    mileage: '12,000 km',
    engine: '373 cc',
    power: '43 HP',
    transmission: '6-speed with Quickshifter+',
    owners: 1,
    specs: {
      ecu: 'Updated Quickshifter Firmware',
      tires: 'Metzeler Tourance (70% life)',
      service: 'Done at KTM Madipakkam (June 2026)',
      warranty: 'Showroom Engine Warranty (3 months)'
    }
  }
];

const CHECKPOINTS = [
  { title: 'Engine & Diagnostics', desc: 'Compression tests, ECU diagnostic scan, valve clearances, and fluid analysis.' },
  { title: 'Chassis & Suspension', desc: 'Frame alignment check, fork seals inspection, and swingarm bearing clearance.' },
  { title: 'Braking & Control', desc: 'Brake pad thickness, ABS calibration, master cylinder pressure, and disc runout.' },
  { title: 'Electrical Systems', desc: 'Stator output test, wiring harness inspection, battery health, and switchgear operation.' }
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const [bikes, setBikes] = useState([]);
  const [selectedBike, setSelectedBike] = useState(null);

  // Fetch initial stock from Express API (db.json database)
  useEffect(() => {
    fetch('http://localhost:5001/api/bikes')
      .then(res => res.json())
      .then(data => {
        setBikes(data);
        if (data.length > 0) {
          setSelectedBike(data[0]);
        }
      })
      .catch(err => console.error('Failed to load bikes from DB server:', err));
  }, []);

  // Route & Modal states
  const [view, setView] = useState('home'); // 'home' or 'admin'
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // CRUD Form states
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingBike, setEditingBike] = useState(null); // null if adding new
  const [bikeForm, setBikeForm] = useState({
    name: '',
    category: 'Superbike',
    year: new Date().getFullYear(),
    price: '',
    color: '',
    mileage: '',
    engine: '',
    power: '',
    transmission: '6-speed manual',
    owners: 1,
    specs: {
      ecu: 'Checked & Calibrated',
      tires: 'Checked (90% life)',
      service: 'Freshly Serviced',
      warranty: 'Showroom Engine Warranty (6 months)'
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [inquiryBike, setInquiryBike] = useState('');

  const categories = ['All', 'Superbike', 'Cruiser', 'Adventure', 'Premium Commuter'];

  const filteredBikes = bikes.filter(bike => {
    const matchesCategory = selectedCategory === 'All' || bike.category === selectedCategory;
    const matchesSearch = bike.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          bike.engine.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Auto-select first matching bike when search/category filters change
  useEffect(() => {
    if (filteredBikes.length > 0) {
      const isSelectedStillValid = filteredBikes.some(b => b.id === selectedBike?.id);
      if (!isSelectedStillValid) {
        setSelectedBike(filteredBikes[0]);
      }
    } else {
      setSelectedBike(null);
    }
  }, [selectedCategory, searchQuery]);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setInquiryBike('');
      e.target.reset();
    }, 4000);
  };

  const handleOpenInquiry = (bikeName) => {
    setInquiryBike(`Inquiry regarding: ${bikeName}`);
    document.getElementById('contact-section').scrollIntoView({ behavior: 'smooth' });
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (loginEmail === 'admin@gracebikes.com' && loginPassword === 'admin') {
      setShowLoginModal(false);
      setView('admin');
      setLoginError('');
      setLoginEmail('');
      setLoginPassword('');
    } else {
      setLoginError('Invalid credentials. Check hint below.');
    }
  };

  const handleSaveBike = (e) => {
    e.preventDefault();
    if (!bikeForm.name || !bikeForm.price || !bikeForm.engine) {
      alert('Please fill out all required fields (Name, Price, Displacement).');
      return;
    }
    
    if (editingBike) {
      fetch(`http://localhost:5001/api/bikes/${editingBike.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bikeForm)
      })
        .then(res => res.json())
        .then(updatedBike => {
          setBikes(bikes.map(b => b.id === updatedBike.id ? updatedBike : b));
          if (selectedBike?.id === updatedBike.id) {
            setSelectedBike(updatedBike);
          }
        })
        .catch(err => console.error('Error saving updated bike:', err));
    } else {
      fetch('http://localhost:5001/api/bikes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bikeForm)
      })
        .then(res => res.json())
        .then(newBike => {
          setBikes([...bikes, newBike]);
          setSelectedBike(newBike);
        })
        .catch(err => console.error('Error creating new bike:', err));
    }
    setShowEditModal(false);
  };

  const renderEditModal = () => {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 overflow-y-auto">
        <div className={`w-full max-w-2xl rounded-2xl border p-6 md:p-8 my-8 transition-colors duration-300 ${
          darkMode ? 'bg-[#121620] border-slate-800 text-white' : 'bg-white border-slate-350 text-slate-900 shadow-2xl'
        }`}>
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl font-bold font-display">{editingBike ? 'Edit Superbike Details' : 'Register New Superbike'}</h3>
              <p className="text-xs text-slate-500 font-light mt-1">Configure vehicle system parameters and verification checklists</p>
            </div>
            <button
              onClick={() => setShowEditModal(false)}
              className={`p-1.5 rounded-lg border transition-colors ${
                darkMode ? 'bg-zinc-900 border-slate-800 text-slate-400 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSaveBike} className="space-y-6">
            <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-4 text-left">
              {/* Basic Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Bike Name (Required)</label>
                  <input
                    type="text"
                    required
                    value={bikeForm.name}
                    onChange={(e) => setBikeForm({ ...bikeForm, name: e.target.value })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Category</label>
                  <select
                    value={bikeForm.category}
                    onChange={(e) => setBikeForm({ ...bikeForm, category: e.target.value })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="Superbike">Superbike</option>
                    <option value="Cruiser">Cruiser</option>
                    <option value="Adventure">Adventure</option>
                    <option value="Premium Commuter">Premium Commuter</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Price (Required)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ₹18,50,000"
                    value={bikeForm.price}
                    onChange={(e) => setBikeForm({ ...bikeForm, price: e.target.value })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Year</label>
                  <input
                    type="number"
                    required
                    value={bikeForm.year}
                    onChange={(e) => setBikeForm({ ...bikeForm, year: parseInt(e.target.value) || new Date().getFullYear() })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Colorway</label>
                  <input
                    type="text"
                    value={bikeForm.color}
                    onChange={(e) => setBikeForm({ ...bikeForm, color: e.target.value })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Displacement (Required)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 998 cc"
                    value={bikeForm.engine}
                    onChange={(e) => setBikeForm({ ...bikeForm, engine: e.target.value })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Power Output</label>
                  <input
                    type="text"
                    placeholder="e.g. 200 HP"
                    value={bikeForm.power}
                    onChange={(e) => setBikeForm({ ...bikeForm, power: e.target.value })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Odometer Log</label>
                  <input
                    type="text"
                    placeholder="e.g. 4,200 km"
                    value={bikeForm.mileage}
                    onChange={(e) => setBikeForm({ ...bikeForm, mileage: e.target.value })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Gearbox</label>
                  <input
                    type="text"
                    value={bikeForm.transmission}
                    onChange={(e) => setBikeForm({ ...bikeForm, transmission: e.target.value })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Prior Owners</label>
                  <input
                    type="number"
                    value={bikeForm.owners}
                    onChange={(e) => setBikeForm({ ...bikeForm, owners: parseInt(e.target.value) || 1 })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              </div>

              {/* Inspection specs */}
              <div className="border-t pt-4 mt-2 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#a3a3a3]">Verification Checklist Data</h4>
                
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Diagnostics & ECU Parameters</label>
                  <input
                    type="text"
                    value={bikeForm.specs.ecu}
                    onChange={(e) => setBikeForm({
                      ...bikeForm,
                      specs: { ...bikeForm.specs, ecu: e.target.value }
                    })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Tires / Rubber Integrity</label>
                  <input
                    type="text"
                    value={bikeForm.specs.tires}
                    onChange={(e) => setBikeForm({
                      ...bikeForm,
                      specs: { ...bikeForm.specs, tires: e.target.value }
                    })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Verification & Service Log</label>
                  <input
                    type="text"
                    value={bikeForm.specs.service}
                    onChange={(e) => setBikeForm({
                      ...bikeForm,
                      specs: { ...bikeForm.specs, service: e.target.value }
                    })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Warranty & Coverage</label>
                  <input
                    type="text"
                    value={bikeForm.specs.warranty}
                    onChange={(e) => setBikeForm({
                      ...bikeForm,
                      specs: { ...bikeForm.specs, warranty: e.target.value }
                    })}
                    className={`w-full border rounded-xl px-4 py-2 text-sm focus:outline-none ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className={`w-full py-3 mt-6 rounded-xl font-bold text-sm tracking-wider uppercase transition-colors ${
                darkMode ? 'bg-slate-200 text-[#000000] hover:bg-white' : 'bg-slate-950 text-white hover:bg-slate-850'
              }`}
            >
              Save Superbike
            </button>
          </form>
        </div>
      </div>
    );
  };

  if (view === 'admin') {
    return (
      <div className={`min-h-screen transition-colors duration-300 font-sans ${darkMode ? 'bg-[#000000] text-[#e2e8f0]' : 'bg-[#ffffff] text-[#1e293b]'}`}>
        {/* Admin Navigation */}
        <nav className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
          darkMode ? 'bg-[#121620]/90 border-slate-800' : 'bg-white border-slate-350 shadow-sm'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <div className="flex items-center space-x-3">
                <div className={`border p-2 rounded-xl ${darkMode ? 'bg-zinc-900 border-slate-700/80 text-slate-100' : 'bg-slate-100 border-slate-300 text-slate-900'}`}>
                  <Sliders className="w-5 h-5 animate-spin" style={{ animationDuration: '4s' }} />
                </div>
                <div>
                  <span className="font-display font-bold text-lg block leading-none">ADMIN CONTROL</span>
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 font-medium">Grace Bikes Chennai</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`p-2 rounded-lg border transition-all ${
                    darkMode ? 'bg-zinc-900 border-slate-750 text-white' : 'bg-slate-100 border-slate-300 text-slate-900'
                  }`}
                >
                  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => {
                    setView('home');
                  }}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg border transition-all ${
                    darkMode 
                      ? 'bg-zinc-900 border-slate-700 hover:border-slate-400 text-white' 
                      : 'bg-white border-slate-300 hover:border-slate-500 text-slate-800'
                  }`}
                >
                  Exit Dashboard
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Admin Dashboard Area */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold font-display">Inventory Database Manager</h2>
              <p className="text-xs text-slate-500 font-light mt-1">Real-time stock modification synchronized with client database.</p>
            </div>
            <button
              onClick={() => {
                setEditingBike(null);
                setBikeForm({
                  name: '',
                  category: 'Superbike',
                  year: new Date().getFullYear(),
                  price: '',
                  color: '',
                  mileage: '',
                  engine: '',
                  power: '',
                  transmission: '6-speed manual',
                  owners: 1,
                  specs: {
                    ecu: 'Checked & Calibrated',
                    tires: 'Checked (90% life)',
                    service: 'Freshly Serviced',
                    warranty: 'Showroom Engine Warranty (6 months)'
                  }
                });
                setShowEditModal(true);
              }}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 border ${
                darkMode ? 'bg-white border-white text-[#000000] hover:bg-slate-200' : 'bg-slate-950 border-slate-950 text-white hover:bg-slate-850'
              }`}
            >
              Add New Superbike
            </button>
          </div>

          {/* Inventory Table */}
          <div className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${
            darkMode ? 'bg-[#121620] border-slate-800' : 'bg-white border-slate-200 shadow-md'
          }`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className={`border-b text-[10px] uppercase font-bold tracking-wider ${
                    darkMode ? 'bg-zinc-950/20 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}>
                    <th className="py-4 px-6">ID</th>
                    <th className="py-4 px-6">Name</th>
                    <th className="py-4 px-6">Category</th>
                    <th className="py-4 px-6">Displacement</th>
                    <th className="py-4 px-6">Price</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${darkMode ? 'divide-slate-800/80' : 'divide-slate-200'}`}>
                  {bikes.map((bike) => (
                    <tr key={bike.id} className={`text-sm transition-colors hover:bg-slate-500/5`}>
                      <td className="py-4 px-6 font-mono text-xs font-bold text-slate-500">#{bike.id}</td>
                      <td className="py-4 px-6 font-semibold">{bike.name}</td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                          darkMode ? 'bg-zinc-800/80 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-300 text-slate-700'
                        }`}>
                          {bike.category}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-mono text-xs">{bike.engine}</td>
                      <td className="py-4 px-6 font-mono font-bold">{bike.price}</td>
                      <td className="py-4 px-6 text-right space-x-2 shrink-0">
                        <button
                          onClick={() => {
                            setEditingBike(bike);
                            setBikeForm({ ...bike });
                            setShowEditModal(true);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                            darkMode ? 'bg-zinc-900 border-slate-700 text-white hover:border-slate-500' : 'bg-white border-slate-300 text-slate-850 hover:border-slate-400'
                          }`}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to remove ${bike.name} from the catalog?`)) {
                              fetch(`http://localhost:5001/api/bikes/${bike.id}`, {
                                method: 'DELETE'
                              })
                                .then(res => res.json())
                                .then(() => {
                                  const newStock = bikes.filter(b => b.id !== bike.id);
                                  setBikes(newStock);
                                  if (selectedBike?.id === bike.id) {
                                    setSelectedBike(newStock[0] || null);
                                  }
                                })
                                .catch(err => console.error('Error deleting bike:', err));
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-900 border border-slate-700 hover:bg-zinc-800 text-white transition-all animate-none"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {bikes.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center py-12 text-slate-500 text-sm">
                        No vehicles found in stock database. Click "Add New Superbike" to add inventory.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
        
        {/* CRUD Edit/Add Modal */}
        {showEditModal && renderEditModal()}
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans overflow-x-hidden ${
      darkMode ? 'bg-[#050505] text-[#e2e8f0] selection:bg-white/10' : 'bg-[#fafafa] text-[#1e293b] selection:bg-black/10'
    }`}>
      
      {/* Navigation Header */}
      <nav className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-all duration-500 ${
        darkMode ? 'bg-[#050505]/80 border-white/[0.06]' : 'bg-white/80 border-black/[0.06]'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="flex items-center space-x-3 group">
              <div className={`border p-2.5 rounded-xl transition-all duration-300 ${
                darkMode ? 'bg-white/[0.04] border-white/[0.08] text-white' : 'bg-black/[0.03] border-black/[0.08] text-slate-900'
              }`}>
                <Wrench className="w-6 h-6 stroke-[2]" />
              </div>
              <div className="flex flex-col">
                <span className={`font-display font-bold text-xl tracking-tight transition-colors duration-300 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  GRACE BIKES
                </span>
                <span className={`text-[10px] uppercase tracking-[0.25em] font-medium transition-colors duration-300 ${
                  darkMode ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  Chennai Precision
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#inventory" className={`font-medium text-sm transition-colors duration-200 ${
                darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}>
                Console Catalog
              </a>
              <a href="#inspection" className={`font-medium text-sm transition-colors duration-200 ${
                darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}>
                Verification Checklist
              </a>
              <a href="#showroom" className={`font-medium text-sm transition-colors duration-200 ${
                darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}>
                Location
              </a>
              <a href="#contact-section" className={`font-medium text-sm transition-colors duration-200 ${
                darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}>
                Contact
              </a>
              <button
                onClick={() => setShowLoginModal(true)}
                className={`font-medium text-sm transition-colors duration-200 ${
                  darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Admin Access
              </button>
            </div>

            {/* Header Right Elements (Toggle + CTA) */}
            <div className="hidden md:flex items-center space-x-6">
              
              {/* Light/Dark Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2.5 rounded-xl border transition-all duration-300 hover:scale-105 ${
                  darkMode 
                    ? 'bg-zinc-900 border-slate-700/80 text-[#e2e8f0] hover:border-slate-500' 
                    : 'bg-white border-slate-300/80 text-[#1e293b] hover:border-slate-400'
                }`}
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <a
                href="#inventory"
                className={`inline-flex items-center justify-center px-5 py-2.5 rounded-xl border font-medium text-sm transition-all duration-300 ${
                  darkMode 
                    ? 'bg-[#121620] border-slate-700/80 text-white hover:border-slate-400 hover:bg-slate-900' 
                    : 'bg-white border-slate-300/80 text-slate-800 hover:border-slate-500 hover:bg-slate-50'
                }`}
              >
                Access Console
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </div>

            {/* Mobile Header elements */}
            <div className="flex md:hidden items-center space-x-3">
              {/* Theme Toggle for mobile */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2.5 rounded-xl border transition-all ${
                  darkMode ? 'bg-zinc-900 border-slate-700/80 text-white' : 'bg-white border-slate-300/80 text-slate-900'
                }`}
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2.5 rounded-xl border transition-colors ${
                  darkMode ? 'bg-[#121620] border-slate-800 text-slate-400 hover:text-white' : 'bg-white border-slate-300 text-slate-600 hover:text-slate-900'
                }`}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden border-b transition-colors duration-300 ${
                darkMode ? 'border-slate-800 bg-[#121620]' : 'border-slate-300 bg-white'
              }`}
            >
              <div className="px-4 py-6 space-y-4">
                <a
                  href="#inventory"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-base font-semibold px-2 py-1.5 rounded-lg ${
                    darkMode ? 'text-slate-300 hover:text-white hover:bg-zinc-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Console Catalog
                </a>
                <a
                  href="#inspection"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-base font-semibold px-2 py-1.5 rounded-lg ${
                    darkMode ? 'text-slate-300 hover:text-white hover:bg-zinc-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Verification Checklist
                </a>
                <a
                  href="#showroom"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-base font-semibold px-2 py-1.5 rounded-lg ${
                    darkMode ? 'text-slate-300 hover:text-white hover:bg-zinc-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Location
                </a>
                <a
                  href="#contact-section"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-base font-semibold px-2 py-1.5 rounded-lg ${
                    darkMode ? 'text-slate-300 hover:text-white hover:bg-zinc-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Contact
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setShowLoginModal(true);
                  }}
                  className={`w-full text-left block text-base font-semibold px-2 py-1.5 rounded-lg ${
                    darkMode ? 'text-slate-300 hover:text-white hover:bg-zinc-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Admin Access
                </button>
                <a
                  href="#inventory"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`w-full text-center inline-flex items-center justify-center px-4 py-3 rounded-xl font-bold text-sm border ${
                    darkMode ? 'bg-white text-carbon hover:bg-slate-100' : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  Access Console
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
              <div className={`inline-flex items-center space-x-2.5 px-4 py-2 rounded-full border text-[11px] font-semibold tracking-[0.15em] uppercase transition-all duration-300 ${
                darkMode ? 'bg-white/[0.04] border-white/[0.08] text-white/70' : 'bg-black/[0.02] border-black/[0.06] text-slate-500'
              }`}>
                <Sliders className="w-3.5 h-3.5" />
                <span>Multi-Brand Pre-Owned Showroom</span>
              </div>
              
              <h1 className={`font-display font-bold text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] tracking-tight leading-[1.08] transition-colors duration-300 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Precision Verified.<br />
                <span className={darkMode ? 'text-gradient' : ''}>
                  Performance Driven.
                </span>
              </h1>
              
              <p className={`text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-light transition-colors duration-300 ${
                darkMode ? 'text-slate-400' : 'text-slate-600'
              }`}>
                Discover Chennai's finest pre-owned superbikes and premium cruisers in Madipakkam. Rigorously verified, accident-free machinery with certified service history logs and a complete 120-point checklist.
              </p>

              {/* Stat Badges */}
              <div className="grid grid-cols-3 gap-3 pt-6 max-w-md mx-auto lg:mx-0">
                <div className={`p-4 rounded-2xl border text-center transition-all duration-300 group hover:scale-[1.02] ${
                  darkMode ? 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.04]' : 'bg-white border-black/[0.06] shadow-sm hover:shadow-md'
                }`}>
                  <div className={`font-display font-bold text-2xl transition-colors duration-300 ${darkMode ? 'text-white' : 'text-slate-900'}`}>120+</div>
                  <div className={`text-[9px] uppercase tracking-[0.2em] mt-1.5 font-medium ${darkMode ? 'text-white/40' : 'text-slate-400'}`}>Checkpoints</div>
                </div>
                <div className={`p-4 rounded-2xl border text-center transition-all duration-300 group hover:scale-[1.02] ${
                  darkMode ? 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.04]' : 'bg-white border-black/[0.06] shadow-sm hover:shadow-md'
                }`}>
                  <div className={`font-display font-bold text-2xl transition-colors duration-300 ${darkMode ? 'text-white' : 'text-slate-900'}`}>100%</div>
                  <div className={`text-[9px] uppercase tracking-[0.2em] mt-1.5 font-medium ${darkMode ? 'text-white/40' : 'text-slate-400'}`}>Certified</div>
                </div>
                <div className={`p-4 rounded-2xl border text-center transition-all duration-300 group hover:scale-[1.02] ${
                  darkMode ? 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.04]' : 'bg-white border-black/[0.06] shadow-sm hover:shadow-md'
                }`}>
                  <div className={`font-display font-bold text-2xl transition-colors duration-300 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Verified</div>
                  <div className={`text-[9px] uppercase tracking-[0.2em] mt-1.5 font-medium ${darkMode ? 'text-white/40' : 'text-slate-400'}`}>History</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
                <a
                  href="#inventory"
                  className={`group px-8 py-4 rounded-xl font-bold text-base transition-all duration-300 inline-flex items-center gap-2 ${
                    darkMode 
                      ? 'bg-white text-black hover:bg-white/90 hover:shadow-glow-md' 
                      : 'bg-black text-white hover:bg-black/90 hover:shadow-lg'
                  }`}
                >
                  Open Console Catalog
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
                <a
                  href="#inspection"
                  className={`px-8 py-4 rounded-xl border font-semibold text-base transition-all duration-200 ${
                    darkMode 
                      ? 'bg-zinc-950 border-slate-700/80 text-[#e2e8f0] hover:border-slate-500' 
                      : 'bg-white border-slate-300/80 text-slate-800 hover:border-slate-400'
                  }`}
                >
                  Inspection Details
                </a>
              </div>
            </div>

            {/* Right Image Showcase Column (Interactive 3D Exploded Bike Console) */}
            <div className="lg:col-span-6">
              <div className={`p-1.5 rounded-[2rem] border transition-all duration-500 ${
                darkMode ? 'bg-white/[0.02] border-white/[0.06] shadow-glow-lg' : 'bg-white border-black/[0.06] shadow-xl'
              }`}>
                <div className="relative rounded-[1.75rem] overflow-hidden aspect-[4/3] bg-black/40 group cursor-crosshair">
                  
                  {/* Three.js Exploded view Canvas */}
                  <Bike3D darkMode={darkMode} />
                  
                  {/* Hover visual tag overlay */}
                  <div className={`absolute bottom-4 left-4 right-4 flex justify-between items-center border p-3.5 rounded-2xl transition-all duration-300 pointer-events-none glass-card ${
                    darkMode ? 'bg-black/70 border-white/[0.08]' : 'bg-white/80 border-black/[0.06] shadow-lg'
                  }`}>
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${darkMode ? 'bg-zinc-800 text-white' : 'bg-slate-100 text-slate-950'}`}>
                        <Sliders className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                      </div>
                      <div>
                        <div className={`text-xs font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Ducati Spec Assembly</div>
                        <div className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          Move mouse outwards to explode 3D parts
                        </div>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold rounded-lg border transition-colors ${
                        darkMode ? 'bg-zinc-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    >
                      3D Engine
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 120-Point Inspection Details */}
      <section id="inspection" className={`py-24 relative z-10 transition-colors duration-500 ${
        darkMode ? 'bg-white/[0.02]' : 'bg-black/[0.015]'
      }`}>
        <div className={`section-divider w-full absolute top-0 left-0 ${darkMode ? '' : 'opacity-30'}`}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className={`text-sm uppercase tracking-widest font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Standard Curation</span>
            <h2 className={`font-display font-bold text-3xl sm:text-4xl transition-colors duration-300 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              The 120-Point Precision Verification
            </h2>
            <p className={`font-light ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Every bike that enters Grace Bikes undergoes a comprehensive inspection by certified superbike technicians. If it does not earn our 100% checkmark, it does not enter our catalog.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CHECKPOINTS.map((cp, idx) => (
              <div 
                key={idx}
                className={`relative p-6 rounded-2xl border transition-all duration-300 group hover:scale-[1.02] overflow-hidden ${
                  darkMode ? 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.04]' : 'bg-white border-black/[0.06] shadow-sm hover:shadow-lg'
                }`}
              >
                <div className={`absolute top-5 right-5 font-display font-bold text-5xl transition-opacity duration-300 ${darkMode ? 'text-white/[0.04] group-hover:text-white/[0.08]' : 'text-black/[0.04] group-hover:text-black/[0.08]'}`}>
                  0{idx + 1}
                </div>
                <div className={`p-3 rounded-xl w-fit mb-6 transition-all duration-300 ${
                  darkMode ? 'bg-white/[0.06] text-white group-hover:bg-white/[0.1]' : 'bg-black/[0.03] text-slate-900 group-hover:bg-black/[0.06]'
                }`}>
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{cp.title}</h3>
                <p className={`text-sm leading-relaxed font-light ${darkMode ? 'text-white/50' : 'text-slate-600'}`}>{cp.desc}</p>
              </div>
            ))}
          </div>

          <div className={`mt-12 p-6 rounded-2xl border flex flex-col md:flex-row justify-between items-center gap-6 max-w-4xl mx-auto transition-colors duration-300 ${
            darkMode ? 'bg-[#000000] border-slate-800' : 'bg-[#ffffff] border-slate-300/80'
          }`}>
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-xl ${darkMode ? 'bg-zinc-850 text-white' : 'bg-white border border-slate-300/50 text-slate-900'}`}>
                <Info className="w-6 h-6" />
              </div>
              <div>
                <h4 className={`font-semibold text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}>Full Digital Diagnostic Report</h4>
                <p className={`text-xs font-light ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>We provide a comprehensive OBD scan and parameter report with every vehicle sold.</p>
              </div>
            </div>
            <a
              href="#contact-section"
              className={`px-6 py-3 rounded-xl border font-semibold text-sm transition-all duration-300 ${
                darkMode 
                  ? 'bg-zinc-900 border-slate-700/80 text-white hover:border-slate-400' 
                  : 'bg-white border-slate-300/80 text-slate-800 hover:border-slate-500'
              }`}
            >
              Request Sample Report
            </a>
          </div>

        </div>
      </section>

      {/* Interactive Split-Pane Console Catalog */}
      <section id="inventory" className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Area */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <span className={`text-sm uppercase tracking-widest font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Garage Database</span>
              <h2 className={`font-display font-bold text-3xl sm:text-4xl transition-colors duration-300 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Interactive Console Catalog</h2>
            </div>
            
            {/* Search Input */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Filter by brand or engine..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full border rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none transition-all ${
                  darkMode 
                    ? 'bg-[#121620] border-slate-700/80 focus:border-slate-300 text-white placeholder-slate-500' 
                    : 'bg-white border-slate-300 focus:border-slate-900 text-slate-900 placeholder-slate-400 shadow-sm'
                }`}
              />
            </div>
          </div>

          {/* Filter Categories Bar (Polished Silver Pill buttons) */}
          <div className={`flex flex-wrap gap-2 mb-8 border-b pb-4 transition-colors duration-300 ${
            darkMode ? 'border-slate-800' : 'border-slate-300'
          }`}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                  selectedCategory === cat
                    ? (darkMode ? 'bg-white border-white text-black font-bold' : 'bg-black border-black text-white font-bold')
                    : (darkMode ? 'bg-white/[0.03] border-white/[0.06] text-white/50 hover:text-white hover:border-white/[0.15]' : 'bg-white border-black/[0.06] text-slate-500 hover:text-slate-900 hover:border-black/[0.15]')
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Console Split-Pane Layout */}
          {filteredBikes.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Directory Tree List */}
              <div className="lg:col-span-5 space-y-2 max-h-[600px] overflow-y-auto pr-2">
                <span className={`text-[10px] uppercase tracking-widest block px-2 mb-3 ${
                  darkMode ? 'text-slate-500' : 'text-slate-600'
                }`}>
                  Matching Stock ({filteredBikes.length})
                </span>
                
                {filteredBikes.map((bike) => {
                  const isSelected = selectedBike?.id === bike.id;
                  return (
                    <div
                      key={bike.id}
                      onClick={() => setSelectedBike(bike)}
                      className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer flex justify-between items-center text-left ${
                        isSelected 
                          ? (darkMode ? 'bg-white/[0.06] border-white/30 text-white shadow-glow-sm' : 'bg-black/[0.03] border-black/30 text-slate-950 shadow-md')
                          : (darkMode ? 'bg-white/[0.01] border-white/[0.04] text-white/50 hover:border-white/[0.12] hover:text-white hover:bg-white/[0.03]' : 'bg-white border-black/[0.04] text-slate-500 hover:border-black/[0.1] hover:text-slate-900')
                      }`}
                    >
                      <div className="space-y-1 pr-4">
                        <span className={`text-[10px] uppercase font-bold tracking-wider block ${
                          isSelected 
                            ? (darkMode ? 'text-slate-300' : 'text-slate-600') 
                            : 'text-slate-500'
                        }`}>
                          {bike.category} • {bike.year}
                        </span>
                        <span className="font-semibold text-sm block">
                          {bike.name}
                        </span>
                        <span className={`text-xs block ${isSelected ? (darkMode ? 'text-slate-300' : 'text-slate-600') : 'text-slate-500'}`}>
                          {bike.engine} • {bike.mileage}
                        </span>
                      </div>
                      
                      <div className="text-right shrink-0">
                        <span className={`font-mono font-bold text-sm block ${
                          isSelected 
                            ? (darkMode ? 'text-[#cbd5e1]' : 'text-slate-950') 
                            : 'text-slate-500'
                        }`}>
                          {bike.price}
                        </span>
                        <span className="text-[9px] uppercase tracking-widest text-[#a3a3a3] font-bold block mt-1">
                          Verified
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Detailed Spec Console (Refined Silver styling elements) */}
              <div className={`lg:col-span-7 border rounded-2xl p-5 md:p-6 max-h-[600px] overflow-y-auto relative transition-all duration-300 ${
                darkMode ? 'bg-white/[0.02] border-white/[0.06]' : 'bg-white border-black/[0.06] shadow-lg'
              }`}>
                
                {selectedBike ? (
                  <motion.div
                    key={selectedBike.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    {/* Header */}
                    <div className={`flex flex-col md:flex-row md:items-start justify-between gap-4 border-b pb-6 ${
                      darkMode ? 'border-slate-800' : 'border-slate-200'
                    }`}>
                      <div className="space-y-1">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest border ${
                          darkMode ? 'bg-zinc-800 border-slate-700 text-white' : 'bg-slate-100 border-slate-300 text-slate-900'
                        }`}>
                          {selectedBike.category}
                        </span>
                        <h3 className={`font-display font-bold text-2xl md:text-3xl tracking-tight mt-2 ${
                          darkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          {selectedBike.name}
                        </h3>
                        <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Year: {selectedBike.year} • Prior Owners: {selectedBike.owners}</p>
                      </div>

                      <div className="text-left md:text-right">
                        <span className={`text-[10px] uppercase tracking-widest block ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Valuation Price</span>
                        <span className={`text-2xl md:text-3xl font-mono font-bold block mt-0.5 ${
                          darkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          {selectedBike.price}
                        </span>
                      </div>
                    </div>

                    {/* Bike Image Placeholder */}
                    <div className={`w-full h-32 md:h-40 rounded-xl overflow-hidden border transition-colors duration-300 ${
                      darkMode ? 'bg-zinc-950/20 border-slate-800' : 'bg-slate-100 border-slate-200'
                    }`}>
                      <img 
                        src="/bike_placeholder.png" 
                        alt="Vehicle Schematic" 
                        className={`w-full h-full object-contain p-2 ${
                          darkMode ? 'opacity-85 invert-0' : 'opacity-90'
                        }`}
                      />
                    </div>

                    {/* Spec Sheet Table */}
                    <div className="space-y-4">
                      <h4 className={`text-xs font-bold uppercase tracking-widest flex items-center gap-2 ${
                        darkMode ? 'text-slate-400' : 'text-slate-500'
                      }`}>
                        <Sliders className="w-3.5 h-3.5" />
                        <span>System Parameters</span>
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        <div className={`p-3 border rounded-xl ${
                          darkMode ? 'bg-[#000000] border-slate-800/80' : 'bg-[#ffffff] border-slate-200'
                        }`}>
                          <span className={`block text-[9px] uppercase tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Displacement</span>
                          <span className={`font-mono font-semibold text-xs mt-1 block ${darkMode ? 'text-white' : 'text-slate-900'}`}>{selectedBike.engine}</span>
                        </div>
                        <div className={`p-3 border rounded-xl ${
                          darkMode ? 'bg-[#000000] border-slate-800/80' : 'bg-[#ffffff] border-slate-200'
                        }`}>
                          <span className={`block text-[9px] uppercase tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Power Output</span>
                          <span className={`font-mono font-semibold text-xs mt-1 block ${darkMode ? 'text-white' : 'text-slate-900'}`}>{selectedBike.power}</span>
                        </div>
                        <div className={`p-3 border rounded-xl ${
                          darkMode ? 'bg-[#000000] border-slate-800/80' : 'bg-[#ffffff] border-slate-200'
                        }`}>
                          <span className={`block text-[9px] uppercase tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Odometer Log</span>
                          <span className={`font-mono font-semibold text-xs mt-1 block ${darkMode ? 'text-white' : 'text-slate-900'}`}>{selectedBike.mileage}</span>
                        </div>
                        <div className={`p-3 border rounded-xl ${
                          darkMode ? 'bg-[#000000] border-slate-800/80' : 'bg-[#ffffff] border-slate-200'
                        }`}>
                          <span className={`block text-[9px] uppercase tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Gearbox</span>
                          <span className={`font-semibold text-xs mt-1 block ${darkMode ? 'text-white' : 'text-slate-900'}`}>{selectedBike.transmission}</span>
                        </div>
                        <div className={`p-3 border rounded-xl ${
                          darkMode ? 'bg-[#000000] border-slate-800/80' : 'bg-[#ffffff] border-slate-200'
                        }`}>
                          <span className={`block text-[9px] uppercase tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Body Colorway</span>
                          <span className={`font-semibold text-xs mt-1 block ${darkMode ? 'text-white' : 'text-slate-900'}`}>{selectedBike.color}</span>
                        </div>
                        <div className={`p-3 border rounded-xl ${
                          darkMode ? 'bg-[#000000] border-slate-800/80' : 'bg-[#ffffff] border-slate-200'
                        }`}>
                          <span className={`block text-[9px] uppercase tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Accident Record</span>
                          <span className="font-semibold text-[#a3a3a3] text-xs mt-1 block">Clear / Checked</span>
                        </div>
                      </div>
                    </div>

                    {/* Inspection Log */}
                    <div className="space-y-4">
                      <h4 className={`text-xs font-bold uppercase tracking-widest flex items-center gap-2 ${
                        darkMode ? 'text-slate-400' : 'text-slate-500'
                      }`}>
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Inspection Checklist Status</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className={`p-4 border rounded-xl flex items-start space-x-3 ${
                          darkMode ? 'bg-[#000000] border-slate-800/85' : 'bg-[#ffffff] border-slate-200'
                        }`}>
                          <Check className={`w-4 h-4 mt-0.5 shrink-0 ${darkMode ? 'text-[#e2e8f0]' : 'text-slate-950'}`} />
                          <div>
                            <span className={`block text-xs font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Diagnostics & ECU Parameters</span>
                            <span className={`text-[11px] mt-0.5 block ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{selectedBike.specs.ecu}</span>
                          </div>
                        </div>
                        <div className={`p-4 border rounded-xl flex items-start space-x-3 ${
                          darkMode ? 'bg-[#000000] border-slate-800/85' : 'bg-[#ffffff] border-slate-200'
                        }`}>
                          <Check className={`w-4 h-4 mt-0.5 shrink-0 ${darkMode ? 'text-[#e2e8f0]' : 'text-slate-950'}`} />
                          <div>
                            <span className={`block text-xs font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Tires / Rubber Integrity</span>
                            <span className={`text-[11px] mt-0.5 block ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{selectedBike.specs.tires}</span>
                          </div>
                        </div>
                        <div className={`p-4 border rounded-xl flex items-start space-x-3 ${
                          darkMode ? 'bg-[#000000] border-slate-800/85' : 'bg-[#ffffff] border-slate-200'
                        }`}>
                          <Check className={`w-4 h-4 mt-0.5 shrink-0 ${darkMode ? 'text-[#e2e8f0]' : 'text-slate-950'}`} />
                          <div>
                            <span className={`block text-xs font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Verification & Service Log</span>
                            <span className={`text-[11px] mt-0.5 block ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{selectedBike.specs.service}</span>
                          </div>
                        </div>
                        <div className={`p-4 border rounded-xl flex items-start space-x-3 ${
                          darkMode ? 'bg-[#000000] border-slate-800/85' : 'bg-[#ffffff] border-slate-200'
                        }`}>
                          <Check className={`w-4 h-4 mt-0.5 shrink-0 ${darkMode ? 'text-[#e2e8f0]' : 'text-slate-950'}`} />
                          <div>
                            <span className={`block text-xs font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Warranty & Coverage</span>
                            <span className={`text-[11px] mt-0.5 block ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{selectedBike.specs.warranty}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action button inside Console */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-800">
                      <button
                        onClick={() => handleOpenInquiry(selectedBike.name)}
                        className={`flex-grow py-3.5 rounded-xl font-bold text-center transition-colors border ${
                          darkMode 
                            ? 'bg-slate-200 border-slate-200 text-carbon hover:bg-white' 
                            : 'bg-slate-950 border-slate-950 text-white hover:bg-slate-850'
                        }`}
                      >
                        Inquire About This Vehicle
                      </button>
                    </div>

                  </motion.div>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                    <Info className="w-10 h-10 text-slate-500/50 mb-3" />
                    <h3 className="font-semibold text-white">No active selection</h3>
                    <p className="text-slate-400 text-xs mt-1">Please select a motorcycle from the directory on the left.</p>
                  </div>
                )}

              </div>

            </div>
          ) : (
            <div className={`text-center py-20 rounded-3xl border max-w-xl mx-auto ${
              darkMode ? 'bg-[#121620] border-slate-800' : 'bg-white border-slate-300 shadow-sm'
            }`}>
              <Info className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>No entries match filters</h3>
              <p className="text-slate-400 text-sm mt-1">Adjust search parameters or select a different category.</p>
              <button 
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className={`mt-6 px-5 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider border ${
                  darkMode ? 'bg-white text-carbon hover:bg-slate-100' : 'bg-slate-950 text-white hover:bg-slate-850'
                }`}
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Showroom / About Us Section */}
      <section id="showroom" className={`py-24 relative z-10 transition-colors duration-500 ${
        darkMode ? 'bg-white/[0.02]' : 'bg-black/[0.015]'
      }`}>
        <div className={`section-divider w-full absolute top-0 left-0 ${darkMode ? '' : 'opacity-30'}`}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Showroom Left Info Details */}
            <div className="lg:col-span-5 space-y-6">
              <span className={`text-sm uppercase tracking-widest font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Showroom</span>
              <h2 className={`font-display font-bold text-3xl sm:text-4xl transition-colors duration-300 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Physical Outlet</h2>
              <p className={`font-light leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Step into a modern showcase experience. Our physical showroom in Madipakkam is configured to allow bike enthusiasts to examine detailed mechanical features under controlled environment, with dedicated dyno test reports and past maintenance sheets available on request.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start space-x-4">
                  <MapPin className={`w-5 h-5 shrink-0 mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`} />
                  <div>
                    <h5 className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Address</h5>
                    <p className={`text-sm font-light mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Grace Bikes Chennai, Madipakkam main road, Chennai, Tamil Nadu - 600091</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Clock className={`w-5 h-5 shrink-0 mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`} />
                  <div>
                    <h5 className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Showroom Hours</h5>
                    <p className={`text-sm font-light mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Monday – Sunday: 10:00 AM – 8:30 PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className={`w-5 h-5 shrink-0 mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`} />
                  <div>
                    <h5 className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Direct Line</h5>
                    <p className={`text-sm font-light mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>+91 98400 XXXXX / +91 94440 XXXXX</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Showroom Right Map */}
            <div className="lg:col-span-7">
              <div className={`rounded-3xl border p-6 space-y-6 transition-colors duration-300 ${
                darkMode ? 'bg-[#000000] border-slate-800' : 'bg-white border-slate-300 shadow-md'
              }`}>
                <div className="aspect-[16/9] w-full bg-zinc-950 rounded-2xl relative overflow-hidden flex items-center justify-center border border-slate-700/20">
                  <div className="absolute inset-0 bg-[#000000] opacity-60 bg-[radial-gradient(#aeb8c6_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>
                  
                  {/* Glowing Radar Point at location */}
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="relative flex h-6 w-6 mb-2">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${darkMode ? 'bg-white' : 'bg-slate-900'}`}></span>
                      <span className={`relative inline-flex rounded-full h-6 w-6 border items-center justify-center ${
                        darkMode ? 'bg-white border-slate-200 text-carbon' : 'bg-slate-950 border-slate-800 text-white'
                      }`}>
                        <MapPin className="w-3.5 h-3.5" />
                      </span>
                    </span>
                    <span className={`font-display font-semibold text-sm px-3 py-1 rounded border ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
                    }`}>
                      Grace Bikes, Madipakkam
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 text-xs text-slate-500/60">
                    Map visualization
                  </div>
                </div>

                <div className={`flex justify-between items-center text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  <span>Showroom walk-ins welcome</span>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className={`hover:underline flex items-center gap-1 font-semibold ${
                      darkMode ? 'text-white' : 'text-slate-950'
                    }`}
                  >
                    Open in Google Maps <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-section" className="py-20 relative z-10 border-t border-slate-800/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <span className={`text-sm uppercase tracking-widest font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Contact</span>
              <h2 className={`font-display font-bold text-3xl sm:text-4xl transition-colors duration-300 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Let's Talk Machinery</h2>
              <p className={`font-light leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Whether you want to trade in your current motorcycle, inquire about valuation prices, request customized finance quotes, or learn more about a bike in our showroom catalog, our specialist advisory team is here to assist.
              </p>

              <div className={`p-6 rounded-2xl border space-y-4 ${
                darkMode ? 'bg-[#121620] border-slate-800' : 'bg-white border-slate-300 shadow-sm'
              }`}>
                <h4 className={`font-bold text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}>Quick Help Info</h4>
                <div className="flex items-center space-x-3 text-sm text-slate-400">
                  <Mail className="w-4 h-4" />
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>sales@gracebikeschennai.com</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-slate-400">
                  <Phone className="w-4 h-4" />
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>+91 44 2258 XXXX (Office hours)</span>
                </div>
              </div>
            </div>

            {/* Right Contact Form Column */}
            <div className="lg:col-span-7">
              <div className={`rounded-3xl border p-8 relative transition-all duration-300 ${
                darkMode ? 'bg-white/[0.02] border-white/[0.06]' : 'bg-white border-black/[0.06] shadow-lg'
              }`}>
                
                {formSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-16 space-y-4"
                  >
                    <div className={`p-4 border rounded-full ${
                      darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-100 border-slate-300 text-slate-950'
                    }`}>
                      <CheckCircle2 className="w-12 h-12 stroke-[2]" />
                    </div>
                    <h3 className={`font-display font-bold text-xl ${darkMode ? 'text-white' : 'text-slate-900'}`}>Inquiry Received Successfully!</h3>
                    <p className={`text-sm max-w-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      Our customer experience lead will review your request and get back to you via call or email within the next 2-3 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-600'}`} htmlFor="name">Full Name</label>
                        <input
                          required
                          type="text"
                          id="name"
                          className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors ${
                            darkMode 
                              ? 'bg-[#000000] border-slate-700/80 focus:border-slate-300 text-white' 
                              : 'bg-[#f1f5f9] border-slate-300 focus:border-slate-900 text-slate-950'
                          }`}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-600'}`} htmlFor="phone">Phone Number</label>
                        <input
                          required
                          type="tel"
                          id="phone"
                          className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors ${
                            darkMode 
                              ? 'bg-[#000000] border-slate-700/80 focus:border-slate-300 text-white' 
                              : 'bg-[#f1f5f9] border-slate-300 focus:border-slate-900 text-slate-950'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-600'}`} htmlFor="email">Email Address</label>
                      <input
                        required
                        type="email"
                        id="email"
                        className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors ${
                          darkMode 
                            ? 'bg-[#000000] border-slate-700/80 focus:border-slate-300 text-white' 
                            : 'bg-[#f1f5f9] border-slate-300 focus:border-slate-900 text-slate-950'
                        }`}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-600'}`} htmlFor="inquiry-type">Inquiry Topic / Select Bike</label>
                      <input
                        type="text"
                        id="inquiry-type"
                        value={inquiryBike}
                        onChange={(e) => setInquiryBike(e.target.value)}
                        className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors ${
                          darkMode 
                            ? 'bg-[#000000] border-slate-700/80 focus:border-slate-300 text-white' 
                            : 'bg-[#f1f5f9] border-slate-300 focus:border-slate-900 text-slate-950'
                        }`}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-600'}`} htmlFor="message">Message / Details</label>
                      <textarea
                        required
                        id="message"
                        rows={4}
                        className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors resize-none ${
                          darkMode 
                            ? 'bg-[#000000] border-slate-700/80 focus:border-slate-300 text-white' 
                            : 'bg-[#f1f5f9] border-slate-300 focus:border-slate-900 text-slate-950'
                        }`}
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className={`w-full py-4 rounded-xl font-bold text-center transition-all duration-200 border ${
                        darkMode 
                          ? 'bg-slate-200 border-slate-200 text-[#000000] hover:bg-white' 
                          : 'bg-slate-950 border-slate-950 text-white hover:bg-slate-850'
                      }`}
                    >
                      Submit Booking Inquiry
                    </button>
                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Footer Area */}
      <footer className={`py-16 relative z-10 transition-colors duration-300 ${
        darkMode ? 'bg-[#030303]' : 'bg-[#fafafa]'
      }`}>
        <div className={`section-divider w-full absolute top-0 left-0 ${darkMode ? '' : 'opacity-30'}`}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="flex items-center space-x-3">
              <div className={`p-1.5 rounded-lg border ${
                darkMode ? 'bg-zinc-800 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-950'
              }`}>
                <Wrench className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className={`font-display font-bold text-base tracking-tight ${darkMode ? 'text-white' : 'text-slate-950'}`}>GRACE BIKES</span>
                <span className={`text-[10px] uppercase tracking-widest block ${darkMode ? 'text-slate-500' : 'text-slate-600'}`}>Chennai Pre-Owned Showroom</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
              <a href="#inventory" className={`transition-colors ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>Catalog</a>
              <a href="#inspection" className={`transition-colors ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>Inspection Standards</a>
              <a href="#showroom" className={`transition-colors ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>Location</a>
              <a href="#contact-section" className={`transition-colors ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>Inquire</a>
            </div>

            <div className={`text-xs ${darkMode ? 'text-slate-600' : 'text-slate-500'}`}>
              © {new Date().getFullYear()} Grace Bikes Chennai. All rights reserved.
            </div>

          </div>
        </div>
      </footer>

      {/* Admin Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className={`w-full max-w-md rounded-2xl border p-6 md:p-8 transition-colors duration-300 ${
            darkMode ? 'bg-[#121620] border-slate-800 text-white' : 'bg-white border-slate-300 text-slate-900 shadow-2xl'
          }`}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold font-display">Admin Authentication</h3>
                <p className="text-xs text-slate-500 font-light mt-1">Enter admin console credentials</p>
              </div>
              <button
                onClick={() => {
                  setShowLoginModal(false);
                  setLoginError('');
                }}
                className={`p-1.5 rounded-lg border transition-colors ${
                  darkMode ? 'bg-zinc-900 border-slate-800 text-slate-400 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4 text-left">
              {loginError && (
                <div className={`border rounded-lg p-3 text-xs font-semibold ${
                  darkMode ? 'bg-zinc-950/60 border-slate-800 text-slate-350' : 'bg-slate-100 border-slate-300 text-slate-800'
                }`}>
                  {loginError}
                </div>
              )}
              
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Email Address</label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-slate-400 transition-colors ${
                    darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-350 text-slate-900'
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Password</label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-slate-400 transition-colors ${
                    darkMode ? 'bg-[#000000] border-slate-800 text-white' : 'bg-slate-50 border-slate-350 text-slate-900'
                  }`}
                />
              </div>

              <div className={`p-3 rounded-xl border text-xs leading-relaxed space-y-1 ${
                darkMode ? 'bg-zinc-950/40 border-slate-850 text-slate-400' : 'bg-slate-50 border-slate-250 text-slate-600'
              }`}>
                <span className="font-bold text-[#a3a3a3] block">Credentials Hint:</span>
                <div>Email: <span className="font-mono text-slate-300 font-semibold bg-zinc-900/50 px-1 py-0.5 rounded">admin@gracebikes.com</span></div>
                <div>Password: <span className="font-mono text-slate-300 font-semibold bg-zinc-900/50 px-1 py-0.5 rounded">admin</span></div>
              </div>

              <button
                type="submit"
                className={`w-full py-3 rounded-xl font-bold text-sm tracking-wider uppercase transition-colors ${
                  darkMode ? 'bg-slate-200 text-[#000000] hover:bg-white' : 'bg-slate-950 text-white hover:bg-slate-850'
                }`}
              >
                Authenticate
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
