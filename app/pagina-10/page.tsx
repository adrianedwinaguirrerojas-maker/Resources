"use client";

import { useState, type ComponentType, type SVGProps } from "react";
import "./brandicons.css";
import Sidebar from "../components/Sidebar";
import { useEffect, useRef} from "react";
import gsap from "gsap";
import "@resourcess/resources/dist/index.css";
import {
  BrandGoogle,
  BrandApple,
  BrandMicrosoft,
  BrandMeta,
  BrandIBM,
  BrandIntel,
  BrandAMD,
  BrandNvidia,
  BrandSamsung,
  BrandSony,
  BrandHuawei,
  BrandXiaomi,
  BrandAdobe,
  BrandAnthropic,
  BrandOppo,
  BrandOnePlus,
  BrandMotorola,
  BrandNokia,
  BrandLG,
  BrandPanasonic,
  BrandAndroid,
  BrandIOS,
  BrandWindows,
  BrandLinux,
  BrandUbuntu,
  BrandOracle,
  BrandCisco,
  BrandQualcomm,
  BrandArm,
  BrandZTE,
  BrandVivo,
  BrandHonor,
  BrandMacOS,
  BrandDebian,
  BrandFedora,
  BrandArchLinux,
  BrandRedHat,
  BrandLinuxMint,
  BrandDocker,
  BrandReact,
  BrandNextJs,
  BrandNodeJs,
  BrandPython,
  BrandTypeScript,
  BrandVercel,
  BrandNpm,
  BrandGithubCopilot,
  BrandCloudflare,
  BrandDigitalOcean,
  BrandHeroku,
  BrandNetlify,
  BrandFirebase,
  BrandSupabase,
  BrandMongoDB,
  BrandPostgreSQL,
  BrandMySQL,
  BrandRedis,
  BrandGitHub,
  BrandGitLab,
  BrandBitbucket,
  BrandVue,
  BrandAngular,
  BrandSvelte,
  BrandTailwindCSS,
  BrandBootstrap,
  BrandLaravel,
  BrandDjango,
  BrandFlask,
  BrandRust,
  BrandGo,
  BrandJava,
  BrandKotlin,
  BrandSwift,
  BrandPHP,
  BrandRuby,
  BrandJavaScript,
  BrandC,
  BrandCPlusPlus,
  BrandCSharp,
  BrandDart,
  BrandFlutter,
  BrandKubernetes,
  BrandTerraform,
  BrandAnsible,
  BrandJenkins,
  BrandGrafana,
  BrandPrometheus,
  BrandPostman,
  BrandYarn,
  BrandWebpack,
  BrandVite,
  BrandRedux,
  BrandExpress,
  BrandGraphQL,
  BrandSQLite,
  BrandMariaDB,
  BrandElasticsearch,
  BrandSnowflake,
  BrandAWS,
  BrandAzure,
  BrandGoogleCloud,
  BrandUnity,
  BrandUnrealEngine,
  BrandGodot,
  BrandZoom,
  BrandDropbox,
  BrandNotion,
  BrandTrello,
  BrandAsana,
  BrandAtlassian,
  BrandJira,
  BrandFigma,
  BrandMcAfee,
  BrandNordVPN,
  BrandProton,
  BrandSlack,
  BrandSkype,
  BrandWebex,
  BrandEvernote,
  BrandObsidian,
  BrandAirtable,
  BrandMonday,
  BrandClickUp,
  BrandMiro,
  BrandLoom,
  BrandCalendly,
  BrandDocuSign,
  BrandGrammarly,
  BrandOnePassword,
  BrandBitwarden,
  BrandLastPass,
  BrandNorton,
  BrandKaspersky,
  BrandAvast,
  BrandBitdefender,
  BrandMalwarebytes,
  BrandExpressVPN,
  BrandSurfshark,
  BrandProtonVPN,
  BrandSalesforce,
  BrandHubSpot,
  BrandMailchimp,
  BrandZoho,
  BrandIntuit,
  BrandQuickBooks,
  BrandXero,
  BrandGmail,
  BrandMicrosoftTeams,
  BrandMicrosoftExcel,
  BrandMicrosoftWord,
  BrandMicrosoftPowerPoint,
  BrandMicrosoftOutlook,
  BrandMicrosoftOneDrive,
  BrandFirefox,
  BrandSafari,
  BrandOpera,
  BrandBrave,
  BrandGoogleChrome,
  BrandMicrosoftEdge,
  BrandChromium,
  BrandVivaldi,
  BrandTorBrowser,
  BrandDuckDuckGo,
  BrandVisa,
  BrandMastercard,
  BrandPayPal,
  BrandStripe,
  BrandAmericanExpress,
  BrandApplePay,
  BrandGooglePay,
  BrandBitcoin,
  BrandEthereum,
  BrandBinance,
  BrandCoinbase,
  BrandRevolut,
  BrandWise,
  BrandSquare,
  BrandChase,
  BrandHSBC,
  BrandBankOfAmerica,
  BrandWellsFargo,
  BrandBBVA,
  BrandMaestro,
  BrandDiscover,
  BrandCapitalOne,
  BrandCitibank,
  BrandSantander,
  BrandBarclays,
  BrandDeutscheBank,
  BrandBNPParibas,
  BrandN26,
  BrandMonzo,
  BrandKlarna,
  BrandVenmo,
  BrandCashApp,
  BrandZelle,
  BrandAlipay,
  BrandSamsungPay,
  BrandPayoneer,
  BrandMercadoPago,
  BrandKraken,
  BrandSolana,
  BrandCardano,
  BrandDogecoin,
  BrandLitecoin,
  BrandRipple,
  BrandTether,
  BrandPolkadot,
  BrandAvalanche,
  BrandChainlink,
  BrandMetaMask,
  BrandLedger,
  BrandTrezor,
  BrandRobinhood,
  BrandCharlesSchwab,
  BrandToyota,
  BrandBMW,
  BrandFord,
  BrandHonda,
  BrandAudi,
  BrandVolkswagen,
  BrandFerrari,
  BrandPorsche,
  BrandLamborghini,
  BrandNissan,
  BrandHyundai,
  BrandKia,
  BrandChevrolet,
  BrandMazda,
  BrandSubaru,
  BrandJeep,
  BrandTesla,
  BrandMercedesBenz,
  BrandVolvo,
  BrandMini,
  BrandJaguar,
  BrandBentley,
  BrandRollsRoyce,
  BrandBugatti,
  BrandMcLaren,
  BrandAstonMartin,
  BrandMaserati,
  BrandFiat,
  BrandPeugeot,
  BrandRenault,
  BrandCitroen,
  BrandSkoda,
  BrandSeat,
  BrandSuzuki,
  BrandMitsubishi,
  BrandLexus,
  BrandInfiniti,
  BrandAcura,
  BrandCadillac,
  BrandRam,
  BrandDucati,
  BrandPolestar,
  BrandRivian,
  BrandLucid,
  BrandLincoln,
  BrandYamahaMotor,
  BrandNike,
  BrandAdidas,
  BrandPuma,
  BrandUnderArmour,
  BrandNewBalance,
  BrandReebok,
  BrandZara,
  BrandHermes,
  BrandDior,
  BrandHM,
  BrandUniqlo,
  BrandConverse,
  BrandFila,
  BrandSkechers,
  BrandTheNorthFace,
  BrandCocaCola,
  BrandMcDonalds,
  BrandStarbucks,
  BrandBurgerKing,
  BrandKFC,
  BrandRedBull,
  BrandPepsi,
  BrandFanta,
  BrandHeineken,
  BrandPizzaHut,
  BrandDominos,
  BrandSubway,
  BrandTacoBell,
  BrandWendys,
  BrandMonster,
  BrandHeinz,
  BrandLipton,
  BrandKelloggs,
  BrandNetflix,
  BrandHBO,
  BrandHboMax,
  BrandPrimeVideo,
  BrandHulu,
  BrandXbox,
  BrandNintendo,
  BrandEpicGames,
  BrandPeacock,
  BrandCrunchyroll,
  BrandUbisoft,
  BrandRockstarGames,
  BrandEA,
  BrandRiotGames,
  BrandSpotify,
  BrandAppleMusic,
  BrandDisney,
  BrandDisneyPlus,
  BrandParamountPlus,
  BrandWarnerBros,
  BrandSoundCloud,
  BrandRoku,
  BrandSteam,
  BrandPlayStation,
  BrandSega,
  BrandKonami,
  BrandSquareEnix,
  BrandValve,
  BrandRoblox,
  BrandMojang,
  BrandBattleNet,
  BrandeBay,
  BrandAliExpress,
  BrandShopify,
  BrandWalmart,
  BrandAlibaba,
  BrandEtsy,
  BrandIkea,
  BrandTarget,
  BrandRakuten,
  BrandAmazon,
  BrandMercadoLibre,
  BrandWish,
  BrandCostco,
  BrandBestBuy,
  BrandHomeDepot,
  BrandLowes,
  BrandCarrefour,
  BrandLidl,
  BrandTesco,
  BrandZalando,
  BrandCoupang,
  BrandShopee,
  BrandMercadona,
  BrandRazer,
  BrandAsus,
  BrandAcer,
  BrandDell,
  BrandHP,
  BrandLenovo,
  BrandNikon,
  BrandGarmin,
  BrandDJI,
  BrandBose,
  BrandJBL,
  BrandCorsair,
  BrandHyperX,
  BrandSteelSeries,
  BrandMSI,
  BrandToshiba,
  BrandEpson,
  BrandFujifilm,
  BrandSonos,
  BrandBeats,
  BrandSennheiser,
  BrandWesternDigital,
  BrandSeagate,
  BrandSanDisk,
  BrandKingston,
  BrandUbiquiti,
  BrandTPLink,
  BrandNetgear,
  BrandFitbit,
  BrandOculus,
  BrandUber,
  BrandAirbnb,
  BrandLyft,
  BrandDelta,
  BrandEmirates,
  BrandTripadvisor,
  BrandExpedia,
  BrandFedEx,
  BrandDHL,
  BrandUPS,
  BrandShell,
  BrandLufthansa,
  BrandBritishAirways,
  BrandAirFrance,
  BrandKLM,
  BrandQatarAirways,
  BrandRyanair,
  BrandEasyJet,
  BrandAmericanAirlines,
  BrandUnitedAirlines,
  BrandSouthwestAirlines,
  BrandIberia,
  BrandAvianca,
  BrandBooking,
  BrandHilton,
  BrandMarriott,
  BrandBolt,
  BrandGrab,
  BrandUberEats,
  BrandDoorDash,
  BrandGlovo,
  BrandJustEat,
  BrandDeliveroo,
  BrandWaze,
  BrandGoogleMaps,
  BrandFacebook,
  BrandInstagram,
  BrandWhatsApp,
  BrandX,
  BrandTwitter,
  BrandLinkedIn,
  BrandTikTok,
  BrandSnapchat,
  BrandPinterest,
  BrandReddit,
  BrandDiscord,
  BrandTelegram,
  BrandSignal,
  BrandYouTube,
  BrandTwitch,
  BrandThreads,
  BrandTumblr,
  BrandWeChat,
  BrandLine,
  BrandViber,
  BrandMedium,
  BrandQuora,
  BrandVimeo,
  BrandTinder,
  BrandOpenAI,
  BrandGemini,
  BrandPerplexity,
  BrandMistral,
  BrandDeepSeek,
  BrandHuggingFace,
  BrandClaude,
  BrandGrok,
  BrandMidjourney,
  BrandOllama,
  BrandCohere,
  BrandGroq,
  BrandReplicate,
  BrandLangChain,
  BrandPyTorch,
  BrandTensorFlow,
  BrandKaggle,
  BrandStabilityAI,
  BrandCopilot,
  BrandPhotoshop,
  BrandIllustrator,
  BrandPremierePro,
  BrandAfterEffects,
  BrandLightroom,
  BrandInDesign,
  BrandAcrobatReader,
  BrandAdobeCreativeCloud,
  BrandAdobeStock,
  BrandAdobeFonts,
  BrandPhotoshopExpress,
  BrandCanva,
  BrandSketch,
  BrandDribbble,
  BrandBehance,
  BrandBlender,
  BrandFramer,
  BrandWebflow,
  BrandWix,
  BrandSquarespace,
  BrandWordPress,
  BrandAffinity,
  BrandAudition,
  BrandAnimate,
  BrandDreamweaver,
  BrandIconDocumentation,
} from "@resourcess/resources";

type Category =
  | "Tecnología"
  | "Desarrollo"
  | "Software"
  | "Navegadores"
  | "Pagos y finanzas"
  | "Automotriz"
  | "Moda y deportes"
  | "Comida y bebida"
  | "Entretenimiento"
  | "Compras"
  | "Hardware"
  | "Viajes y envíos"
  | "Redes sociales"
  | "Inteligencia artificial"
  | "Diseño y creatividad";

interface BrandType {
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  iconName: string;
}

const brandTypes: Record<Category, BrandType[]> = {
  "Tecnología": [
    { name: "Google", icon: BrandGoogle, iconName: "BrandGoogle" },
    { name: "Apple", icon: BrandApple, iconName: "BrandApple" },
    { name: "Microsoft", icon: BrandMicrosoft, iconName: "BrandMicrosoft" },
    { name: "Meta", icon: BrandMeta, iconName: "BrandMeta" },
    { name: "IBM", icon: BrandIBM, iconName: "BrandIBM" },
    { name: "Intel", icon: BrandIntel, iconName: "BrandIntel" },
    { name: "AMD", icon: BrandAMD, iconName: "BrandAMD" },
    { name: "Nvidia", icon: BrandNvidia, iconName: "BrandNvidia" },
    { name: "Samsung", icon: BrandSamsung, iconName: "BrandSamsung" },
    { name: "Sony", icon: BrandSony, iconName: "BrandSony" },
    { name: "Huawei", icon: BrandHuawei, iconName: "BrandHuawei" },
    { name: "Xiaomi", icon: BrandXiaomi, iconName: "BrandXiaomi" },
    { name: "Adobe", icon: BrandAdobe, iconName: "BrandAdobe" },
    { name: "Anthropic", icon: BrandAnthropic, iconName: "BrandAnthropic" },
    { name: "Oppo", icon: BrandOppo, iconName: "BrandOppo" },
    { name: "OnePlus", icon: BrandOnePlus, iconName: "BrandOnePlus" },
    { name: "Motorola", icon: BrandMotorola, iconName: "BrandMotorola" },
    { name: "Nokia", icon: BrandNokia, iconName: "BrandNokia" },
    { name: "LG", icon: BrandLG, iconName: "BrandLG" },
    { name: "Panasonic", icon: BrandPanasonic, iconName: "BrandPanasonic" },
    { name: "Android", icon: BrandAndroid, iconName: "BrandAndroid" },
    { name: "IOS", icon: BrandIOS, iconName: "BrandIOS" },
    { name: "Windows", icon: BrandWindows, iconName: "BrandWindows" },
    { name: "Linux", icon: BrandLinux, iconName: "BrandLinux" },
    { name: "Ubuntu", icon: BrandUbuntu, iconName: "BrandUbuntu" },
    { name: "Oracle", icon: BrandOracle, iconName: "BrandOracle" },
    { name: "Cisco", icon: BrandCisco, iconName: "BrandCisco" },
    { name: "Qualcomm", icon: BrandQualcomm, iconName: "BrandQualcomm" },
    { name: "Arm", icon: BrandArm, iconName: "BrandArm" },
    { name: "ZTE", icon: BrandZTE, iconName: "BrandZTE" },
    { name: "Vivo", icon: BrandVivo, iconName: "BrandVivo" },
    { name: "Honor", icon: BrandHonor, iconName: "BrandHonor" },
    { name: "MacOS", icon: BrandMacOS, iconName: "BrandMacOS" },
    { name: "Debian", icon: BrandDebian, iconName: "BrandDebian" },
    { name: "Fedora", icon: BrandFedora, iconName: "BrandFedora" },
    { name: "ArchLinux", icon: BrandArchLinux, iconName: "BrandArchLinux" },
    { name: "RedHat", icon: BrandRedHat, iconName: "BrandRedHat" },
    { name: "LinuxMint", icon: BrandLinuxMint, iconName: "BrandLinuxMint" },
  ],
  "Desarrollo": [
    { name: "Docker", icon: BrandDocker, iconName: "BrandDocker" },
    { name: "React", icon: BrandReact, iconName: "BrandReact" },
    { name: "NextJs", icon: BrandNextJs, iconName: "BrandNextJs" },
    { name: "NodeJs", icon: BrandNodeJs, iconName: "BrandNodeJs" },
    { name: "Python", icon: BrandPython, iconName: "BrandPython" },
    { name: "TypeScript", icon: BrandTypeScript, iconName: "BrandTypeScript" },
    { name: "Vercel", icon: BrandVercel, iconName: "BrandVercel" },
    { name: "Npm", icon: BrandNpm, iconName: "BrandNpm" },
    { name: "GithubCopilot", icon: BrandGithubCopilot, iconName: "BrandGithubCopilot" },
    { name: "Cloudflare", icon: BrandCloudflare, iconName: "BrandCloudflare" },
    { name: "DigitalOcean", icon: BrandDigitalOcean, iconName: "BrandDigitalOcean" },
    { name: "Heroku", icon: BrandHeroku, iconName: "BrandHeroku" },
    { name: "Netlify", icon: BrandNetlify, iconName: "BrandNetlify" },
    { name: "Firebase", icon: BrandFirebase, iconName: "BrandFirebase" },
    { name: "Supabase", icon: BrandSupabase, iconName: "BrandSupabase" },
    { name: "MongoDB", icon: BrandMongoDB, iconName: "BrandMongoDB" },
    { name: "PostgreSQL", icon: BrandPostgreSQL, iconName: "BrandPostgreSQL" },
    { name: "MySQL", icon: BrandMySQL, iconName: "BrandMySQL" },
    { name: "Redis", icon: BrandRedis, iconName: "BrandRedis" },
    { name: "GitHub", icon: BrandGitHub, iconName: "BrandGitHub" },
    { name: "GitLab", icon: BrandGitLab, iconName: "BrandGitLab" },
    { name: "Bitbucket", icon: BrandBitbucket, iconName: "BrandBitbucket" },
    { name: "Vue", icon: BrandVue, iconName: "BrandVue" },
    { name: "Angular", icon: BrandAngular, iconName: "BrandAngular" },
    { name: "Svelte", icon: BrandSvelte, iconName: "BrandSvelte" },
    { name: "TailwindCSS", icon: BrandTailwindCSS, iconName: "BrandTailwindCSS" },
    { name: "Bootstrap", icon: BrandBootstrap, iconName: "BrandBootstrap" },
    { name: "Laravel", icon: BrandLaravel, iconName: "BrandLaravel" },
    { name: "Django", icon: BrandDjango, iconName: "BrandDjango" },
    { name: "Flask", icon: BrandFlask, iconName: "BrandFlask" },
    { name: "Rust", icon: BrandRust, iconName: "BrandRust" },
    { name: "Go", icon: BrandGo, iconName: "BrandGo" },
    { name: "Java", icon: BrandJava, iconName: "BrandJava" },
    { name: "Kotlin", icon: BrandKotlin, iconName: "BrandKotlin" },
    { name: "Swift", icon: BrandSwift, iconName: "BrandSwift" },
    { name: "PHP", icon: BrandPHP, iconName: "BrandPHP" },
    { name: "Ruby", icon: BrandRuby, iconName: "BrandRuby" },
    { name: "JavaScript", icon: BrandJavaScript, iconName: "BrandJavaScript" },
    { name: "C", icon: BrandC, iconName: "BrandC" },
    { name: "CPlusPlus", icon: BrandCPlusPlus, iconName: "BrandCPlusPlus" },
    { name: "CSharp", icon: BrandCSharp, iconName: "BrandCSharp" },
    { name: "Dart", icon: BrandDart, iconName: "BrandDart" },
    { name: "Flutter", icon: BrandFlutter, iconName: "BrandFlutter" },
    { name: "Kubernetes", icon: BrandKubernetes, iconName: "BrandKubernetes" },
    { name: "Terraform", icon: BrandTerraform, iconName: "BrandTerraform" },
    { name: "Ansible", icon: BrandAnsible, iconName: "BrandAnsible" },
    { name: "Jenkins", icon: BrandJenkins, iconName: "BrandJenkins" },
    { name: "Grafana", icon: BrandGrafana, iconName: "BrandGrafana" },
    { name: "Prometheus", icon: BrandPrometheus, iconName: "BrandPrometheus" },
    { name: "Postman", icon: BrandPostman, iconName: "BrandPostman" },
    { name: "Yarn", icon: BrandYarn, iconName: "BrandYarn" },
    { name: "Webpack", icon: BrandWebpack, iconName: "BrandWebpack" },
    { name: "Vite", icon: BrandVite, iconName: "BrandVite" },
    { name: "Redux", icon: BrandRedux, iconName: "BrandRedux" },
    { name: "Express", icon: BrandExpress, iconName: "BrandExpress" },
    { name: "GraphQL", icon: BrandGraphQL, iconName: "BrandGraphQL" },
    { name: "SQLite", icon: BrandSQLite, iconName: "BrandSQLite" },
    { name: "MariaDB", icon: BrandMariaDB, iconName: "BrandMariaDB" },
    { name: "Elasticsearch", icon: BrandElasticsearch, iconName: "BrandElasticsearch" },
    { name: "Snowflake", icon: BrandSnowflake, iconName: "BrandSnowflake" },
    { name: "AWS", icon: BrandAWS, iconName: "BrandAWS" },
    { name: "Azure", icon: BrandAzure, iconName: "BrandAzure" },
    { name: "GoogleCloud", icon: BrandGoogleCloud, iconName: "BrandGoogleCloud" },
    { name: "Unity", icon: BrandUnity, iconName: "BrandUnity" },
    { name: "UnrealEngine", icon: BrandUnrealEngine, iconName: "BrandUnrealEngine" },
    { name: "Godot", icon: BrandGodot, iconName: "BrandGodot" },
  ],
  "Software": [
    { name: "Zoom", icon: BrandZoom, iconName: "BrandZoom" },
    { name: "Dropbox", icon: BrandDropbox, iconName: "BrandDropbox" },
    { name: "Notion", icon: BrandNotion, iconName: "BrandNotion" },
    { name: "Trello", icon: BrandTrello, iconName: "BrandTrello" },
    { name: "Asana", icon: BrandAsana, iconName: "BrandAsana" },
    { name: "Atlassian", icon: BrandAtlassian, iconName: "BrandAtlassian" },
    { name: "Jira", icon: BrandJira, iconName: "BrandJira" },
    { name: "Figma", icon: BrandFigma, iconName: "BrandFigma" },
    { name: "McAfee", icon: BrandMcAfee, iconName: "BrandMcAfee" },
    { name: "NordVPN", icon: BrandNordVPN, iconName: "BrandNordVPN" },
    { name: "Proton", icon: BrandProton, iconName: "BrandProton" },
    { name: "Slack", icon: BrandSlack, iconName: "BrandSlack" },
    { name: "Skype", icon: BrandSkype, iconName: "BrandSkype" },
    { name: "Webex", icon: BrandWebex, iconName: "BrandWebex" },
    { name: "Evernote", icon: BrandEvernote, iconName: "BrandEvernote" },
    { name: "Obsidian", icon: BrandObsidian, iconName: "BrandObsidian" },
    { name: "Airtable", icon: BrandAirtable, iconName: "BrandAirtable" },
    { name: "Monday", icon: BrandMonday, iconName: "BrandMonday" },
    { name: "ClickUp", icon: BrandClickUp, iconName: "BrandClickUp" },
    { name: "Miro", icon: BrandMiro, iconName: "BrandMiro" },
    { name: "Loom", icon: BrandLoom, iconName: "BrandLoom" },
    { name: "Calendly", icon: BrandCalendly, iconName: "BrandCalendly" },
    { name: "DocuSign", icon: BrandDocuSign, iconName: "BrandDocuSign" },
    { name: "Grammarly", icon: BrandGrammarly, iconName: "BrandGrammarly" },
    { name: "OnePassword", icon: BrandOnePassword, iconName: "BrandOnePassword" },
    { name: "Bitwarden", icon: BrandBitwarden, iconName: "BrandBitwarden" },
    { name: "LastPass", icon: BrandLastPass, iconName: "BrandLastPass" },
    { name: "Norton", icon: BrandNorton, iconName: "BrandNorton" },
    { name: "Kaspersky", icon: BrandKaspersky, iconName: "BrandKaspersky" },
    { name: "Avast", icon: BrandAvast, iconName: "BrandAvast" },
    { name: "Bitdefender", icon: BrandBitdefender, iconName: "BrandBitdefender" },
    { name: "Malwarebytes", icon: BrandMalwarebytes, iconName: "BrandMalwarebytes" },
    { name: "ExpressVPN", icon: BrandExpressVPN, iconName: "BrandExpressVPN" },
    { name: "Surfshark", icon: BrandSurfshark, iconName: "BrandSurfshark" },
    { name: "ProtonVPN", icon: BrandProtonVPN, iconName: "BrandProtonVPN" },
    { name: "Salesforce", icon: BrandSalesforce, iconName: "BrandSalesforce" },
    { name: "HubSpot", icon: BrandHubSpot, iconName: "BrandHubSpot" },
    { name: "Mailchimp", icon: BrandMailchimp, iconName: "BrandMailchimp" },
    { name: "Zoho", icon: BrandZoho, iconName: "BrandZoho" },
    { name: "Intuit", icon: BrandIntuit, iconName: "BrandIntuit" },
    { name: "QuickBooks", icon: BrandQuickBooks, iconName: "BrandQuickBooks" },
    { name: "Xero", icon: BrandXero, iconName: "BrandXero" },
    { name: "Gmail", icon: BrandGmail, iconName: "BrandGmail" },
    { name: "MicrosoftTeams", icon: BrandMicrosoftTeams, iconName: "BrandMicrosoftTeams" },
    { name: "MicrosoftExcel", icon: BrandMicrosoftExcel, iconName: "BrandMicrosoftExcel" },
    { name: "MicrosoftWord", icon: BrandMicrosoftWord, iconName: "BrandMicrosoftWord" },
    { name: "MicrosoftPowerPoint", icon: BrandMicrosoftPowerPoint, iconName: "BrandMicrosoftPowerPoint" },
    { name: "MicrosoftOutlook", icon: BrandMicrosoftOutlook, iconName: "BrandMicrosoftOutlook" },
    { name: "MicrosoftOneDrive", icon: BrandMicrosoftOneDrive, iconName: "BrandMicrosoftOneDrive" },
  ],
  "Navegadores": [
    { name: "Firefox", icon: BrandFirefox, iconName: "BrandFirefox" },
    { name: "Safari", icon: BrandSafari, iconName: "BrandSafari" },
    { name: "Opera", icon: BrandOpera, iconName: "BrandOpera" },
    { name: "Brave", icon: BrandBrave, iconName: "BrandBrave" },
    { name: "GoogleChrome", icon: BrandGoogleChrome, iconName: "BrandGoogleChrome" },
    { name: "MicrosoftEdge", icon: BrandMicrosoftEdge, iconName: "BrandMicrosoftEdge" },
    { name: "Chromium", icon: BrandChromium, iconName: "BrandChromium" },
    { name: "Vivaldi", icon: BrandVivaldi, iconName: "BrandVivaldi" },
    { name: "TorBrowser", icon: BrandTorBrowser, iconName: "BrandTorBrowser" },
    { name: "DuckDuckGo", icon: BrandDuckDuckGo, iconName: "BrandDuckDuckGo" },
  ],
  "Pagos y finanzas": [
    { name: "Visa", icon: BrandVisa, iconName: "BrandVisa" },
    { name: "Mastercard", icon: BrandMastercard, iconName: "BrandMastercard" },
    { name: "PayPal", icon: BrandPayPal, iconName: "BrandPayPal" },
    { name: "Stripe", icon: BrandStripe, iconName: "BrandStripe" },
    { name: "AmericanExpress", icon: BrandAmericanExpress, iconName: "BrandAmericanExpress" },
    { name: "ApplePay", icon: BrandApplePay, iconName: "BrandApplePay" },
    { name: "GooglePay", icon: BrandGooglePay, iconName: "BrandGooglePay" },
    { name: "Bitcoin", icon: BrandBitcoin, iconName: "BrandBitcoin" },
    { name: "Ethereum", icon: BrandEthereum, iconName: "BrandEthereum" },
    { name: "Binance", icon: BrandBinance, iconName: "BrandBinance" },
    { name: "Coinbase", icon: BrandCoinbase, iconName: "BrandCoinbase" },
    { name: "Revolut", icon: BrandRevolut, iconName: "BrandRevolut" },
    { name: "Wise", icon: BrandWise, iconName: "BrandWise" },
    { name: "Square", icon: BrandSquare, iconName: "BrandSquare" },
    { name: "Chase", icon: BrandChase, iconName: "BrandChase" },
    { name: "HSBC", icon: BrandHSBC, iconName: "BrandHSBC" },
    { name: "BankOfAmerica", icon: BrandBankOfAmerica, iconName: "BrandBankOfAmerica" },
    { name: "WellsFargo", icon: BrandWellsFargo, iconName: "BrandWellsFargo" },
    { name: "BBVA", icon: BrandBBVA, iconName: "BrandBBVA" },
    { name: "Maestro", icon: BrandMaestro, iconName: "BrandMaestro" },
    { name: "Discover", icon: BrandDiscover, iconName: "BrandDiscover" },
    { name: "CapitalOne", icon: BrandCapitalOne, iconName: "BrandCapitalOne" },
    { name: "Citibank", icon: BrandCitibank, iconName: "BrandCitibank" },
    { name: "Santander", icon: BrandSantander, iconName: "BrandSantander" },
    { name: "Barclays", icon: BrandBarclays, iconName: "BrandBarclays" },
    { name: "DeutscheBank", icon: BrandDeutscheBank, iconName: "BrandDeutscheBank" },
    { name: "BNPParibas", icon: BrandBNPParibas, iconName: "BrandBNPParibas" },
    { name: "N26", icon: BrandN26, iconName: "BrandN26" },
    { name: "Monzo", icon: BrandMonzo, iconName: "BrandMonzo" },
    { name: "Klarna", icon: BrandKlarna, iconName: "BrandKlarna" },
    { name: "Venmo", icon: BrandVenmo, iconName: "BrandVenmo" },
    { name: "CashApp", icon: BrandCashApp, iconName: "BrandCashApp" },
    { name: "Zelle", icon: BrandZelle, iconName: "BrandZelle" },
    { name: "Alipay", icon: BrandAlipay, iconName: "BrandAlipay" },
    { name: "SamsungPay", icon: BrandSamsungPay, iconName: "BrandSamsungPay" },
    { name: "Payoneer", icon: BrandPayoneer, iconName: "BrandPayoneer" },
    { name: "MercadoPago", icon: BrandMercadoPago, iconName: "BrandMercadoPago" },
    { name: "Kraken", icon: BrandKraken, iconName: "BrandKraken" },
    { name: "Solana", icon: BrandSolana, iconName: "BrandSolana" },
    { name: "Cardano", icon: BrandCardano, iconName: "BrandCardano" },
    { name: "Dogecoin", icon: BrandDogecoin, iconName: "BrandDogecoin" },
    { name: "Litecoin", icon: BrandLitecoin, iconName: "BrandLitecoin" },
    { name: "Ripple", icon: BrandRipple, iconName: "BrandRipple" },
    { name: "Tether", icon: BrandTether, iconName: "BrandTether" },
    { name: "Polkadot", icon: BrandPolkadot, iconName: "BrandPolkadot" },
    { name: "Avalanche", icon: BrandAvalanche, iconName: "BrandAvalanche" },
    { name: "Chainlink", icon: BrandChainlink, iconName: "BrandChainlink" },
    { name: "MetaMask", icon: BrandMetaMask, iconName: "BrandMetaMask" },
    { name: "Ledger", icon: BrandLedger, iconName: "BrandLedger" },
    { name: "Trezor", icon: BrandTrezor, iconName: "BrandTrezor" },
    { name: "Robinhood", icon: BrandRobinhood, iconName: "BrandRobinhood" },
    { name: "CharlesSchwab", icon: BrandCharlesSchwab, iconName: "BrandCharlesSchwab" },
  ],
  "Automotriz": [
    { name: "Toyota", icon: BrandToyota, iconName: "BrandToyota" },
    { name: "BMW", icon: BrandBMW, iconName: "BrandBMW" },
    { name: "Ford", icon: BrandFord, iconName: "BrandFord" },
    { name: "Honda", icon: BrandHonda, iconName: "BrandHonda" },
    { name: "Audi", icon: BrandAudi, iconName: "BrandAudi" },
    { name: "Volkswagen", icon: BrandVolkswagen, iconName: "BrandVolkswagen" },
    { name: "Ferrari", icon: BrandFerrari, iconName: "BrandFerrari" },
    { name: "Porsche", icon: BrandPorsche, iconName: "BrandPorsche" },
    { name: "Lamborghini", icon: BrandLamborghini, iconName: "BrandLamborghini" },
    { name: "Nissan", icon: BrandNissan, iconName: "BrandNissan" },
    { name: "Hyundai", icon: BrandHyundai, iconName: "BrandHyundai" },
    { name: "Kia", icon: BrandKia, iconName: "BrandKia" },
    { name: "Chevrolet", icon: BrandChevrolet, iconName: "BrandChevrolet" },
    { name: "Mazda", icon: BrandMazda, iconName: "BrandMazda" },
    { name: "Subaru", icon: BrandSubaru, iconName: "BrandSubaru" },
    { name: "Jeep", icon: BrandJeep, iconName: "BrandJeep" },
    { name: "Tesla", icon: BrandTesla, iconName: "BrandTesla" },
    { name: "MercedesBenz", icon: BrandMercedesBenz, iconName: "BrandMercedesBenz" },
    { name: "Volvo", icon: BrandVolvo, iconName: "BrandVolvo" },
    { name: "Mini", icon: BrandMini, iconName: "BrandMini" },
    { name: "Jaguar", icon: BrandJaguar, iconName: "BrandJaguar" },
    { name: "Bentley", icon: BrandBentley, iconName: "BrandBentley" },
    { name: "RollsRoyce", icon: BrandRollsRoyce, iconName: "BrandRollsRoyce" },
    { name: "Bugatti", icon: BrandBugatti, iconName: "BrandBugatti" },
    { name: "McLaren", icon: BrandMcLaren, iconName: "BrandMcLaren" },
    { name: "AstonMartin", icon: BrandAstonMartin, iconName: "BrandAstonMartin" },
    { name: "Maserati", icon: BrandMaserati, iconName: "BrandMaserati" },
    { name: "Fiat", icon: BrandFiat, iconName: "BrandFiat" },
    { name: "Peugeot", icon: BrandPeugeot, iconName: "BrandPeugeot" },
    { name: "Renault", icon: BrandRenault, iconName: "BrandRenault" },
    { name: "Citroen", icon: BrandCitroen, iconName: "BrandCitroen" },
    { name: "Skoda", icon: BrandSkoda, iconName: "BrandSkoda" },
    { name: "Seat", icon: BrandSeat, iconName: "BrandSeat" },
    { name: "Suzuki", icon: BrandSuzuki, iconName: "BrandSuzuki" },
    { name: "Mitsubishi", icon: BrandMitsubishi, iconName: "BrandMitsubishi" },
    { name: "Lexus", icon: BrandLexus, iconName: "BrandLexus" },
    { name: "Infiniti", icon: BrandInfiniti, iconName: "BrandInfiniti" },
    { name: "Acura", icon: BrandAcura, iconName: "BrandAcura" },
    { name: "Cadillac", icon: BrandCadillac, iconName: "BrandCadillac" },
    { name: "Ram", icon: BrandRam, iconName: "BrandRam" },
    { name: "Ducati", icon: BrandDucati, iconName: "BrandDucati" },
    { name: "Polestar", icon: BrandPolestar, iconName: "BrandPolestar" },
    { name: "Rivian", icon: BrandRivian, iconName: "BrandRivian" },
    { name: "Lucid", icon: BrandLucid, iconName: "BrandLucid" },
    { name: "Lincoln", icon: BrandLincoln, iconName: "BrandLincoln" },
    { name: "YamahaMotor", icon: BrandYamahaMotor, iconName: "BrandYamahaMotor" },
  ],
  "Moda y deportes": [
    { name: "Nike", icon: BrandNike, iconName: "BrandNike" },
    { name: "Adidas", icon: BrandAdidas, iconName: "BrandAdidas" },
    { name: "Puma", icon: BrandPuma, iconName: "BrandPuma" },
    { name: "UnderArmour", icon: BrandUnderArmour, iconName: "BrandUnderArmour" },
    { name: "NewBalance", icon: BrandNewBalance, iconName: "BrandNewBalance" },
    { name: "Reebok", icon: BrandReebok, iconName: "BrandReebok" },
    { name: "Zara", icon: BrandZara, iconName: "BrandZara" },
    { name: "Hermes", icon: BrandHermes, iconName: "BrandHermes" },
    { name: "Dior", icon: BrandDior, iconName: "BrandDior" },
    { name: "HM", icon: BrandHM, iconName: "BrandHM" },
    { name: "Uniqlo", icon: BrandUniqlo, iconName: "BrandUniqlo" },
    { name: "Converse", icon: BrandConverse, iconName: "BrandConverse" },
    { name: "Fila", icon: BrandFila, iconName: "BrandFila" },
    { name: "Skechers", icon: BrandSkechers, iconName: "BrandSkechers" },
    { name: "TheNorthFace", icon: BrandTheNorthFace, iconName: "BrandTheNorthFace" },
  ],
  "Comida y bebida": [
    { name: "CocaCola", icon: BrandCocaCola, iconName: "BrandCocaCola" },
    { name: "McDonalds", icon: BrandMcDonalds, iconName: "BrandMcDonalds" },
    { name: "Starbucks", icon: BrandStarbucks, iconName: "BrandStarbucks" },
    { name: "BurgerKing", icon: BrandBurgerKing, iconName: "BrandBurgerKing" },
    { name: "KFC", icon: BrandKFC, iconName: "BrandKFC" },
    { name: "RedBull", icon: BrandRedBull, iconName: "BrandRedBull" },
    { name: "Pepsi", icon: BrandPepsi, iconName: "BrandPepsi" },
    { name: "Fanta", icon: BrandFanta, iconName: "BrandFanta" },
    { name: "Heineken", icon: BrandHeineken, iconName: "BrandHeineken" },
    { name: "PizzaHut", icon: BrandPizzaHut, iconName: "BrandPizzaHut" },
    { name: "Dominos", icon: BrandDominos, iconName: "BrandDominos" },
    { name: "Subway", icon: BrandSubway, iconName: "BrandSubway" },
    { name: "TacoBell", icon: BrandTacoBell, iconName: "BrandTacoBell" },
    { name: "Wendys", icon: BrandWendys, iconName: "BrandWendys" },
    { name: "Monster", icon: BrandMonster, iconName: "BrandMonster" },
    { name: "Heinz", icon: BrandHeinz, iconName: "BrandHeinz" },
    { name: "Lipton", icon: BrandLipton, iconName: "BrandLipton" },
    { name: "Kelloggs", icon: BrandKelloggs, iconName: "BrandKelloggs" },
  ],
  "Entretenimiento": [
    { name: "Netflix", icon: BrandNetflix, iconName: "BrandNetflix" },
    { name: "HBO", icon: BrandHBO, iconName: "BrandHBO" },
    { name: "HboMax", icon: BrandHboMax, iconName: "BrandHboMax" },
    { name: "PrimeVideo", icon: BrandPrimeVideo, iconName: "BrandPrimeVideo" },
    { name: "Hulu", icon: BrandHulu, iconName: "BrandHulu" },
    { name: "Xbox", icon: BrandXbox, iconName: "BrandXbox" },
    { name: "Nintendo", icon: BrandNintendo, iconName: "BrandNintendo" },
    { name: "EpicGames", icon: BrandEpicGames, iconName: "BrandEpicGames" },
    { name: "Peacock", icon: BrandPeacock, iconName: "BrandPeacock" },
    { name: "Crunchyroll", icon: BrandCrunchyroll, iconName: "BrandCrunchyroll" },
    { name: "Ubisoft", icon: BrandUbisoft, iconName: "BrandUbisoft" },
    { name: "RockstarGames", icon: BrandRockstarGames, iconName: "BrandRockstarGames" },
    { name: "EA", icon: BrandEA, iconName: "BrandEA" },
    { name: "RiotGames", icon: BrandRiotGames, iconName: "BrandRiotGames" },
    { name: "Spotify", icon: BrandSpotify, iconName: "BrandSpotify" },
    { name: "AppleMusic", icon: BrandAppleMusic, iconName: "BrandAppleMusic" },
    { name: "Disney", icon: BrandDisney, iconName: "BrandDisney" },
    { name: "DisneyPlus", icon: BrandDisneyPlus, iconName: "BrandDisneyPlus" },
    { name: "ParamountPlus", icon: BrandParamountPlus, iconName: "BrandParamountPlus" },
    { name: "WarnerBros", icon: BrandWarnerBros, iconName: "BrandWarnerBros" },
    { name: "SoundCloud", icon: BrandSoundCloud, iconName: "BrandSoundCloud" },
    { name: "Roku", icon: BrandRoku, iconName: "BrandRoku" },
    { name: "Steam", icon: BrandSteam, iconName: "BrandSteam" },
    { name: "PlayStation", icon: BrandPlayStation, iconName: "BrandPlayStation" },
    { name: "Sega", icon: BrandSega, iconName: "BrandSega" },
    { name: "Konami", icon: BrandKonami, iconName: "BrandKonami" },
    { name: "SquareEnix", icon: BrandSquareEnix, iconName: "BrandSquareEnix" },
    { name: "Valve", icon: BrandValve, iconName: "BrandValve" },
    { name: "Roblox", icon: BrandRoblox, iconName: "BrandRoblox" },
    { name: "Mojang", icon: BrandMojang, iconName: "BrandMojang" },
    { name: "BattleNet", icon: BrandBattleNet, iconName: "BrandBattleNet" },
  ],
  "Compras": [
    { name: "eBay", icon: BrandeBay, iconName: "BrandeBay" },
    { name: "AliExpress", icon: BrandAliExpress, iconName: "BrandAliExpress" },
    { name: "Shopify", icon: BrandShopify, iconName: "BrandShopify" },
    { name: "Walmart", icon: BrandWalmart, iconName: "BrandWalmart" },
    { name: "Alibaba", icon: BrandAlibaba, iconName: "BrandAlibaba" },
    { name: "Etsy", icon: BrandEtsy, iconName: "BrandEtsy" },
    { name: "Ikea", icon: BrandIkea, iconName: "BrandIkea" },
    { name: "Target", icon: BrandTarget, iconName: "BrandTarget" },
    { name: "Rakuten", icon: BrandRakuten, iconName: "BrandRakuten" },
    { name: "Amazon", icon: BrandAmazon, iconName: "BrandAmazon" },
    { name: "MercadoLibre", icon: BrandMercadoLibre, iconName: "BrandMercadoLibre" },
    { name: "Wish", icon: BrandWish, iconName: "BrandWish" },
    { name: "Costco", icon: BrandCostco, iconName: "BrandCostco" },
    { name: "BestBuy", icon: BrandBestBuy, iconName: "BrandBestBuy" },
    { name: "HomeDepot", icon: BrandHomeDepot, iconName: "BrandHomeDepot" },
    { name: "Lowes", icon: BrandLowes, iconName: "BrandLowes" },
    { name: "Carrefour", icon: BrandCarrefour, iconName: "BrandCarrefour" },
    { name: "Lidl", icon: BrandLidl, iconName: "BrandLidl" },
    { name: "Tesco", icon: BrandTesco, iconName: "BrandTesco" },
    { name: "Zalando", icon: BrandZalando, iconName: "BrandZalando" },
    { name: "Coupang", icon: BrandCoupang, iconName: "BrandCoupang" },
    { name: "Shopee", icon: BrandShopee, iconName: "BrandShopee" },
    { name: "Mercadona", icon: BrandMercadona, iconName: "BrandMercadona" },
  ],
  "Hardware": [
    { name: "Razer", icon: BrandRazer, iconName: "BrandRazer" },
    { name: "Asus", icon: BrandAsus, iconName: "BrandAsus" },
    { name: "Acer", icon: BrandAcer, iconName: "BrandAcer" },
    { name: "Dell", icon: BrandDell, iconName: "BrandDell" },
    { name: "HP", icon: BrandHP, iconName: "BrandHP" },
    { name: "Lenovo", icon: BrandLenovo, iconName: "BrandLenovo" },
    { name: "Nikon", icon: BrandNikon, iconName: "BrandNikon" },
    { name: "Garmin", icon: BrandGarmin, iconName: "BrandGarmin" },
    { name: "DJI", icon: BrandDJI, iconName: "BrandDJI" },
    { name: "Bose", icon: BrandBose, iconName: "BrandBose" },
    { name: "JBL", icon: BrandJBL, iconName: "BrandJBL" },
    { name: "Corsair", icon: BrandCorsair, iconName: "BrandCorsair" },
    { name: "HyperX", icon: BrandHyperX, iconName: "BrandHyperX" },
    { name: "SteelSeries", icon: BrandSteelSeries, iconName: "BrandSteelSeries" },
    { name: "MSI", icon: BrandMSI, iconName: "BrandMSI" },
    { name: "Toshiba", icon: BrandToshiba, iconName: "BrandToshiba" },
    { name: "Epson", icon: BrandEpson, iconName: "BrandEpson" },
    { name: "Fujifilm", icon: BrandFujifilm, iconName: "BrandFujifilm" },
    { name: "Sonos", icon: BrandSonos, iconName: "BrandSonos" },
    { name: "Beats", icon: BrandBeats, iconName: "BrandBeats" },
    { name: "Sennheiser", icon: BrandSennheiser, iconName: "BrandSennheiser" },
    { name: "WesternDigital", icon: BrandWesternDigital, iconName: "BrandWesternDigital" },
    { name: "Seagate", icon: BrandSeagate, iconName: "BrandSeagate" },
    { name: "SanDisk", icon: BrandSanDisk, iconName: "BrandSanDisk" },
    { name: "Kingston", icon: BrandKingston, iconName: "BrandKingston" },
    { name: "Ubiquiti", icon: BrandUbiquiti, iconName: "BrandUbiquiti" },
    { name: "TPLink", icon: BrandTPLink, iconName: "BrandTPLink" },
    { name: "Netgear", icon: BrandNetgear, iconName: "BrandNetgear" },
    { name: "Fitbit", icon: BrandFitbit, iconName: "BrandFitbit" },
    { name: "Oculus", icon: BrandOculus, iconName: "BrandOculus" },
  ],
  "Viajes y envíos": [
    { name: "Uber", icon: BrandUber, iconName: "BrandUber" },
    { name: "Airbnb", icon: BrandAirbnb, iconName: "BrandAirbnb" },
    { name: "Lyft", icon: BrandLyft, iconName: "BrandLyft" },
    { name: "Delta", icon: BrandDelta, iconName: "BrandDelta" },
    { name: "Emirates", icon: BrandEmirates, iconName: "BrandEmirates" },
    { name: "Tripadvisor", icon: BrandTripadvisor, iconName: "BrandTripadvisor" },
    { name: "Expedia", icon: BrandExpedia, iconName: "BrandExpedia" },
    { name: "FedEx", icon: BrandFedEx, iconName: "BrandFedEx" },
    { name: "DHL", icon: BrandDHL, iconName: "BrandDHL" },
    { name: "UPS", icon: BrandUPS, iconName: "BrandUPS" },
    { name: "Shell", icon: BrandShell, iconName: "BrandShell" },
    { name: "Lufthansa", icon: BrandLufthansa, iconName: "BrandLufthansa" },
    { name: "BritishAirways", icon: BrandBritishAirways, iconName: "BrandBritishAirways" },
    { name: "AirFrance", icon: BrandAirFrance, iconName: "BrandAirFrance" },
    { name: "KLM", icon: BrandKLM, iconName: "BrandKLM" },
    { name: "QatarAirways", icon: BrandQatarAirways, iconName: "BrandQatarAirways" },
    { name: "Ryanair", icon: BrandRyanair, iconName: "BrandRyanair" },
    { name: "EasyJet", icon: BrandEasyJet, iconName: "BrandEasyJet" },
    { name: "AmericanAirlines", icon: BrandAmericanAirlines, iconName: "BrandAmericanAirlines" },
    { name: "UnitedAirlines", icon: BrandUnitedAirlines, iconName: "BrandUnitedAirlines" },
    { name: "SouthwestAirlines", icon: BrandSouthwestAirlines, iconName: "BrandSouthwestAirlines" },
    { name: "Iberia", icon: BrandIberia, iconName: "BrandIberia" },
    { name: "Avianca", icon: BrandAvianca, iconName: "BrandAvianca" },
    { name: "Booking", icon: BrandBooking, iconName: "BrandBooking" },
    { name: "Hilton", icon: BrandHilton, iconName: "BrandHilton" },
    { name: "Marriott", icon: BrandMarriott, iconName: "BrandMarriott" },
    { name: "Bolt", icon: BrandBolt, iconName: "BrandBolt" },
    { name: "Grab", icon: BrandGrab, iconName: "BrandGrab" },
    { name: "UberEats", icon: BrandUberEats, iconName: "BrandUberEats" },
    { name: "DoorDash", icon: BrandDoorDash, iconName: "BrandDoorDash" },
    { name: "Glovo", icon: BrandGlovo, iconName: "BrandGlovo" },
    { name: "JustEat", icon: BrandJustEat, iconName: "BrandJustEat" },
    { name: "Deliveroo", icon: BrandDeliveroo, iconName: "BrandDeliveroo" },
    { name: "Waze", icon: BrandWaze, iconName: "BrandWaze" },
    { name: "GoogleMaps", icon: BrandGoogleMaps, iconName: "BrandGoogleMaps" },
  ],
  "Redes sociales": [
    { name: "Facebook", icon: BrandFacebook, iconName: "BrandFacebook" },
    { name: "Instagram", icon: BrandInstagram, iconName: "BrandInstagram" },
    { name: "WhatsApp", icon: BrandWhatsApp, iconName: "BrandWhatsApp" },
    { name: "X", icon: BrandX, iconName: "BrandX" },
    { name: "Twitter", icon: BrandTwitter, iconName: "BrandTwitter" },
    { name: "LinkedIn", icon: BrandLinkedIn, iconName: "BrandLinkedIn" },
    { name: "TikTok", icon: BrandTikTok, iconName: "BrandTikTok" },
    { name: "Snapchat", icon: BrandSnapchat, iconName: "BrandSnapchat" },
    { name: "Pinterest", icon: BrandPinterest, iconName: "BrandPinterest" },
    { name: "Reddit", icon: BrandReddit, iconName: "BrandReddit" },
    { name: "Discord", icon: BrandDiscord, iconName: "BrandDiscord" },
    { name: "Telegram", icon: BrandTelegram, iconName: "BrandTelegram" },
    { name: "Signal", icon: BrandSignal, iconName: "BrandSignal" },
    { name: "YouTube", icon: BrandYouTube, iconName: "BrandYouTube" },
    { name: "Twitch", icon: BrandTwitch, iconName: "BrandTwitch" },
    { name: "Threads", icon: BrandThreads, iconName: "BrandThreads" },
    { name: "Tumblr", icon: BrandTumblr, iconName: "BrandTumblr" },
    { name: "WeChat", icon: BrandWeChat, iconName: "BrandWeChat" },
    { name: "Line", icon: BrandLine, iconName: "BrandLine" },
    { name: "Viber", icon: BrandViber, iconName: "BrandViber" },
    { name: "Medium", icon: BrandMedium, iconName: "BrandMedium" },
    { name: "Quora", icon: BrandQuora, iconName: "BrandQuora" },
    { name: "Vimeo", icon: BrandVimeo, iconName: "BrandVimeo" },
    { name: "Tinder", icon: BrandTinder, iconName: "BrandTinder" },
  ],
  "Inteligencia artificial": [
    { name: "OpenAI", icon: BrandOpenAI, iconName: "BrandOpenAI" },
    { name: "Gemini", icon: BrandGemini, iconName: "BrandGemini" },
    { name: "Perplexity", icon: BrandPerplexity, iconName: "BrandPerplexity" },
    { name: "Mistral", icon: BrandMistral, iconName: "BrandMistral" },
    { name: "DeepSeek", icon: BrandDeepSeek, iconName: "BrandDeepSeek" },
    { name: "HuggingFace", icon: BrandHuggingFace, iconName: "BrandHuggingFace" },
    { name: "Claude", icon: BrandClaude, iconName: "BrandClaude" },
    { name: "Grok", icon: BrandGrok, iconName: "BrandGrok" },
    { name: "Midjourney", icon: BrandMidjourney, iconName: "BrandMidjourney" },
    { name: "Ollama", icon: BrandOllama, iconName: "BrandOllama" },
    { name: "Cohere", icon: BrandCohere, iconName: "BrandCohere" },
    { name: "Groq", icon: BrandGroq, iconName: "BrandGroq" },
    { name: "Replicate", icon: BrandReplicate, iconName: "BrandReplicate" },
    { name: "LangChain", icon: BrandLangChain, iconName: "BrandLangChain" },
    { name: "PyTorch", icon: BrandPyTorch, iconName: "BrandPyTorch" },
    { name: "TensorFlow", icon: BrandTensorFlow, iconName: "BrandTensorFlow" },
    { name: "Kaggle", icon: BrandKaggle, iconName: "BrandKaggle" },
    { name: "StabilityAI", icon: BrandStabilityAI, iconName: "BrandStabilityAI" },
    { name: "Copilot", icon: BrandCopilot, iconName: "BrandCopilot" },
  ],
  "Diseño y creatividad": [
    { name: "Photoshop", icon: BrandPhotoshop, iconName: "BrandPhotoshop" },
    { name: "Illustrator", icon: BrandIllustrator, iconName: "BrandIllustrator" },
    { name: "PremierePro", icon: BrandPremierePro, iconName: "BrandPremierePro" },
    { name: "AfterEffects", icon: BrandAfterEffects, iconName: "BrandAfterEffects" },
    { name: "Lightroom", icon: BrandLightroom, iconName: "BrandLightroom" },
    { name: "InDesign", icon: BrandInDesign, iconName: "BrandInDesign" },
    { name: "AcrobatReader", icon: BrandAcrobatReader, iconName: "BrandAcrobatReader" },
    { name: "AdobeCreativeCloud", icon: BrandAdobeCreativeCloud, iconName: "BrandAdobeCreativeCloud" },
    { name: "AdobeStock", icon: BrandAdobeStock, iconName: "BrandAdobeStock" },
    { name: "AdobeFonts", icon: BrandAdobeFonts, iconName: "BrandAdobeFonts" },
    { name: "PhotoshopExpress", icon: BrandPhotoshopExpress, iconName: "BrandPhotoshopExpress" },
    { name: "Canva", icon: BrandCanva, iconName: "BrandCanva" },
    { name: "Sketch", icon: BrandSketch, iconName: "BrandSketch" },
    { name: "Dribbble", icon: BrandDribbble, iconName: "BrandDribbble" },
    { name: "Behance", icon: BrandBehance, iconName: "BrandBehance" },
    { name: "Blender", icon: BrandBlender, iconName: "BrandBlender" },
    { name: "Framer", icon: BrandFramer, iconName: "BrandFramer" },
    { name: "Webflow", icon: BrandWebflow, iconName: "BrandWebflow" },
    { name: "Wix", icon: BrandWix, iconName: "BrandWix" },
    { name: "Squarespace", icon: BrandSquarespace, iconName: "BrandSquarespace" },
    { name: "WordPress", icon: BrandWordPress, iconName: "BrandWordPress" },
    { name: "Affinity", icon: BrandAffinity, iconName: "BrandAffinity" },
    { name: "Audition", icon: BrandAudition, iconName: "BrandAudition" },
    { name: "Animate", icon: BrandAnimate, iconName: "BrandAnimate" },
    { name: "Dreamweaver", icon: BrandDreamweaver, iconName: "BrandDreamweaver" },
  ],
};


export default function BrandIconsPage() {
  const [category, setCategory] = useState<Category>("Tecnología");
  const [selected, setSelected] = useState<BrandType | null>(null);
  const [search, setSearch] = useState("");

  const pageRef = useRef<HTMLDivElement>(null);

  const itemsOfCategory = brandTypes[category].filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const ctx = gsap.context(() => {
      const intro = page.querySelector(".brandicons-intro");
      const categories = page.querySelector(".brandicons-categories");
      const searchBox = page.querySelector(".brandicons-search");
      const cards = page.querySelectorAll(".brandicons-card");
      const detail = page.querySelector(".brandicons-detail");

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      if (intro) {
        timeline.fromTo(
          intro,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.55 },
        );
      }

      if (categories) {
        timeline.fromTo(
          categories,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.4 },
          "-=0.3",
        );
      }

      if (searchBox) {
        timeline.fromTo(
          searchBox,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.4 },
          "-=0.25",
        );
      }

      if (cards.length > 0) {
        timeline.fromTo(
          cards,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.035,
            clearProps: "transform",
          },
          "-=0.2",
        );
      }

      if (detail) {
        timeline.fromTo(
          detail,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.5 },
        );
      }
    }, page);

    return () => ctx.revert();
  }, [category, search, selected]);

  /* ICON DETAIL */
  if (selected) {
    return (
      <div className="layout brandicons-page" ref={pageRef}>
        <Sidebar />

        <main className="content">
          <div className="brandicons-detail">
            <button
              className="brandicons-back"
              onClick={() => setSelected(null)}
            >
              ← Back to icons
            </button>

            <div className="brandicons-intro">
              <p className="brandicons-eyebrow">BRAND ICON LIBRARY</p>

              <h1>{selected.name}</h1>

              <p>Explore the icon and its available documentation.</p>
            </div>

            <div className="brandicons-detail-note">
              <span className="brandicons-section-label">ICON DETAILS</span>
              <p>Browse the documentation below to explore this brand icon.</p>
            </div>

            <BrandIconDocumentation
              icon={selected.icon}
              iconName={selected.iconName}
            />
          </div>
        </main>
      </div>
    );
  }

  /* ICON COLLECTION */
  return (
    <div className="layout brandicons-page" ref={pageRef}>
      <Sidebar />

      <main className="content">
        <div className="brandicons-intro">
          <p className="brandicons-eyebrow">COMPONENT LIBRARY / BRANDS</p>

          <h1>Brand Icons</h1>

          <p>
            Explore a collection of recognizable brand icons. Browse categories,
            search for a specific brand, and select an icon to view its
            documentation.
          </p>
        </div>

        {/* COLLECTION GUIDE — informational content only */}
        <section className="brandicons-guide" aria-label="About this icon collection">
          <div className="brandicons-guide-heading">
            <span className="brandicons-section-label">EXPLORE THE LIBRARY</span>
            <h2>Find the right brand icon</h2>
            <p>Discover icons organized by industry. Select a category, look for a brand, and open its documentation to learn more.</p>
          </div>
          <div className="brandicons-guide-steps">
            <div className="brandicons-guide-step"><span className="brandicons-step-number">01</span><h3>Choose a category</h3><p>Explore brands grouped by topic.</p></div>
            <div className="brandicons-guide-step"><span className="brandicons-step-number">02</span><h3>Search a brand</h3><p>Quickly find a name in the selected category.</p></div>
            <div className="brandicons-guide-step"><span className="brandicons-step-number">03</span><h3>View its icon</h3><p>Open the icon to explore its documentation.</p></div>
          </div>
        </section>

        <div className="brandicons-list-heading">
          <div>
            <span className="brandicons-section-label">ICON CATALOG</span>
            <h2>Browse by category</h2>
            <p>Pick a category to explore its available brands.</p>
          </div>
        </div>

        {/* CATEGORIES */}
        <div className="brandicons-categories">
          {(Object.keys(brandTypes) as Category[]).map((item) => (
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

        {/* SEARCH */}
        <div className="brandicons-search">
          <input
            type="text"
            placeholder="Search brands..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search brands"
          />
        </div>

        <div className="brandicons-results-heading">
          <div>
            <span className="brandicons-section-label">CURRENT SELECTION</span>
            <h2>{category}</h2>
          </div>
          <p>Click on an icon to see more details.</p>
        </div>

        {/* ICON GRID */}
        <div className="brandicons-grid">
          {itemsOfCategory.length === 0 ? (
            <p>No icons match your search. Try another brand name.</p>
          ) : (
            itemsOfCategory.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className="brandicons-card"
                  onClick={() => setSelected(item)}
                  aria-label={`View ${item.name} icon`}
                >
                  <div className="brandicons-card-icon">
                    <Icon width={64} height={64} />
                  </div>

                  <span>{item.name}</span>
                </button>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}

