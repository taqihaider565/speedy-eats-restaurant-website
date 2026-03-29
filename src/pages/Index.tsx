import { Link } from "react-router-dom";
import { ArrowRight, Flame, Star, Clock } from "lucide-react";
import heroBurger from "@/assets/hero-burger.jpg";
import menuBurgers from "@/assets/menu-burgers.jpg";
import menuFries from "@/assets/menu-fries.jpg";
import menuDrinks from "@/assets/menu-drinks.jpg";
import menuCombos from "@/assets/menu-combos.jpg";

const categories = [
  { name: "Burgers", image: menuBurgers, emoji: "🍔" },
  { name: "Fries", image: menuFries, emoji: "🍟" },
  { name: "Drinks", image: menuDrinks, emoji: "🥤" },
  { name: "Combos", image: menuCombos, emoji: "🎁" },
];

const deals = [
  { title: "Monday Madness", desc: "2 Smash Burgers for $12.99", icon: Flame, color: "bg-primary" },
  { title: "Shake Friday", desc: "Buy 1 Get 1 Free Shakes", icon: Star, color: "bg-accent" },
  { title: "Lunch Rush", desc: "Any combo $9.99 before 2pm", icon: Clock, color: "bg-secondary" },
];

const instaPhotos = [menuBurgers, menuFries, menuDrinks, menuCombos, menuBurgers, menuFries];

const Index = () => (
  <div className="pt-16">
    {/* Hero */}
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <img
        src={heroBurger}
        alt="Delicious burgers and fries"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="relative container mx-auto px-4 text-primary-foreground">
        <div className="max-w-2xl animate-slide-up">
          <p className="font-body font-bold uppercase tracking-widest text-secondary mb-4 text-sm">
            Fast. Fresh. Fearless.
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
            Burgers That <br />
            <span className="text-secondary">Slap Different</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-primary-foreground/85 mb-8 max-w-lg">
            Bold flavors, crispy fries, and shakes that hit different. Your new favorite spot is here.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/menu"
              className="bg-secondary text-secondary-foreground font-display font-bold px-8 py-4 rounded-full text-lg hover-bounce inline-flex items-center gap-2"
            >
              Order Now <ArrowRight size={20} />
            </Link>
            <Link
              to="/menu"
              className="border-2 border-primary-foreground/40 text-primary-foreground font-display font-bold px-8 py-4 rounded-full text-lg hover:bg-primary-foreground/10 transition-colors"
            >
              View Menu
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Categories */}
    <section className="py-20 container mx-auto px-4">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">
        What Are You <span className="text-primary">Craving?</span>
      </h2>
      <p className="text-muted-foreground text-center font-body mb-12 max-w-md mx-auto">
        From juicy burgers to crispy fries — we've got your cravings covered.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            to="/menu"
            className="group relative rounded-2xl overflow-hidden aspect-square hover-grow"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              loading="lazy"
              width={400}
              height={400}
            />
            <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/50 transition-colors" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl mb-2">{cat.emoji}</span>
              <span className="font-display text-xl font-bold text-primary-foreground">{cat.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>

    {/* Featured Deals */}
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
          🔥 Hot <span className="text-primary">Deals</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {deals.map((deal) => (
            <div
              key={deal.title}
              className="bg-card rounded-2xl p-8 shadow-lg hover-bounce border border-border"
            >
              <div className={`${deal.color} text-primary-foreground w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                <deal.icon size={24} />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">{deal.title}</h3>
              <p className="text-muted-foreground font-body">{deal.desc}</p>
              <Link
                to="/promotions"
                className="inline-flex items-center gap-1 text-primary font-bold text-sm mt-4 hover:gap-2 transition-all font-body"
              >
                Grab Deal <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Instagram Grid */}
    <section className="py-20 container mx-auto px-4">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">
        📸 Follow the <span className="text-primary">Flavor</span>
      </h2>
      <p className="text-muted-foreground text-center font-body mb-12">@bitebox on Instagram</p>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {instaPhotos.map((photo, i) => (
          <div key={i} className="aspect-square rounded-xl overflow-hidden hover-grow cursor-pointer">
            <img
              src={photo}
              alt={`Instagram post ${i + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
              width={200}
              height={200}
            />
          </div>
        ))}
      </div>
    </section>

    {/* Newsletter */}
    <section className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4 text-center text-primary-foreground">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Get Exclusive Deals 🎉
        </h2>
        <p className="font-body text-primary-foreground/80 mb-8 max-w-md mx-auto">
          Join our list and never miss a deal. First-timers get 20% off!
        </p>
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="your@email.com"
            className="flex-1 px-5 py-3 rounded-full text-foreground font-body bg-card border-none outline-none"
          />
          <button className="bg-secondary text-secondary-foreground font-display font-bold px-8 py-3 rounded-full hover-bounce">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  </div>
);

export default Index;
