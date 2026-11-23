"use client";

import type { ComponentType, SVGProps } from "react";
import { BrandGoogle } from "./brand-icons/tecnologia/BrandGoogle";
import { BrandApple } from "./brand-icons/tecnologia/BrandApple";
import { BrandMicrosoft } from "./brand-icons/tecnologia/BrandMicrosoft";
import { BrandMeta } from "./brand-icons/tecnologia/BrandMeta";
import { BrandIBM } from "./brand-icons/tecnologia/BrandIBM";
import { BrandIntel } from "./brand-icons/tecnologia/BrandIntel";
import { BrandAMD } from "./brand-icons/tecnologia/BrandAMD";
import { BrandNvidia } from "./brand-icons/tecnologia/BrandNvidia";
import { BrandSamsung } from "./brand-icons/tecnologia/BrandSamsung";
import { BrandSony } from "./brand-icons/tecnologia/BrandSony";
import { BrandHuawei } from "./brand-icons/tecnologia/BrandHuawei";
import { BrandXiaomi } from "./brand-icons/tecnologia/BrandXiaomi";
import { BrandAdobe } from "./brand-icons/tecnologia/BrandAdobe";
import { BrandAnthropic } from "./brand-icons/tecnologia/BrandAnthropic";
import { BrandOppo } from "./brand-icons/tecnologia/BrandOppo";
import { BrandOnePlus } from "./brand-icons/tecnologia/BrandOnePlus";
import { BrandMotorola } from "./brand-icons/tecnologia/BrandMotorola";
import { BrandNokia } from "./brand-icons/tecnologia/BrandNokia";
import { BrandLG } from "./brand-icons/tecnologia/BrandLG";
import { BrandPanasonic } from "./brand-icons/tecnologia/BrandPanasonic";
import { BrandAndroid } from "./brand-icons/tecnologia/BrandAndroid";
import { BrandIOS } from "./brand-icons/tecnologia/BrandIOS";
import { BrandWindows } from "./brand-icons/tecnologia/BrandWindows";
import { BrandLinux } from "./brand-icons/tecnologia/BrandLinux";
import { BrandUbuntu } from "./brand-icons/tecnologia/BrandUbuntu";
import { BrandOracle } from "./brand-icons/tecnologia/BrandOracle";
import { BrandCisco } from "./brand-icons/tecnologia/BrandCisco";
import { BrandQualcomm } from "./brand-icons/tecnologia/BrandQualcomm";
import { BrandArm } from "./brand-icons/tecnologia/BrandArm";
import { BrandZTE } from "./brand-icons/tecnologia/BrandZTE";
import { BrandVivo } from "./brand-icons/tecnologia/BrandVivo";
import { BrandHonor } from "./brand-icons/tecnologia/BrandHonor";
import { BrandMacOS } from "./brand-icons/tecnologia/BrandMacOS";
import { BrandDebian } from "./brand-icons/tecnologia/BrandDebian";
import { BrandFedora } from "./brand-icons/tecnologia/BrandFedora";
import { BrandArchLinux } from "./brand-icons/tecnologia/BrandArchLinux";
import { BrandRedHat } from "./brand-icons/tecnologia/BrandRedHat";
import { BrandLinuxMint } from "./brand-icons/tecnologia/BrandLinuxMint";
import { BrandDocker } from "./brand-icons/desarrollo/BrandDocker";
import { BrandReact } from "./brand-icons/desarrollo/BrandReact";
import { BrandNextJs } from "./brand-icons/desarrollo/BrandNextJs";
import { BrandNodeJs } from "./brand-icons/desarrollo/BrandNodeJs";
import { BrandPython } from "./brand-icons/desarrollo/BrandPython";
import { BrandTypeScript } from "./brand-icons/desarrollo/BrandTypeScript";
import { BrandVercel } from "./brand-icons/desarrollo/BrandVercel";
import { BrandNpm } from "./brand-icons/desarrollo/BrandNpm";
import { BrandGithubCopilot } from "./brand-icons/desarrollo/BrandGithubCopilot";
import { BrandCloudflare } from "./brand-icons/desarrollo/BrandCloudflare";
import { BrandDigitalOcean } from "./brand-icons/desarrollo/BrandDigitalOcean";
import { BrandHeroku } from "./brand-icons/desarrollo/BrandHeroku";
import { BrandNetlify } from "./brand-icons/desarrollo/BrandNetlify";
import { BrandFirebase } from "./brand-icons/desarrollo/BrandFirebase";
import { BrandSupabase } from "./brand-icons/desarrollo/BrandSupabase";
import { BrandMongoDB } from "./brand-icons/desarrollo/BrandMongoDB";
import { BrandPostgreSQL } from "./brand-icons/desarrollo/BrandPostgreSQL";
import { BrandMySQL } from "./brand-icons/desarrollo/BrandMySQL";
import { BrandRedis } from "./brand-icons/desarrollo/BrandRedis";
import { BrandGitHub } from "./brand-icons/desarrollo/BrandGitHub";
import { BrandGitLab } from "./brand-icons/desarrollo/BrandGitLab";
import { BrandBitbucket } from "./brand-icons/desarrollo/BrandBitbucket";
import { BrandVue } from "./brand-icons/desarrollo/BrandVue";
import { BrandAngular } from "./brand-icons/desarrollo/BrandAngular";
import { BrandSvelte } from "./brand-icons/desarrollo/BrandSvelte";
import { BrandTailwindCSS } from "./brand-icons/desarrollo/BrandTailwindCSS";
import { BrandBootstrap } from "./brand-icons/desarrollo/BrandBootstrap";
import { BrandLaravel } from "./brand-icons/desarrollo/BrandLaravel";
import { BrandDjango } from "./brand-icons/desarrollo/BrandDjango";
import { BrandFlask } from "./brand-icons/desarrollo/BrandFlask";
import { BrandRust } from "./brand-icons/desarrollo/BrandRust";
import { BrandGo } from "./brand-icons/desarrollo/BrandGo";
import { BrandJava } from "./brand-icons/desarrollo/BrandJava";
import { BrandKotlin } from "./brand-icons/desarrollo/BrandKotlin";
import { BrandSwift } from "./brand-icons/desarrollo/BrandSwift";
import { BrandPHP } from "./brand-icons/desarrollo/BrandPHP";
import { BrandRuby } from "./brand-icons/desarrollo/BrandRuby";
import { BrandJavaScript } from "./brand-icons/desarrollo/BrandJavaScript";
import { BrandC } from "./brand-icons/desarrollo/BrandC";
import { BrandCPlusPlus } from "./brand-icons/desarrollo/BrandCPlusPlus";
import { BrandCSharp } from "./brand-icons/desarrollo/BrandCSharp";
import { BrandDart } from "./brand-icons/desarrollo/BrandDart";
import { BrandFlutter } from "./brand-icons/desarrollo/BrandFlutter";
import { BrandKubernetes } from "./brand-icons/desarrollo/BrandKubernetes";
import { BrandTerraform } from "./brand-icons/desarrollo/BrandTerraform";
import { BrandAnsible } from "./brand-icons/desarrollo/BrandAnsible";
import { BrandJenkins } from "./brand-icons/desarrollo/BrandJenkins";
import { BrandGrafana } from "./brand-icons/desarrollo/BrandGrafana";
import { BrandPrometheus } from "./brand-icons/desarrollo/BrandPrometheus";
import { BrandPostman } from "./brand-icons/desarrollo/BrandPostman";
import { BrandYarn } from "./brand-icons/desarrollo/BrandYarn";
import { BrandWebpack } from "./brand-icons/desarrollo/BrandWebpack";
import { BrandVite } from "./brand-icons/desarrollo/BrandVite";
import { BrandRedux } from "./brand-icons/desarrollo/BrandRedux";
import { BrandExpress } from "./brand-icons/desarrollo/BrandExpress";
import { BrandGraphQL } from "./brand-icons/desarrollo/BrandGraphQL";
import { BrandSQLite } from "./brand-icons/desarrollo/BrandSQLite";
import { BrandMariaDB } from "./brand-icons/desarrollo/BrandMariaDB";
import { BrandElasticsearch } from "./brand-icons/desarrollo/BrandElasticsearch";
import { BrandSnowflake } from "./brand-icons/desarrollo/BrandSnowflake";
import { BrandAWS } from "./brand-icons/desarrollo/BrandAWS";
import { BrandAzure } from "./brand-icons/desarrollo/BrandAzure";
import { BrandGoogleCloud } from "./brand-icons/desarrollo/BrandGoogleCloud";
import { BrandUnity } from "./brand-icons/desarrollo/BrandUnity";
import { BrandUnrealEngine } from "./brand-icons/desarrollo/BrandUnrealEngine";
import { BrandGodot } from "./brand-icons/desarrollo/BrandGodot";
import { BrandZoom } from "./brand-icons/software/BrandZoom";
import { BrandDropbox } from "./brand-icons/software/BrandDropbox";
import { BrandNotion } from "./brand-icons/software/BrandNotion";
import { BrandTrello } from "./brand-icons/software/BrandTrello";
import { BrandAsana } from "./brand-icons/software/BrandAsana";
import { BrandAtlassian } from "./brand-icons/software/BrandAtlassian";
import { BrandJira } from "./brand-icons/software/BrandJira";
import { BrandFigma } from "./brand-icons/software/BrandFigma";
import { BrandMcAfee } from "./brand-icons/software/BrandMcAfee";
import { BrandNordVPN } from "./brand-icons/software/BrandNordVPN";
import { BrandProton } from "./brand-icons/software/BrandProton";
import BrandSlack from "./brand-icons/software/brand-slack";
import BrandSkype from "./brand-icons/software/brand-skype";
import BrandWebex from "./brand-icons/software/brand-webex";
import BrandEvernote from "./brand-icons/software/brand-evernote";
import BrandObsidian from "./brand-icons/software/brand-obsidian";
import BrandAirtable from "./brand-icons/software/brand-airtable";
import BrandMonday from "./brand-icons/software/brand-monday";
import BrandClickUp from "./brand-icons/software/brand-clickup";
import BrandMiro from "./brand-icons/software/brand-miro";
import BrandLoom from "./brand-icons/software/brand-loom";
import BrandCalendly from "./brand-icons/software/brand-calendly";
import BrandDocuSign from "./brand-icons/software/brand-docusign";
import BrandGrammarly from "./brand-icons/software/brand-grammarly";
import BrandOnePassword from "./brand-icons/software/brand-1password";
import BrandBitwarden from "./brand-icons/software/brand-bitwarden";
import BrandLastPass from "./brand-icons/software/brand-lastpass";
import BrandNorton from "./brand-icons/software/brand-norton";
import BrandKaspersky from "./brand-icons/software/brand-kaspersky";
import BrandAvast from "./brand-icons/software/brand-avast";
import BrandBitdefender from "./brand-icons/software/brand-bitdefender";
import BrandMalwarebytes from "./brand-icons/software/brand-malwarebytes";
import BrandExpressVPN from "./brand-icons/software/brand-expressvpn";
import BrandSurfshark from "./brand-icons/software/brand-surfshark";
import BrandProtonVPN from "./brand-icons/software/brand-proton-vpn";
import BrandSalesforce from "./brand-icons/software/brand-salesforce";
import BrandHubSpot from "./brand-icons/software/brand-hubspot";
import BrandMailchimp from "./brand-icons/software/brand-mailchimp";
import BrandZoho from "./brand-icons/software/brand-zoho";
import BrandIntuit from "./brand-icons/software/brand-intuit";
import BrandQuickBooks from "./brand-icons/software/brand-quickbooks";
import BrandXero from "./brand-icons/software/brand-xero";
import BrandGmail from "./brand-icons/software/brand-gmail";
import BrandMicrosoftTeams from "./brand-icons/software/brand-microsoft-teams";
import BrandMicrosoftExcel from "./brand-icons/software/brand-microsoft-excel";
import BrandMicrosoftWord from "./brand-icons/software/brand-microsoft-word";
import BrandMicrosoftPowerPoint from "./brand-icons/software/brand-microsoft-powerpoint";
import BrandMicrosoftOutlook from "./brand-icons/software/brand-microsoft-outlook";
import BrandMicrosoftOneDrive from "./brand-icons/software/brand-microsoft-onedrive";
import { BrandFirefox } from "./brand-icons/navegadores/BrandFirefox";
import { BrandSafari } from "./brand-icons/navegadores/BrandSafari";
import { BrandOpera } from "./brand-icons/navegadores/BrandOpera";
import { BrandBrave } from "./brand-icons/navegadores/BrandBrave";
import { BrandGoogleChrome } from "./brand-icons/navegadores/BrandGoogleChrome";
import { BrandMicrosoftEdge } from "./brand-icons/navegadores/BrandMicrosoftEdge";
import { BrandChromium } from "./brand-icons/navegadores/BrandChromium";
import { BrandVivaldi } from "./brand-icons/navegadores/BrandVivaldi";
import { BrandTorBrowser } from "./brand-icons/navegadores/BrandTorBrowser";
import { BrandDuckDuckGo } from "./brand-icons/navegadores/BrandDuckDuckGo";
import { BrandVisa } from "./brand-icons/pagos/BrandVisa";
import { BrandMastercard } from "./brand-icons/pagos/BrandMastercard";
import { BrandPayPal } from "./brand-icons/pagos/BrandPayPal";
import { BrandStripe } from "./brand-icons/pagos/BrandStripe";
import { BrandAmericanExpress } from "./brand-icons/pagos/BrandAmericanExpress";
import { BrandApplePay } from "./brand-icons/pagos/BrandApplePay";
import { BrandGooglePay } from "./brand-icons/pagos/BrandGooglePay";
import { BrandBitcoin } from "./brand-icons/pagos/BrandBitcoin";
import { BrandEthereum } from "./brand-icons/pagos/BrandEthereum";
import { BrandBinance } from "./brand-icons/pagos/BrandBinance";
import { BrandCoinbase } from "./brand-icons/pagos/BrandCoinbase";
import { BrandRevolut } from "./brand-icons/pagos/BrandRevolut";
import { BrandWise } from "./brand-icons/pagos/BrandWise";
import { BrandSquare } from "./brand-icons/pagos/BrandSquare";
import { BrandChase } from "./brand-icons/pagos/BrandChase";
import { BrandHSBC } from "./brand-icons/pagos/BrandHSBC";
import { BrandBankOfAmerica } from "./brand-icons/pagos/BrandBankOfAmerica";
import { BrandWellsFargo } from "./brand-icons/pagos/BrandWellsFargo";
import { BrandBBVA } from "./brand-icons/pagos/BrandBBVA";
import { BrandMaestro } from "./brand-icons/pagos/BrandMaestro";
import { BrandDiscover } from "./brand-icons/pagos/BrandDiscover";
import { BrandCapitalOne } from "./brand-icons/pagos/BrandCapitalOne";
import { BrandCitibank } from "./brand-icons/pagos/BrandCitibank";
import { BrandSantander } from "./brand-icons/pagos/BrandSantander";
import { BrandBarclays } from "./brand-icons/pagos/BrandBarclays";
import { BrandDeutscheBank } from "./brand-icons/pagos/BrandDeutscheBank";
import { BrandBNPParibas } from "./brand-icons/pagos/BrandBNPParibas";
import { BrandN26 } from "./brand-icons/pagos/BrandN26";
import { BrandMonzo } from "./brand-icons/pagos/BrandMonzo";
import { BrandKlarna } from "./brand-icons/pagos/BrandKlarna";
import { BrandVenmo } from "./brand-icons/pagos/BrandVenmo";
import { BrandCashApp } from "./brand-icons/pagos/BrandCashApp";
import { BrandZelle } from "./brand-icons/pagos/BrandZelle";
import { BrandAlipay } from "./brand-icons/pagos/BrandAlipay";
import { BrandSamsungPay } from "./brand-icons/pagos/BrandSamsungPay";
import { BrandPayoneer } from "./brand-icons/pagos/BrandPayoneer";
import { BrandMercadoPago } from "./brand-icons/pagos/BrandMercadoPago";
import { BrandKraken } from "./brand-icons/pagos/BrandKraken";
import { BrandSolana } from "./brand-icons/pagos/BrandSolana";
import { BrandCardano } from "./brand-icons/pagos/BrandCardano";
import { BrandDogecoin } from "./brand-icons/pagos/BrandDogecoin";
import { BrandLitecoin } from "./brand-icons/pagos/BrandLitecoin";
import { BrandRipple } from "./brand-icons/pagos/BrandRipple";
import { BrandTether } from "./brand-icons/pagos/BrandTether";
import { BrandPolkadot } from "./brand-icons/pagos/BrandPolkadot";
import { BrandAvalanche } from "./brand-icons/pagos/BrandAvalanche";
import { BrandChainlink } from "./brand-icons/pagos/BrandChainlink";
import { BrandMetaMask } from "./brand-icons/pagos/BrandMetaMask";
import { BrandLedger } from "./brand-icons/pagos/BrandLedger";
import { BrandTrezor } from "./brand-icons/pagos/BrandTrezor";
import { BrandRobinhood } from "./brand-icons/pagos/BrandRobinhood";
import { BrandCharlesSchwab } from "./brand-icons/pagos/BrandCharlesSchwab";
import { BrandToyota } from "./brand-icons/automotriz/BrandToyota";
import { BrandBMW } from "./brand-icons/automotriz/BrandBMW";
import { BrandFord } from "./brand-icons/automotriz/BrandFord";
import { BrandHonda } from "./brand-icons/automotriz/BrandHonda";
import { BrandAudi } from "./brand-icons/automotriz/BrandAudi";
import { BrandVolkswagen } from "./brand-icons/automotriz/BrandVolkswagen";
import { BrandFerrari } from "./brand-icons/automotriz/BrandFerrari";
import { BrandPorsche } from "./brand-icons/automotriz/BrandPorsche";
import { BrandLamborghini } from "./brand-icons/automotriz/BrandLamborghini";
import { BrandNissan } from "./brand-icons/automotriz/BrandNissan";
import { BrandHyundai } from "./brand-icons/automotriz/BrandHyundai";
import { BrandKia } from "./brand-icons/automotriz/BrandKia";
import { BrandChevrolet } from "./brand-icons/automotriz/BrandChevrolet";
import { BrandMazda } from "./brand-icons/automotriz/BrandMazda";
import { BrandSubaru } from "./brand-icons/automotriz/BrandSubaru";
import { BrandJeep } from "./brand-icons/automotriz/BrandJeep";
import { BrandTesla } from "./brand-icons/automotriz/BrandTesla";
import { BrandMercedesBenz } from "./brand-icons/automotriz/BrandMercedesBenz";
import { BrandVolvo } from "./brand-icons/automotriz/BrandVolvo";
import { BrandMini } from "./brand-icons/automotriz/BrandMini";
import { BrandJaguar } from "./brand-icons/automotriz/BrandJaguar";
import { BrandBentley } from "./brand-icons/automotriz/BrandBentley";
import { BrandRollsRoyce } from "./brand-icons/automotriz/BrandRollsRoyce";
import { BrandBugatti } from "./brand-icons/automotriz/BrandBugatti";
import { BrandMcLaren } from "./brand-icons/automotriz/BrandMcLaren";
import { BrandAstonMartin } from "./brand-icons/automotriz/BrandAstonMartin";
import { BrandMaserati } from "./brand-icons/automotriz/BrandMaserati";
import { BrandFiat } from "./brand-icons/automotriz/BrandFiat";
import { BrandPeugeot } from "./brand-icons/automotriz/BrandPeugeot";
import { BrandRenault } from "./brand-icons/automotriz/BrandRenault";
import { BrandCitroen } from "./brand-icons/automotriz/BrandCitroen";
import { BrandSkoda } from "./brand-icons/automotriz/BrandSkoda";
import { BrandSeat } from "./brand-icons/automotriz/BrandSeat";
import { BrandSuzuki } from "./brand-icons/automotriz/BrandSuzuki";
import { BrandMitsubishi } from "./brand-icons/automotriz/BrandMitsubishi";
import { BrandLexus } from "./brand-icons/automotriz/BrandLexus";
import { BrandInfiniti } from "./brand-icons/automotriz/BrandInfiniti";
import { BrandAcura } from "./brand-icons/automotriz/BrandAcura";
import { BrandCadillac } from "./brand-icons/automotriz/BrandCadillac";
import { BrandRam } from "./brand-icons/automotriz/BrandRam";
import { BrandDucati } from "./brand-icons/automotriz/BrandDucati";
import { BrandPolestar } from "./brand-icons/automotriz/BrandPolestar";
import { BrandRivian } from "./brand-icons/automotriz/BrandRivian";
import { BrandLucid } from "./brand-icons/automotriz/BrandLucid";
import { BrandLincoln } from "./brand-icons/automotriz/BrandLincoln";
import { BrandYamahaMotor } from "./brand-icons/automotriz/BrandYamahaMotor";
import { BrandNike } from "./brand-icons/moda-deportes/BrandNike";
import { BrandAdidas } from "./brand-icons/moda-deportes/BrandAdidas";
import { BrandPuma } from "./brand-icons/moda-deportes/BrandPuma";
import { BrandUnderArmour } from "./brand-icons/moda-deportes/BrandUnderArmour";
import { BrandNewBalance } from "./brand-icons/moda-deportes/BrandNewBalance";
import { BrandReebok } from "./brand-icons/moda-deportes/BrandReebok";
import { BrandZara } from "./brand-icons/moda-deportes/BrandZara";
import { BrandHermes } from "./brand-icons/moda-deportes/BrandHermes";
import { BrandDior } from "./brand-icons/moda-deportes/BrandDior";
import { BrandHM } from "./brand-icons/moda-deportes/BrandHM";
import { BrandUniqlo } from "./brand-icons/moda-deportes/BrandUniqlo";
import { BrandConverse } from "./brand-icons/moda-deportes/BrandConverse";
import { BrandFila } from "./brand-icons/moda-deportes/BrandFila";
import { BrandSkechers } from "./brand-icons/moda-deportes/BrandSkechers";
import { BrandTheNorthFace } from "./brand-icons/moda-deportes/BrandTheNorthFace";
import { BrandCocaCola } from "./brand-icons/comida-bebida/BrandCocaCola";
import { BrandMcDonalds } from "./brand-icons/comida-bebida/BrandMcDonalds";
import { BrandStarbucks } from "./brand-icons/comida-bebida/BrandStarbucks";
import { BrandBurgerKing } from "./brand-icons/comida-bebida/BrandBurgerKing";
import { BrandKFC } from "./brand-icons/comida-bebida/BrandKFC";
import { BrandRedBull } from "./brand-icons/comida-bebida/BrandRedBull";
import { BrandPepsi } from "./brand-icons/comida-bebida/BrandPepsi";
import { BrandFanta } from "./brand-icons/comida-bebida/BrandFanta";
import { BrandHeineken } from "./brand-icons/comida-bebida/BrandHeineken";
import { BrandPizzaHut } from "./brand-icons/comida-bebida/BrandPizzaHut";
import { BrandDominos } from "./brand-icons/comida-bebida/BrandDominos";
import { BrandSubway } from "./brand-icons/comida-bebida/BrandSubway";
import { BrandTacoBell } from "./brand-icons/comida-bebida/BrandTacoBell";
import { BrandWendys } from "./brand-icons/comida-bebida/BrandWendys";
import { BrandMonster } from "./brand-icons/comida-bebida/BrandMonster";
import { BrandHeinz } from "./brand-icons/comida-bebida/BrandHeinz";
import { BrandLipton } from "./brand-icons/comida-bebida/BrandLipton";
import { BrandKelloggs } from "./brand-icons/comida-bebida/BrandKelloggs";
import { BrandNetflix } from "./brand-icons/entretenimiento/BrandNetflix";
import { BrandHBO } from "./brand-icons/entretenimiento/BrandHBO";
import { BrandHboMax } from "./brand-icons/entretenimiento/BrandHboMax";
import { BrandPrimeVideo } from "./brand-icons/entretenimiento/BrandPrimeVideo";
import { BrandHulu } from "./brand-icons/entretenimiento/BrandHulu";
import { BrandXbox } from "./brand-icons/entretenimiento/BrandXbox";
import { BrandNintendo } from "./brand-icons/entretenimiento/BrandNintendo";
import { BrandEpicGames } from "./brand-icons/entretenimiento/BrandEpicGames";
import { BrandPeacock } from "./brand-icons/entretenimiento/BrandPeacock";
import { BrandCrunchyroll } from "./brand-icons/entretenimiento/BrandCrunchyroll";
import { BrandUbisoft } from "./brand-icons/entretenimiento/BrandUbisoft";
import { BrandRockstarGames } from "./brand-icons/entretenimiento/BrandRockstarGames";
import { BrandEA } from "./brand-icons/entretenimiento/BrandEA";
import { BrandRiotGames } from "./brand-icons/entretenimiento/BrandRiotGames";
import { BrandSpotify } from "./brand-icons/entretenimiento/BrandSpotify";
import { BrandAppleMusic } from "./brand-icons/entretenimiento/BrandAppleMusic";
import { BrandDisney } from "./brand-icons/entretenimiento/BrandDisney";
import { BrandDisneyPlus } from "./brand-icons/entretenimiento/BrandDisneyPlus";
import { BrandParamountPlus } from "./brand-icons/entretenimiento/BrandParamountPlus";
import { BrandWarnerBros } from "./brand-icons/entretenimiento/BrandWarnerBros";
import { BrandSoundCloud } from "./brand-icons/entretenimiento/BrandSoundCloud";
import { BrandRoku } from "./brand-icons/entretenimiento/BrandRoku";
import { BrandSteam } from "./brand-icons/entretenimiento/BrandSteam";
import { BrandPlayStation } from "./brand-icons/entretenimiento/BrandPlayStation";
import { BrandSega } from "./brand-icons/entretenimiento/BrandSega";
import { BrandKonami } from "./brand-icons/entretenimiento/BrandKonami";
import { BrandSquareEnix } from "./brand-icons/entretenimiento/BrandSquareEnix";
import { BrandValve } from "./brand-icons/entretenimiento/BrandValve";
import { BrandRoblox } from "./brand-icons/entretenimiento/BrandRoblox";
import { BrandMojang } from "./brand-icons/entretenimiento/BrandMojang";
import { BrandBattleNet } from "./brand-icons/entretenimiento/BrandBattleNet";
import { BrandeBay } from "./brand-icons/compras/BrandeBay";
import { BrandAliExpress } from "./brand-icons/compras/BrandAliExpress";
import { BrandShopify } from "./brand-icons/compras/BrandShopify";
import { BrandWalmart } from "./brand-icons/compras/BrandWalmart";
import { BrandAlibaba } from "./brand-icons/compras/BrandAlibaba";
import { BrandEtsy } from "./brand-icons/compras/BrandEtsy";
import { BrandIkea } from "./brand-icons/compras/BrandIkea";
import { BrandTarget } from "./brand-icons/compras/BrandTarget";
import { BrandRakuten } from "./brand-icons/compras/BrandRakuten";
import { BrandAmazon } from "./brand-icons/compras/BrandAmazon";
import { BrandMercadoLibre } from "./brand-icons/compras/BrandMercadoLibre";
import { BrandWish } from "./brand-icons/compras/BrandWish";
import { BrandCostco } from "./brand-icons/compras/BrandCostco";
import { BrandBestBuy } from "./brand-icons/compras/BrandBestBuy";
import { BrandHomeDepot } from "./brand-icons/compras/BrandHomeDepot";
import { BrandLowes } from "./brand-icons/compras/BrandLowes";
import { BrandCarrefour } from "./brand-icons/compras/BrandCarrefour";
import { BrandLidl } from "./brand-icons/compras/BrandLidl";
import { BrandTesco } from "./brand-icons/compras/BrandTesco";
import { BrandZalando } from "./brand-icons/compras/BrandZalando";
import { BrandCoupang } from "./brand-icons/compras/BrandCoupang";
import { BrandShopee } from "./brand-icons/compras/BrandShopee";
import { BrandMercadona } from "./brand-icons/compras/BrandMercadona";
import { BrandRazer } from "./brand-icons/hardware/BrandRazer";
import { BrandAsus } from "./brand-icons/hardware/BrandAsus";
import { BrandAcer } from "./brand-icons/hardware/BrandAcer";
import { BrandDell } from "./brand-icons/hardware/BrandDell";
import { BrandHP } from "./brand-icons/hardware/BrandHP";
import { BrandLenovo } from "./brand-icons/hardware/BrandLenovo";
import { BrandNikon } from "./brand-icons/hardware/BrandNikon";
import { BrandGarmin } from "./brand-icons/hardware/BrandGarmin";
import { BrandDJI } from "./brand-icons/hardware/BrandDJI";
import { BrandBose } from "./brand-icons/hardware/BrandBose";
import { BrandJBL } from "./brand-icons/hardware/BrandJBL";
import { BrandCorsair } from "./brand-icons/hardware/BrandCorsair";
import { BrandHyperX } from "./brand-icons/hardware/BrandHyperX";
import { BrandSteelSeries } from "./brand-icons/hardware/BrandSteelSeries";
import { BrandMSI } from "./brand-icons/hardware/BrandMSI";
import { BrandToshiba } from "./brand-icons/hardware/BrandToshiba";
import { BrandEpson } from "./brand-icons/hardware/BrandEpson";
import { BrandFujifilm } from "./brand-icons/hardware/BrandFujifilm";
import { BrandSonos } from "./brand-icons/hardware/BrandSonos";
import { BrandBeats } from "./brand-icons/hardware/BrandBeats";
import { BrandSennheiser } from "./brand-icons/hardware/BrandSennheiser";
import { BrandWesternDigital } from "./brand-icons/hardware/BrandWesternDigital";
import { BrandSeagate } from "./brand-icons/hardware/BrandSeagate";
import { BrandSanDisk } from "./brand-icons/hardware/BrandSanDisk";
import { BrandKingston } from "./brand-icons/hardware/BrandKingston";
import { BrandUbiquiti } from "./brand-icons/hardware/BrandUbiquiti";
import { BrandTPLink } from "./brand-icons/hardware/BrandTPLink";
import { BrandNetgear } from "./brand-icons/hardware/BrandNetgear";
import { BrandFitbit } from "./brand-icons/hardware/BrandFitbit";
import { BrandOculus } from "./brand-icons/hardware/BrandOculus";
import { BrandUber } from "./brand-icons/viajes-envios/BrandUber";
import { BrandAirbnb } from "./brand-icons/viajes-envios/BrandAirbnb";
import { BrandLyft } from "./brand-icons/viajes-envios/BrandLyft";
import { BrandDelta } from "./brand-icons/viajes-envios/BrandDelta";
import { BrandEmirates } from "./brand-icons/viajes-envios/BrandEmirates";
import { BrandTripadvisor } from "./brand-icons/viajes-envios/BrandTripadvisor";
import { BrandExpedia } from "./brand-icons/viajes-envios/BrandExpedia";
import { BrandFedEx } from "./brand-icons/viajes-envios/BrandFedEx";
import { BrandDHL } from "./brand-icons/viajes-envios/BrandDHL";
import { BrandUPS } from "./brand-icons/viajes-envios/BrandUPS";
import { BrandShell } from "./brand-icons/viajes-envios/BrandShell";
import { BrandLufthansa } from "./brand-icons/viajes-envios/BrandLufthansa";
import { BrandBritishAirways } from "./brand-icons/viajes-envios/BrandBritishAirways";
import { BrandAirFrance } from "./brand-icons/viajes-envios/BrandAirFrance";
import { BrandKLM } from "./brand-icons/viajes-envios/BrandKLM";
import { BrandQatarAirways } from "./brand-icons/viajes-envios/BrandQatarAirways";
import { BrandRyanair } from "./brand-icons/viajes-envios/BrandRyanair";
import { BrandEasyJet } from "./brand-icons/viajes-envios/BrandEasyJet";
import { BrandAmericanAirlines } from "./brand-icons/viajes-envios/BrandAmericanAirlines";
import { BrandUnitedAirlines } from "./brand-icons/viajes-envios/BrandUnitedAirlines";
import { BrandSouthwestAirlines } from "./brand-icons/viajes-envios/BrandSouthwestAirlines";
import { BrandIberia } from "./brand-icons/viajes-envios/BrandIberia";
import { BrandAvianca } from "./brand-icons/viajes-envios/BrandAvianca";
import { BrandBooking } from "./brand-icons/viajes-envios/BrandBooking";
import { BrandHilton } from "./brand-icons/viajes-envios/BrandHilton";
import { BrandMarriott } from "./brand-icons/viajes-envios/BrandMarriott";
import { BrandBolt } from "./brand-icons/viajes-envios/BrandBolt";
import { BrandGrab } from "./brand-icons/viajes-envios/BrandGrab";
import { BrandUberEats } from "./brand-icons/viajes-envios/BrandUberEats";
import { BrandDoorDash } from "./brand-icons/viajes-envios/BrandDoorDash";
import { BrandGlovo } from "./brand-icons/viajes-envios/BrandGlovo";
import { BrandJustEat } from "./brand-icons/viajes-envios/BrandJustEat";
import { BrandDeliveroo } from "./brand-icons/viajes-envios/BrandDeliveroo";
import { BrandWaze } from "./brand-icons/viajes-envios/BrandWaze";
import { BrandGoogleMaps } from "./brand-icons/viajes-envios/BrandGoogleMaps";
import { BrandFacebook } from "./brand-icons/redes-sociales/BrandFacebook";
import { BrandInstagram } from "./brand-icons/redes-sociales/BrandInstagram";
import { BrandWhatsApp } from "./brand-icons/redes-sociales/BrandWhatsApp";
import { BrandX } from "./brand-icons/redes-sociales/BrandX";
import { BrandTwitter } from "./brand-icons/redes-sociales/BrandTwitter";
import { BrandLinkedIn } from "./brand-icons/redes-sociales/BrandLinkedIn";
import { BrandTikTok } from "./brand-icons/redes-sociales/BrandTikTok";
import { BrandSnapchat } from "./brand-icons/redes-sociales/BrandSnapchat";
import { BrandPinterest } from "./brand-icons/redes-sociales/BrandPinterest";
import { BrandReddit } from "./brand-icons/redes-sociales/BrandReddit";
import { BrandDiscord } from "./brand-icons/redes-sociales/BrandDiscord";
import { BrandTelegram } from "./brand-icons/redes-sociales/BrandTelegram";
import { BrandSignal } from "./brand-icons/redes-sociales/BrandSignal";
import { BrandYouTube } from "./brand-icons/redes-sociales/BrandYouTube";
import { BrandTwitch } from "./brand-icons/redes-sociales/BrandTwitch";
import { BrandThreads } from "./brand-icons/redes-sociales/BrandThreads";
import { BrandTumblr } from "./brand-icons/redes-sociales/BrandTumblr";
import { BrandWeChat } from "./brand-icons/redes-sociales/BrandWeChat";
import { BrandLine } from "./brand-icons/redes-sociales/BrandLine";
import { BrandViber } from "./brand-icons/redes-sociales/BrandViber";
import { BrandMedium } from "./brand-icons/redes-sociales/BrandMedium";
import { BrandQuora } from "./brand-icons/redes-sociales/BrandQuora";
import { BrandVimeo } from "./brand-icons/redes-sociales/BrandVimeo";
import { BrandTinder } from "./brand-icons/redes-sociales/BrandTinder";
import { BrandOpenAI } from "./brand-icons/inteligencia-artificial/BrandOpenAI";
import { BrandGemini } from "./brand-icons/inteligencia-artificial/BrandGemini";
import { BrandPerplexity } from "./brand-icons/inteligencia-artificial/BrandPerplexity";
import { BrandMistral } from "./brand-icons/inteligencia-artificial/BrandMistral";
import { BrandDeepSeek } from "./brand-icons/inteligencia-artificial/BrandDeepSeek";
import { BrandHuggingFace } from "./brand-icons/inteligencia-artificial/BrandHuggingFace";
import { BrandClaude } from "./brand-icons/inteligencia-artificial/BrandClaude";
import { BrandGrok } from "./brand-icons/inteligencia-artificial/BrandGrok";
import { BrandMidjourney } from "./brand-icons/inteligencia-artificial/BrandMidjourney";
import { BrandOllama } from "./brand-icons/inteligencia-artificial/BrandOllama";
import { BrandCohere } from "./brand-icons/inteligencia-artificial/BrandCohere";
import { BrandGroq } from "./brand-icons/inteligencia-artificial/BrandGroq";
import { BrandReplicate } from "./brand-icons/inteligencia-artificial/BrandReplicate";
import { BrandLangChain } from "./brand-icons/inteligencia-artificial/BrandLangChain";
import { BrandPyTorch } from "./brand-icons/inteligencia-artificial/BrandPyTorch";
import { BrandTensorFlow } from "./brand-icons/inteligencia-artificial/BrandTensorFlow";
import { BrandKaggle } from "./brand-icons/inteligencia-artificial/BrandKaggle";
import { BrandStabilityAI } from "./brand-icons/inteligencia-artificial/BrandStabilityAI";
import { BrandCopilot } from "./brand-icons/inteligencia-artificial/BrandCopilot";
import { BrandPhotoshop } from "./brand-icons/diseno-creatividad/BrandPhotoshop";
import { BrandIllustrator } from "./brand-icons/diseno-creatividad/BrandIllustrator";
import { BrandPremierePro } from "./brand-icons/diseno-creatividad/BrandPremierePro";
import { BrandAfterEffects } from "./brand-icons/diseno-creatividad/BrandAfterEffects";
import { BrandLightroom } from "./brand-icons/diseno-creatividad/BrandLightroom";
import { BrandInDesign } from "./brand-icons/diseno-creatividad/BrandInDesign";
import { BrandAcrobatReader } from "./brand-icons/diseno-creatividad/BrandAcrobatReader";
import { BrandAdobeCreativeCloud } from "./brand-icons/diseno-creatividad/BrandAdobeCreativeCloud";
import { BrandAdobeStock } from "./brand-icons/diseno-creatividad/BrandAdobeStock";
import { BrandAdobeFonts } from "./brand-icons/diseno-creatividad/BrandAdobeFonts";
import { BrandPhotoshopExpress } from "./brand-icons/diseno-creatividad/BrandPhotoshopExpress";
import { BrandCanva } from "./brand-icons/diseno-creatividad/BrandCanva";
import { BrandSketch } from "./brand-icons/diseno-creatividad/BrandSketch";
import { BrandDribbble } from "./brand-icons/diseno-creatividad/BrandDribbble";
import { BrandBehance } from "./brand-icons/diseno-creatividad/BrandBehance";
import { BrandBlender } from "./brand-icons/diseno-creatividad/BrandBlender";
import { BrandFramer } from "./brand-icons/diseno-creatividad/BrandFramer";
import { BrandWebflow } from "./brand-icons/diseno-creatividad/BrandWebflow";
import { BrandWix } from "./brand-icons/diseno-creatividad/BrandWix";
import { BrandSquarespace } from "./brand-icons/diseno-creatividad/BrandSquarespace";
import { BrandWordPress } from "./brand-icons/diseno-creatividad/BrandWordPress";
import { BrandAffinity } from "./brand-icons/diseno-creatividad/BrandAffinity";
import { BrandAudition } from "./brand-icons/diseno-creatividad/BrandAudition";
import { BrandAnimate } from "./brand-icons/diseno-creatividad/BrandAnimate";
import { BrandDreamweaver } from "./brand-icons/diseno-creatividad/BrandDreamweaver";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const icons: Record<string, IconComponent> = {
  "google": BrandGoogle,
  "apple": BrandApple,
  "microsoft": BrandMicrosoft,
  "meta": BrandMeta,
  "ibm": BrandIBM,
  "intel": BrandIntel,
  "amd": BrandAMD,
  "nvidia": BrandNvidia,
  "samsung": BrandSamsung,
  "sony": BrandSony,
  "huawei": BrandHuawei,
  "xiaomi": BrandXiaomi,
  "adobe": BrandAdobe,
  "anthropic": BrandAnthropic,
  "oppo": BrandOppo,
  "oneplus": BrandOnePlus,
  "motorola": BrandMotorola,
  "nokia": BrandNokia,
  "lg": BrandLG,
  "panasonic": BrandPanasonic,
  "android": BrandAndroid,
  "ios": BrandIOS,
  "windows": BrandWindows,
  "linux": BrandLinux,
  "ubuntu": BrandUbuntu,
  "oracle": BrandOracle,
  "cisco": BrandCisco,
  "qualcomm": BrandQualcomm,
  "arm": BrandArm,
  "zte": BrandZTE,
  "vivo": BrandVivo,
  "honor": BrandHonor,
  "macos": BrandMacOS,
  "debian": BrandDebian,
  "fedora": BrandFedora,
  "arch-linux": BrandArchLinux,
  "red-hat": BrandRedHat,
  "linux-mint": BrandLinuxMint,
  "docker": BrandDocker,
  "react": BrandReact,
  "nextdotjs": BrandNextJs,
  "nodedotjs": BrandNodeJs,
  "python": BrandPython,
  "typescript": BrandTypeScript,
  "vercel": BrandVercel,
  "npm": BrandNpm,
  "github-copilot": BrandGithubCopilot,
  "cloudflare": BrandCloudflare,
  "digitalocean": BrandDigitalOcean,
  "heroku": BrandHeroku,
  "netlify": BrandNetlify,
  "firebase": BrandFirebase,
  "supabase": BrandSupabase,
  "mongodb": BrandMongoDB,
  "postgresql": BrandPostgreSQL,
  "mysql": BrandMySQL,
  "redis": BrandRedis,
  "github": BrandGitHub,
  "gitlab": BrandGitLab,
  "bitbucket": BrandBitbucket,
  "vue": BrandVue,
  "angular": BrandAngular,
  "svelte": BrandSvelte,
  "tailwindcss": BrandTailwindCSS,
  "bootstrap": BrandBootstrap,
  "laravel": BrandLaravel,
  "django": BrandDjango,
  "flask": BrandFlask,
  "rust": BrandRust,
  "go": BrandGo,
  "java": BrandJava,
  "kotlin": BrandKotlin,
  "swift": BrandSwift,
  "php": BrandPHP,
  "ruby": BrandRuby,
  "javascript": BrandJavaScript,
  "c": BrandC,
  "c-plusplus": BrandCPlusPlus,
  "c-sharp": BrandCSharp,
  "dart": BrandDart,
  "flutter": BrandFlutter,
  "kubernetes": BrandKubernetes,
  "terraform": BrandTerraform,
  "ansible": BrandAnsible,
  "jenkins": BrandJenkins,
  "grafana": BrandGrafana,
  "prometheus": BrandPrometheus,
  "postman": BrandPostman,
  "yarn": BrandYarn,
  "webpack": BrandWebpack,
  "vite": BrandVite,
  "redux": BrandRedux,
  "express": BrandExpress,
  "graphql": BrandGraphQL,
  "sqlite": BrandSQLite,
  "mariadb": BrandMariaDB,
  "elasticsearch": BrandElasticsearch,
  "snowflake": BrandSnowflake,
  "aws": BrandAWS,
  "azure": BrandAzure,
  "google-cloud": BrandGoogleCloud,
  "unity": BrandUnity,
  "unreal-engine": BrandUnrealEngine,
  "godot": BrandGodot,
  "zoom": BrandZoom,
  "dropbox": BrandDropbox,
  "notion": BrandNotion,
  "trello": BrandTrello,
  "asana": BrandAsana,
  "atlassian": BrandAtlassian,
  "jira": BrandJira,
  "figma": BrandFigma,
  "mcafee": BrandMcAfee,
  "nordvpn": BrandNordVPN,
  "proton": BrandProton,
  "slack": BrandSlack,
  "skype": BrandSkype,
  "webex": BrandWebex,
  "evernote": BrandEvernote,
  "obsidian": BrandObsidian,
  "airtable": BrandAirtable,
  "monday": BrandMonday,
  "clickup": BrandClickUp,
  "miro": BrandMiro,
  "loom": BrandLoom,
  "calendly": BrandCalendly,
  "docusign": BrandDocuSign,
  "grammarly": BrandGrammarly,
  "1password": BrandOnePassword,
  "bitwarden": BrandBitwarden,
  "lastpass": BrandLastPass,
  "norton": BrandNorton,
  "kaspersky": BrandKaspersky,
  "avast": BrandAvast,
  "bitdefender": BrandBitdefender,
  "malwarebytes": BrandMalwarebytes,
  "expressvpn": BrandExpressVPN,
  "surfshark": BrandSurfshark,
  "proton-vpn": BrandProtonVPN,
  "salesforce": BrandSalesforce,
  "hubspot": BrandHubSpot,
  "mailchimp": BrandMailchimp,
  "zoho": BrandZoho,
  "intuit": BrandIntuit,
  "quickbooks": BrandQuickBooks,
  "xero": BrandXero,
  "gmail": BrandGmail,
  "microsoft-teams": BrandMicrosoftTeams,
  "microsoft-excel": BrandMicrosoftExcel,
  "microsoft-word": BrandMicrosoftWord,
  "microsoft-powerpoint": BrandMicrosoftPowerPoint,
  "microsoft-outlook": BrandMicrosoftOutlook,
  "microsoft-onedrive": BrandMicrosoftOneDrive,
  "firefox": BrandFirefox,
  "safari": BrandSafari,
  "opera": BrandOpera,
  "brave": BrandBrave,
  "google-chrome": BrandGoogleChrome,
  "microsoft-edge": BrandMicrosoftEdge,
  "chromium": BrandChromium,
  "vivaldi": BrandVivaldi,
  "tor-browser": BrandTorBrowser,
  "duckduckgo": BrandDuckDuckGo,
  "visa": BrandVisa,
  "mastercard": BrandMastercard,
  "paypal": BrandPayPal,
  "stripe": BrandStripe,
  "american-express": BrandAmericanExpress,
  "apple-pay": BrandApplePay,
  "google-pay": BrandGooglePay,
  "bitcoin": BrandBitcoin,
  "ethereum": BrandEthereum,
  "binance": BrandBinance,
  "coinbase": BrandCoinbase,
  "revolut": BrandRevolut,
  "wise": BrandWise,
  "square": BrandSquare,
  "chase": BrandChase,
  "hsbc": BrandHSBC,
  "bank-of-america": BrandBankOfAmerica,
  "wells-fargo": BrandWellsFargo,
  "bbva": BrandBBVA,
  "maestro": BrandMaestro,
  "discover": BrandDiscover,
  "capital-one": BrandCapitalOne,
  "citibank": BrandCitibank,
  "santander": BrandSantander,
  "barclays": BrandBarclays,
  "deutsche-bank": BrandDeutscheBank,
  "bnp-paribas": BrandBNPParibas,
  "n26": BrandN26,
  "monzo": BrandMonzo,
  "klarna": BrandKlarna,
  "venmo": BrandVenmo,
  "cash-app": BrandCashApp,
  "zelle": BrandZelle,
  "alipay": BrandAlipay,
  "samsung-pay": BrandSamsungPay,
  "payoneer": BrandPayoneer,
  "mercado-pago": BrandMercadoPago,
  "kraken": BrandKraken,
  "solana": BrandSolana,
  "cardano": BrandCardano,
  "dogecoin": BrandDogecoin,
  "litecoin": BrandLitecoin,
  "ripple": BrandRipple,
  "tether": BrandTether,
  "polkadot": BrandPolkadot,
  "avalanche": BrandAvalanche,
  "chainlink": BrandChainlink,
  "metamask": BrandMetaMask,
  "ledger": BrandLedger,
  "trezor": BrandTrezor,
  "robinhood": BrandRobinhood,
  "charles-schwab": BrandCharlesSchwab,
  "toyota": BrandToyota,
  "bmw": BrandBMW,
  "ford": BrandFord,
  "honda": BrandHonda,
  "audi": BrandAudi,
  "volkswagen": BrandVolkswagen,
  "ferrari": BrandFerrari,
  "porsche": BrandPorsche,
  "lamborghini": BrandLamborghini,
  "nissan": BrandNissan,
  "hyundai": BrandHyundai,
  "kia": BrandKia,
  "chevrolet": BrandChevrolet,
  "mazda": BrandMazda,
  "subaru": BrandSubaru,
  "jeep": BrandJeep,
  "tesla": BrandTesla,
  "mercedes-benz": BrandMercedesBenz,
  "volvo": BrandVolvo,
  "mini": BrandMini,
  "jaguar": BrandJaguar,
  "bentley": BrandBentley,
  "rolls-royce": BrandRollsRoyce,
  "bugatti": BrandBugatti,
  "mclaren": BrandMcLaren,
  "aston-martin": BrandAstonMartin,
  "maserati": BrandMaserati,
  "fiat": BrandFiat,
  "peugeot": BrandPeugeot,
  "renault": BrandRenault,
  "citroen": BrandCitroen,
  "skoda": BrandSkoda,
  "seat": BrandSeat,
  "suzuki": BrandSuzuki,
  "mitsubishi": BrandMitsubishi,
  "lexus": BrandLexus,
  "infiniti": BrandInfiniti,
  "acura": BrandAcura,
  "cadillac": BrandCadillac,
  "ram": BrandRam,
  "ducati": BrandDucati,
  "polestar": BrandPolestar,
  "rivian": BrandRivian,
  "lucid": BrandLucid,
  "lincoln-motor-company": BrandLincoln,
  "yamaha-motor-corporation": BrandYamahaMotor,
  "nike": BrandNike,
  "adidas": BrandAdidas,
  "puma": BrandPuma,
  "under-armour": BrandUnderArmour,
  "new-balance": BrandNewBalance,
  "reebok": BrandReebok,
  "zara": BrandZara,
  "hermes": BrandHermes,
  "dior": BrandDior,
  "handm": BrandHM,
  "uniqlo": BrandUniqlo,
  "converse": BrandConverse,
  "fila": BrandFila,
  "skechers": BrandSkechers,
  "the-north-face": BrandTheNorthFace,
  "coca-cola": BrandCocaCola,
  "mcdonalds": BrandMcDonalds,
  "starbucks": BrandStarbucks,
  "burger-king": BrandBurgerKing,
  "kfc": BrandKFC,
  "red-bull": BrandRedBull,
  "pepsi": BrandPepsi,
  "fanta": BrandFanta,
  "heineken": BrandHeineken,
  "pizza-hut": BrandPizzaHut,
  "dominos": BrandDominos,
  "subway": BrandSubway,
  "taco-bell": BrandTacoBell,
  "wendys": BrandWendys,
  "monster": BrandMonster,
  "heinz": BrandHeinz,
  "lipton": BrandLipton,
  "kelloggs": BrandKelloggs,
  "netflix": BrandNetflix,
  "hbo": BrandHBO,
  "hbo-max": BrandHboMax,
  "prime-video": BrandPrimeVideo,
  "hulu": BrandHulu,
  "xbox": BrandXbox,
  "nintendo": BrandNintendo,
  "epic-games": BrandEpicGames,
  "peacock": BrandPeacock,
  "crunchyroll": BrandCrunchyroll,
  "ubisoft": BrandUbisoft,
  "rockstar-games": BrandRockstarGames,
  "ea": BrandEA,
  "riot-games": BrandRiotGames,
  "spotify": BrandSpotify,
  "apple-music": BrandAppleMusic,
  "disney": BrandDisney,
  "disney-plus": BrandDisneyPlus,
  "paramountplus": BrandParamountPlus,
  "warner-bros": BrandWarnerBros,
  "soundcloud": BrandSoundCloud,
  "roku": BrandRoku,
  "steam": BrandSteam,
  "playstation": BrandPlayStation,
  "sega": BrandSega,
  "konami": BrandKonami,
  "square-enix": BrandSquareEnix,
  "valve": BrandValve,
  "roblox": BrandRoblox,
  "mojang": BrandMojang,
  "battledotnet": BrandBattleNet,
  "ebay": BrandeBay,
  "aliexpress": BrandAliExpress,
  "shopify": BrandShopify,
  "walmart": BrandWalmart,
  "alibaba": BrandAlibaba,
  "etsy": BrandEtsy,
  "ikea": BrandIkea,
  "target": BrandTarget,
  "rakuten": BrandRakuten,
  "amazon": BrandAmazon,
  "mercado-libre": BrandMercadoLibre,
  "wish": BrandWish,
  "costco": BrandCostco,
  "best-buy": BrandBestBuy,
  "home-depot": BrandHomeDepot,
  "lowes": BrandLowes,
  "carrefour": BrandCarrefour,
  "lidl": BrandLidl,
  "tesco": BrandTesco,
  "zalando": BrandZalando,
  "coupang": BrandCoupang,
  "shopee": BrandShopee,
  "mercadona": BrandMercadona,
  "razer": BrandRazer,
  "asus": BrandAsus,
  "acer": BrandAcer,
  "dell": BrandDell,
  "hp": BrandHP,
  "lenovo": BrandLenovo,
  "nikon": BrandNikon,
  "garmin": BrandGarmin,
  "dji": BrandDJI,
  "bose": BrandBose,
  "jbl": BrandJBL,
  "corsair": BrandCorsair,
  "hyperx": BrandHyperX,
  "steelseries": BrandSteelSeries,
  "msi": BrandMSI,
  "toshiba": BrandToshiba,
  "epson": BrandEpson,
  "fujifilm": BrandFujifilm,
  "sonos": BrandSonos,
  "beats": BrandBeats,
  "sennheiser": BrandSennheiser,
  "western-digital": BrandWesternDigital,
  "seagate": BrandSeagate,
  "sandisk": BrandSanDisk,
  "kingston-technology": BrandKingston,
  "ubiquiti": BrandUbiquiti,
  "tp-link": BrandTPLink,
  "netgear": BrandNetgear,
  "fitbit": BrandFitbit,
  "oculus": BrandOculus,
  "uber": BrandUber,
  "airbnb": BrandAirbnb,
  "lyft": BrandLyft,
  "delta": BrandDelta,
  "emirates": BrandEmirates,
  "tripadvisor": BrandTripadvisor,
  "expedia": BrandExpedia,
  "fedex": BrandFedEx,
  "dhl": BrandDHL,
  "ups": BrandUPS,
  "shell": BrandShell,
  "lufthansa": BrandLufthansa,
  "british-airways": BrandBritishAirways,
  "air-france": BrandAirFrance,
  "klm": BrandKLM,
  "qatar-airways": BrandQatarAirways,
  "ryanair": BrandRyanair,
  "easyjet": BrandEasyJet,
  "american-airlines": BrandAmericanAirlines,
  "united-airlines": BrandUnitedAirlines,
  "southwest-airlines": BrandSouthwestAirlines,
  "iberia": BrandIberia,
  "avianca": BrandAvianca,
  "bookingdotcom": BrandBooking,
  "hilton": BrandHilton,
  "marriott": BrandMarriott,
  "bolt": BrandBolt,
  "grab": BrandGrab,
  "uber-eats": BrandUberEats,
  "doordash": BrandDoorDash,
  "glovo": BrandGlovo,
  "just-eat": BrandJustEat,
  "deliveroo": BrandDeliveroo,
  "waze": BrandWaze,
  "google-maps": BrandGoogleMaps,
  "facebook": BrandFacebook,
  "instagram": BrandInstagram,
  "whatsapp": BrandWhatsApp,
  "x": BrandX,
  "twitter": BrandTwitter,
  "linkedin": BrandLinkedIn,
  "tiktok": BrandTikTok,
  "snapchat": BrandSnapchat,
  "pinterest": BrandPinterest,
  "reddit": BrandReddit,
  "discord": BrandDiscord,
  "telegram": BrandTelegram,
  "signal": BrandSignal,
  "youtube": BrandYouTube,
  "twitch": BrandTwitch,
  "threads": BrandThreads,
  "tumblr": BrandTumblr,
  "wechat": BrandWeChat,
  "line": BrandLine,
  "viber": BrandViber,
  "medium": BrandMedium,
  "quora": BrandQuora,
  "vimeo": BrandVimeo,
  "tinder": BrandTinder,
  "openai": BrandOpenAI,
  "gemini": BrandGemini,
  "perplexity": BrandPerplexity,
  "mistral": BrandMistral,
  "deepseek": BrandDeepSeek,
  "hugging-face": BrandHuggingFace,
  "claude": BrandClaude,
  "grok": BrandGrok,
  "midjourney": BrandMidjourney,
  "ollama": BrandOllama,
  "cohere": BrandCohere,
  "groq": BrandGroq,
  "replicate": BrandReplicate,
  "langchain": BrandLangChain,
  "pytorch": BrandPyTorch,
  "tensorflow": BrandTensorFlow,
  "kaggle": BrandKaggle,
  "stability-ai": BrandStabilityAI,
  "microsoft-copilot": BrandCopilot,
  "photoshop": BrandPhotoshop,
  "illustrator": BrandIllustrator,
  "premierepro": BrandPremierePro,
  "after-effects": BrandAfterEffects,
  "lightroom": BrandLightroom,
  "indesign": BrandInDesign,
  "acrobat-reader": BrandAcrobatReader,
  "adobe-creative-cloud": BrandAdobeCreativeCloud,
  "adobe-stock": BrandAdobeStock,
  "adobe-fonts": BrandAdobeFonts,
  "photoshop-express": BrandPhotoshopExpress,
  "canva": BrandCanva,
  "sketch": BrandSketch,
  "dribbble": BrandDribbble,
  "behance": BrandBehance,
  "blender": BrandBlender,
  "framer": BrandFramer,
  "webflow": BrandWebflow,
  "wix": BrandWix,
  "squarespace": BrandSquarespace,
  "wordpress": BrandWordPress,
  "affinity": BrandAffinity,
  "audition": BrandAudition,
  "animate": BrandAnimate,
  "dreamweaver": BrandDreamweaver,
};

/** Alias irregulares → clave real de `icons`. */
const aliases: Record<string, string> = {
  "next": "nextdotjs",
  "nextjs": "nextdotjs",
  "node": "nodedotjs",
  "nodejs": "nodedotjs",
  "mercedes": "mercedes-benz",
  "benz": "mercedes-benz",
  "amex": "american-express",
  "mcdonald": "mcdonalds",
  "mcdonald-s": "mcdonalds",
  "rockstar": "rockstar-games",
  "bofa": "bank-of-america",
  "copilot": "github-copilot",
  "open-ai": "openai",
  "chrome": "google-chrome",
  "edge": "microsoft-edge",
  "hm": "handm",
  "h&m": "handm",
  "booking": "bookingdotcom",
  "battlenet": "battledotnet",
  "battle-net": "battledotnet",
  "paramount": "paramountplus",
  "onepassword": "1password",
  "kingston": "kingston-technology",
  "lincoln": "lincoln-motor-company",
  "yamaha": "yamaha-motor-corporation",
  "qatar": "qatar-airways",
  "united": "united-airlines",
  "southwest": "southwest-airlines",
  "tailwind": "tailwindcss",
  "csharp": "c-sharp",
  "c#": "c-sharp",
  "cpp": "c-plusplus",
  "c++": "c-plusplus",
  "gcp": "google-cloud",
  "acrobat": "acrobat-reader",
  "creative-cloud": "adobe-creative-cloud",
  "teams": "microsoft-teams",
  "excel": "microsoft-excel",
  "word": "microsoft-word",
  "powerpoint": "microsoft-powerpoint",
  "outlook": "microsoft-outlook",
  "onedrive": "microsoft-onedrive",
  "kellogg": "kelloggs",
  "ps": "photoshop",
  "ai": "illustrator",
  "xai": "grok",
  "sketchapp": "sketch",
};

/** Versión sin guiones: "applepay" → "apple-pay", "unrealengine" → "unreal-engine". */
/** Versión sin guiones: "applepay" → "apple-pay", "unrealengine" → "unreal-engine". */
const compact: Record<string, string> = {};
for (const key of Object.keys(icons)) {
  compact[key.replace(/-/g, "")] = key;
}
/** Devuelve el nombre normalizado ("google", "nike", ...) o null si no existe. */
export function getBrandIconType(name: string): string | null {
  const key = name.toLowerCase().trim().replace(/[\s_]+/g, "-");
  const clean = aliases[key] ?? (icons[key] ? key : compact[key.replace(/-/g, "")]);
  return clean && icons[clean] ? clean : null;
}

interface BrandIconProps extends SVGProps<SVGSVGElement> {
  /** Nombre de la marca, por ejemplo "google", "nike" o "photoshop". */
  name: string;
}

export default function BrandIcon({ name, ...props }: BrandIconProps) {
  const key = getBrandIconType(name);
  if (!key) return null;
  const Icon = icons[key];
  return <Icon {...props} />;
}
