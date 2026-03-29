import { X, Plus, Minus, Trash2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

const CartPanel = () => {
  const { items, cartOpen, setCartOpen, updateQuantity, removeItem, totalPrice, clearCart } = useCart();

  if (!cartOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-foreground/40 z-50" onClick={() => setCartOpen(false)} />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-card z-50 shadow-2xl flex flex-col animate-fade-in">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="font-display text-xl font-bold">Your Order</h2>
          <button onClick={() => setCartOpen(false)} className="text-muted-foreground hover:text-foreground">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <p className="text-center text-muted-foreground py-12 font-body">Your cart is empty. Go grab some burgers! 🍔</p>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 bg-muted rounded-lg p-3">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" loading="lazy" width={64} height={64} />
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-bold text-sm truncate">{item.name}</p>
                    <p className="text-primary font-bold text-sm">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="bg-card rounded-full p-1 hover-bounce">
                      <Minus size={14} />
                    </button>
                    <span className="font-bold text-sm w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="bg-card rounded-full p-1 hover-bounce">
                      <Plus size={14} />
                    </button>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border p-5 space-y-4">
            <div className="flex items-center justify-between font-display text-lg font-bold">
              <span>Total</span>
              <span className="text-primary">${totalPrice.toFixed(2)}</span>
            </div>
            <button className="w-full bg-primary text-primary-foreground font-display font-bold py-3 rounded-full text-lg hover-bounce">
              Checkout 🎉
            </button>
            <button onClick={clearCart} className="w-full text-sm text-muted-foreground hover:text-foreground font-body">
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartPanel;
