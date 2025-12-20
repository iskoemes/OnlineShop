import React, { useEffect, useMemo, useState } from "react";
import { save, load } from "../utils.js";
import Toast from "../components/Toast.jsx";
import Header from "../components/Header.jsx";
import Catalog from "../components/Catalog.jsx";
import ProductModal from "../components/ProductModal.jsx";
import Cart from "../components/Cart.jsx";
import Checkout from "../components/Checkout.jsx";
import Account from "../components/Account.jsx";
import AdminPanel from "../components/AdminPanel.jsx";
import Register from "../components/Register.jsx";
import Login from "../components/Login.jsx";
import Footer from "../components/Footer.jsx";
import { createGood } from "../../api/createGood.js";
import AssembleHoliday from "../components/AssembleHoliday";

export function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("new");
  const [selected, setSelected] = useState(null);

  const [user, setUser] = useState(() =>
    load("user", { uid: "guest", name: "Гость", email: "" })
  );

  const [cart, setCart] = useState(() =>
    load(`cart_${user.uid}`, { items: [] })
  );
  const [orders, setOrders] = useState(() => load(`orders_${user.uid}`, []));
  const [holidays, setHolidays] = useState(() =>
    load(`holidays_${user.uid}`, [])
  );

  const [products, setProducts] = useState(() => load("products", []));

  const [toast, setToast] = useState("");
  const [page, setPage] = useState("catalog");
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    setCart(load(`cart_${user.uid}`, { items: [] }));
    setOrders(load(`orders_${user.uid}`, []));
    setHolidays(load(`holidays_${user.uid}`, []));
  }, [user.uid]);

  useEffect(() => {
    setProducts(load("products", []));
  }, []);

  useEffect(() => save("products", products), [products]);
  useEffect(() => save(`cart_${user.uid}`, cart), [cart, user.uid]);
  useEffect(() => save(`orders_${user.uid}`, orders), [orders, user.uid]);
  useEffect(() => save(`holidays_${user.uid}`, holidays), [holidays, user.uid]);
  useEffect(() => save("user", user), [user]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.isActive);
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (query)
      list = list.filter((p) =>
        (p.title + p.description).toLowerCase().includes(query.toLowerCase())
      );
    if (sort === "price_asc") list = list.sort((a, b) => a.price - b.price);
    else if (sort === "price_desc")
      list = list.sort((a, b) => b.price - a.price);
    else list = list.sort((a, b) => b.createdAt - a.createdAt);
    return list;
  }, [products, category, query, sort]);

  function addToCart(product, opts) {
    const existing = cart.items.find(
      (i) =>
        i.productId === product.id &&
        i.size === opts.size &&
        i.color === opts.color
    );
    let newItems;
    if (existing) {
      newItems = cart.items.map((i) =>
        i === existing ? { ...i, quantity: i.quantity + opts.quantity } : i
      );
    } else {
      newItems = [
        ...cart.items,
        {
          productId: product.id,
          title: product.title,
          price: product.price,
          size: opts.size,
          color: opts.color,
          quantity: opts.quantity,
          imageUrl: product.imageUrl,
        },
      ];
    }
    setCart({ items: newItems, updatedAt: Date.now() });
    setToast("Добавлено в корзину");
  }

  function updateQuantity(index, qty) {
    const items = [...cart.items];
    items[index].quantity = qty;
    setCart({ ...cart, items });
  }

  function removeFromCart(index) {
    const items = cart.items.filter((_, i) => i !== index);
    setCart({ ...cart, items });
  }

  function clearCart() {
    setCart({ items: [] });
  }

  function placeOrder(form) {
    if (user.uid === "guest") {
      setToast("Только зарегистрированные пользователи могут делать заказы");
      return;
    }
    if (!cart.items.length) {
      setToast("Корзина пуста");
      return;
    }
    const newOrder = {
      orderId: "o_" + Math.random().toString(36).slice(2, 9),
      userId: user.uid,
      email: user.email,
      items: cart.items,
      total: cart.items.reduce((s, it) => s + it.price * it.quantity, 0),
      status: "pending",
      createdAt: Date.now(),
      shippingAddress: form.address,
      name: form.name,
      phone: form.phone,
      comment: form.comment,
    };
    setOrders([newOrder, ...orders]);
    clearCart();
    setToast("Заказ создан");
    setPage("account");
    setShowCart(false);
  }

  function addHoliday(data) {
    const newHoliday = {
      id: "h_" + Math.random().toString(36).slice(2, 9),
      userId: user.uid,
      ...data,
      status: "pending",
      createdAt: Date.now(),
    };
    setHolidays([newHoliday, ...holidays]);
    setToast("Заявка на праздник создана");
    setPage("account");
  }

  function deleteHoliday(id) {
    setHolidays(holidays.filter((h) => h.id !== id));
    setToast("Заявка удалена");
  }

  const isAdmin = !!user.isAdmin;

  function createProduct(p) {
    createGood(p);
    setProducts([p, ...products]);
    setToast("Товар добавлен");
  }

  function editProduct(id, updated) {
    setProducts(products.map((p) => (p.id === id ? { ...p, ...updated } : p)));
    setToast("Товар обновлён");
  }

  function deleteProduct(id) {
    setProducts(products.filter((p) => p.id !== id));
    setToast("Товар удалён");
  }

  function goToLogin() {
    setPage("login");
  }

  function goToRegister() {
    setPage("register");
  }

  function logout() {
    setUser({ uid: "guest", name: "Гость", email: "" });
    localStorage.removeItem("user");
    localStorage.removeItem("isAdmin");
    setPage("catalog");
  }

  const handleSearch = (value) => {
    setQuery(value);
  };

  return (
    <div>
      <Header
        cartCount={cart.items.reduce((s, i) => s + i.quantity, 0)}
        onNavigate={(p) => {
          if (p === "cart") setShowCart(true);
          else setPage(p);
        }}
        onSearch={handleSearch}
        user={user}
        setUser={setUser}
        goToLogin={goToLogin}
        goToRegister={goToRegister}
      />
      <main className="container">
        {page === "catalog" && (
          <Catalog
            products={filtered}
            onSelect={setSelected}
            category={category}
            setCategory={setCategory}
            sort={sort}
            setSort={setSort}
            query={query}
            onAdd={addToCart}
            onSearch={handleSearch}
          />
        )}
        {page === "checkout" && (
          <Checkout
            onPlace={placeOrder}
            onBack={() => setPage("catalog")}
            user={user}
          />
        )}
        {page === "account" && (
          <Account
            user={user}
            orders={orders}
            logout={logout}
            products={products}
            holidays={holidays}
            onDeleteHoliday={deleteHoliday}
            onDeleteOrder={(orderId) => {
              setOrders(orders.filter((o) => o.orderId !== orderId));
            }}
            onAdd={addToCart}
          />
        )}
        {page === "admin" && (
          <AdminPanel
            isAdmin={isAdmin}
            user={user}
            products={products}
            createProduct={createProduct}
            editProduct={editProduct}
            deleteProduct={deleteProduct}
            orders={orders}
            setOrders={setOrders}
          />
        )}

        {page === "login" && (
          <Login
            onSuccess={(userData) => {
              if (typeof userData === "string" && userData === "login") return;
              setUser(userData);
              setPage("catalog");
            }}
            onBack={() => setPage("catalog")}
          />
        )}
        {page === "register" && (
          <Register
            onSuccess={() => setPage("login")}
            onBack={() => setPage("catalog")}
          />
        )}
        {page === "assemble-holiday" && (
          <AssembleHoliday
            user={user}
            onNavigate={setPage}
            onAddHoliday={addHoliday}
          />
        )}
      </main>
      <Footer />
      <ProductModal
        product={selected}
        onClose={() => setSelected(null)}
        onAdd={addToCart}
      />
      {showCart && (
        <Cart
          cart={cart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          clearCart={clearCart}
          onCheckout={() => setPage("checkout")}
          onClose={() => setShowCart(false)}
        />
      )}
      <Toast message={toast} onClose={() => setToast("")} />
    </div>
  );
}
