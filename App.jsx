import React, { useState, useEffect, useRef } from "react";
import {
  ShoppingCart, Search, MapPin, Star, Plus, Minus, X, ChevronRight,
  Check, ArrowLeft, Clock, Leaf, Flame, Receipt, Trash2, Bike
} from "lucide-react";

/* ---------------------------------------------------------------
   TOKENS
   ink:    #1B2430  (text / dark surfaces)
   citrus: #FFC93C  (primary accent, CTAs)
   tomato: #FF4B3E  (secondary accent, alerts, badges)
   cream:  #FFF9F0  (background)
   sage:   #4C9A6A  (fresh / veg / success)
----------------------------------------------------------------*/

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');`;

const RESTAURANTS = [
  {
    id: "r1", name: "Basil & Byte", cuisine: "Italian", emoji: "🍕",
    rating: 4.8, time: "20-30 min", fee: 1.99, color: "#FF4B3E",
    items: [
      { id: "i1", name: "Margherita Pizza", desc: "San Marzano tomato, fior di latte, basil", price: 12.5, tag: "veg" },
      { id: "i2", name: "Pepperoni Pizza", desc: "Double pepperoni, mozzarella, oregano", price: 14.0, tag: "spicy" },
      { id: "i3", name: "Fettuccine Alfredo", desc: "Parmesan cream sauce, cracked pepper", price: 13.0, tag: "veg" },
      { id: "i4", name: "Garlic Knots", desc: "Six knots, garlic butter, parmesan", price: 5.5, tag: "veg" },
      { id: "i5", name: "Tiramisu Cup", desc: "Espresso-soaked ladyfingers, mascarpone", price: 6.0, tag: "" },
    ],
  },
  {
    id: "r2", name: "Patty Lab", cuisine: "Burgers", emoji: "🍔",
    rating: 4.6, time: "15-25 min", fee: 2.49, color: "#FFC93C",
    items: [
      { id: "i6", name: "Smash Classic", desc: "Double smash patty, American cheese", price: 9.5, tag: "" },
      { id: "i7", name: "Firecracker Burger", desc: "Jalapeño, pepper jack, chipotle mayo", price: 10.5, tag: "spicy" },
      { id: "i8", name: "Mushroom Swiss", desc: "Sautéed mushrooms, swiss, truffle aioli", price: 10.0, tag: "" },
      { id: "i9", name: "Crispy Fries", desc: "Hand-cut, sea salt", price: 4.0, tag: "veg" },
      { id: "i10", name: "Vanilla Shake", desc: "Hand-spun, whipped cream", price: 5.0, tag: "veg" },
    ],
  },
  {
    id: "r3", name: "Nori & Rice", cuisine: "Sushi", emoji: "🍣",
    rating: 4.9, time: "25-35 min", fee: 2.99, color: "#4C9A6A",
    items: [
      { id: "i11", name: "Salmon Nigiri (6pc)", desc: "Fresh salmon, seasoned rice", price: 11.0, tag: "" },
      { id: "i12", name: "Spicy Tuna Roll", desc: "Tuna, sriracha mayo, scallion", price: 9.0, tag: "spicy" },
      { id: "i13", name: "Veggie Roll", desc: "Cucumber, avocado, carrot, pickled radish", price: 7.5, tag: "veg" },
      { id: "i14", name: "Miso Soup", desc: "Tofu, wakame, scallion", price: 3.5, tag: "veg" },
      { id: "i15", name: "Edamame", desc: "Steamed, flaky sea salt", price: 4.5, tag: "veg" },
    ],
  },
  {
    id: "r4", name: "Tandoor House", cuisine: "Indian", emoji: "🍛",
    rating: 4.7, time: "30-40 min", fee: 1.49, color: "#FF4B3E",
    items: [
      { id: "i16", name: "Butter Chicken", desc: "Tomato-cream curry, basmati rice", price: 13.5, tag: "" },
      { id: "i17", name: "Paneer Tikka Masala", desc: "Grilled paneer, spiced tomato gravy", price: 12.5, tag: "veg" },
      { id: "i18", name: "Chana Masala", desc: "Chickpeas, ginger, garam masala", price: 10.5, tag: "veg" },
      { id: "i19", name: "Garlic Naan", desc: "Tandoor-baked, roasted garlic", price: 3.0, tag: "veg" },
      { id: "i20", name: "Vindaloo (Hot)", desc: "Slow-cooked chili-vinegar curry", price: 13.0, tag: "spicy" },
    ],
  },
  {
    id: "r5", name: "Casa Elote", cuisine: "Mexican", emoji: "🌮",
    rating: 4.5, time: "15-25 min", fee: 1.99, color: "#FFC93C",
    items: [
      { id: "i21", name: "Carne Asada Tacos (3)", desc: "Grilled steak, onion, cilantro", price: 10.0, tag: "" },
      { id: "i22", name: "Al Pastor Tacos (3)", desc: "Marinated pork, pineapple", price: 10.0, tag: "spicy" },
      { id: "i23", name: "Veggie Burrito Bowl", desc: "Black beans, rice, pico, guac", price: 11.0, tag: "veg" },
      { id: "i24", name: "Elote Street Corn", desc: "Cotija, chili lime crema", price: 5.0, tag: "veg" },
      { id: "i25", name: "Churros", desc: "Cinnamon sugar, chocolate dip", price: 5.5, tag: "veg" },
    ],
  },
  {
    id: "r6", name: "Grind Coffeehouse", cuisine: "Cafe", emoji: "☕", 
    rating: 4.8, time: "10-20 min", fee: 0.99, color: "#4C9A6A",
    items: [
      { id: "i26", name: "Iced Oat Latte", desc: "Double shot, oat milk", price: 5.5, tag: "veg" },
      { id: "i27", name: "Avocado Toast", desc: "Sourdough, chili flake, lemon", price: 8.0, tag: "veg" },
      { id: "i28", name: "Everything Bagel & Lox", desc: "Cream cheese, capers, red onion", price: 9.0, tag: "" },
      { id: "i29", name: "Blueberry Muffin", desc: "Baked fresh, streusel top", price: 4.0, tag: "veg" },
      { id: "i30", name: "Cold Brew", desc: "18-hour steep, nitro option", price: 4.5, tag: "veg" },
    ],
  },
];

const CUISINES = ["All", ...new Set(RESTAURANTS.map((r) => r.cuisine))];
const STATUS_STEPS = ["Order received", "Preparing", "Out for delivery", "Delivered"];
const money = (n) => `$${n.toFixed(2)}`;

function TagBadge({ tag }) {
  if (!tag) return null;
  const map = {
    veg: { icon: Leaf, color: "#4C9A6A", label: "Veg" },
    spicy: { icon: Flame, color: "#FF4B3E", label: "Spicy" },
  };
  const cfg = map[tag];
  if (!cfg) return null;
  const Icon = cfg.icon;
  return (
    <span
      className="inline-flex items-center gap-1 text-[11px] font-semibold px-1.5 py-0.5 rounded-full"
      style={{ color: cfg.color, backgroundColor: `${cfg.color}1A` }}
    >
      <Icon size={11} /> {cfg.label}
    </span>
  );
}

function Toast({ message }) {
  if (!message) return null;
  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-80 px-4 py-2.5 rounded-full shadow-lg text-sm font-semibold"
      style={{ backgroundColor: "#1B2430", color: "#FFF9F0", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {message}
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("home"); // home | restaurant | tracking | orders
  const [activeRestaurant, setActiveRestaurant] = useState(null);
  const [cart, setCart] = useState({ restaurantId: null, items: {} }); // items: {itemId: qty}
  const [orders, setOrders] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cuisine, setCuisine] = useState("All");
  const [toast, setToast] = useState("");
  const [trackingOrderId, setTrackingOrderId] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const toastTimer = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  };

  // --- load persisted state ---
  useEffect(() => {
    (async () => {
      try {
        const c = await window.storage.get("cart");
        if (c && c.value) setCart(JSON.parse(c.value));
      } catch (e) {}
      try {
        const o = await window.storage.get("orders");
        if (o && o.value) setOrders(JSON.parse(o.value));
      } catch (e) {}
      setLoaded(true);
    })();
  }, []);

  // --- persist cart ---
  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try {
        await window.storage.set("cart", JSON.stringify(cart));
      } catch (e) {}
    })();
  }, [cart, loaded]);

  // --- persist orders ---
  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try {
        await window.storage.set("orders", JSON.stringify(orders));
      } catch (e) {}
    })();
  }, [orders, loaded]);

  // --- simulate order progress over time ---
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders((prev) => {
        let changed = false;
        const next = prev.map((o) => {
          if (o.statusIndex < STATUS_STEPS.length - 1) {
            const elapsed = Date.now() - o.placedAt;
            const targetIndex = Math.min(STATUS_STEPS.length - 1, Math.floor(elapsed / 9000));
            if (targetIndex !== o.statusIndex) {
              changed = true;
              return { ...o, statusIndex: targetIndex };
            }
          }
          return o;
        });
        return changed ? next : prev;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const cartRestaurant = RESTAURANTS.find((r) => r.id === cart.restaurantId);
  const cartCount = Object.values(cart.items).reduce((a, b) => a + b, 0);
  const cartSubtotal = cartRestaurant
    ? Object.entries(cart.items).reduce((sum, [itemId, qty]) => {
        const item = cartRestaurant.items.find((i) => i.id === itemId);
        return item ? sum + item.price * qty : sum;
      }, 0)
    : 0;

  const addToCart = (restaurant, item) => {
    setCart((prev) => {
      if (prev.restaurantId && prev.restaurantId !== restaurant.id && Object.keys(prev.items).length > 0) {
        showToast(`Started a new order from ${restaurant.name}`);
        return { restaurantId: restaurant.id, items: { [item.id]: 1 } };
      }
      const items = { ...prev.items, [item.id]: (prev.items[item.id] || 0) + 1 };
      return { restaurantId: restaurant.id, items };
    });
    showToast(`Added ${item.name}`);
  };

  const changeQty = (itemId, delta) => {
    setCart((prev) => {
      const currentQty = prev.items[itemId] || 0;
      const newQty = currentQty + delta;
      const items = { ...prev.items };
      if (newQty <= 0) delete items[itemId];
      else items[itemId] = newQty;
      const restaurantId = Object.keys(items).length ? prev.restaurantId : null;
      return { restaurantId, items };
    });
  };

  const clearCart = () => setCart({ restaurantId: null, items: {} });

  const placeOrder = (address) => {
    const order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      restaurantName: cartRestaurant.name,
      restaurantEmoji: cartRestaurant.emoji,
      items: Object.entries(cart.items).map(([itemId, qty]) => {
        const item = cartRestaurant.items.find((i) => i.id === itemId);
        return { name: item.name, price: item.price, qty };
      }),
      subtotal: cartSubtotal,
      fee: cartRestaurant.fee,
      total: cartSubtotal + cartRestaurant.fee,
      address,
      placedAt: Date.now(),
      statusIndex: 0,
    };
    setOrders((prev) => [order, ...prev]);
    clearCart();
    setCartOpen(false);
    setTrackingOrderId(order.id);
    setView("tracking");
  };

  const filteredRestaurants = RESTAURANTS.filter((r) => {
    const matchesCuisine = cuisine === "All" || r.cuisine === cuisine;
    const matchesQuery = r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(query.toLowerCase());
    return matchesCuisine && matchesQuery;
  });

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", backgroundColor: "#FFF9F0", minHeight: "100vh", color: "#1B2430" }}>
      <style>{FONT_IMPORT}{`
        .display-font { font-family: 'Archivo Black', sans-serif; }
        .mono-font { font-family: 'JetBrains Mono', monospace; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-thumb { background: #1B243033; border-radius: 8px; }
        @keyframes slideUp { from { transform: translateY(16px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-slideUp { animation: slideUp 0.35s ease; }
        button:focus-visible, input:focus-visible { outline: 2px solid #1B2430; outline-offset: 2px; }
      `}</style>

      <Header
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        onLogoClick={() => setView("home")}
        onOrdersClick={() => setView("orders")}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-24">
        {view === "home" && (
          <HomeView
            query={query} setQuery={setQuery}
            cuisine={cuisine} setCuisine={setCuisine}
            restaurants={filteredRestaurants}
            onSelect={(r) => { setActiveRestaurant(r); setView("restaurant"); }}
          />
        )}
        {view === "restaurant" && activeRestaurant && (
          <RestaurantView
            restaurant={activeRestaurant}
            cart={cart}
            onBack={() => setView("home")}
            onAdd={(item) => addToCart(activeRestaurant, item)}
            onChangeQty={changeQty}
          />
        )}
        {view === "tracking" && (
          <TrackingView
            order={orders.find((o) => o.id === trackingOrderId)}
            onBrowse={() => setView("home")}
          />
        )}
        {view === "orders" && (
          <OrdersView
            orders={orders}
            onTrack={(id) => { setTrackingOrderId(id); setView("tracking"); }}
            onBrowse={() => setView("home")}
          />
        )}
      </main>

      {cartOpen && (
        <CartDrawer
          restaurant={cartRestaurant}
          cart={cart}
          subtotal={cartSubtotal}
          onClose={() => setCartOpen(false)}
          onChangeQty={changeQty}
          onClearCart={clearCart}
          onPlaceOrder={placeOrder}
        />
      )}

      {cartCount > 0 && !cartOpen && view !== "tracking" && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 px-5 py-3 rounded-full shadow-xl font-bold text-sm"
          style={{ backgroundColor: "#1B2430", color: "#FFF9F0" }}
        >
          <ShoppingCart size={18} />
          {cartCount} item{cartCount > 1 ? "s" : ""} · {money(cartSubtotal)}
          <ChevronRight size={16} />
        </button>
      )}

      <Toast message={toast} />
    </div>
  );
}

function Header({ cartCount, onCartClick, onLogoClick, onOrdersClick }) {
  return (
    <header className="sticky top-0 z-30 backdrop-blur border-b" style={{ backgroundColor: "#FFF9F0EE", borderColor: "#1B243014" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button onClick={onLogoClick} className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg flex items-center justify-center text-base" style={{ backgroundColor: "#FFC93C" }}>🥡</span>
          <span className="display-font text-xl tracking-tight" style={{ color: "#1B2430" }}>NIBBLE</span>
        </button>
        <div className="hidden sm:flex items-center gap-1.5 text-sm font-medium" style={{ color: "#1B243099" }}>
          <MapPin size={15} /> Delivering to Campus North
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onOrdersClick} className="text-sm font-semibold px-3 py-2 rounded-full hover:bg-black/5 transition">
            Orders
          </button>
          <button onClick={onCartClick} className="relative p-2.5 rounded-full" style={{ backgroundColor: "#1B2430" }}>
            <ShoppingCart size={18} color="#FFF9F0" />
            {cartCount > 0 && (
              <span
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center"
                style={{ backgroundColor: "#FF4B3E", color: "#FFF9F0" }}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

function HomeView({ query, setQuery, cuisine, setCuisine, restaurants, onSelect }) {
  return (
    <div>
      <section className="pt-10 pb-8 sm:pt-16 sm:pb-10">
        <h1 className="display-font leading-[0.95]" style={{ fontSize: "clamp(2.2rem, 6vw, 4rem)", color: "#1B2430" }}>
          CAMPUS FOOD,<br />
          <span style={{ color: "#FF4B3E" }}>ON THE WAY.</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg max-w-md" style={{ color: "#1B243099" }}>
          Order from the spots around campus. Track it in real time, right down to your dorm door.
        </p>

        <div className="mt-6 flex items-center gap-2 max-w-lg">
          <div className="flex items-center gap-2 flex-1 bg-white rounded-full px-4 py-3 shadow-sm border" style={{ borderColor: "#1B243014" }}>
            <Search size={18} color="#1B243066" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search restaurants or cuisine"
              className="flex-1 bg-transparent outline-none text-sm"
            />
          </div>
        </div>
      </section>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 -mx-1 px-1">
        {["All", ...new Set(RESTAURANTS.map((r) => r.cuisine))].map((c) => (
          <button
            key={c}
            onClick={() => setCuisine(c)}
            className="shrink-0 px-4 py-2 rounded-full text-sm font-semibold border transition"
            style={
              cuisine === c
                ? { backgroundColor: "#1B2430", color: "#FFF9F0", borderColor: "#1B2430" }
                : { backgroundColor: "transparent", color: "#1B2430", borderColor: "#1B243022" }
            }
          >
            {c}
          </button>
        ))}
      </div>

      {restaurants.length === 0 ? (
        <div className="text-center py-20" style={{ color: "#1B243088" }}>
          <p className="text-lg font-semibold">No restaurants match "{query}"</p>
          <p className="text-sm mt-1">Try a different search or cuisine filter.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-10">
          {restaurants.map((r) => (
            <button
              key={r.id}
              onClick={() => onSelect(r)}
              className="text-left bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition group border"
              style={{ borderColor: "#1B243010" }}
            >
              <div className="h-32 flex items-center justify-center text-5xl" style={{ backgroundColor: `${r.color}22` }}>
                {r.emoji}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-base leading-tight">{r.name}</h3>
                  <span className="flex items-center gap-1 text-xs font-bold shrink-0 mt-0.5" style={{ color: "#1B2430" }}>
                    <Star size={12} fill="#FFC93C" color="#FFC93C" /> {r.rating}
                  </span>
                </div>
                <p className="text-sm mt-0.5" style={{ color: "#1B243088" }}>{r.cuisine}</p>
                <div className="flex items-center gap-3 mt-3 text-xs font-medium" style={{ color: "#1B243088" }}>
                  <span className="flex items-center gap-1"><Clock size={12} /> {r.time}</span>
                  <span className="flex items-center gap-1"><Bike size={12} /> {money(r.fee)}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function RestaurantView({ restaurant, cart, onBack, onAdd, onChangeQty }) {
  return (
    <div className="pt-6 animate-slideUp">
      <button onClick={onBack} className="flex items-center gap-1.5 text-sm font-semibold mb-4" style={{ color: "#1B243099" }}>
        <ArrowLeft size={16} /> Back to restaurants
      </button>

      <div className="flex items-center gap-4 mb-2">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0" style={{ backgroundColor: `${restaurant.color}22` }}>
          {restaurant.emoji}
        </div>
        <div>
          <h1 className="display-font text-2xl sm:text-3xl">{restaurant.name.toUpperCase()}</h1>
          <div className="flex items-center gap-3 text-sm font-medium mt-1" style={{ color: "#1B243088" }}>
            <span className="flex items-center gap-1"><Star size={13} fill="#FFC93C" color="#FFC93C" /> {restaurant.rating}</span>
            <span className="flex items-center gap-1"><Clock size={13} /> {restaurant.time}</span>
            <span className="flex items-center gap-1"><Bike size={13} /> {money(restaurant.fee)} delivery</span>
          </div>
        </div>
      </div>

      <div className="mt-8 divide-y" style={{ borderColor: "#1B243014" }}>
        {restaurant.items.map((item) => {
          const qty = cart.restaurantId === restaurant.id ? (cart.items[item.id] || 0) : 0;
          return (
            <div key={item.id} className="py-5 flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-sm sm:text-base">{item.name}</h3>
                  <TagBadge tag={item.tag} />
                </div>
                <p className="text-sm mt-1" style={{ color: "#1B243088" }}>{item.desc}</p>
                <p className="text-sm font-bold mt-2">{money(item.price)}</p>
              </div>
              {qty === 0 ? (
                <button
                  onClick={() => onAdd(item)}
                  className="shrink-0 px-4 py-2 rounded-full text-sm font-bold border-2 transition hover:opacity-80"
                  style={{ borderColor: "#1B2430", color: "#1B2430" }}
                >
                  Add
                </button>
              ) : (
                <div className="shrink-0 flex items-center gap-3 rounded-full px-2 py-1.5" style={{ backgroundColor: "#1B2430" }}>
                  <button onClick={() => onChangeQty(item.id, -1)} className="w-6 h-6 flex items-center justify-center">
                    <Minus size={14} color="#FFF9F0" />
                  </button>
                  <span className="text-sm font-bold w-4 text-center" style={{ color: "#FFF9F0" }}>{qty}</span>
                  <button onClick={() => onChangeQty(item.id, 1)} className="w-6 h-6 flex items-center justify-center">
                    <Plus size={14} color="#FFF9F0" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CartDrawer({ restaurant, cart, subtotal, onClose, onChangeQty, onClearCart, onPlaceOrder }) {
  const [step, setStep] = useState("cart"); // cart | address
  const [address, setAddress] = useState("");
  const isEmpty = !restaurant || Object.keys(cart.items).length === 0;
  const fee = restaurant ? restaurant.fee : 0;
  const total = subtotal + fee;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full sm:w-[105] h-full bg-white shadow-2xl flex flex-col animate-slideUp" style={{ animationDuration: "0.25s" }}>
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "#1B243014" }}>
          <h2 className="font-bold text-lg flex items-center gap-2">
            <Receipt size={18} /> {step === "cart" ? "Your order" : "Delivery details"}
          </h2>
          <button onClick={onClose}><X size={20} /></button>
        </div>

        {isEmpty ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6" style={{ color: "#1B243088" }}>
            <span className="text-4xl mb-3">🛒</span>
            <p className="font-semibold">Your cart is empty</p>
            <p className="text-sm mt-1">Add something tasty to get started.</p>
          </div>
        ) : step === "cart" ? (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: "#1B243066" }}>
                {restaurant.emoji} {restaurant.name}
              </p>
              <div className="space-y-4">
                {Object.entries(cart.items).map(([itemId, qty]) => {
                  const item = restaurant.items.find((i) => i.id === itemId);
                  if (!item) return null;
                  return (
                    <div key={itemId} className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{item.name}</p>
                        <p className="text-xs mt-0.5" style={{ color: "#1B243088" }}>{money(item.price)} each</p>
                      </div>
                      <div className="flex items-center gap-2.5 rounded-full px-2 py-1" style={{ backgroundColor: "#1B243010" }}>
                        <button onClick={() => onChangeQty(itemId, -1)}><Minus size={13} /></button>
                        <span className="text-sm font-bold w-4 text-center">{qty}</span>
                        <button onClick={() => onChangeQty(itemId, 1)}><Plus size={13} /></button>
                      </div>
                      <span className="text-sm font-bold w-14 text-right">{money(item.price * qty)}</span>
                    </div>
                  );
                })}
              </div>
              <button onClick={onClearCart} className="flex items-center gap-1.5 text-xs font-semibold mt-6" style={{ color: "#FF4B3E" }}>
                <Trash2 size={13} /> Clear cart
              </button>
            </div>
            <div className="border-t px-5 py-4 space-y-1.5" style={{ borderColor: "#1B243014" }}>
              <Row label="Subtotal" value={money(subtotal)} />
              <Row label="Delivery fee" value={money(fee)} />
              <Row label="Total" value={money(total)} bold />
              <button
                onClick={() => setStep("address")}
                className="w-full mt-3 py-3.5 rounded-full font-bold text-sm"
                style={{ backgroundColor: "#FFC93C", color: "#1B2430" }}
              >
                Go to checkout
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col px-5 py-4">
            <label className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "#1B243066" }}>
              Deliver to
            </label>
            <input
              autoFocus
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. Wilder Hall, Room 214"
              className="rounded-xl px-4 py-3 text-sm border outline-none"
              style={{ borderColor: "#1B243022" }}
            />
            <div className="mt-6 rounded-2xl p-4" style={{ backgroundColor: "#1B243008" }}>
              <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "#1B243066" }}>Payment</p>
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span className="w-9 h-6 rounded flex items-center justify-center text-[10px] font-bold" style={{ backgroundColor: "#1B2430", color: "#FFF9F0" }}>VISA</span>
                •••• 4242 (demo card)
              </div>
            </div>
            <div className="mt-auto pt-6 space-y-1.5">
              <Row label="Subtotal" value={money(subtotal)} />
              <Row label="Delivery fee" value={money(fee)} />
              <Row label="Total" value={money(total)} bold />
              <button
                onClick={() => onPlaceOrder(address || "Campus North, Room 101")}
                className="w-full mt-3 py-3.5 rounded-full font-bold text-sm"
                style={{ backgroundColor: "#1B2430", color: "#FFF9F0" }}
              >
                Place order · {money(total)}
              </button>
              <button onClick={() => setStep("cart")} className="w-full py-2 text-xs font-semibold" style={{ color: "#1B243088" }}>
                Back to cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Row({ label, value, bold }) {
  return (
    <div className="flex items-center justify-between">
      <span className={`text-sm ${bold ? "font-bold" : ""}`} style={{ color: bold ? "#1B2430" : "#1B243088" }}>{label}</span>
      <span className={`text-sm ${bold ? "font-bold text-base" : "font-medium"}`}>{value}</span>
    </div>
  );
}

function TrackingView({ order, onBrowse }) {
  if (!order) {
    return (
      <div className="pt-16 text-center" style={{ color: "#1B243088" }}>
        <p className="font-semibold">No active order found.</p>
        <button onClick={onBrowse} className="mt-4 px-5 py-2.5 rounded-full font-bold text-sm" style={{ backgroundColor: "#1B2430", color: "#FFF9F0" }}>
          Browse restaurants
        </button>
      </div>
    );
  }

  const pct = (order.statusIndex / (STATUS_STEPS.length - 1)) * 100;

  return (
    <div className="pt-8 max-w-lg mx-auto animate-slideUp">
      <div className="text-center mb-6">
        <span className="text-4xl">{order.statusIndex >= STATUS_STEPS.length - 1 ? "✅" : "🛵"}</span>
        <h1 className="display-font text-2xl mt-3">{STATUS_STEPS[order.statusIndex].toUpperCase()}</h1>
        <p className="text-sm mt-1" style={{ color: "#1B243088" }}>Order {order.id} from {order.restaurantName}</p>
      </div>

      <div className="px-2 mb-10">
        <div className="h-2 rounded-full" style={{ backgroundColor: "#1B243014" }}>
          <div className="h-2 rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: "#FFC93C" }} />
        </div>
        <div className="flex justify-between mt-2">
          {STATUS_STEPS.map((s, i) => (
            <span key={s} className="text-[10px] font-bold text-center w-14" style={{ color: i <= order.statusIndex ? "#1B2430" : "#1B243055" }}>
              {i <= order.statusIndex && <Check size={10} className="inline mr-0.5" />}{s}
            </span>
          ))}
        </div>
      </div>

      {/* Ticket / receipt signature element */}
      <div className="relative rounded-2xl overflow-hidden shadow-lg" style={{ backgroundColor: "#1B2430" }}>
        <div className="p-6 mono-font" style={{ color: "#FFF9F0" }}>
          <div className="flex justify-between items-start border-b border-dashed pb-3 mb-3" style={{ borderColor: "#FFF9F044" }}>
            <div>
              <p className="text-xs opacity-60">ORDER TICKET</p>
              <p className="text-lg font-bold">{order.id}</p>
            </div>
            <span className="text-2xl">{order.restaurantEmoji}</span>
          </div>
          <div className="space-y-1.5 text-sm">
            {order.items.map((it, idx) => (
              <div key={idx} className="flex justify-between">
                <span className="opacity-90">{it.qty}× {it.name}</span>
                <span>{money(it.price * it.qty)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-dashed mt-3 pt-3 space-y-1 text-sm" style={{ borderColor: "#FFF9F044" }}>
            <div className="flex justify-between opacity-70"><span>Delivery fee</span><span>{money(order.fee)}</span></div>
            <div className="flex justify-between font-bold text-base"><span>Total</span><span>{money(order.total)}</span></div>
          </div>
          <div className="border-t border-dashed mt-3 pt-3 text-xs opacity-70" style={{ borderColor: "#FFF9F044" }}>
            <p>Deliver to: {order.address}</p>
            <p className="mt-0.5">Placed: {new Date(order.placedAt).toLocaleTimeString()}</p>
          </div>
        </div>
        {/* perforated edge */}
        <div className="flex justify-between px-1" style={{ backgroundColor: "#1B2430" }}>
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="w-2.5 h-2.5 rounded-full -mt-1.5" style={{ backgroundColor: "#FFF9F0" }} />
          ))}
        </div>
      </div>

      <button onClick={onBrowse} className="w-full mt-8 py-3.5 rounded-full font-bold text-sm" style={{ backgroundColor: "#FFC93C", color: "#1B2430" }}>
        Order something else
      </button>
    </div>
  );
}

function OrdersView({ orders, onTrack, onBrowse }) {
  return (
    <div className="pt-8 max-w-lg mx-auto animate-slideUp">
      <h1 className="display-font text-2xl mb-6">YOUR ORDERS</h1>
      {orders.length === 0 ? (
        <div className="text-center py-16" style={{ color: "#1B243088" }}>
          <p className="font-semibold">No orders yet.</p>
          <button onClick={onBrowse} className="mt-4 px-5 py-2.5 rounded-full font-bold text-sm" style={{ backgroundColor: "#1B2430", color: "#FFF9F0" }}>
            Browse restaurants
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <button key={o.id} onClick={() => onTrack(o.id)} className="w-full text-left bg-white rounded-2xl p-4 shadow-sm border flex items-center gap-3" style={{ borderColor: "#1B243010" }}>
              <span className="text-2xl">{o.restaurantEmoji}</span>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm">{o.restaurantName}</p>
                <p className="text-xs mt-0.5" style={{ color: "#1B243088" }}>
                  {o.id} · {money(o.total)} · {STATUS_STEPS[o.statusIndex]}
                </p>
              </div>
              <ChevronRight size={16} color="#1B243066" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

