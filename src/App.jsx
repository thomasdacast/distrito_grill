import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, User, Search, Flame, Utensils, Coffee, Plus, Minus, X, CheckCircle, CreditCard, Lock, ArrowLeft, PlayCircle, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { categories, products } from './data/menu';
import './index.css';

const IconMap = {
  Burger: Utensils,
  Flame: Flame,
  HotDog: Utensils,
  Wings: Flame,
  Fries: Utensils,
  Drink: Coffee
};

// Mock data for Admin & History
const initialOrders = [
  { id: 'ORD-001', date: '2026-04-27 19:30', items: 'Combo 1 - El Clásico x1, Gaseosa x2', total: 36700, status: 'recibido', customer: 'Carlos Perez', customerEmail: 'carlos@example.com' },
  { id: 'ORD-002', date: '2026-04-27 19:45', items: 'Churrasco Distrito x2', total: 77800, status: 'preparacion', customer: 'Maria Lopez', customerEmail: 'maria@example.com' },
  { id: 'ORD-003', date: '2026-04-27 20:10', items: 'Combo 4 - Alitas & Smash x1', total: 38900, status: 'listo', customer: 'Andres Castro', customerEmail: 'andres@example.com' },
  { id: 'ORD-004', date: '2026-04-27 18:20', items: 'Veggie Grill x1, Limonada x1', total: 27800, status: 'entregado', customer: 'Cliente Frecuente', customerEmail: 'cliente@ejemplo.com' }
];

const initialUsers = [
  { name: 'Carlos Perez', email: 'carlos@example.com', registeredAt: '2026-04-20 15:30' },
  { name: 'Maria Lopez', email: 'maria@example.com', registeredAt: '2026-04-22 11:15' },
  { name: 'Andres Castro', email: 'andres@example.com', registeredAt: '2026-04-25 09:45' },
  { name: 'Cliente Frecuente', email: 'cliente@ejemplo.com', registeredAt: '2026-04-26 18:20' }
];

const promos = [
  { id: 1, badge: 'NUEVO LANZAMIENTO', title: 'Combo Distrito Especial', desc: 'Disfruta de 2 Hamburguesas Distrito + Papas Cargadas con 15% de descuento por tiempo limitado.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1200', action: 'Ordenar Combo' },
  { id: 2, badge: 'RECOMENDACIÓN DEL CHEF', title: 'Smash & Wings Épico', desc: 'La combinación perfecta: Smash Crispy Burger + 6 Alitas Buffalo picantes + Bebida.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1200', action: 'Ver Detalles' },
  { id: 3, badge: 'PARA COMPARTIR', title: 'Mega Combo Parrillero', desc: 'Churrasco de 250g + Porción de Alitas BBQ x6 + Papas Rústicas. Solo para valientes.', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200', action: 'Agregar al Pedido' }
];

function App() {
  const [currentView, setCurrentView] = useState('home'); // home, menu, adminLogin, adminDashboard, history
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [adminPassword, setAdminPassword] = useState('');

  // Carousel state
  const [currentPromo, setCurrentPromo] = useState(0);

  // Cart state
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Variant picker state
  const [variantModal, setVariantModal] = useState(null); // { product } or null
  const [selectedVariant, setSelectedVariant] = useState('');
  
  // Payment mock state
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Orders & Users state
  const [orders, setOrders] = useState(initialOrders);
  const [usersDB, setUsersDB] = useState(initialUsers);
  const [adminTab, setAdminTab] = useState('pedidos'); // 'pedidos' or 'usuarios'

  // User Auth state
  const [currentUser, setCurrentUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });
  const [pendingAction, setPendingAction] = useState(null); // 'checkout' or 'history'

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [historySearch, setHistorySearch] = useState('');
  const [adminSearch, setAdminSearch] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        setCurrentView('adminLogin');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Auto-slide effect for the promo carousel
  useEffect(() => {
    let interval;
    if (currentView === 'menu') {
      interval = setInterval(() => {
        setCurrentPromo((prev) => (prev === promos.length - 1 ? 0 : prev + 1));
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [currentView]);

  const filteredProducts = products.filter(p => {
    const matchCategory = p.categoryId === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return isSearchOpen && searchQuery ? matchSearch : matchCategory;
  });
  const activeCategoryData = categories.find(c => c.id === activeCategory);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = (product) => {
    if (product.variants && product.variants.length > 0) {
      setSelectedVariant(product.variants[0]);
      setVariantModal({ product });
    } else {
      addToCart(product);
    }
  };

  const confirmVariantAndAdd = () => {
    if (!variantModal) return;
    const productWithVariant = {
      ...variantModal.product,
      id: `${variantModal.product.id}-${selectedVariant}`,
      name: `${variantModal.product.name} (${selectedVariant})`,
    };
    addToCart(productWithVariant);
    setVariantModal(null);
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleCheckout = () => {
    if (!currentUser) {
      setIsCartOpen(false);
      setPendingAction('checkout');
      setShowLoginModal(true);
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      
      const newOrder = {
        id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
        date: new Date().toLocaleString('es-CO').substring(0, 16),
        items: cart.map(c => `${c.name} x${c.qty}`).join(', '),
        total: cartTotal,
        status: 'recibido',
        customer: currentUser.name,
        customerEmail: currentUser.email
      };
      setOrders(prev => [newOrder, ...prev]);
      setCart([]);
      
      setTimeout(() => {
        setPaymentSuccess(false);
        setIsCartOpen(false);
      }, 3000);
    }, 2000);
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    const user = {
      name: isRegistering ? authForm.name : (authForm.email.split('@')[0] || 'Usuario'),
      email: authForm.email
    };
    setCurrentUser(user);
    setShowLoginModal(false);

    // Save to usersDB if not exists
    setUsersDB(prev => {
      if (!prev.find(u => u.email === user.email)) {
        return [...prev, { ...user, registeredAt: new Date().toLocaleString('es-CO').substring(0, 16) }];
      }
      return prev;
    });
    
    // Execute pending action if any
    if (pendingAction === 'checkout') {
      setIsCartOpen(true); // Re-open cart so they can click Pay
    } else if (pendingAction === 'history') {
      setCurrentView('history');
    }
    setPendingAction(null);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('home');
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPassword === 'admin123') {
      setCurrentView('adminDashboard');
      setAdminPassword('');
    } else {
      alert('Contraseña incorrecta (Usa: admin123)');
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const pageVariants = {
    initial: { opacity: 0, filter: "blur(10px)" },
    in: { opacity: 1, filter: "blur(0px)" },
    out: { opacity: 0, filter: "blur(10px)" }
  };

  const pageTransition = {
    type: 'tween',
    ease: [0.25, 0.1, 0.25, 1],
    duration: 0.4
  };

  const renderClientNavbar = () => (
    <nav className="navbar" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.5rem', padding: '1rem 2rem 0 2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="logo" style={{cursor: 'pointer'}} onClick={() => setCurrentView('home')}>
          <div className="logo-text">DISTRITO GRILL</div>
        </div>
        
        <div className="nav-actions">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <AnimatePresence>
              {isSearchOpen && (
                <motion.input
                  initial={{ width: 0, opacity: 0 }} animate={{ width: 150, opacity: 1 }} exit={{ width: 0, opacity: 0 }}
                  type="text" placeholder="Buscar..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '20px', padding: '0.25rem 0.75rem', color: 'var(--text)', outline: 'none', marginRight: '0.5rem' }}
                />
              )}
            </AnimatePresence>
            <button className="icon-btn" aria-label="Search" onClick={() => setIsSearchOpen(!isSearchOpen)}>
              <Search size={20} />
            </button>
          </div>
          <button 
            className="icon-btn" 
            aria-label="Mis Pedidos" 
            title="Mis Pedidos"
            onClick={() => {
              if (currentUser) {
                setCurrentView('history');
              } else {
                setPendingAction('history');
                setShowLoginModal(true);
              }
            }}
          >
            <User size={20} />
          </button>
          <button className="icon-btn" aria-label="Cart" onClick={() => setIsCartOpen(true)}>
            <ShoppingCart size={20} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span 
                  className="cart-badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  key={cartCount}
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {currentView === 'menu' && (
        <div className="nav-categories-horizontal">
          {categories.map((category) => {
            const Icon = IconMap[category.icon] || Utensils;
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                className={`nav-category-tab ${isActive ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <Icon size={18} />
                {category.name}
              </button>
            );
          })}
          
          <div style={{ flex: 1, minWidth: '2rem' }}></div>
          {currentUser ? (
            <div className="nav-category-tab" style={{ color: 'var(--primary)', cursor: 'default' }}>
              <span style={{ fontSize: '0.85rem' }}>Hola, {currentUser.name}</span>
            </div>
          ) : (
            <button 
              className="nav-category-tab" 
              onClick={() => {
                setPendingAction(null);
                setShowLoginModal(true);
              }}
              style={{ color: 'var(--primary)', fontWeight: 'bold' }}
              title="Iniciar Sesión"
            >
              <User size={18} />
              Iniciar Sesión
            </button>
          )}
        </div>
      )}
    </nav>
  );

  return (
    <>
      <div className="flame-bg-effect" />
      <AnimatePresence mode="wait">
        {currentView === 'home' && (
          <motion.div 
            key="home-view" className="home-screen"
            initial="initial" animate="in" exit="out"
            variants={pageVariants} transition={pageTransition}
          >
            <video 
              className="home-video-bg" autoPlay loop muted playsInline
              poster="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1920"
            >
              <source src="https://cdn.pixabay.com/video/2022/08/23/128859-742460831_large.mp4" type="video/mp4" />
            </video>
            <div className="home-overlay"></div>
            
            <motion.div 
              className="home-content"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="home-logo-text">DISTRITO<br/>GRILL</h1>
              
              <p className="home-subtitle">El auténtico sabor a la parrilla, directo a tu mesa.</p>
              <motion.button 
                className="home-btn" 
                onClick={() => { setCurrentView('menu'); setActiveCategory('combos'); }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 77, 0, 0.6)" }}
                whileTap={{ scale: 0.95 }}
              >
                <Utensils size={24} />
                Ordenar Ahora
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {currentView === 'menu' && (
          <motion.div 
            key="menu-view" className="app-layout"
            initial="initial" animate="in" exit="out"
            variants={pageVariants} transition={pageTransition}
          >
            {renderClientNavbar()}

            <main className="main-content">
              {/* Menu Area */}
              <section className="menu-area">
                
                {/* PROMO CAROUSEL (Crunchyroll Style) */}
                <div className="promo-carousel-container">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentPromo}
                      className="promo-slide"
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      <div className="promo-bg" style={{ backgroundImage: `url(${promos[currentPromo].image})` }}></div>
                      
                      <div className="promo-badge"><Flame size={16} /> {promos[currentPromo].badge}</div>
                      <h2>{promos[currentPromo].title}</h2>
                      <p>{promos[currentPromo].desc}</p>
                      
                      <button className="promo-btn" onClick={() => setActiveCategory('combos')}>
                        <PlayCircle size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                        {promos[currentPromo].action}
                      </button>
                    </motion.div>
                  </AnimatePresence>

                  <div className="promo-indicators">
                    {promos.map((_, index) => (
                      <div 
                        key={index} 
                        className={`promo-indicator ${index === currentPromo ? 'active' : ''}`}
                        onClick={() => setCurrentPromo(index)}
                      />
                    ))}
                  </div>
                </div>

                <div className="category-header-row">
                  <motion.div 
                    className="category-header"
                    key={`header-${activeCategory}`}
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
                  >
                    <h2>{activeCategoryData?.name}</h2>
                    <p>Descubre nuestra selección de {activeCategoryData?.name.toLowerCase()} preparados al momento.</p>
                  </motion.div>
                </div>

                <motion.div 
                  className="products-grid"
                  key={`grid-${activeCategory}`}
                  initial="hidden" animate="show"
                  variants={{
                    hidden: { opacity: 0 },
                    show: { opacity: 1, transition: { staggerChildren: 0.05 } }
                  }}
                >
                  {filteredProducts.map((product) => (
                    <motion.div 
                      key={product.id} 
                      className="product-card"
                      variants={{
                        hidden: { opacity: 0, y: 30 },
                        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
                      }}
                    >
                      <div className="product-img-wrapper">
                        <img src={product.image} alt={product.name} className="product-img" />
                        {product.badge && (
                          <div className={`product-badge-overlay ${product.badge.toLowerCase().replace(' ', '-')}`}>
                            {product.badge}
                          </div>
                        )}
                        <div className="product-price-tag">
                          {formatPrice(product.price)}
                        </div>
                      </div>
                      <div className="product-content">
                        <h3 className="product-title">{product.name}</h3>
                        <p className="product-desc">{product.description}</p>
                        
                        <button 
                          className="add-to-cart-btn" 
                          onClick={() => handleAddToCart(product)}
                        >
                          <Plus size={18} />
                          {product.variants ? 'Elige y Agrega' : 'Agregar'}
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </section>
            </main>
          </motion.div>
        )}

        {currentView === 'history' && (
          <motion.div 
            key="history-view" className="app-layout"
            initial="initial" animate="in" exit="out"
            variants={pageVariants} transition={pageTransition}
          >
            {renderClientNavbar()}
            <main className="main-content">
              <section className="dashboard-area">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button onClick={() => setCurrentView('home')} style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1rem', padding: '0.5rem' }}>
                      <ArrowLeft size={20} /> Volver al Inicio
                    </button>
                    <h2 style={{ margin: 0, marginLeft: '1rem' }}>Mis Pedidos (Historial)</h2>
                  </div>
                  <button 
                    onClick={handleLogout}
                    style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-muted)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer' }}
                  >
                    Cerrar Sesión
                  </button>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  <input type="text" placeholder="Buscar pedido por ID o producto..." value={historySearch} onChange={(e) => setHistorySearch(e.target.value)} style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', flex: 1, outline: 'none' }} />
                </div>
                <p style={{ color: 'var(--text-muted)' }}>Consulta el estado de tus pedidos y compras anteriores.</p>
                
                <div className="table-container">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>ID Pedido</th>
                        <th>Fecha</th>
                        <th>Productos</th>
                        <th>Total</th>
                        <th>Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.filter(o => o.customerEmail === currentUser?.email && (o.id.toLowerCase().includes(historySearch.toLowerCase()) || o.items.toLowerCase().includes(historySearch.toLowerCase()))).map(order => (
                        <tr key={order.id}>
                          <td style={{ fontWeight: 600 }}>{order.id}</td>
                          <td>{order.date}</td>
                          <td><span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{order.items}</span></td>
                          <td style={{ color: 'var(--primary)', fontWeight: 600 }}>{formatPrice(order.total)}</td>
                          <td>
                            <span className={`status-badge status-${order.status}`}>
                              {order.status.toUpperCase()}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {orders.filter(o => o.customerEmail === currentUser?.email).length === 0 && (
                        <tr>
                          <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                            Aún no has realizado pedidos.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            </main>
          </motion.div>
        )}

        {/* --- ADMIN VIEWS --- */}
        {currentView === 'adminLogin' && (
          <motion.div 
            key="admin-login" className="app-layout"
            initial="initial" animate="in" exit="out"
            variants={pageVariants} transition={pageTransition}
          >
            <nav className="navbar" style={{ justifyContent: 'center' }}>
              <div className="logo" style={{cursor: 'pointer'}} onClick={() => setCurrentView('home')}>
                <div className="logo-text" style={{ fontSize: '1.5rem' }}>DISTRITO GRILL</div>
                <span style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 400, marginLeft: '1rem' }}>| Acceso Administrativo</span>
              </div>
            </nav>
            <main className="main-content admin-login-container">
              <form className="admin-login-card" onSubmit={handleAdminLogin}>
                <Lock size={48} style={{ color: 'var(--primary)', margin: '0 auto 1rem' }} />
                <h2>Iniciar Sesión</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Área restringida para personal.</p>
                <input 
                  type="password" 
                  placeholder="Contraseña" 
                  className="admin-login-input"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  required
                />
                <button type="submit" className="checkout-btn">Ingresar al Panel</button>
              </form>
            </main>
          </motion.div>
        )}

        {currentView === 'adminDashboard' && (
          <motion.div 
            key="admin-dashboard" className="app-layout"
            initial="initial" animate="in" exit="out"
            variants={pageVariants} transition={pageTransition}
          >
            <nav className="navbar">
              <div className="logo">
                <div className="logo-text" style={{ fontSize: '1.5rem' }}>DISTRITO GRILL</div>
                <span style={{ color: 'var(--primary)', fontSize: '1rem', marginLeft: '1rem', fontFamily: 'var(--font-sans)' }}>Admin</span>
              </div>
              <div className="nav-actions">
                <button 
                  className="checkout-btn" 
                  style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                  onClick={() => setCurrentView('home')}
                >
                  Cerrar Sesión
                </button>
              </div>
            </nav>
            <main className="main-content">
              <section className="dashboard-area">
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                  <button 
                    onClick={() => setAdminTab('pedidos')}
                    style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: 'none', background: adminTab === 'pedidos' ? 'var(--primary)' : 'var(--surface)', color: adminTab === 'pedidos' ? '#fff' : 'var(--text)', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    Órdenes
                  </button>
                  <button 
                    onClick={() => setAdminTab('usuarios')}
                    style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: 'none', background: adminTab === 'usuarios' ? 'var(--primary)' : 'var(--surface)', color: adminTab === 'usuarios' ? '#fff' : 'var(--text)', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    Usuarios Registrados
                  </button>
                </div>

                {adminTab === 'pedidos' && (
                  <>
                    <h2>Gestión de Pedidos</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Actualiza el estado de las órdenes en tiempo real.</p>
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', marginTop: '1rem' }}>
                      <input type="text" placeholder="Buscar por ID, cliente o producto..." value={adminSearch} onChange={(e) => setAdminSearch(e.target.value)} style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', flex: 1, outline: 'none' }} />
                    </div>
                    
                    <div className="table-container">
                      <table className="data-table">
                    <thead>
                      <tr>
                        <th>ID Pedido</th>
                        <th>Fecha</th>
                        <th>Cliente</th>
                        <th>Productos</th>
                        <th>Total</th>
                        <th>Estado</th>
                        <th>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.filter(o => o.id.toLowerCase().includes(adminSearch.toLowerCase()) || o.customer.toLowerCase().includes(adminSearch.toLowerCase()) || o.items.toLowerCase().includes(adminSearch.toLowerCase())).map(order => (
                        <tr key={order.id}>
                          <td style={{ fontWeight: 600 }}>{order.id}</td>
                          <td>{order.date}</td>
                          <td>{order.customer}</td>
                          <td><span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{order.items}</span></td>
                          <td style={{ color: 'var(--primary)', fontWeight: 600 }}>{formatPrice(order.total)}</td>
                          <td>
                            <span className={`status-badge status-${order.status}`}>
                              {order.status.toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <select 
                              className="action-select" 
                              value={order.status}
                              onChange={(e) => handleStatusChange(order.id, e.target.value)}
                            >
                              <option value="recibido">Recibido</option>
                              <option value="preparacion">En Preparación</option>
                              <option value="listo">Listo</option>
                              <option value="entregado">Entregado</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                  </>
                )}

                {adminTab === 'usuarios' && (
                  <>
                    <h2>Usuarios Registrados</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Listado de clientes que han creado una cuenta en la plataforma.</p>
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', marginTop: '1rem' }}>
                      <input type="text" placeholder="Buscar por nombre o correo..." value={adminSearch} onChange={(e) => setAdminSearch(e.target.value)} style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', flex: 1, outline: 'none' }} />
                    </div>
                    
                    <div className="table-container">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Nombre</th>
                            <th>Correo Electrónico</th>
                            <th>Fecha de Registro</th>
                            <th>Total Pedidos</th>
                          </tr>
                        </thead>
                        <tbody>
                          {usersDB.filter(u => u.name.toLowerCase().includes(adminSearch.toLowerCase()) || u.email.toLowerCase().includes(adminSearch.toLowerCase())).map((user, idx) => {
                            const userOrdersCount = orders.filter(o => o.customerEmail === user.email).length;
                            return (
                              <tr key={idx}>
                                <td style={{ fontWeight: 600 }}>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.registeredAt}</td>
                                <td><span className="status-badge status-entregado">{userOrdersCount}</span></td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </section>
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Sidebar Overlay & Logic */}
      <AnimatePresence>
        {isCartOpen && currentView !== 'adminDashboard' && currentView !== 'adminLogin' && (
          <>
            <motion.div 
              className="cart-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
            />
            <motion.div 
              className="cart-sidebar"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="cart-header">
                <div className="cart-title">
                  <ShoppingCart size={24} />
                  <h3>Tu Pedido</h3>
                </div>
                <button className="close-cart-btn" onClick={() => setIsCartOpen(false)}>
                  <X size={24} />
                </button>
              </div>

              <div className="cart-items">
                {cart.length === 0 ? (
                  <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '3rem' }}>
                    <ShoppingCart size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                    <p>Tu carrito está vacío</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      style={{ marginTop: '1rem', color: 'var(--primary)', textDecoration: 'underline', background: 'transparent' }}
                    >
                      Ver menú
                    </button>
                  </div>
                ) : (
                  cart.map(item => (
                    <motion.div 
                      key={item.id} 
                      className="cart-item"
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                    >
                      <img src={item.image} alt={item.name} className="cart-item-img" />
                      <div className="cart-item-info">
                        <div className="cart-item-title">{item.name}</div>
                        <div className="cart-item-price">{formatPrice(item.price)}</div>
                      </div>
                      <div className="cart-item-actions">
                        <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>
                          <Minus size={14} />
                        </button>
                        <span style={{ width: '20px', textAlign: 'center' }}>{item.qty}</span>
                        <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>
                          <Plus size={14} />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="cart-footer">
                  <div className="cart-total">
                    <span>Total</span>
                    <span style={{ color: 'var(--primary)' }}>{formatPrice(cartTotal)}</span>
                  </div>
                  <button 
                    className="checkout-btn" 
                    onClick={handleCheckout}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                        <Flame size={20} />
                      </motion.div>
                    ) : (
                      <>
                        <CreditCard size={20} />
                        Pagar Pedido
                      </>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Variant Picker Modal */}
      <AnimatePresence>
        {variantModal && (
          <>
            <motion.div
              className="cart-overlay" style={{ zIndex: 998 }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setVariantModal(null)}
            />
            <motion.div
              className="variant-modal"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 60 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            >
              <div className="variant-modal-header">
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Personaliza tu orden</p>
                  <h3>{variantModal.product.name}</h3>
                </div>
                <button className="close-cart-btn" onClick={() => setVariantModal(null)}><X size={20} /></button>
              </div>

              <img src={variantModal.product.image} alt={variantModal.product.name} className="variant-modal-img" />

              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>Elige una opción:</p>
              <div className="variant-options">
                {variantModal.product.variants.map((v) => (
                  <button
                    key={v}
                    className={`variant-option ${selectedVariant === v ? 'selected' : ''}`}
                    onClick={() => setSelectedVariant(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>

              <div className="variant-modal-footer">
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Total: <strong style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>{formatPrice(variantModal.product.price)}</strong>
                </div>
                <button className="checkout-btn" style={{ flex: 1 }} onClick={confirmVariantAndAdd}>
                  <Plus size={18} /> Agregar al Pedido
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Payment Success Modal */}
      <AnimatePresence>
        {paymentSuccess && (
          <>
            <motion.div 
              className="cart-overlay" style={{ zIndex: 999 }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            />
            <motion.div 
              className="payment-success"
              initial={{ opacity: 0, scale: 0.8, y: '-50%', x: '-50%' }}
              animate={{ opacity: 1, scale: 1, y: '-50%', x: '-50%' }}
              exit={{ opacity: 0, scale: 0.8, y: '-50%', x: '-50%' }}
            >
              <div className="payment-success-icon">
                <CheckCircle size={64} />
              </div>
              <h2 style={{ fontSize: '2rem' }}>¡Pago Exitoso!</h2>
              <p style={{ color: 'var(--text-muted)' }}>
                Tu pedido ha sido recibido y está en preparación.<br/>
                Te notificaremos cuando esté listo.
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* User Login / Register Modal */}
      <AnimatePresence>
        {showLoginModal && (
          <>
            <motion.div 
              className="cart-overlay" style={{ zIndex: 1000 }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => { setShowLoginModal(false); setPendingAction(null); }}
            />
            <motion.div 
              className="admin-login-card"
              style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1001, margin: 0, width: '90%', maxWidth: '400px' }}
              initial={{ opacity: 0, y: '-40%', x: '-50%' }}
              animate={{ opacity: 1, y: '-50%', x: '-50%' }}
              exit={{ opacity: 0, y: '-40%', x: '-50%' }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button className="close-cart-btn" onClick={() => { setShowLoginModal(false); setPendingAction(null); }} style={{ position: 'relative', top: '-10px', right: '-10px' }}>
                  <X size={24} />
                </button>
              </div>
              <User size={48} style={{ color: 'var(--primary)', margin: '0 auto 1rem', display: 'block' }} />
              <h2 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
                {isRegistering ? 'Crear Cuenta' : 'Iniciar Sesión'}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', marginBottom: '1.5rem' }}>
                {isRegistering ? 'Regístrate para guardar tu historial.' : 'Ingresa para ver tus pedidos.'}
              </p>
              <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {isRegistering && (
                  <input 
                    type="text" 
                    placeholder="Tu Nombre" 
                    className="admin-login-input"
                    value={authForm.name}
                    onChange={(e) => setAuthForm({...authForm, name: e.target.value})}
                    required
                  />
                )}
                <input 
                  type="email" 
                  placeholder="Correo Electrónico" 
                  className="admin-login-input"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({...authForm, email: e.target.value})}
                  required
                />
                <input 
                  type="password" 
                  placeholder="Contraseña" 
                  className="admin-login-input"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({...authForm, password: e.target.value})}
                  required
                />
                <button type="submit" className="checkout-btn" style={{ marginTop: '0.5rem' }}>
                  {isRegistering ? 'Registrarme' : 'Entrar'}
                </button>
              </form>
              <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>
                  {isRegistering ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'}
                </span>
                <button 
                  onClick={() => setIsRegistering(!isRegistering)}
                  style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 'bold', marginLeft: '0.5rem', cursor: 'pointer' }}
                >
                  {isRegistering ? 'Inicia Sesión' : 'Regístrate'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
