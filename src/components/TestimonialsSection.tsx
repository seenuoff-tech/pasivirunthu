import { Star } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/restaurantData';
import { LeafDivider } from './OrnamentalMotifs';
import { RevealOnScroll } from './RevealOnScroll';

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#18361E] text-[#FDF7DE] banana-leaf-texture-light border-b border-[#D4A017]/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#D4A017] tracking-wide">
            Voices at Our Table · <span className="font-tamil">விருந்தினர் கருத்துக்கள்</span>
          </p>
          <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#FDF7DE]">
            Stories from Recent Gatherings
          </h2>
          <LeafDivider dark />
          <p className="mt-3 text-xs sm:text-sm text-[#FDF7DE]/75">
            Sample placeholder guest testimonials shown for demonstration until verified dine-in
            reviews are connected.
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {SAMPLE_TESTIMONIALS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between p-6 sm:p-8 border border-[#D4A017]/55 bg-[#234B2B] leaf-shape"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#D4A017]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#D4A017] text-[#D4A017]" />
                  ))}
                </div>

                <blockquote className="mt-4 text-sm sm:text-base leading-relaxed text-[#FDF7DE]/90">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 pt-4 border-t border-[#D4A017]/30">
                <p className="font-serif-display text-lg font-semibold text-[#FDF7DE]">
                  {review.guestName}
                </p>
                <p className="mt-1 text-xs text-[#FDF7DE]/75">
                  {review.city} · {review.diningContext}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#D4A017]">
                  Ordered: {review.orderedDish}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
