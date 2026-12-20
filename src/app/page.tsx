import PhotoGallery from "./gallery";

type IconName =
  | "growth"
  | "book"
  | "compass"
  | "shield"
  | "heart"
  | "worship"
  | "prayer"
  | "outreach"
  | "fellowship"
  | "campus"
  | "publication"
  | "service";

type FellowshipLocation = {
  id: string;
  name: string;
  venue: string;
  description: string;
  associateCoordinator: string;
  directionsUrl?: string;
};

type FellowshipLeader = {
  id: string;
  name: string;
  location?: string;
};

type FellowshipProgramme = {
  title: string;
  description: string;
  icon: IconName;
};

const fellowshipWhatsAppUrl = "https://wa.me/2349132779876";

const locations: FellowshipLocation[] = [
  {
    id: "main-campus",
    name: "Main Campus",
    venue: "Faculty of Art LT",
    description: "Find a welcoming community of students growing in faith and purpose.",
    associateCoordinator: "Pst. Prof. H.K. Oduwole",
  },
  {
    id: "highcourt",
    name: "Highcourt",
    venue: "Behind Giza Plaza",
    description: "Come as you are and connect with others building a Christ-centred life.",
    associateCoordinator: "Pst. Engr. Joel Olawumi",
  },
  {
    id: "angwan-lambu",
    name: "Angwan Lambu",
    venue: "Behind Primary School",
    description: "A place to worship, learn from Scripture and find fellowship together.",
    associateCoordinator: "Pst. Christian",
  },
  {
    id: "road-safety",
    name: "Road Safety",
    venue: "Behind Lorem Hotel",
    description: "Meet a friendly fellowship community and grow together in faith.",
    associateCoordinator: "Pst. Ogidi",
  },
  {
    id: "pyanku-campus",
    name: "Pyanku Campus",
    venue: "Pyanku Campus",
    description: "Join fellow students for encouragement, spiritual growth and community.",
    associateCoordinator: "Pst. Adekunle",
  },
];

const associateCoordinators: FellowshipLeader[] = locations.map((location) => ({
  id: location.id,
  name: location.associateCoordinator,
  location: location.name,
}));

const regionalCoordinator: FellowshipLeader = {
  id: "regional-coordinator",
  name: "Pst. Monday Adenomon",
};

const values: { title: string; description: string; icon: IconName }[] = [
  {
    title: "Spiritual Growth",
    description: "Growing in faith through Scripture, prayer and fellowship.",
    icon: "growth",
  },
  {
    title: "Academic Excellence",
    description: "Pursuing learning and intellectual growth with diligence.",
    icon: "book",
  },
  {
    title: "Godly Leadership",
    description: "Leading with integrity, humility and a heart to serve.",
    icon: "compass",
  },
  {
    title: "Moral Discipline",
    description: "Practising integrity and discipline in everyday life.",
    icon: "shield",
  },
  {
    title: "Christian Service",
    description: "Putting faith into action through care and service.",
    icon: "heart",
  },
];

const weeklyActivities: {
  day: string;
  title: string;
  time: string;
  icon: IconName;
}[] = [
  {
    day: "Sunday",
    title: "Sunday Worship Service",
    time: "7:30 AM",
    icon: "worship",
  },
  {
    day: "Monday",
    title: "Bible Study",
    time: "5:30 PM",
    icon: "book",
  },
  {
    day: "Wednesday",
    title: "Prayer Meeting",
    time: "6:00 PM",
    icon: "prayer",
  },
  {
    day: "Thursday",
    title: "Revival and Evangelism Training Service",
    time: "5:30 PM",
    icon: "outreach",
  },
];

const programmes: FellowshipProgramme[] = [
  {
    title: "Search the Scriptures (STS)",
    description: "Study and search the Scriptures together.",
    icon: "book",
  },
  {
    title: "Koinonia Fellowship",
    description: "Share fellowship, encouragement and growth in Christ.",
    icon: "fellowship",
  },
  {
    title: "Prayer Meetings and Vigils",
    description: "Come together in prayer and spiritual renewal.",
    icon: "prayer",
  },
  {
    title: "Campus Crusades",
    description: "Take the gospel into campus communities.",
    icon: "campus",
  },
  {
    title: "Evangelism and Outreach",
    description: "Share the Christian message through outreach.",
    icon: "outreach",
  },
  {
    title: "Christian Publications and Study Resources",
    description: "Explore Christian reading and study resources.",
    icon: "publication",
  },
];

const navigation = [
  { label: "About", href: "#about" },
  { label: "Locations", href: "#locations" },
  { label: "Leadership", href: "#leadership" },
  { label: "Gallery", href: "#gallery" },
  { label: "Programmes", href: "#programmes" },
  { label: "Contact", href: "#contact" },
];

function FellowshipIcon({ name }: { name: IconName }) {
  let artwork;

  switch (name) {
    case "growth":
      artwork = (
        <>
          <path d="M12 21V11" />
          <path d="M12 14c-5.5 0-8-3.1-8-8 5.2 0 8 2.7 8 8Z" />
          <path d="M12 11c0-4.1 2.5-6.5 7-6.5 0 4.3-2.4 6.5-7 6.5Z" />
        </>
      );
      break;
    case "book":
      artwork = (
        <>
          <path d="M12 7.5C9.2 5.7 5.9 5.4 3 6.5v12c3.1-1.1 6.4-.8 9 1.1 2.6-1.9 5.9-2.2 9-1.1v-12c-2.9-1.1-6.2-.8-9 1Z" />
          <path d="M12 7.5v12" />
        </>
      );
      break;
    case "compass":
      artwork = (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5 5.5-2.1Z" />
        </>
      );
      break;
    case "shield":
      artwork = (
        <>
          <path d="M12 3 20 6v5.5c0 4.5-3.1 7.7-8 9.5-4.9-1.8-8-5-8-9.5V6l8-3Z" />
          <path d="m8.5 12 2.2 2.2 4.8-4.8" />
        </>
      );
      break;
    case "heart":
      artwork = (
        <>
          <path d="M20.5 8.7c0 4.5-8.5 10.1-8.5 10.1S3.5 13.2 3.5 8.7a4.4 4.4 0 0 1 8.5-1.6 4.4 4.4 0 0 1 8.5 1.6Z" />
          <path d="M12 7.1v5.7m-2.8-2.8h5.6" />
        </>
      );
      break;
    case "worship":
      artwork = (
        <>
          <path d="M4 20h16M6 20V9l6-4 6 4v11" />
          <path d="M12 5V2m-2 2h4M10 20v-5h4v5" />
        </>
      );
      break;
    case "prayer":
      artwork = (
        <>
          <path d="M8 21V11.5c0-1.2.7-2 1.6-2s1.6.8 1.6 2v3.3-7.5c0-1.2.7-2 1.6-2s1.6.8 1.6 2v7.5-5.1c0-1.1.7-1.9 1.6-1.9s1.6.8 1.6 1.9v5.1c0 3-1.7 5.2-4.8 6.2H8Z" />
          <path d="m8 14-1.8-2.1c-.7-.8-1.8-.9-2.4-.2-.6.7-.5 1.7.2 2.4L8 18" />
        </>
      );
      break;
    case "outreach":
      artwork = (
        <>
          <path d="M4 14V9a2 2 0 0 1 2-2h3l8-4v17l-8-4H6a2 2 0 0 1-2-2Z" />
          <path d="m9 16 1.5 5h3L12 17M20 9l2-1m-2 7 2 1" />
        </>
      );
      break;
    case "fellowship":
      artwork = (
        <>
          <circle cx="12" cy="8" r="3" />
          <path d="M6.5 20v-1.5a5.5 5.5 0 0 1 11 0V20h-11Z" />
          <path d="M5 10a2.5 2.5 0 1 1 1.5-4.5M19 10a2.5 2.5 0 1 0-1.5-4.5M3 19v-1a4 4 0 0 1 2.8-3.8M21 19v-1a4 4 0 0 0-2.8-3.8" />
        </>
      );
      break;
    case "campus":
      artwork = (
        <>
          <path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5" />
          <path d="M12 4V2m-1 1h2M8 10h.01M12 10h.01M16 10h.01" />
        </>
      );
      break;
    case "publication":
      artwork = (
        <>
          <path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
          <path d="M14 3v5h5M8 12h8M8 16h8" />
        </>
      );
      break;
    case "service":
      artwork = (
        <>
          <path d="M12 21V11" />
          <path d="M12 15c-4.5 0-7-2.5-7-6 4.5 0 7 2.5 7 6Zm0-3c0-3.5 2.5-6 7-6 0 3.5-2.5 6-7 6Z" />
        </>
      );
      break;
  }

  return (
    <svg
      className="phase2-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {artwork}
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div className="phase2-heading">
      <p className="phase2-eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="phase2-heading-description">{description}</p>}
    </div>
  );
}

function ValueCard({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: IconName;
  index: number;
}) {
  return (
    <article className="phase2-value-card phase2-glass reveal">
      <div className="phase2-card-topline">
        <span className="phase2-icon-wrap"><FellowshipIcon name={icon} /></span>
        <span className="phase2-card-index">0{index + 1}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

function ActivityCard({
  day,
  title,
  time,
  icon,
}: {
  day: string;
  title: string;
  time: string;
  icon: IconName;
}) {
  return (
    <article className="phase2-activity-card phase2-glass reveal">
      <div className="phase2-activity-card-head">
        <span className="phase2-icon-wrap"><FellowshipIcon name={icon} /></span>
        <span className="phase2-activity-day">{day}</span>
      </div>
      <h3>{title}</h3>
      <div className="phase2-activity-time">
        <span className="phase2-time-dot" aria-hidden="true" />
        <time>{time}</time>
      </div>
    </article>
  );
}

function LocationCard({ location }: { location: FellowshipLocation }) {
  return (
    <article id={`location-${location.id}`} className="phase2-location-card phase2-glass reveal">
      <div className="phase2-location-icon"><FellowshipIcon name="campus" /></div>
      <p className="phase2-location-kicker">DLCF Keffi Region</p>
      <h3>{location.name}</h3>
      <p className="phase2-location-venue">
        <span className="phase2-location-detail-label">Address &amp; landmark</span>
        {location.venue}
      </p>
      <p className="phase2-location-description">{location.description}</p>
      <p className="phase2-location-coordinator">
        <span className="phase2-location-detail-label">Associate Coordinator</span>
        <span>{location.associateCoordinator}</span>
      </p>
      <div className="phase2-location-actions">
        {location.directionsUrl && (
          <a
            className="phase2-text-link"
            href={location.directionsUrl}
            target="_blank"
            rel="noreferrer"
          >
            Get directions <span aria-hidden="true">↗</span>
          </a>
        )}
        <a
          className="phase2-text-link"
          href={fellowshipWhatsAppUrl}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp fellowship <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

function LeadershipCard({
  leader,
  isRegionalCoordinator = false,
}: {
  leader: FellowshipLeader;
  isRegionalCoordinator?: boolean;
}) {
  return (
    <article
      className={`phase2-leadership-card phase2-glass reveal${isRegionalCoordinator ? " phase2-leadership-card-feature" : ""}`}
    >
      <div className="phase2-leadership-avatar" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="23" r="10" />
          <path d="M13 55c1.8-11.2 8.6-17 19-17s17.2 5.8 19 17" />
        </svg>
      </div>
      <div className="phase2-leadership-copy">
        <p className="phase2-leadership-role">
          {isRegionalCoordinator ? "Regional Coordinator" : "Associate Coordinator"}
        </p>
        <h3>{leader.name}</h3>
        {leader.location && <p className="phase2-leadership-location">{leader.location}</p>}
      </div>
      <span className="phase2-leadership-placeholder">Portrait placeholder</span>
    </article>
  );
}

function ProgrammeCard({ programme }: { programme: FellowshipProgramme }) {
  return (
    <article className="phase2-programme-card phase2-glass reveal">
      <span className="phase2-icon-wrap"><FellowshipIcon name={programme.icon} /></span>
      <h3>{programme.title}</h3>
      <p>{programme.description}</p>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="glass-navbar">
          <a href="#" className="brand" aria-label="DLCF Keffi Region home">
            <span className="brand-mark" aria-hidden="true">
              <span>D</span>
            </span>
            <span className="brand-copy">
              <span className="brand-name">DLCF KEFFI</span>
              <span className="brand-region">REGIONAL FELLOWSHIP</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            <a className="nav-home" href="#">
              Home
            </a>
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a className="nav-cta glass-button" href="https://wa.me/2349132779876" target="_blank" rel="noreferrer">
            Connect With Us <span aria-hidden="true">↗</span>
          </a>

          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <span />
              <span />
            </summary>
            <nav className="mobile-nav glass-panel" aria-label="Mobile navigation">
              <a href="#">Home</a>
              {navigation.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
              <a className="mobile-nav-cta" href="https://wa.me/2349132779876" target="_blank" rel="noreferrer">
                Connect With Us <span aria-hidden="true">↗</span>
              </a>
            </nav>
          </details>
        </div>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />
          <div className="hero-grid">
            <div className="hero-copy reveal">
              <p className="eyebrow hero-eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Deeper Life Campus Fellowship
              </p>
              <h1 id="hero-title">
                Raising
                <span className="hero-title-accent">Saintly</span>
                <span className="hero-title-last">Intellectuals</span>
              </h1>
              <p className="hero-description">
                Welcome to DLCF Keffi Region, a community committed to spiritual
                growth, academic excellence, godly leadership and purposeful
                Christian living.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#locations">
                  Find a Fellowship <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="button button-outline"
                  href="https://wa.me/2349132779876"
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect With Us
                </a>
              </div>
              <div className="hero-signoff">
                <span className="signoff-rule" aria-hidden="true" />
                <span>Faith in the heart. Excellence in every calling.</span>
              </div>
            </div>

            <div className="hero-art reveal" aria-label="DLCF Keffi Region fellowship identity">
              <div className="hero-orbit orbit-outer" aria-hidden="true" />
              <div className="hero-orbit orbit-inner" aria-hidden="true" />
              <div className="hero-seal glass-panel">
                <span className="seal-overline">DLCF · KEFFI REGION</span>
                <span className="seal-monogram" aria-hidden="true">D</span>
                <span className="seal-divider" aria-hidden="true" />
                <span className="seal-motto">Raising Saintly<br />Intellectuals</span>
                <span className="seal-caption">A fellowship of purpose and spiritual growth</span>
              </div>
              <span className="art-spark art-spark-one" aria-hidden="true">✦</span>
              <span className="art-spark art-spark-two" aria-hidden="true">✧</span>
              <div className="hero-art-note glass-panel">
                <span className="note-dot" aria-hidden="true" />
                <span>Growing in Christ. Excelling in Academics.</span>
              </div>
            </div>
          </div>
          <a className="hero-scroll" href="#about">
            <span className="scroll-mark" aria-hidden="true" />
            Discover our fellowship
          </a>
        </section>

        <section id="about" className="phase2-about phase2-section" aria-labelledby="about-title">
          <div className="phase2-about-intro reveal">
            <p className="phase2-eyebrow">About the fellowship</p>
            <h2 id="about-title">A Fellowship Built on Faith, Growth and Purpose</h2>
            <p className="phase2-about-description">
              Deeper Life Campus Fellowship, Keffi Region, is a community committed
              to raising saintly intellectuals through spiritual growth, academic
              excellence, godly leadership and purposeful Christian living.
            </p>
          </div>
          <div className="phase2-about-grid">
            <article className="phase2-about-card phase2-glass reveal">
              <span className="phase2-topic-number">01</span>
              <h3>Who We Are</h3>
              <p>
                A community of Deeper Life Campus Fellowship in Keffi Region,
                committed to faith, growth and purposeful Christian living.
              </p>
            </article>
            <article className="phase2-about-card phase2-glass reveal">
              <span className="phase2-topic-number">02</span>
              <h3>Our Vision</h3>
              <p>
                To raise saintly intellectuals who grow spiritually and pursue
                academic excellence.
              </p>
            </article>
            <article className="phase2-about-card phase2-about-card-feature phase2-glass reveal">
              <span className="phase2-topic-number">03</span>
              <h3>Our Mission</h3>
              <p>
                Winning, building and commissioning students, staff and fresh
                graduates for Christ.
              </p>
            </article>
            <article className="phase2-about-card phase2-glass reveal">
              <span className="phase2-topic-number">04</span>
              <h3>Our Purpose</h3>
              <p>
                Encouraging godly leadership and purposeful Christian living in
                the campus community.
              </p>
            </article>
          </div>
        </section>

        <section id="values" className="phase2-values phase2-section" aria-labelledby="values-title">
          <div className="phase2-section-head-row">
            <SectionHeading
              id="values-title"
              eyebrow="What shapes us"
              title="Our Core Values"
              description="Principles that guide how we grow, learn and serve together."
            />
            <span className="phase2-section-aside" aria-hidden="true">Faith · Character · Service</span>
          </div>
          <div className="phase2-values-grid">
            {values.map((value, index) => (
              <ValueCard key={value.title} {...value} index={index} />
            ))}
          </div>
        </section>

        <section id="motto" className="phase2-motto" aria-labelledby="motto-title">
          <div className="phase2-motto-glow" aria-hidden="true" />
          <div className="phase2-motto-frame phase2-glass reveal">
            <p className="phase2-eyebrow">Our fellowship motto</p>
            <h2 id="motto-title">
              Raising <span>Saintly</span> Intellectuals
            </h2>
            <p>Growing in Christ. Excelling in Academics.</p>
            <span className="phase2-motto-star" aria-hidden="true">✦</span>
          </div>
        </section>

        <section id="weekly" className="phase2-weekly phase2-section" aria-labelledby="weekly-title">
          <SectionHeading
            id="weekly-title"
            eyebrow="Gather with us"
            title="Our Weekly Fellowship Activities"
            description="Growing in Christ. Excelling in Academics."
          />
          <div className="phase2-weekly-grid">
            {weeklyActivities.map((activity) => (
              <ActivityCard key={activity.day} {...activity} />
            ))}
          </div>
        </section>

        <section id="locations" className="phase2-locations phase2-section" aria-labelledby="locations-title">
          <SectionHeading
            id="locations-title"
            eyebrow="Find your fellowship"
            title="Our Fellowship Locations"
            description="Five welcoming fellowship communities across the Keffi Region. Find your venue and meet its coordinator."
          />
          <div className="phase2-locations-grid">
            {locations.map((location) => (
              <LocationCard key={location.id} location={location} />
            ))}
          </div>
        </section>

        <section id="leadership" className="phase2-leadership phase2-section" aria-labelledby="leadership-title">
          <SectionHeading
            id="leadership-title"
            eyebrow="Serving the region"
            title="Our Regional Leadership"
            description="Meet the coordinators serving and supporting our fellowship communities."
          />
          <div className="phase2-leadership-regional">
            <LeadershipCard leader={regionalCoordinator} isRegionalCoordinator />
          </div>
          <div className="phase2-leadership-grid">
            {associateCoordinators.map((leader) => (
              <LeadershipCard key={leader.id} leader={leader} />
            ))}
          </div>
        </section>

        <PhotoGallery />

        <section id="programmes" className="phase2-programmes phase2-section" aria-labelledby="programmes-title">
          <SectionHeading
            id="programmes-title"
            eyebrow="Life in fellowship"
            title="Programmes and Activities"
            description="Ways to study, worship, connect and share faith together."
          />
          <div className="phase2-programmes-grid">
            {programmes.map((programme) => (
              <ProgrammeCard key={programme.title} programme={programme} />
            ))}
          </div>
        </section>

        <section id="contact" className="phase2-contact phase2-section" aria-labelledby="contact-title">
          <div className="phase2-contact-glow" aria-hidden="true" />
          <div className="phase2-contact-layout">
            <div className="phase2-contact-copy reveal">
              <p className="phase2-eyebrow">Connect with us</p>
              <h2 id="contact-title">There&apos;s a place for you here.</h2>
              <p>
                Whether you are a student, a visitor or someone seeking
                fellowship, we would be glad to connect with you.
              </p>
              <a
                className="phase2-contact-cta"
                href="https://wa.me/2349132779876"
                target="_blank"
                rel="noreferrer"
              >
                Enquire about fellowship <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="phase2-contact-details">
              <a
                className="phase2-contact-card phase2-glass reveal"
                href="https://wa.me/2349132779876"
                target="_blank"
                rel="noreferrer"
              >
                <span className="phase2-contact-icon"><FellowshipIcon name="fellowship" /></span>
                <span>
                  <span className="phase2-contact-label">Fellowship enquiries</span>
                  <strong>+234 913 277 9876</strong>
                </span>
                <span className="phase2-contact-arrow" aria-hidden="true">↗</span>
              </a>
              <a
                className="phase2-contact-card phase2-glass reveal"
                href="https://www.facebook.com/profile.php?id=61572005999057"
                target="_blank"
                rel="noreferrer"
              >
                <span className="phase2-contact-icon phase2-facebook-icon" aria-hidden="true">f</span>
                <span>
                  <span className="phase2-contact-label">Follow the fellowship</span>
                  <strong>Connect with us on Facebook</strong>
                </span>
                <span className="phase2-contact-arrow" aria-hidden="true">↗</span>
              </a>
              <a className="phase2-contact-card phase2-glass reveal" href="#locations">
                <span className="phase2-contact-icon"><FellowshipIcon name="campus" /></span>
                <span>
                  <span className="phase2-contact-label">Meet us in Keffi</span>
                  <strong>Explore our five locations</strong>
                </span>
                <span className="phase2-contact-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="phase2-footer">
        <div className="phase2-footer-main">
          <div className="phase2-footer-brand-block">
            <a href="#" className="brand footer-brand" aria-label="DLCF Keffi Region home">
              <span className="brand-mark footer-mark" aria-hidden="true"><span>D</span></span>
              <span className="brand-copy">
                <span className="brand-name">DLCF KEFFI REGION</span>
                <span className="brand-region">REGIONAL FELLOWSHIP</span>
              </span>
            </a>
            <p className="phase2-footer-motto">Raising Saintly Intellectuals</p>
            <p className="phase2-footer-description">Growing in Christ. Excelling in Academics.</p>
          </div>
          <div className="phase2-footer-column">
            <h2>Explore</h2>
            <a href="#about">About Us</a>
            <a href="#values">Core Values</a>
            <a href="#weekly">Weekly Activities</a>
            <a href="#leadership">Regional Leadership</a>
            <a href="#gallery">Photo &amp; Media Gallery</a>
            <a href="#programmes">Programmes</a>
            <a href="#contact">Connect With Us</a>
          </div>
          <div className="phase2-footer-column">
            <h2>Fellowship Locations</h2>
            {locations.map((location) => (
              <a key={location.id} href={`#location-${location.id}`}>{location.name}</a>
            ))}
          </div>
          <div className="phase2-footer-column phase2-footer-contact">
            <h2>Get in touch</h2>
            <a href="https://wa.me/2349132779876" target="_blank" rel="noreferrer">
              WhatsApp · +234 913 277 9876
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61572005999057"
              target="_blank"
              rel="noreferrer"
            >
              Follow us on Facebook
            </a>
          </div>
        </div>
        <div className="phase2-footer-bottom">
          <span>© 2026 DLCF Keffi Region. All Rights Reserved.</span>
          <a href="#hero-title">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
