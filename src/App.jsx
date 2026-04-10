import React, { useState, useEffect } from 'react';
import { auth, rtdb, db } from './firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged, signOut, updateProfile } from "firebase/auth";
import { ref, onValue, set } from "firebase/database";
import { collection, addDoc, onSnapshot, deleteDoc, doc, query, orderBy, updateDoc } from "firebase/firestore";

// Pages
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import AboutPage from './pages/AboutPage';

// Components
import CustomAlert from './components/CustomAlert';

import './App.css';

function App() {
  // Navigation & Auth State
  const [view, setView] = useState('landing'); 
  const [activeTab, setActiveTab] = useState('monitoring');
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [mode, setMode] = useState('login');

  // Dashboard States
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState(''); // جديد: لحفظ الاسم عند التسجيل
  const [editingBag, setEditingBag] = useState(null); // جديد: لمتابعة التعديل
  const [searchTerm, setSearchTerm] = useState(''); // جديد: للبحث
  const [filterType, setFilterType] = useState('All'); // جديد: للفلترة
  const [fridgeData, setFridgeData] = useState({ temp: 0, tempSafe: true, doorOpen: false, doorAlarm: false });

  // Input States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newBag, setNewBag] = useState({ donorName: '', donorPhone: '', donorAge: '', donorGender: 'Male', bloodType: 'A+' });

  // Custom Alert State
  const [alertConfig, setAlertConfig] = useState({
    show: false,
    title: '',
    message: '',
    type: 'info',
    confirmText: 'OK',
    cancelText: '',
    onConfirm: null,
    onCancel: null
  });

  const showAlert = (title, message, type = 'info', onConfirm = null, onCancel = null, confirmText = 'OK', cancelText = '') => {
    setAlertConfig({
      show: true,
      title,
      message,
      type,
      confirmText,
      cancelText,
      onConfirm: () => {
        if (onConfirm) onConfirm();
        closeAlert();
      },
      onCancel: onCancel ? () => {
        onCancel();
        closeAlert();
      } : null
    });
  };

  const closeAlert = () => {
    setAlertConfig(prev => ({ ...prev, show: false }));
  };

  // 1. Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setView('dashboard');
      } else {
        setUser(null);
        setView('landing');
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // 2. Data Listeners (Firestore & RTDB)
  useEffect(() => {
    if (view === 'dashboard') {
      // Inventory (Firestore)
      const q = query(collection(db, "inventory"), orderBy("expiryDate", "asc"));
      const unsubInv = onSnapshot(q, (snapshot) => {
        setInventory(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });

      // IoT Data (RTDB)
      const unsubIoT = onValue(ref(rtdb, 'fridge'), (snapshot) => {
        if (snapshot.exists()) setFridgeData(snapshot.val());
      });

      return () => { unsubInv(); unsubIoT(); };
    }
  }, [view]);

  // 3. Computed Logic (Filtering & Stats)
  const stockCounts = inventory.reduce((acc, curr) => {
    acc[curr.bloodType] = (acc[curr.bloodType] || 0) + 1;
    return acc;
  }, {});

  const filteredInventory = inventory.filter(bag => {
    const matchesSearch = bag.donorName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         bag.donorPhone.includes(searchTerm);
    const matchesFilter = filterType === 'All' || bag.bloodType === filterType;
    return matchesSearch && matchesFilter;
  });

  // 4. Handlers
  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (mode === 'login') await signInWithEmailAndPassword(auth, email, password);
      else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
        showAlert("Welcome!", "Account created successfully.", "success");
      }
    } catch (err) {
      showAlert("Auth Error", err.message, "danger");
    }
    setLoading(false);
  };

  const handleAddBag = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (editingBag) {
      // تعديل كيس موجود
      try {
        await updateDoc(doc(db, "inventory", editingBag.id), {
          ...newBag
        });
        setEditingBag(null);
        setNewBag({ donorName: '', donorPhone: '', donorAge: '', donorGender: 'Male', bloodType: 'A+' });
        setShowAddModal(false);
        setTimeout(() => showAlert("Success", "Blood unit updated successfully!", "success"), 100);
      } catch (err) { showAlert("Error", "Update failed: " + err.message, "danger"); }
    } else {
      // إضافة كيس جديد
      const now = new Date();
      const expiry = new Date();
      expiry.setDate(now.getDate() + 42);

      try {
        await addDoc(collection(db, "inventory"), {
          ...newBag,
          entryTime: now.toLocaleString(),
          expiryDate: expiry.toISOString().split('T')[0],
          addedAt: now.toISOString()
        });
        setNewBag({ donorName: '', donorPhone: '', donorAge: '', donorGender: 'Male', bloodType: 'A+' });
        setShowAddModal(false);
        setTimeout(() => showAlert("Success", "New blood unit registered!", "success"), 100);
      } catch (err) {
        showAlert("Error", "Registration failed: " + err.message, "danger");
      }
    }
    setLoading(false);
  };

  const handleEditOpen = (bag) => {
    setEditingBag(bag);
    setNewBag({
      donorName: bag.donorName,
      donorPhone: bag.donorPhone,
      donorAge: bag.donorAge,
      donorGender: bag.donorGender,
      bloodType: bag.bloodType
    });
    setShowAddModal(true);
  };

  const handleDispense = async (id) => {
    showAlert(
      "Confirm Deletion", 
      "Are you sure you want to remove this unit from inventory?", 
      "warning",
      async () => {
        try { await deleteDoc(doc(db, "inventory", id)); } 
        catch (err) { showAlert("Error", err.message, "danger"); }
      },
      () => {}, // On Cancel
      "Delete Now",
      "Keep Unit"
    );
  };

  const simulateDeviceData = () => {
    const randomTemp = (Math.random() * (8 - 1) + 1).toFixed(1);
    const isDoorOpen = Math.random() > 0.8;
    set(ref(rtdb, 'fridge'), {
      temp: parseFloat(randomTemp),
      tempSafe: randomTemp >= 2 && randomTemp <= 6,
      doorOpen: isDoorOpen,
      doorAlarm: isDoorOpen && Math.random() > 0.5
    });
  };

  // Render Logic
  if (authLoading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p>Synchronizing System...</p>
      </div>
    );
  }

  const renderContent = () => {
    switch(view) {
      case 'login':
        return (
          <AuthPage 
            mode={mode} setMode={setMode} 
            email={email} setEmail={setEmail} 
            password={password} setPassword={setPassword} 
            handleAuth={handleAuth} error={error} loading={loading}
            onBack={() => setView('landing')} 
          />
        );
      case 'dashboard':
        return (
          <Dashboard 
            user={user} 
            handleLogout={() => signOut(auth)}
            activeTab={activeTab} setActiveTab={setActiveTab}
            fridgeData={fridgeData}
            simulateDeviceData={simulateDeviceData}
            inventory={filteredInventory}
            stockCounts={stockCounts}
            searchTerm={searchTerm} setSearchTerm={setSearchTerm}
            filterType={filterType} setFilterType={setFilterType}
            handleDispense={handleDispense}
            handleEditOpen={handleEditOpen}
            handleAddBag={handleAddBag}
            newBag={newBag} setNewBag={setNewBag}
            loading={loading}
            showAddModal={showAddModal} setShowAddModal={setShowAddModal}
            editingBag={editingBag} setEditingBag={setEditingBag}
          />
        );
      case 'about':
        return <AboutPage onBack={() => setView('landing')} />;
      default:
        return <LandingPage onLoginClick={() => setView('login')} onAboutClick={() => setView('about')} />;
    }
  };

  return (
    <>
      {renderContent()}
      <CustomAlert {...alertConfig} />
    </>
  );
}

export default App;
