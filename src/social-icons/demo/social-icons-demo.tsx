"use client";

import { SocialIcon } from "../index";

const groups: { title: string; names: string[] }[] = [
  { title: "Redes sociales", names: ["facebook", "instagram", "x", "twitter", "threads", "bluesky", "mastodon", "linkedin", "pinterest", "reddit", "tumblr", "snapchat", "tiktok", "vk", "quora", "lemmy", "googleplus", "mewe", "minds", "nextdoor", "clubhouse"] },
  { title: "Mensajería", names: ["whatsapp", "telegram", "messenger", "signal", "line", "wechat", "viber", "discord", "slack", "kakaotalk", "element", "zalo"] },
  { title: "Video", names: ["youtube", "twitch", "vimeo", "kick", "dailymotion", "rumble", "odysee"] },
  { title: "Música", names: ["spotify", "soundcloud", "deezer", "bandcamp", "tidal"] },
  { title: "Desarrollo", names: ["github", "gitlab", "stack-overflow", "devdotto", "hashnode", "medium", "substack", "bitbucket"] },
  { title: "Diseño", names: ["behance", "dribbble", "figma", "flickr", "500px", "unsplash", "artstation", "deviantart"] },
  { title: "Comunidad", names: ["patreon", "ko-fi", "yelp", "tripadvisor", "foursquare", "goodreads", "letterboxd", "strava", "untappd", "steam", "playstation"] },
];

export default function SocialIconsDemo() {
  return (
    <div className="flex flex-col gap-8 p-6">
      {groups.map((group) => (
        <section key={group.title}>
          <h2 className="mb-3 text-lg font-semibold">{group.title}</h2>
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-6 md:grid-cols-8">
            {group.names.map((name) => (
              <div key={name} className="flex flex-col items-center gap-1">
                <SocialIcon name={name} className="size-12" />
                <span className="text-xs text-gray-500">{name}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
