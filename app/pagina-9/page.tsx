"use client";

import { useState, type ComponentType, type SVGProps } from "react";
import "./socialicons.css";
import Sidebar from "../components/Sidebar";
import "@resourcess/resources/dist/index.css";
import {
  SocialFacebook,
  SocialInstagram,
  SocialX,
  SocialTwitter,
  SocialThreads,
  SocialBluesky,
  SocialMastodon,
  SocialLinkedIn,
  SocialPinterest,
  SocialReddit,
  SocialTumblr,
  SocialSnapchat,
  SocialTikTok,
  SocialVK,
  SocialQuora,
  SocialLemmy,
  SocialGooglePlus,
  SocialMeWe,
  SocialMinds,
  SocialNextdoor,
  SocialClubhouse,
  SocialWhatsApp,
  SocialTelegram,
  SocialMessenger,
  SocialSignal,
  SocialLine,
  SocialWeChat,
  SocialViber,
  SocialDiscord,
  SocialSlack,
  SocialKakaoTalk,
  SocialElement,
  SocialZalo,
  SocialYouTube,
  SocialTwitch,
  SocialVimeo,
  SocialKick,
  SocialDailymotion,
  SocialRumble,
  SocialOdysee,
  SocialSpotify,
  SocialSoundCloud,
  SocialDeezer,
  SocialBandcamp,
  SocialTidal,
  SocialGitHub,
  SocialGitLab,
  SocialStackOverflow,
  SocialDevTo,
  SocialHashnode,
  SocialMedium,
  SocialSubstack,
  SocialBitbucket,
  SocialBehance,
  SocialDribbble,
  SocialFigma,
  SocialFlickr,
  SocialFiveHundredPx,
  SocialUnsplash,
  SocialArtStation,
  SocialDeviantArt,
  SocialPatreon,
  SocialKoFi,
  SocialYelp,
  SocialTripadvisor,
  SocialFoursquare,
  SocialGoodreads,
  SocialLetterboxd,
  SocialStrava,
  SocialUntappd,
  SocialSteam,
  SocialPlayStation,
  SocialIconDocumentation,
} from "@resourcess/resources";

type Category =
  | "Redes sociales"
  | "Mensajería"
  | "Video"
  | "Música"
  | "Desarrollo"
  | "Diseño"
  | "Comunidad";

interface SocialType {
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  iconName: string;
}

const socialTypes: Record<Category, SocialType[]> = {
  "Redes sociales": [
    { name: "Facebook", icon: SocialFacebook, iconName: "SocialFacebook" },
    { name: "Instagram", icon: SocialInstagram, iconName: "SocialInstagram" },
    { name: "X", icon: SocialX, iconName: "SocialX" },
    { name: "Twitter", icon: SocialTwitter, iconName: "SocialTwitter" },
    { name: "Threads", icon: SocialThreads, iconName: "SocialThreads" },
    { name: "Bluesky", icon: SocialBluesky, iconName: "SocialBluesky" },
    { name: "Mastodon", icon: SocialMastodon, iconName: "SocialMastodon" },
    { name: "LinkedIn", icon: SocialLinkedIn, iconName: "SocialLinkedIn" },
    { name: "Pinterest", icon: SocialPinterest, iconName: "SocialPinterest" },
    { name: "Reddit", icon: SocialReddit, iconName: "SocialReddit" },
    { name: "Tumblr", icon: SocialTumblr, iconName: "SocialTumblr" },
    { name: "Snapchat", icon: SocialSnapchat, iconName: "SocialSnapchat" },
    { name: "TikTok", icon: SocialTikTok, iconName: "SocialTikTok" },
    { name: "VK", icon: SocialVK, iconName: "SocialVK" },
    { name: "Quora", icon: SocialQuora, iconName: "SocialQuora" },
    { name: "Lemmy", icon: SocialLemmy, iconName: "SocialLemmy" },
    { name: "GooglePlus", icon: SocialGooglePlus, iconName: "SocialGooglePlus" },
    { name: "MeWe", icon: SocialMeWe, iconName: "SocialMeWe" },
    { name: "Minds", icon: SocialMinds, iconName: "SocialMinds" },
    { name: "Nextdoor", icon: SocialNextdoor, iconName: "SocialNextdoor" },
    { name: "Clubhouse", icon: SocialClubhouse, iconName: "SocialClubhouse" },
  ],
  "Mensajería": [
    { name: "WhatsApp", icon: SocialWhatsApp, iconName: "SocialWhatsApp" },
    { name: "Telegram", icon: SocialTelegram, iconName: "SocialTelegram" },
    { name: "Messenger", icon: SocialMessenger, iconName: "SocialMessenger" },
    { name: "Signal", icon: SocialSignal, iconName: "SocialSignal" },
    { name: "Line", icon: SocialLine, iconName: "SocialLine" },
    { name: "WeChat", icon: SocialWeChat, iconName: "SocialWeChat" },
    { name: "Viber", icon: SocialViber, iconName: "SocialViber" },
    { name: "Discord", icon: SocialDiscord, iconName: "SocialDiscord" },
    { name: "Slack", icon: SocialSlack, iconName: "SocialSlack" },
    { name: "KakaoTalk", icon: SocialKakaoTalk, iconName: "SocialKakaoTalk" },
    { name: "Element", icon: SocialElement, iconName: "SocialElement" },
    { name: "Zalo", icon: SocialZalo, iconName: "SocialZalo" },
  ],
  "Video": [
    { name: "YouTube", icon: SocialYouTube, iconName: "SocialYouTube" },
    { name: "Twitch", icon: SocialTwitch, iconName: "SocialTwitch" },
    { name: "Vimeo", icon: SocialVimeo, iconName: "SocialVimeo" },
    { name: "Kick", icon: SocialKick, iconName: "SocialKick" },
    { name: "Dailymotion", icon: SocialDailymotion, iconName: "SocialDailymotion" },
    { name: "Rumble", icon: SocialRumble, iconName: "SocialRumble" },
    { name: "Odysee", icon: SocialOdysee, iconName: "SocialOdysee" },
  ],
  "Música": [
    { name: "Spotify", icon: SocialSpotify, iconName: "SocialSpotify" },
    { name: "SoundCloud", icon: SocialSoundCloud, iconName: "SocialSoundCloud" },
    { name: "Deezer", icon: SocialDeezer, iconName: "SocialDeezer" },
    { name: "Bandcamp", icon: SocialBandcamp, iconName: "SocialBandcamp" },
    { name: "Tidal", icon: SocialTidal, iconName: "SocialTidal" },
  ],
  "Desarrollo": [
    { name: "GitHub", icon: SocialGitHub, iconName: "SocialGitHub" },
    { name: "GitLab", icon: SocialGitLab, iconName: "SocialGitLab" },
    { name: "StackOverflow", icon: SocialStackOverflow, iconName: "SocialStackOverflow" },
    { name: "DevTo", icon: SocialDevTo, iconName: "SocialDevTo" },
    { name: "Hashnode", icon: SocialHashnode, iconName: "SocialHashnode" },
    { name: "Medium", icon: SocialMedium, iconName: "SocialMedium" },
    { name: "Substack", icon: SocialSubstack, iconName: "SocialSubstack" },
    { name: "Bitbucket", icon: SocialBitbucket, iconName: "SocialBitbucket" },
  ],
  "Diseño": [
    { name: "Behance", icon: SocialBehance, iconName: "SocialBehance" },
    { name: "Dribbble", icon: SocialDribbble, iconName: "SocialDribbble" },
    { name: "Figma", icon: SocialFigma, iconName: "SocialFigma" },
    { name: "Flickr", icon: SocialFlickr, iconName: "SocialFlickr" },
    { name: "FiveHundredPx", icon: SocialFiveHundredPx, iconName: "SocialFiveHundredPx" },
    { name: "Unsplash", icon: SocialUnsplash, iconName: "SocialUnsplash" },
    { name: "ArtStation", icon: SocialArtStation, iconName: "SocialArtStation" },
    { name: "DeviantArt", icon: SocialDeviantArt, iconName: "SocialDeviantArt" },
  ],
  "Comunidad": [
    { name: "Patreon", icon: SocialPatreon, iconName: "SocialPatreon" },
    { name: "KoFi", icon: SocialKoFi, iconName: "SocialKoFi" },
    { name: "Yelp", icon: SocialYelp, iconName: "SocialYelp" },
    { name: "Tripadvisor", icon: SocialTripadvisor, iconName: "SocialTripadvisor" },
    { name: "Foursquare", icon: SocialFoursquare, iconName: "SocialFoursquare" },
    { name: "Goodreads", icon: SocialGoodreads, iconName: "SocialGoodreads" },
    { name: "Letterboxd", icon: SocialLetterboxd, iconName: "SocialLetterboxd" },
    { name: "Strava", icon: SocialStrava, iconName: "SocialStrava" },
    { name: "Untappd", icon: SocialUntappd, iconName: "SocialUntappd" },
    { name: "Steam", icon: SocialSteam, iconName: "SocialSteam" },
    { name: "PlayStation", icon: SocialPlayStation, iconName: "SocialPlayStation" },
  ],
};

export default function SocialIconsPage() {
  const [category, setCategory] = useState<Category>("Redes sociales");
  const [selected, setSelected] = useState<SocialType | null>(null);
  const [search, setSearch] = useState("");

  const itemsOfCategory = socialTypes[category].filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  /* DETALLE DE UN ÍCONO */
  if (selected) {
    return (
      <div className="layout socialicons-page">
        <Sidebar />

        <main className="content">
          <button
            className="socialicons-back"
            onClick={() => setSelected(null)}
          >
            ← Volver a los íconos
          </button>

          <h1>{selected.name}</h1>

          <SocialIconDocumentation
            icon={selected.icon}
            iconName={selected.iconName}
          />
        </main>
      </div>
    );
  }

  /* LISTA DE ÍCONOS */
  return (
    <div className="layout socialicons-page">
      <Sidebar />

      
<main className="content">
  <header className="socialicons-hero">
    <div className="socialicons-hero-top">
      <span className="socialicons-eyebrow">
        <span className="socialicons-eyebrow-dot" />
        COMPONENT LIBRARY
      </span>

      <span className="socialicons-count">
        {Object.values(socialTypes).reduce(
          (total, items) => total + items.length,
          0,
        )}{" "}
        ICONS AVAILABLE
      </span>
    </div>

    <h1>
      Social <span>Icons.</span>
    </h1>

    <p className="socialicons-hero-description">
      Find the perfect social icon for your next project.
      Explore platforms, discover categories, and learn
      how to integrate each component into your interface.
    </p>

    <div className="socialicons-hero-bottom">
      <span className="socialicons-hero-note">
        Designed for modern interfaces.
      </span>

      <span className="socialicons-hero-index">
        LIBRARY / 001
      </span>
    </div>
  </header>

  <section className="socialicons-library">
    <div className="socialicons-section-heading">
      <div>
        <span className="socialicons-section-label">
          EXPLORE COLLECTION
        </span>
        <h2>Browse icons</h2>
        <p>
          Select a category or search for a platform to
          explore its icon component.
        </p>
      </div>

      <span className="socialicons-results">
        {itemsOfCategory.length.toString().padStart(2, "0")}{" "}
        RESULTS
      </span>
    </div>

    <div className="socialicons-toolbar">
      <div className="socialicons-categories">
        {(Object.keys(socialTypes) as Category[]).map((item) => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => {
              setCategory(item);
              setSelected(null);
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="socialicons-search">
        <span className="socialicons-search-icon" aria-hidden="true">
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 4 4" />
          </svg>
        </span>

        <input
          type="text"
          placeholder="Search social icons..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search social icons"
        />

        <span className="socialicons-search-shortcut">⌕</span>
      </div>
    </div>

    <div className="socialicons-grid">
      {itemsOfCategory.length === 0 ? (
        <div className="socialicons-empty">
          <span className="socialicons-empty-mark">∅</span>
          <h3>No icons found</h3>
          <p>
            Try another search term or explore a different category.
          </p>
        </div>
      ) : (
        itemsOfCategory.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className="socialicons-card"
              onClick={() => setSelected(item)}
              style={{ animationDelay: `${Math.min(index, 12) * 25}ms` }}
            >
              <div className="socialicons-card-top">
                <span className="socialicons-card-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="socialicons-card-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>

              <div className="socialicons-card-icon">
                <Icon width={42} height={42} />
              </div>

              <div className="socialicons-card-bottom">
                <span>{item.name}</span>
                <span className="socialicons-card-type">SVG</span>
              </div>
            </button>
          );
        })
      )}
    </div>

    <footer className="socialicons-library-footer">
      <span>PART OF THE COMPONENT LIBRARY</span>
      <span>BUILT FOR DEVELOPERS · 2026</span>
    </footer>
  </section>
</main>

    </div>
  );
}
