const recentUpdated = [
  {
    title: "Medalist Season 2",
    episode: "Ep 9",
    badges: ["SUB", "DUB"],
    tone: "tone-blue",
  },
  {
    title: "Tojima Tanzaburo Wants to Be a Masked Rider",
    episode: "Ep 24",
    badges: ["SUB", "DUB"],
    tone: "tone-red",
  },
  {
    title: "Scum of the Brave",
    episode: "Ep 11/24",
    badges: ["SUB"],
    tone: "tone-orange",
  },
  {
    title: "Fate/strange Fake",
    episode: "Ep 12",
    badges: ["SUB", "DUB"],
    tone: "tone-neon",
  },
  {
    title: "To Your Eternity Season 3",
    episode: "Ep 20",
    badges: ["SUB", "DUB"],
    tone: "tone-gold",
  },
  {
    title: "A Misanthrope Teaches a Class for Demi-Humans",
    episode: "Ep 11/13",
    badges: ["SUB", "DUB"],
    tone: "tone-lilac",
  },
  {
    title: "Dead Account",
    episode: "Ep 11/12",
    badges: ["SUB", "DUB"],
    tone: "tone-cyan",
  },
  {
    title: "Trigun Stargaze",
    episode: "Ep 11/12",
    badges: ["SUB", "DUB"],
    tone: "tone-sunset",
  },
  {
    title: "Reincarnated as a Dragon Hatchling",
    episode: "Ep 11/12",
    badges: ["SUB", "DUB"],
    tone: "tone-ember",
  },
  {
    title: "The Swords 2",
    episode: "Ep 15/26",
    badges: ["SUB"],
    tone: "tone-portrait",
  },
  {
    title: "Swallowed Star 2nd Season",
    episode: "Ep 187",
    badges: ["SUB"],
    tone: "tone-violet",
  },
  {
    title: "Case Closed",
    episode: "Ep 1194",
    badges: ["SUB"],
    tone: "tone-yellow",
  },
  {
    title: "Blue Miburo Season 2",
    episode: "Ep 13",
    badges: ["SUB"],
    tone: "tone-sky",
  },
  {
    title: "Cardfight!! Vanguard: Divinez Parallactic Clash",
    episode: "Ep 9",
    badges: ["SUB"],
    tone: "tone-ruby",
  },
  {
    title: "Pokémon Horizons: The Series",
    episode: "Ep 132",
    badges: ["SUB", "DUB"],
    tone: "tone-aqua",
  },
];

const topAnime = [
  "Jujutsu Kaisen: The Culling Game Part 1",
  "One Piece",
  "Hell Mode: The Hardcore Gamer Dominates in Another World",
  "Frieren: Beyond Journey's End Season 2",
  "Fire Force Season 3 Part 2",
  "Reincarnated as a Dragon Hatchling",
  "Sentenced to Be a Hero",
  "Jack-of-All-Trades, Party of None",
  "Hell's Paradise Season 2",
  "Steel Ball Run: JoJo's Bizarre Adventure",
].map((title, index) => ({
  rank: index + 1,
  title,
  views: [185926, 116770, 107528, 100792, 58184, 54855, 50788, 49813, 46204, 38905][index],
}));

const recentlyAdded = [
  ["Majokko Megu-chan", "1974 • Ep 41/72"],
  ["Champignon Witch", "2025 • Ep 12/12"],
  ["Fight Da!! Pyuta", "1968 • Ep 24/26"],
  ["Dr. Slump: Arale-chan", "1981 • Ep 184/243"],
  ["Summer Pockets", "2025 • Ep 4/4"],
  ["Dragon Heart: Adventures Beyond This World", "2025 • Ep Full"],
  ["The Demon King's Daughter Is Too Kind!!", "2026 • Ep 12/12"],
  ["Fate/Grand Order: You've Lost Ritsuka Fujimaru Season 3", "2025 • Ep 10/24"],
  ["Scarlet", "2025 • Ep Full"],
  ["Sousou no Frieren - Marumaru no Mahou (Mini Anime)", "2023 • Ep 23"],
].map(([title, meta]) => ({ title, meta }));

const schedule = [
  ["00:00", "Tojima Tanzaburo Wants to Be a Masked Rider", "Episode 24"],
  ["00:30", "Medalist Season 2", "Episode 9"],
  ["08:00", "How Dare You!? Season 2", "Episode 11"],
  ["08:30", "Star Detective Precure!", "Episode 8"],
  ["09:00", "SI-VIS: The Sound of Heroes", "Episode 23"],
  ["10:00", "Digimon Beatbreak", "Episode 23"],
  ["15:00", "In the Clear Moonlit Dusk", "Episode 11"],
].map(([time, title, episode]) => ({ time, title, episode }));

const alpha = ["All", "#", "0-9", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-4.2-4.2" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="play-icon">
      <path d="M8 6.5v11l9-5.5-9-5.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="tiny-icon">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function ChevronIcon({ direction = "right" }: { direction?: "left" | "right" | "down" }) {
  const className = direction === "left" ? "chevron left" : direction === "down" ? "chevron down" : "chevron";

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="tiny-icon fill-none">
      <path d="M3 5h18l-7 8v5l-4 1v-6L3 5Z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
      <path d="M17.42 8.18c.01.18.01.36.01.54 0 5.52-4.2 11.88-11.88 11.88A11.8 11.8 0 0 1 1 19.27a8.4 8.4 0 0 0 6.16-1.72 4.18 4.18 0 0 1-3.9-2.9c.26.04.53.07.81.07.39 0 .76-.05 1.12-.15a4.17 4.17 0 0 1-3.35-4.09v-.05c.56.31 1.2.5 1.88.52A4.17 4.17 0 0 1 2.43 5.4c1.52 1.87 3.8 3.1 6.37 3.23a4.18 4.18 0 0 1 7.12-3.81 8.3 8.3 0 0 0 2.65-1.02 4.2 4.2 0 0 1-1.83 2.3A8.28 8.28 0 0 0 19.14 5a8.96 8.96 0 0 1-2.12 2.2Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
      <path d="m19.47 5.41-2.77 13.07c-.21.93-.76 1.16-1.54.72l-4.27-3.15-2.06 1.98c-.23.23-.42.42-.86.42l.31-4.38 7.98-7.2c.35-.31-.08-.48-.54-.17L5.86 12.9l-4.25-1.33c-.92-.29-.94-.92.19-1.36L18.43 3.8c.77-.29 1.45.17 1.04 1.61Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function RedditIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
      <path d="M14.62 15.3a3.15 3.15 0 0 1-5.24 0" />
      <circle cx="9.38" cy="11.92" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="14.62" cy="11.92" r="1.1" fill="currentColor" stroke="none" />
      <path d="M16.94 10.09a1.62 1.62 0 1 0-1.61-2.8 6.58 6.58 0 0 0-2.85-.72l.62-2.91 2.02.43a1.4 1.4 0 1 0 .28-1.01l-2.38-.5a.62.62 0 0 0-.74.47l-.75 3.52a6.71 6.71 0 0 0-2.86.72 1.62 1.62 0 1 0-1.61 2.8A3.26 3.26 0 0 0 6.7 11.5c0 2.55 2.38 4.62 5.3 4.62s5.3-2.07 5.3-4.62c0-.51-.13-.99-.36-1.41Z" />
    </svg>
  );
}

function MockPosterArt() {
  return (
    <div className="mock-poster-art" aria-hidden="true">
      <span className="mock-poster-glow" />
      <span className="mock-poster-shape shape-a" />
      <span className="mock-poster-shape shape-b" />
      <span className="mock-poster-line" />
    </div>
  );
}

function MockThumbArt() {
  return (
    <div className="mock-thumb-art" aria-hidden="true">
      <span className="mock-thumb-glow" />
      <span className="mock-thumb-face" />
      <span className="mock-thumb-shoulder" />
    </div>
  );
}

export default function Page() {
  return (
    <main className="page">
      <div className="shell">
        <section className="content-grid">
          <div className="main-column">
            <header className="topbar card">
              <div className="brand-row">
                <button type="button" className="icon-button" aria-label="Open menu">
                  <MenuIcon />
                </button>
                <div className="brand-mark" aria-label="9Anime logo">
                  <span className="brand-nine">9</span>
                  <span className="brand-text">Anime</span>
                </div>
              </div>

              <label className="searchbar" aria-label="Search anime">
                <input type="text" placeholder="Enter anime name" />
                <button type="button" aria-label="Search">
                  <SearchIcon />
                </button>
              </label>

              <div className="topbar-actions">
                <span className="social-chip twitter"><TwitterIcon /></span>
                <span className="social-chip telegram"><TelegramIcon /></span>
                <span className="social-chip reddit"><RedditIcon /></span>
                <button type="button" className="signin-button">Sign in</button>
              </div>
            </header>

            <section className="hero card">
              <div className="hero-art">
                <div className="hero-overlay" />
                <div className="hero-orb hero-orb-left" />
                <div className="hero-orb hero-orb-right" />
                <div className="hero-silhouette hero-silhouette-left" />
                <div className="hero-silhouette hero-silhouette-right" />
                <div className="hero-dots">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <span key={index} className={index === 6 ? "dot active" : "dot"} />
                  ))}
                </div>
              </div>

              <div className="hero-copy">
                <div>
                  <h1>Hell&apos;s Paradise Season 2</h1>
                  <p>
                    Second season of . The Edo period is nearing its end. Gabimaru, a shinobi formerly known as the strongest
                    in Iwagakure who is now a death row convict, is told that he will be acquitted and set free if he can bring...
                  </p>
                </div>

                <button type="button" className="watch-now">
                  Watch now
                </button>
              </div>
            </section>

            <section className="section-block">
              <div className="section-header">
                <h2>Recently Updated</h2>
              </div>

              <div className="poster-grid">
                {recentUpdated.map((item) => (
                  <article key={item.title} className="poster-card">
                    <div className={`poster-image ${item.tone}`}>
                      <MockPosterArt />
                      <span className="quality-badge">HD</span>
                      <div className="poster-bottom">
                        <span className="episode-tag">{item.episode}</span>
                        <div className="badge-row">
                          {item.badges.map((badge) => (
                            <span key={badge} className="dub-tag">
                              {badge}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <h3>{item.title}</h3>
                  </article>
                ))}
              </div>
            </section>

            <section className="schedule card section-block">
              <div className="schedule-head">
                <h2>Estimated Schedule</h2>
                <span className="timezone">(GMT+07:00) 3/22/2026 09:43:39 AM</span>
              </div>

              <div className="days-row">
                <button type="button" className="day-arrow" aria-label="Previous day">
                  <ChevronIcon direction="left" />
                </button>
                <button type="button" className="day-pill active">
                  <strong>Sun</strong>
                  <span>Mar 22</span>
                </button>
                <button type="button" className="day-pill">
                  <strong>Mon</strong>
                  <span>Mar 23</span>
                </button>
                <button type="button" className="day-pill">
                  <strong>Tue</strong>
                  <span>Mar 24</span>
                </button>
                <button type="button" className="day-pill">
                  <strong>Wed</strong>
                  <span>Mar 25</span>
                </button>
                <button type="button" className="day-pill">
                  <strong>Thu</strong>
                  <span>Mar 26</span>
                </button>
                <button type="button" className="day-pill">
                  <strong>Fri</strong>
                  <span>Mar 27</span>
                </button>
                <button type="button" className="day-pill">
                  <strong>Sat</strong>
                  <span>Mar 28</span>
                </button>
                <button type="button" className="day-arrow" aria-label="Next day">
                  <ChevronIcon />
                </button>
              </div>

              <div className="schedule-list">
                {schedule.map((item) => (
                  <div key={`${item.time}-${item.title}`} className="schedule-row">
                    <span className="schedule-time">{item.time}</span>
                    <span className="schedule-title">{item.title}</span>
                    <button type="button" className="episode-button">
                      <PlayIcon />
                      {item.episode}
                    </button>
                  </div>
                ))}
              </div>

              <button type="button" className="show-more">
                Show more
              </button>
            </section>
          </div>

          <aside className="sidebar-column">
            <section className="card sidebar-card filter-card">
              <h3>Quick filter</h3>
              <div className="filter-grid">
                {[
                  "Genre All",
                  "Country All",
                  "Season All",
                  "Year All",
                  "Type All",
                  "Status All",
                  "Language All",
                  "Sort Default",
                ].map((label) => {
                  const [name, value] = label.split(" ");
                  return (
                    <button key={label} type="button" className="select-like">
                      <span>
                        {name} <strong>{value}</strong>
                      </span>
                      <ChevronIcon direction="down" />
                    </button>
                  );
                })}
              </div>

              <input className="filter-search" type="text" placeholder="Search..." />

              <button type="button" className="filter-button">
                <FilterIcon />
                Filter
              </button>
            </section>

            <section className="card sidebar-card rank-card">
              <div className="sidebar-heading">
                <h3>Top Anime</h3>
                <div className="tab-row">
                  <span className="active">Today</span>
                  <span>Week</span>
                  <span>Month</span>
                </div>
              </div>

              <div className="top-feature tone-feature">
                <MockThumbArt />
                <div className="top-feature-overlay" />
                <div className="top-feature-meta">
                  <span className="rank-chip">1</span>
                  <div>
                    <strong>Jujutsu Kaisen: The Culling Game Part 1</strong>
                    <div className="views-row">
                      <EyeIcon />
                      <span>185,926</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="top-list">
                {topAnime.slice(1).map((item) => (
                  <article key={item.rank} className="top-item">
                    <span className="rank-chip muted">{item.rank}</span>
                    <div className="top-thumb"><MockThumbArt /></div>
                    <div className="top-copy">
                      <h4>{item.title}</h4>
                      <div className="views-row">
                        <EyeIcon />
                        <span>{item.views.toLocaleString()}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="card sidebar-card recent-card">
              <div className="sidebar-heading">
                <h3>Recently Added</h3>
                <button type="button" className="view-all">
                  View all
                </button>
              </div>

              <div className="recent-list">
                {recentlyAdded.map((item, index) => (
                  <article key={item.title} className="recent-item">
                    <div className={`recent-thumb tone-${(index % 8) + 1}`}><MockThumbArt /></div>
                    <div className="recent-copy">
                      <h4>{item.title}</h4>
                      <p>{item.meta}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </aside>
        </section>

        <footer className="footer card">
          <div className="footer-top">
            <label className="lang-switch">
              <input type="radio" defaultChecked />
              <span>EN/JP</span>
            </label>
          </div>

          <div className="footer-alpha">
            <p>
              <strong>A-Z LIST</strong>
              <span>Searching anime order by alphabet name A to Z.</span>
            </p>

            <div className="alpha-grid">
              {alpha.map((item) => (
                <span key={item} className={item === "All" ? "alpha-chip active" : "alpha-chip"}>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="footer-main">
            <div className="footer-brand-block">
              <div className="brand-mark footer-brand" aria-label="9Anime logo">
                <span className="brand-nine">9</span>
                <span className="brand-text">Anime</span>
              </div>
              <p>Copyright © 9anime. All Rights Reserved</p>
              <div className="footer-socials">
                <span className="social-chip twitter"><TwitterIcon /></span>
                <span className="social-chip telegram"><TelegramIcon /></span>
                <span className="social-chip reddit"><RedditIcon /></span>
              </div>
            </div>

            <div className="footer-links">
              <div>
                <h4>Help</h4>
                <a href="#">Contact</a>
                <a href="#">FAQ</a>
                <a href="#">9anime App</a>
              </div>
              <div>
                <h4>Links</h4>
                <a href="#">A-Z List</a>
                <a href="#">Upcoming</a>
                <a href="#">Most Popular</a>
              </div>
            </div>
          </div>

          <div className="chopper" aria-hidden="true">
            <div className="chopper-hat" />
            <div className="chopper-face" />
          </div>
        </footer>
      </div>
    </main>
  );
}
