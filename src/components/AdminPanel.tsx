import { useCallback, useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Edit3,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { type DishCategory, type DietaryType, type SignatureDish } from '../data/restaurantData';
import { BrandEmblem, DietaryMark, SafeImage } from './OrnamentalMotifs';

type OrderStatus = 'confirmed' | 'preparing' | 'dispatched' | 'completed' | 'cancelled';

interface OrderItemRecord {
  id: string;
  name: string;
  priceInr: number;
  quantity: number;
  lineTotal: number;
}

interface AdminReservation {
  confirmationCode: string;
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  deliveryAddress?: string;
  items?: OrderItemRecord[];
  totalAmount?: number;
  specialRequests: string;
  status: OrderStatus;
  createdAt: string;
}

interface ProductFormState {
  name: string;
  tamilName: string;
  category: Exclude<DishCategory, 'all'>;
  dietary: DietaryType;
  priceInr: string;
  spiceLevel: 'Mild' | 'Medium' | 'Fiery';
  regionNote: string;
  pairing: string;
  description: string;
  image: string;
}

const EMPTY_PRODUCT_FORM: ProductFormState = {
  name: '',
  tamilName: '',
  category: 'biryani',
  dietary: 'non-veg',
  priceInr: '',
  spiceLevel: 'Medium',
  regionNote: '',
  pairing: '',
  description: '',
  image: '',
};

const STATUS_META: Record<OrderStatus, { label: string; badgeClass: string }> = {
  confirmed: { label: 'Confirmed', badgeClass: 'bg-amber-100 text-amber-900 border-amber-300' },
  preparing: { label: 'Preparing', badgeClass: 'bg-sky-100 text-sky-900 border-sky-300' },
  dispatched: { label: 'Dispatched', badgeClass: 'bg-indigo-100 text-indigo-900 border-indigo-300' },
  completed: { label: 'Completed', badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
  cancelled: { label: 'Cancelled', badgeClass: 'bg-rose-100 text-rose-900 border-rose-300' },
};

const CATEGORY_OPTIONS: { value: Exclude<DishCategory, 'all'>; label: string }[] = [
  { value: 'biryani', label: 'Biryani' },
  { value: 'chicken', label: 'Chicken / Starters' },
  { value: 'combo', label: 'Combos' },
  { value: 'veg', label: 'Vegetarian' },
  { value: 'mutton', label: 'Mutton' },
  { value: 'seafood', label: 'Seafood' },
];

export function AdminPanel({
  onBackToStorefront,
  onProductsChanged,
}: {
  onBackToStorefront: () => void;
  onProductsChanged?: (products: SignatureDish[]) => void;
}) {
  const [authState, setAuthState] = useState<'checking' | 'guest' | 'authenticated'>('checking');
  const [adminUser, setAdminUser] = useState('admin');

  // Login state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<'orders' | 'products'>('orders');
  const [reservations, setReservations] = useState<AdminReservation[]>([]);
  const [products, setProducts] = useState<SignatureDish[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Order filters
  const [orderSearch, setOrderSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [confirmDeleteOrder, setConfirmDeleteOrder] = useState<string | null>(null);

  // Product filters & modal
  const [productDietFilter, setProductDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [formState, setFormState] = useState<ProductFormState>(EMPTY_PRODUCT_FORM);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formSubmitError, setFormSubmitError] = useState<string | null>(null);
  const [savingProduct, setSavingProduct] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [confirmDeleteProduct, setConfirmDeleteProduct] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const loadDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [resOrders, resProducts] = await Promise.all([
        fetch('/api/admin/reservations'),
        fetch('/api/products'),
      ]);

      if (resOrders.status === 401) {
        setAuthState('guest');
        return;
      }

      if (resOrders.ok) {
        const orderData = await resOrders.json();
        setReservations(Array.isArray(orderData.reservations) ? orderData.reservations : []);
      }

      if (resProducts.ok) {
        const prodData = await resProducts.json();
        const nextProducts = Array.isArray(prodData.products) ? prodData.products : [];
        setProducts(nextProducts);
        onProductsChanged?.(nextProducts);
      }
    } finally {
      setLoadingData(false);
    }
  }, [onProductsChanged]);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/me')
      .then(async (res) => {
        if (!active) return;
        if (res.ok) {
          const data = await res.json();
          setAdminUser(data.username || 'admin');
          setAuthState('authenticated');
          await loadDashboardData();
        } else {
          setAuthState('guest');
        }
      })
      .catch(() => {
        if (active) setAuthState('guest');
      });
    return () => {
      active = false;
    };
  }, [loadDashboardData]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data?.error || 'Invalid username or password.');
        return;
      }
      setAdminUser(data.username || 'admin');
      setPassword('');
      setAuthState('authenticated');
      await loadDashboardData();
    } catch {
      setLoginError('Unable to reach server. Please try again.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAuthState('guest');
    setReservations([]);
  };

  const handleStatusChange = async (code: string, nextStatus: OrderStatus) => {
    try {
      const res = await fetch(`/api/admin/reservations/${encodeURIComponent(code)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.status === 401) {
        setAuthState('guest');
        return;
      }
      const data = await res.json();
      if (res.ok && data.reservation) {
        setReservations((prev) =>
          prev.map((item) => (item.confirmationCode === code ? data.reservation : item))
        );
        showToast(`Order ${code} updated to ${STATUS_META[nextStatus].label}`);
      }
    } catch {
      showToast('Failed to update order status.');
    }
  };

  const handleDeleteOrder = async (code: string) => {
    try {
      const res = await fetch(`/api/admin/reservations/${encodeURIComponent(code)}`, {
        method: 'DELETE',
      });
      if (res.status === 401) {
        setAuthState('guest');
        return;
      }
      if (res.ok) {
        setReservations((prev) => prev.filter((item) => item.confirmationCode !== code));
        setConfirmDeleteOrder(null);
        showToast(`Deleted pre-order ${code}`);
      }
    } catch {
      showToast('Failed to delete pre-order.');
    }
  };

  const openAddProductModal = () => {
    setEditingProductId(null);
    setFormState(EMPTY_PRODUCT_FORM);
    setFormErrors({});
    setFormSubmitError(null);
    setModalOpen(true);
  };

  const openEditProductModal = (dish: SignatureDish) => {
    setEditingProductId(dish.id);
    setFormState({
      name: dish.name,
      tamilName: dish.tamilName,
      category: dish.category,
      dietary: dish.dietary,
      priceInr: String(dish.priceInr),
      spiceLevel: dish.spiceLevel,
      regionNote: dish.regionNote,
      pairing: dish.pairing,
      description: dish.description,
      image: dish.image,
    });
    setFormErrors({});
    setFormSubmitError(null);
    setModalOpen(true);
  };

  const handleImageFileSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormSubmitError(null);
    setUploadingImage(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
      });

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageData: dataUrl }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setFormSubmitError(payload?.error || 'Could not upload image.');
        return;
      }
      setFormState((prev) => ({ ...prev, image: payload.url }));
      showToast('Image uploaded');
    } catch {
      setFormSubmitError('Image upload failed. Please try a smaller PNG/JPG/WEBP.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    setFormSubmitError(null);

    const payload = {
      ...formState,
      priceInr: Number(formState.priceInr),
    };

    setSavingProduct(true);
    try {
      const url = editingProductId
        ? `/api/admin/products/${encodeURIComponent(editingProductId)}`
        : '/api/admin/products';
      const method = editingProductId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        setAuthState('guest');
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        if (data?.fieldErrors) setFormErrors(data.fieldErrors);
        setFormSubmitError(data?.error || 'Could not save product.');
        return;
      }

      if (Array.isArray(data.products)) {
        setProducts(data.products);
        onProductsChanged?.(data.products);
      }
      setModalOpen(false);
      showToast(editingProductId ? `Updated "${formState.name}"` : `Added "${formState.name}"`);
    } catch {
      setFormSubmitError('Unable to save product right now.');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (dish: SignatureDish) => {
    try {
      const res = await fetch(`/api/admin/products/${encodeURIComponent(dish.id)}`, {
        method: 'DELETE',
      });
      if (res.status === 401) {
        setAuthState('guest');
        return;
      }
      const data = await res.json();
      if (res.ok && Array.isArray(data.products)) {
        setProducts(data.products);
        onProductsChanged?.(data.products);
        setConfirmDeleteProduct(null);
        showToast(`Deleted "${dish.name}"`);
      }
    } catch {
      showToast('Failed to delete product.');
    }
  };

  const filteredReservations = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return reservations.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.confirmationCode.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.specialRequests.toLowerCase().includes(q)
      );
    });
  }, [reservations, orderSearch, statusFilter]);

  const filteredProducts = useMemo(() => {
    if (productDietFilter === 'veg') return products.filter((p) => p.dietary === 'veg');
    if (productDietFilter === 'non-veg') return products.filter((p) => p.dietary !== 'veg');
    return products;
  }, [products, productDietFilter]);

  const stats = useMemo(() => {
    const activeOrders = reservations.filter(
      (r) => r.status !== 'cancelled' && r.status !== 'completed'
    ).length;
    const totalServings = reservations
      .filter((r) => r.status !== 'cancelled')
      .reduce((sum, r) => sum + (Number(r.guests) || 0), 0);
    const vegCount = products.filter((p) => p.dietary === 'veg').length;
    const nonVegCount = products.length - vegCount;
    return { activeOrders, totalServings, vegCount, nonVegCount };
  }, [reservations, products]);

  if (authState === 'checking') {
    return (
      <div className="min-h-screen bg-[#18361E] text-[#FDF7DE] flex items-center justify-center p-6">
        <div className="text-center">
          <BrandEmblem className="w-12 h-12 mx-auto mb-3 animate-pulse" />
          <p className="text-sm text-[#FDF7DE]/80">Checking admin session...</p>
        </div>
      </div>
    );
  }

  if (authState === 'guest') {
    return (
      <div className="min-h-screen bg-[#142D19] text-[#FDF7DE] flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-[#FFFDF7] text-[#18361E] border border-[#D4A017]/60 shadow-2xl p-7 sm:p-9">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <BrandEmblem className="w-10 h-10 shrink-0" />
              <div>
                <p className="font-serif-display text-xl font-bold text-[#18361E]">
                  Pasi Virundhu
                </p>
                <p className="text-xs font-semibold text-[#386641] uppercase tracking-wider">
                  Cloud Kitchen Admin
                </p>
              </div>
            </div>
            <Lock className="w-5 h-5 text-[#D4A017]" aria-hidden="true" />
          </div>

          <h1 className="font-serif-display text-2xl font-bold text-[#18361E]">Admin Sign In</h1>
          <p className="mt-1 text-xs text-[#18361E]/70">
            Manage customer pre-orders and update your Veg &amp; Non-Veg cloud kitchen menu.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {loginError && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs font-medium text-rose-800"
              >
                {loginError}
              </div>
            )}

            <div>
              <label htmlFor="admin-user" className="block text-xs font-semibold text-[#18361E] mb-1.5">
                Username
              </label>
              <input
                id="admin-user"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#386641]/30 bg-white text-sm text-[#18361E] focus:outline-none focus:ring-2 focus:ring-[#386641]"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-xs font-semibold text-[#18361E] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-pass"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 pr-10 rounded-lg border border-[#386641]/30 bg-white text-sm text-[#18361E] focus:outline-none focus:ring-2 focus:ring-[#386641]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#18361E]/60 hover:text-[#18361E] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3 rounded-lg bg-[#18361E] hover:bg-[#386641] text-[#FDF7DE] text-sm font-bold tracking-wide transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loginLoading ? 'Signing In...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#386641]/15 flex items-center justify-between">
            <button
              type="button"
              onClick={onBackToStorefront}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#386641] hover:text-[#9A2B1D] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Storefront</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F3E6] text-[#18361E]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#18361E] text-[#FDF7DE] border-b border-[#D4A017]/50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <BrandEmblem className="w-9 h-9 shrink-0" />
            <div className="truncate">
              <p className="font-serif-display text-lg font-bold leading-tight truncate">
                Pasi Virundhu Admin
              </p>
              <p className="text-[11px] text-[#D4A017]">
                Signed in as <span className="font-semibold">{adminUser}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={loadDashboardData}
              disabled={loadingData}
              title="Refresh data"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#234B2B] hover:bg-[#386641] text-xs font-medium text-[#FDF7DE] transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              type="button"
              onClick={onBackToStorefront}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D4A017]/60 hover:bg-[#234B2B] text-xs font-medium text-[#FDF7DE] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Storefront</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#9A2B1D] hover:bg-[#B83222] text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#18361E] text-[#FDF7DE] border border-[#D4A017] shadow-xl text-xs font-semibold"
        >
          <CheckCircle2 className="w-4 h-4 text-[#D4A017]" />
          <span>{toast}</span>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="rounded-xl bg-white border border-[#386641]/15 p-4 shadow-sm">
            <p className="text-xs font-medium text-[#18361E]/65">Total Pre-Orders</p>
            <p className="mt-1 font-serif-display text-3xl font-bold text-[#18361E] tabular-nums">
              {reservations.length}
            </p>
          </div>
          <div className="rounded-xl bg-white border border-[#386641]/15 p-4 shadow-sm">
            <p className="text-xs font-medium text-[#18361E]/65">Active Orders</p>
            <p className="mt-1 font-serif-display text-3xl font-bold text-[#D97706] tabular-nums">
              {stats.activeOrders}
            </p>
          </div>
          <div className="rounded-xl bg-white border border-[#386641]/15 p-4 shadow-sm">
            <p className="text-xs font-medium text-[#18361E]/65">Total Servings</p>
            <p className="mt-1 font-serif-display text-3xl font-bold text-[#386641] tabular-nums">
              {stats.totalServings}
            </p>
          </div>
          <div className="rounded-xl bg-white border border-[#386641]/15 p-4 shadow-sm">
            <p className="text-xs font-medium text-[#18361E]/65">Menu Products</p>
            <p className="mt-1 font-serif-display text-3xl font-bold text-[#18361E] tabular-nums">
              {products.length}
            </p>
            <p className="text-[11px] text-[#18361E]/65 mt-0.5">
              {stats.nonVegCount} Non-Veg · {stats.vegCount} Veg
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="inline-flex p-1 rounded-xl bg-white border border-[#386641]/20 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-[#18361E] text-[#FDF7DE]'
                  : 'text-[#18361E]/75 hover:text-[#18361E]'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>Pre-Orders ({reservations.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('products')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-[#18361E] text-[#FDF7DE]'
                  : 'text-[#18361E]/75 hover:text-[#18361E]'
              }`}
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>Menu Products ({products.length})</span>
            </button>
          </div>

          {activeTab === 'products' && (
            <button
              type="button"
              onClick={openAddProductModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#18361E] hover:bg-[#386641] text-[#FDF7DE] text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Product</span>
            </button>
          )}
        </div>

        {/* Tab 1: Customer Pre-Orders */}
        {activeTab === 'orders' ? (
          <section aria-label="Pre-Orders List" className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-white p-4 rounded-xl border border-[#386641]/15 shadow-sm">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#18361E]/45 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Search code, customer name, phone, or notes..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#386641]/25 text-sm focus:outline-none focus:ring-2 focus:ring-[#386641]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(['all', 'confirmed', 'preparing', 'dispatched', 'completed', 'cancelled'] as const).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors cursor-pointer ${
                        statusFilter === st
                          ? 'bg-[#18361E] text-[#FDF7DE]'
                          : 'bg-[#F7F3E6] text-[#18361E]/75 hover:text-[#18361E]'
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
            </div>

            {filteredReservations.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#386641]/15 p-12 text-center shadow-sm">
                <ClipboardList className="w-10 h-10 text-[#386641]/40 mx-auto mb-3" />
                <p className="font-serif-display text-lg font-bold text-[#18361E]">
                  No pre-orders found
                </p>
                <p className="text-xs text-[#18361E]/65 mt-1">
                  Submitted customer pre-orders from the storefront will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredReservations.map((order) => {
                  const statusMeta = STATUS_META[order.status] ?? STATUS_META.confirmed;
                  return (
                    <article
                      key={order.confirmationCode}
                      className="bg-white rounded-xl border border-[#386641]/15 p-5 shadow-sm"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#18361E] text-[#D4A017]">
                              {order.confirmationCode}
                            </span>
                            {typeof order.totalAmount === 'number' && order.totalAmount > 0 && (
                              <span className="font-serif-display text-sm font-bold px-2.5 py-0.5 rounded bg-[#9A2B1D] text-white tabular-nums">
                                ₹{order.totalAmount}
                              </span>
                            )}
                            <span
                              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${statusMeta.badgeClass}`}
                            >
                              {statusMeta.label}
                            </span>
                            <span className="text-xs text-[#18361E]/55 tabular-nums">
                              Submitted {new Date(order.createdAt).toLocaleString()}
                            </span>
                          </div>

                          <h3 className="font-serif-display text-xl font-bold text-[#18361E]">
                            {order.name}
                          </h3>

                          <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs sm:text-sm text-[#18361E]/80 tabular-nums">
                            <span>
                              <strong>Phone:</strong> {order.phone}
                            </span>
                            <span>
                              <strong>Email:</strong> {order.email}
                            </span>
                            <span>
                              <strong>Delivery Date:</strong> {order.date}
                            </span>
                            <span>
                              <strong>Slot:</strong> {order.time}
                            </span>
                            <span>
                              <strong>Items / Servings:</strong> {order.guests}
                            </span>
                          </div>

                          {order.items && order.items.length > 0 && (
                            <div className="mt-2 rounded-lg bg-[#F7F3E6] border border-[#386641]/15 px-3.5 py-2.5 space-y-1">
                              <p className="text-[11px] font-bold uppercase tracking-wider text-[#386641]">
                                Ordered Items
                              </p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs sm:text-sm text-[#18361E] tabular-nums">
                                {order.items.map((item) => (
                                  <div key={item.id} className="flex items-center justify-between gap-2">
                                    <span>
                                      {item.name} × {item.quantity}
                                    </span>
                                    <span className="font-semibold">₹{item.lineTotal}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {order.deliveryAddress && (
                            <p className="mt-2 text-xs sm:text-sm bg-[#FFF8E6] border border-[#D4A017]/40 rounded-lg px-3 py-2 text-[#18361E]">
                              <strong>Delivery Address:</strong> {order.deliveryAddress}
                            </p>
                          )}

                          {order.specialRequests && (
                            <p className="mt-2 text-xs sm:text-sm bg-[#FDF7DE] border border-[#D4A017]/40 rounded-lg px-3 py-2 text-[#18361E]">
                              <strong>Kitchen Notes:</strong> {order.specialRequests}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                          <label className="sr-only" htmlFor={`status-${order.confirmationCode}`}>
                            Order status
                          </label>
                          <select
                            id={`status-${order.confirmationCode}`}
                            value={order.status}
                            onChange={(e) =>
                              handleStatusChange(order.confirmationCode, e.target.value as OrderStatus)
                            }
                            className="px-3 py-2 rounded-lg border border-[#386641]/30 bg-white text-xs font-semibold text-[#18361E] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#386641]"
                          >
                            <option value="confirmed">Confirmed</option>
                            <option value="preparing">Preparing</option>
                            <option value="dispatched">Dispatched</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>

                          {confirmDeleteOrder === order.confirmationCode ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleDeleteOrder(order.confirmationCode)}
                                className="px-2.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteOrder(null)}
                                className="px-2.5 py-2 rounded-lg border border-gray-300 text-xs font-medium cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteOrder(order.confirmationCode)}
                              title="Delete order"
                              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          /* Tab 2: Menu Products CRUD */
          <section aria-label="Menu Products Management" className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 bg-white p-3.5 rounded-xl border border-[#386641]/15 shadow-sm">
              {(['all', 'non-veg', 'veg'] as const).map((df) => (
                <button
                  key={df}
                  type="button"
                  onClick={() => setProductDietFilter(df)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    productDietFilter === df
                      ? 'bg-[#18361E] text-[#FDF7DE]'
                      : 'bg-[#F7F3E6] text-[#18361E]/75 hover:text-[#18361E]'
                  }`}
                >
                  {df === 'all' ? `All (${products.length})` : df === 'veg' ? `Veg (${stats.vegCount})` : `Non-Veg (${stats.nonVegCount})`}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProducts.map((dish) => (
                <article
                  key={dish.id}
                  className="bg-white rounded-xl border border-[#386641]/15 overflow-hidden shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-[#18361E]/5">
                      <SafeImage
                        src={dish.image}
                        alt={dish.imageAlt}
                        title={dish.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 border border-[#386641]/20 shadow-sm">
                        <DietaryMark type={dish.dietary} />
                      </div>
                      <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#18361E] text-[#D4A017] font-serif-display text-sm font-bold tabular-nums shadow">
                        ₹{dish.priceInr}
                      </span>
                    </div>

                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif-display text-lg font-bold text-[#18361E]">
                            {dish.name}
                          </h3>
                          {dish.tamilName && (
                            <p className="font-tamil text-xs text-[#386641] font-medium">
                              {dish.tamilName}
                            </p>
                          )}
                        </div>
                        <span className="text-[11px] font-semibold uppercase px-2 py-0.5 rounded bg-[#FDF7DE] border border-[#D4A017]/50 text-[#18361E]">
                          {dish.category}
                        </span>
                      </div>

                      <p className="mt-2 text-xs text-[#18361E]/75 line-clamp-2">
                        {dish.description}
                      </p>
                      <p className="mt-2 text-[11px] text-[#18361E]/60">
                        Spice: <strong>{dish.spiceLevel}</strong>
                        {dish.pairing ? ` · ${dish.pairing}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-3 bg-[#FAF8F1] border-t border-[#386641]/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => openEditProductModal(dish)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#18361E] hover:bg-[#386641] text-[#FDF7DE] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>

                    {confirmDeleteProduct === dish.id ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(dish)}
                          className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteProduct(null)}
                          className="px-2 py-1.5 rounded-lg border border-gray-300 text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteProduct(dish.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FFFDF7] border border-[#D4A017]/60 shadow-2xl">
            <div className="sticky top-0 bg-[#18361E] text-[#FDF7DE] px-6 py-4 flex items-center justify-between">
              <h2 id="product-modal-title" className="font-serif-display text-xl font-bold">
                {editingProductId ? 'Edit Menu Product' : 'Add New Menu Product'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="p-1 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-4">
              {formSubmitError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs font-medium text-rose-800"
                >
                  {formSubmitError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prod-name" className="block text-xs font-semibold mb-1">
                    Product Name *
                  </label>
                  <input
                    id="prod-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="e.g. Chicken Biryani"
                    className="w-full px-3 py-2 rounded-lg border border-[#386641]/30 bg-white text-sm"
                  />
                  {formErrors.name && <p className="mt-1 text-xs text-rose-700">{formErrors.name}</p>}
                </div>

                <div>
                  <label htmlFor="prod-tamil" className="block text-xs font-semibold mb-1">
                    Tamil Name
                  </label>
                  <input
                    id="prod-tamil"
                    type="text"
                    value={formState.tamilName}
                    onChange={(e) => setFormState((s) => ({ ...s, tamilName: e.target.value }))}
                    placeholder="e.g. சிக்கன் பிரியாணி"
                    className="w-full px-3 py-2 rounded-lg border border-[#386641]/30 bg-white text-sm font-tamil"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="prod-diet" className="block text-xs font-semibold mb-1">
                    Dietary *
                  </label>
                  <select
                    id="prod-diet"
                    value={formState.dietary}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, dietary: e.target.value as DietaryType }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#386641]/30 bg-white text-sm"
                  >
                    <option value="non-veg">Non-Veg</option>
                    <option value="veg">Veg</option>
                    <option value="egg">Egg</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="prod-cat" className="block text-xs font-semibold mb-1">
                    Category *
                  </label>
                  <select
                    id="prod-cat"
                    value={formState.category}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        category: e.target.value as Exclude<DishCategory, 'all'>,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#386641]/30 bg-white text-sm"
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="prod-price" className="block text-xs font-semibold mb-1">
                    Price (₹) *
                  </label>
                  <input
                    id="prod-price"
                    type="number"
                    min={1}
                    max={50000}
                    required
                    value={formState.priceInr}
                    onChange={(e) => setFormState((s) => ({ ...s, priceInr: e.target.value }))}
                    placeholder="169"
                    className="w-full px-3 py-2 rounded-lg border border-[#386641]/30 bg-white text-sm tabular-nums"
                  />
                  {formErrors.priceInr && (
                    <p className="mt-1 text-xs text-rose-700">{formErrors.priceInr}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="prod-spice" className="block text-xs font-semibold mb-1">
                    Spice Level *
                  </label>
                  <select
                    id="prod-spice"
                    value={formState.spiceLevel}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        spiceLevel: e.target.value as 'Mild' | 'Medium' | 'Fiery',
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#386641]/30 bg-white text-sm"
                  >
                    <option value="Mild">Mild</option>
                    <option value="Medium">Medium</option>
                    <option value="Fiery">Fiery</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prod-region" className="block text-xs font-semibold mb-1">
                    Subtitle / Tag
                  </label>
                  <input
                    id="prod-region"
                    type="text"
                    value={formState.regionNote}
                    onChange={(e) => setFormState((s) => ({ ...s, regionNote: e.target.value }))}
                    placeholder="e.g. Non-Veg · Freshly Dum-Cooked"
                    className="w-full px-3 py-2 rounded-lg border border-[#386641]/30 bg-white text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="prod-pairing" className="block text-xs font-semibold mb-1">
                    Pairing / Accompaniment
                  </label>
                  <input
                    id="prod-pairing"
                    type="text"
                    value={formState.pairing}
                    onChange={(e) => setFormState((s) => ({ ...s, pairing: e.target.value }))}
                    placeholder="e.g. Served with brinjal thokku & raita"
                    className="w-full px-3 py-2 rounded-lg border border-[#386641]/30 bg-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="prod-desc" className="block text-xs font-semibold mb-1">
                  Description *
                </label>
                <textarea
                  id="prod-desc"
                  rows={3}
                  required
                  value={formState.description}
                  onChange={(e) => setFormState((s) => ({ ...s, description: e.target.value }))}
                  placeholder="Describe ingredients, preparation, and portion details..."
                  className="w-full px-3 py-2 rounded-lg border border-[#386641]/30 bg-white text-sm"
                />
                {formErrors.description && (
                  <p className="mt-1 text-xs text-rose-700">{formErrors.description}</p>
                )}
              </div>

              {/* Image Upload / URL */}
              <div className="p-4 rounded-xl bg-[#FDF7DE]/70 border border-[#D4A017]/40 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="prod-image" className="text-xs font-semibold text-[#18361E]">
                    Product Image (Optional — upload or paste URL)
                  </label>

                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#18361E] hover:bg-[#386641] text-[#FDF7DE] text-xs font-semibold cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleImageFileSelect}
                      disabled={uploadingImage}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    id="prod-image"
                    type="text"
                    value={formState.image}
                    onChange={(e) => setFormState((s) => ({ ...s, image: e.target.value }))}
                    placeholder="/uploads/dish_...jpg or leave blank for banana leaf card"
                    className="flex-1 px-3 py-2 rounded-lg border border-[#386641]/30 bg-white text-xs"
                  />
                  {formState.image && (
                    <button
                      type="button"
                      onClick={() => setFormState((s) => ({ ...s, image: '' }))}
                      className="px-2.5 py-2 rounded-lg border border-gray-300 bg-white text-xs cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#386641]/30 text-xs sm:text-sm font-semibold text-[#18361E] hover:bg-gray-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProduct}
                  className="px-5 py-2 rounded-lg bg-[#18361E] hover:bg-[#386641] text-[#FDF7DE] text-xs sm:text-sm font-bold transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {savingProduct
                    ? 'Saving...'
                    : editingProductId
                      ? 'Save Changes'
                      : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
