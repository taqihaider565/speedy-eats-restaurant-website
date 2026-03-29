import { Link } from "react-router-dom";
import { ArrowRight, Clock, Flame, Star, Gift, Zap } from "lucide-react";

const dailyDeals = [
  { day: "Monday", title: "Smash Monday", deal: "2 Classic Smash Burgers for $12.99", icon: Flame, limited: false },
  { day: "Tuesday", title: "Fry-Day Tuesday", deal: "Free upgrade to Loaded Fries with any burger", icon: Star, limited: false },
  { day: "Wednesday", title: "Midweek Combo", deal: "Any Combo for $9.99", icon: Gift, limited: false },
  { day: "Thursday", title: "Shake It Up", deal: "All Shakes $2.99", icon: Zap, limited: false },
  { day: "Friday", title: "BOGO Shake Friday", deal: "Buy 1 Get 1 Free on all Shakes", icon: Star, limited: false },
  { day: "Weekend", title: "Family Feast Deal", deal: "Family Feast for $34.99 (save $5!)", icon: Gift, limited: true },
];

const limitedOffers = [
  { title: "The Triple Threat 🔥", desc: "Triple patty, triple cheese, triple delicious. Available this month only!", badge: "LIMITED", original: "$15.99", price: "$12.99" },
  { title: "Summer Shake Collection 🍓", desc: "New mango, passion fruit & blueberry shakes. Try all 3 for $11.99!", badge: "NEW", original: "$14.97", price: "$11.99" },
];

const PromotionsPage = () => (
  <div className="pt-16">
    <section className="bg-gradient-hero py-16 text-primary-foreground text-center">
      <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">🔥 Hot Deals</h1>
      <p className="font-body text-primary-foreground/80 max-w-md mx-auto">
        Unbeatable offers, every single day. Don't miss out!
      </p>
    </section>

    {/* Limited Time */}
    <section className="container mx-auto px-4 py-16">
      <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">
        ⏰ Limited Time Offers
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {limitedOffers.map((offer) => (
          <div key={offer.title} className="bg-card rounded-2xl p-8 border-2 border-primary shadow-xl relative overflow-hidden">
            <span className="absolute top-4 right-4 bg-primary text-primary-foreground font-bold text-xs px-3 py-1 rounded-full">
              {offer.badge}
            </span>
            <h3 className="font-display text-xl font-bold mb-2 pr-20">{offer.title}</h3>
            <p className="text-muted-foreground font-body mb-4">{offer.desc}</p>
            <div className="flex items-center gap-3">
              <span className="text-muted-foreground line-through font-body">{offer.original}</span>
              <span className="font-display text-2xl font-bold text-primary">{offer.price}</span>
            </div>
            <Link
              to="/menu"
              className="mt-4 inline-flex items-center gap-2 bg-primary text-primary-foreground font-display font-bold px-6 py-3 rounded-full hover-bounce"
            >
              Order Now <ArrowRight size={18} />
            </Link>
          </div>
        ))}
      </div>
    </section>

    {/* Daily Deals */}
    <section className="bg-muted py-16">
      <div className="container mx-auto px-4">
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">
          📅 Daily Deals
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {dailyDeals.map((deal) => (
            <div key={deal.day} className="bg-card rounded-2xl p-6 border border-border hover-bounce shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-accent text-accent-foreground w-10 h-10 rounded-xl flex items-center justify-center">
                  <deal.icon size={20} />
                </div>
                <div>
                  <p className="font-body text-xs font-bold uppercase tracking-wider text-muted-foreground">{deal.day}</p>
                  <h3 className="font-display font-bold">{deal.title}</h3>
                </div>
              </div>
              <p className="text-muted-foreground font-body text-sm">{deal.deal}</p>
              {deal.limited && (
                <div className="flex items-center gap-1 mt-3 text-primary font-bold text-xs">
                  <Clock size={14} /> Limited availability
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default PromotionsPage;
