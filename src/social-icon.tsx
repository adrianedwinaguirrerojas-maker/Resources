"use client";

import type { ComponentType, SVGProps } from "react";
import SocialFacebook from "./social-icons/redes-sociales/social-facebook";
import SocialInstagram from "./social-icons/redes-sociales/social-instagram";
import SocialX from "./social-icons/redes-sociales/social-x";
import SocialTwitter from "./social-icons/redes-sociales/social-twitter";
import SocialThreads from "./social-icons/redes-sociales/social-threads";
import SocialBluesky from "./social-icons/redes-sociales/social-bluesky";
import SocialMastodon from "./social-icons/redes-sociales/social-mastodon";
import SocialLinkedIn from "./social-icons/redes-sociales/social-linkedin";
import SocialPinterest from "./social-icons/redes-sociales/social-pinterest";
import SocialReddit from "./social-icons/redes-sociales/social-reddit";
import SocialTumblr from "./social-icons/redes-sociales/social-tumblr";
import SocialSnapchat from "./social-icons/redes-sociales/social-snapchat";
import SocialTikTok from "./social-icons/redes-sociales/social-tiktok";
import SocialVK from "./social-icons/redes-sociales/social-vk";
import SocialQuora from "./social-icons/redes-sociales/social-quora";
import SocialLemmy from "./social-icons/redes-sociales/social-lemmy";
import SocialGooglePlus from "./social-icons/redes-sociales/social-googleplus";
import SocialMeWe from "./social-icons/redes-sociales/social-mewe";
import SocialMinds from "./social-icons/redes-sociales/social-minds";
import SocialNextdoor from "./social-icons/redes-sociales/social-nextdoor";
import SocialClubhouse from "./social-icons/redes-sociales/social-clubhouse";
import SocialWhatsApp from "./social-icons/mensajeria/social-whatsapp";
import SocialTelegram from "./social-icons/mensajeria/social-telegram";
import SocialMessenger from "./social-icons/mensajeria/social-messenger";
import SocialSignal from "./social-icons/mensajeria/social-signal";
import SocialLine from "./social-icons/mensajeria/social-line";
import SocialWeChat from "./social-icons/mensajeria/social-wechat";
import SocialViber from "./social-icons/mensajeria/social-viber";
import SocialDiscord from "./social-icons/mensajeria/social-discord";
import SocialSlack from "./social-icons/mensajeria/social-slack";
import SocialKakaoTalk from "./social-icons/mensajeria/social-kakaotalk";
import SocialElement from "./social-icons/mensajeria/social-element";
import SocialZalo from "./social-icons/mensajeria/social-zalo";
import SocialYouTube from "./social-icons/video/social-youtube";
import SocialTwitch from "./social-icons/video/social-twitch";
import SocialVimeo from "./social-icons/video/social-vimeo";
import SocialKick from "./social-icons/video/social-kick";
import SocialDailymotion from "./social-icons/video/social-dailymotion";
import SocialRumble from "./social-icons/video/social-rumble";
import SocialOdysee from "./social-icons/video/social-odysee";
import SocialSpotify from "./social-icons/musica/social-spotify";
import SocialSoundCloud from "./social-icons/musica/social-soundcloud";
import SocialDeezer from "./social-icons/musica/social-deezer";
import SocialBandcamp from "./social-icons/musica/social-bandcamp";
import SocialTidal from "./social-icons/musica/social-tidal";
import SocialGitHub from "./social-icons/desarrollo/social-github";
import SocialGitLab from "./social-icons/desarrollo/social-gitlab";
import SocialStackOverflow from "./social-icons/desarrollo/social-stack-overflow";
import SocialDevTo from "./social-icons/desarrollo/social-devdotto";
import SocialHashnode from "./social-icons/desarrollo/social-hashnode";
import SocialMedium from "./social-icons/desarrollo/social-medium";
import SocialSubstack from "./social-icons/desarrollo/social-substack";
import SocialBitbucket from "./social-icons/desarrollo/social-bitbucket";
import SocialBehance from "./social-icons/diseno/social-behance";
import SocialDribbble from "./social-icons/diseno/social-dribbble";
import SocialFigma from "./social-icons/diseno/social-figma";
import SocialFlickr from "./social-icons/diseno/social-flickr";
import SocialFiveHundredPx from "./social-icons/diseno/social-500px";
import SocialUnsplash from "./social-icons/diseno/social-unsplash";
import SocialArtStation from "./social-icons/diseno/social-artstation";
import SocialDeviantArt from "./social-icons/diseno/social-deviantart";
import SocialPatreon from "./social-icons/comunidad/social-patreon";
import SocialKoFi from "./social-icons/comunidad/social-ko-fi";
import SocialYelp from "./social-icons/comunidad/social-yelp";
import SocialTripadvisor from "./social-icons/comunidad/social-tripadvisor";
import SocialFoursquare from "./social-icons/comunidad/social-foursquare";
import SocialGoodreads from "./social-icons/comunidad/social-goodreads";
import SocialLetterboxd from "./social-icons/comunidad/social-letterboxd";
import SocialStrava from "./social-icons/comunidad/social-strava";
import SocialUntappd from "./social-icons/comunidad/social-untappd";
import SocialSteam from "./social-icons/comunidad/social-steam";
import SocialPlayStation from "./social-icons/comunidad/social-playstation";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const icons: Record<string, IconComponent> = {
  "facebook": SocialFacebook,
  "instagram": SocialInstagram,
  "x": SocialX,
  "twitter": SocialTwitter,
  "threads": SocialThreads,
  "bluesky": SocialBluesky,
  "mastodon": SocialMastodon,
  "linkedin": SocialLinkedIn,
  "pinterest": SocialPinterest,
  "reddit": SocialReddit,
  "tumblr": SocialTumblr,
  "snapchat": SocialSnapchat,
  "tiktok": SocialTikTok,
  "vk": SocialVK,
  "quora": SocialQuora,
  "lemmy": SocialLemmy,
  "googleplus": SocialGooglePlus,
  "mewe": SocialMeWe,
  "minds": SocialMinds,
  "nextdoor": SocialNextdoor,
  "clubhouse": SocialClubhouse,
  "whatsapp": SocialWhatsApp,
  "telegram": SocialTelegram,
  "messenger": SocialMessenger,
  "signal": SocialSignal,
  "line": SocialLine,
  "wechat": SocialWeChat,
  "viber": SocialViber,
  "discord": SocialDiscord,
  "slack": SocialSlack,
  "kakaotalk": SocialKakaoTalk,
  "element": SocialElement,
  "zalo": SocialZalo,
  "youtube": SocialYouTube,
  "twitch": SocialTwitch,
  "vimeo": SocialVimeo,
  "kick": SocialKick,
  "dailymotion": SocialDailymotion,
  "rumble": SocialRumble,
  "odysee": SocialOdysee,
  "spotify": SocialSpotify,
  "soundcloud": SocialSoundCloud,
  "deezer": SocialDeezer,
  "bandcamp": SocialBandcamp,
  "tidal": SocialTidal,
  "github": SocialGitHub,
  "gitlab": SocialGitLab,
  "stack-overflow": SocialStackOverflow,
  "devdotto": SocialDevTo,
  "hashnode": SocialHashnode,
  "medium": SocialMedium,
  "substack": SocialSubstack,
  "bitbucket": SocialBitbucket,
  "behance": SocialBehance,
  "dribbble": SocialDribbble,
  "figma": SocialFigma,
  "flickr": SocialFlickr,
  "500px": SocialFiveHundredPx,
  "unsplash": SocialUnsplash,
  "artstation": SocialArtStation,
  "deviantart": SocialDeviantArt,
  "patreon": SocialPatreon,
  "ko-fi": SocialKoFi,
  "yelp": SocialYelp,
  "tripadvisor": SocialTripadvisor,
  "foursquare": SocialFoursquare,
  "goodreads": SocialGoodreads,
  "letterboxd": SocialLetterboxd,
  "strava": SocialStrava,
  "untappd": SocialUntappd,
  "steam": SocialSteam,
  "playstation": SocialPlayStation,
};

const aliases: Record<string, string> = {
  "twitter-x": "x", xcom: "x", fb: "facebook", ig: "instagram", insta: "instagram", yt: "youtube",
  wa: "whatsapp", tg: "telegram", gh: "github", stackoverflow: "stack-overflow", devto: "devdotto",
  "dev-to": "devdotto", kofi: "ko-fi", gplus: "googleplus", "google-plus": "googleplus",
  vkontakte: "vk", fiveHundredPx: "500px", "five-hundred-px": "500px", "ps": "playstation",
};

/** Devuelve el nombre normalizado ("instagram", "x", ...) o null si no existe. */
export function getSocialIconType(name: string): string | null {
  const key = name.toLowerCase().trim();
  const clean = aliases[key] ?? key;
  return icons[clean] ? clean : null;
}

interface SocialIconProps extends SVGProps<SVGSVGElement> {
  /** Nombre de la red social, por ejemplo "instagram" o "github". */
  name: string;
}

export default function SocialIcon({ name, ...props }: SocialIconProps) {
  const key = getSocialIconType(name);
  if (!key) return null;
  const Icon = icons[key];
  return <Icon {...props} />;
}
