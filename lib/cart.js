const CART_KEY = "exclusive_cart_items";

export function getCartItems() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCartItems(items) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event("cartUpdated"));
  } catch {
    // ignore storage errors
  }
}

export function addToCartStorage(product, qtyToAdd = 1) {
  if (!product) return [];
  const current = getCartItems();
  const safeQty = Math.max(1, Number(qtyToAdd) || 1);
  const idx = current.findIndex((item) => String(item.id) === String(product.id));

  let updated;
  if (idx > -1) {
    updated = [...current];
    updated[idx] = {
      ...updated[idx],
      qty: (Number(updated[idx].qty) || 1) + safeQty,
    };
  } else {
    updated = [
      ...current,
      {
        id: product.id,
        name: product.name,
        price: Number(product.price) || 0,
        img: product.img || "/products/p1.png",
        qty: safeQty,
      },
    ];
  }

  saveCartItems(updated);
  return updated;
}

export function updateCartItemQty(id, qty) {
  const current = getCartItems();
  const nextQty = Number(qty) || 0;
  const updated =
    nextQty <= 0
      ? current.filter((item) => String(item.id) !== String(id))
      : current.map((item) =>
          String(item.id) === String(id) ? { ...item, qty: nextQty } : item
        );
  saveCartItems(updated);
  return updated;
}

export function removeFromCartStorage(id) {
  const current = getCartItems();
  const updated = current.filter((item) => String(item.id) !== String(id));
  saveCartItems(updated);
  return updated;
}

export function getCartTotalCount(items = null) {
  const list = Array.isArray(items) ? items : getCartItems();
  return list.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
}