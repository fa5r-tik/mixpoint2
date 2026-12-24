import { MapPin, Clock, Phone, MessageCircle, Star } from 'lucide-react'
import { reviews } from './reviews'

const GOOGLE_REVIEWS_URL = 'https://g.page/r/YOUR_GOOGLE_REVIEWS_LINK/review'

export default function App() {
  const hasReviews = Array.isArray(reviews) && reviews.length > 0

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center px-4 py-8 overflow-x-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
        aria-hidden="true"
      />

      {/* Warm Dark Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#16110d]/85 via-[#1c1510]/80 to-[#120d0a]/92 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      {/* Centered Content Card */}
      <section className="relative z-10 w-full max-w-md sm:max-w-lg text-center bg-[#1e1712]/70 border border-[#d4a373]/25 rounded-3xl px-6 py-8 sm:px-9 sm:py-10 shadow-2xl backdrop-blur-md animate-fadeUp">
        {/* Brand Name */}
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#faf6f0]">
          Mix Point <span className="text-[#d4a373]">|</span> Co-Working Space
        </h1>

        {/* Tagline (LTR) */}
        <p
          dir="ltr"
          className="mt-2 text-sm sm:text-base font-semibold tracking-wide text-[#d4a373]"
        >
          Your Space, Your Focus, Your Mix Point
        </p>

        {/* Coming Soon Badge */}
        <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#d4a373]/15 border border-[#d4a373]/35 px-4 py-1.5 text-sm font-bold text-[#f3dfc1]">
          <span className="h-2 w-2 rounded-full bg-[#d4a373] animate-pulse" />
          موقعنا الجديد قريبًا
        </div>

        {/* Address & Hours */}
        <div className="mt-6 space-y-3 text-sm sm:text-base text-[#e6ddd1] leading-relaxed">
          <p className="flex items-start justify-center gap-2">
            <MapPin className="w-5 h-5 text-[#d4a373] shrink-0 mt-0.5" />
            <span>
              مول لاسيتيه بلازا، أمام نيوروسباين، المحور المركزي، خلف مسجد الحصري، 6 أكتوبر
            </span>
          </p>
          <p className="flex items-center justify-center gap-2 text-[#f3dfc1] font-semibold">
            <Clock className="w-4 h-4 text-[#d4a373] shrink-0" />
            <span>يوميًا من 9 صباحًا حتى 4 فجرًا</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href="https://wa.me/201505938384"
            target="_blank"
            rel="noopener noreferrer"
            className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#d4a373] hover:bg-[#c58f5c] active:scale-[0.99] text-[#1a130e] font-bold py-3 px-5 transition-all shadow-lg shadow-[#d4a373]/20"
          >
            <MessageCircle className="w-5 h-5" />
            <span>تواصل واتساب</span>
          </a>

          <a
            href="https://share.google/VKTgt20AmzF6vdn0G"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2a211b]/90 hover:bg-[#382c24] border border-[#d4a373]/30 text-[#faf6f0] font-semibold py-3 px-4 transition-all"
          >
            <MapPin className="w-4 h-4 text-[#d4a373]" />
            <span>الموقع</span>
          </a>

          <a
            href="tel:01505938384"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2a211b]/90 hover:bg-[#382c24] border border-[#d4a373]/30 text-[#faf6f0] font-semibold py-3 px-4 transition-all"
          >
            <Phone className="w-4 h-4 text-[#d4a373]" />
            <span>اتصل بينا</span>
          </a>

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2a211b]/70 hover:bg-[#382c24] border border-[#d4a373]/20 text-[#f3dfc1] font-semibold py-2.5 px-4 transition-all"
          >
            <Star className="w-4 h-4 text-[#d4a373] fill-[#d4a373]" />
            <span>آراء العملاء</span>
          </a>
        </div>

        {/* Reviews Marquee */}
        {hasReviews && (
          <div className="mt-7 pt-5 border-t border-[#d4a373]/15">
            <div
              dir="ltr"
              className="marquee-wrapper overflow-hidden -mx-2 px-2 select-none"
              aria-label="آراء العملاء من تقييمات جوجل"
            >
              <div className="marquee-track gap-3 pr-3">
                {[...reviews, ...reviews].map((review, index) => {
                  const starsCount = Math.max(0, Math.min(5, Math.round(review.rating || 0)))
                  return (
                    <article
                      key={`${review.name}-${index}`}
                      dir="rtl"
                      className="w-64 shrink-0 text-right rounded-2xl bg-[#2a211b]/80 border border-[#d4a373]/20 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#faf6f0] truncate">
                          {review.name}
                        </span>
                        <div className="flex items-center gap-0.5 shrink-0" aria-label={`${starsCount} من 5 نجوم`}>
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              className={`w-3.5 h-3.5 ${
                                starIdx < starsCount
                                  ? 'text-[#d4a373] fill-[#d4a373]'
                                  : 'text-[#d4a373]/30'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-2 text-xs text-[#e6ddd1] leading-relaxed line-clamp-3">
                        {review.text}
                      </p>
                      <p className="mt-2 text-[11px] font-semibold text-[#d4a373]/90">
                        من تقييمات جوجل
                      </p>
                    </article>
                  )
                })}
              </div>
            </div>

            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-[#f3dfc1] hover:text-[#d4a373] underline underline-offset-4 transition-colors"
            >
              <span>شوف كل التقييمات</span>
            </a>
          </div>
        )}

        {/* Social Icons */}
        <div className="mt-7 pt-5 border-t border-[#d4a373]/15 flex items-center justify-center gap-4">
          <a
            href="https://www.instagram.com/mixpoint.space"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-2.5 rounded-full bg-[#2a211b]/80 hover:bg-[#d4a373] text-[#e6ddd1] hover:text-[#1a130e] border border-[#d4a373]/25 transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>

          <a
            href="https://www.facebook.com/mixpoint.space"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="p-2.5 rounded-full bg-[#2a211b]/80 hover:bg-[#d4a373] text-[#e6ddd1] hover:text-[#1a130e] border border-[#d4a373]/25 transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
        </div>
      </section>
    </main>
  )
}
