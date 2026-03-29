import { useState } from "react";
import { Plus } from "lucide-react";
import { menuItems, categories } from "@/data/menuData";
import { useCart } from "@/contexts/CartContext";

const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState("burgers");
  const { addItem } = useCart();

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-gradient-hero py-16 text-primary-foreground text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">Our Menu</h1>
        <p className="font-body text-primary-foreground/80 max-w-md mx-auto">
          Every item is made fresh, served fast, and packed with flavor.
        </p>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`font-display font-bold px-6 py-3 rounded-full text-sm transition-all hover-bounce ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-muted text-foreground hover:bg-border"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Items grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, i) => (
            <div
              key={item.id}
              className="bg-card rounded-2xl overflow-hidden shadow-md border border-border hover-bounce animate-fade-in"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                  width={400}
                  height={192}
                />
                {item.badge && (
                  <span className="absolute top-3 left-3 bg-secondary text-secondary-foreground font-bold text-xs px-3 py-1 rounded-full">
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-lg mb-1">{item.name}</h3>
                <p className="text-muted-foreground text-sm font-body mb-4 line-clamp-2">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-bold text-primary">${item.price.toFixed(2)}</span>
                  <button
                    onClick={() => addItem({ id: item.id, name: item.name, price: item.price, image: item.image })}
                    className="bg-primary text-primary-foreground rounded-full p-2.5 hover-bounce"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
