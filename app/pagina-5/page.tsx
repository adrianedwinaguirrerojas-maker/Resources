"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import gsap from "gsap";
import "./flags.css";
import Sidebar from "../components/Sidebar";
import "@resourcess/resources/dist/index.css";


import {
  FlagBermuda1x1,
  FlagBermuda4x3,
  FlagCanada1x1,
  FlagCanada4x3,
  FlagGreenland1x1,
  FlagGreenland4x3,
  FlagMexico1x1,
  FlagMexico4x3,
  FlagUnitedStatesMinorOutlyingIslands1x1,
  FlagUnitedStatesMinorOutlyingIslands4x3,
  FlagUnitedStatesOfAmerica1x1,
  FlagUnitedStatesOfAmerica4x3,
  FlagBelize1x1,
  FlagBelize4x3,
  FlagCostaRica1x1,
  FlagCostaRica4x3,
  FlagElSalvador1x1,
  FlagElSalvador4x3,
  FlagGuatemala1x1,
  FlagGuatemala4x3,
  FlagHonduras1x1,
  FlagHonduras4x3,
  FlagNicaragua1x1,
  FlagNicaragua4x3,
  FlagPanama1x1,
  FlagPanama4x3,
  FlagAnguilla1x1,
  FlagAnguilla4x3,
  FlagAntiguaAndBarbuda1x1,
  FlagAntiguaAndBarbuda4x3,
  FlagBahamas1x1,
  FlagBahamas4x3,
  FlagBarbados1x1,
  FlagBarbados4x3,
  FlagCaymanIslands1x1,
  FlagCaymanIslands4x3,
  FlagCuba1x1,
  FlagCuba4x3,
  FlagDominica1x1,
  FlagDominica4x3,
  FlagDominicanRepublic1x1,
  FlagDominicanRepublic4x3,
  FlagGrenada1x1,
  FlagGrenada4x3,
  FlagGuadeloupe1x1,
  FlagGuadeloupe4x3,
  FlagHaiti1x1,
  FlagHaiti4x3,
  FlagJamaica1x1,
  FlagJamaica4x3,
  FlagMartinique1x1,
  FlagMartinique4x3,
  FlagMontserrat1x1,
  FlagMontserrat4x3,
  FlagPuertoRico1x1,
  FlagPuertoRico4x3,
  FlagSaintBarthelemy1x1,
  FlagSaintBarthelemy4x3,
  FlagSaintKittsAndNevis1x1,
  FlagSaintKittsAndNevis4x3,
  FlagSaintLucia1x1,
  FlagSaintLucia4x3,
  FlagSaintMartin1x1,
  FlagSaintMartin4x3,
  FlagSaintPierreAndMiquelon1x1,
  FlagSaintPierreAndMiquelon4x3,
  FlagSaintVincentAndTheGrenadines1x1,
  FlagSaintVincentAndTheGrenadines4x3,
  FlagSintMaarten1x1,
  FlagSintMaarten4x3,
  FlagTurksAndCaicosIslands1x1,
  FlagTurksAndCaicosIslands4x3,
  FlagVirginIslandsBritish1x1,
  FlagVirginIslandsBritish4x3,
  FlagVirginIslandsUS1x1,
  FlagVirginIslandsUS4x3,
  FlagArgentina1x1,
  FlagArgentina4x3,
  FlagAruba1x1,
  FlagAruba4x3,
  FlagBolivia1x1,
  FlagBolivia4x3,
  FlagBonaireSintEustatiusAndSaba1x1,
  FlagBonaireSintEustatiusAndSaba4x3,
  FlagBrazil1x1,
  FlagBrazil4x3,
  FlagChile1x1,
  FlagChile4x3,
  FlagColombia1x1,
  FlagColombia4x3,
  FlagCuracao1x1,
  FlagCuracao4x3,
  FlagEcuador1x1,
  FlagEcuador4x3,
  FlagFalklandIslands1x1,
  FlagFalklandIslands4x3,
  FlagFrenchGuiana1x1,
  FlagFrenchGuiana4x3,
  FlagGuyana1x1,
  FlagGuyana4x3,
  FlagParaguay1x1,
  FlagParaguay4x3,
  FlagPeru1x1,
  FlagPeru4x3,
  FlagSuriname1x1,
  FlagSuriname4x3,
  FlagTrinidadAndTobago1x1,
  FlagTrinidadAndTobago4x3,
  FlagUruguay1x1,
  FlagUruguay4x3,
  FlagVenezuela1x1,
  FlagVenezuela4x3,
  FlagAlandIslands1x1,
  FlagAlandIslands4x3,
  FlagAlbania1x1,
  FlagAlbania4x3,
  FlagAndorra1x1,
  FlagAndorra4x3,
  FlagAustria1x1,
  FlagAustria4x3,
  FlagBelarus1x1,
  FlagBelarus4x3,
  FlagBelgium1x1,
  FlagBelgium4x3,
  FlagBosniaAndHerzegovina1x1,
  FlagBosniaAndHerzegovina4x3,
  FlagBulgaria1x1,
  FlagBulgaria4x3,
  FlagCroatia1x1,
  FlagCroatia4x3,
  FlagCyprus1x1,
  FlagCyprus4x3,
  FlagCzechRepublic1x1,
  FlagCzechRepublic4x3,
  FlagDenmark1x1,
  FlagDenmark4x3,
  FlagEngland1x1,
  FlagEngland4x3,
  FlagEstonia1x1,
  FlagEstonia4x3,
  FlagFaroeIslands1x1,
  FlagFaroeIslands4x3,
  FlagFinland1x1,
  FlagFinland4x3,
  FlagFrance1x1,
  FlagFrance4x3,
  FlagGermany1x1,
  FlagGermany4x3,
  FlagGibraltar1x1,
  FlagGibraltar4x3,
  FlagGreece1x1,
  FlagGreece4x3,
  FlagGuernsey1x1,
  FlagGuernsey4x3,
  FlagHolySee1x1,
  FlagHolySee4x3,
  FlagHungary1x1,
  FlagHungary4x3,
  FlagIceland1x1,
  FlagIceland4x3,
  FlagIreland1x1,
  FlagIreland4x3,
  FlagIsleOfMan1x1,
  FlagIsleOfMan4x3,
  FlagItaly1x1,
  FlagItaly4x3,
  FlagJersey1x1,
  FlagJersey4x3,
  FlagKosovo1x1,
  FlagKosovo4x3,
  FlagLatvia1x1,
  FlagLatvia4x3,
  FlagLiechtenstein1x1,
  FlagLiechtenstein4x3,
  FlagLithuania1x1,
  FlagLithuania4x3,
  FlagLuxembourg1x1,
  FlagLuxembourg4x3,
  FlagMalta1x1,
  FlagMalta4x3,
  FlagMoldova1x1,
  FlagMoldova4x3,
  FlagMonaco1x1,
  FlagMonaco4x3,
  FlagMontenegro1x1,
  FlagMontenegro4x3,
  FlagNetherlands1x1,
  FlagNetherlands4x3,
  FlagNorthMacedonia1x1,
  FlagNorthMacedonia4x3,
  FlagNorthernIreland1x1,
  FlagNorthernIreland4x3,
  FlagNorway1x1,
  FlagNorway4x3,
  FlagPoland1x1,
  FlagPoland4x3,
  FlagPortugal1x1,
  FlagPortugal4x3,
  FlagRomania1x1,
  FlagRomania4x3,
  FlagRussia1x1,
  FlagRussia4x3,
  FlagSanMarino1x1,
  FlagSanMarino4x3,
  FlagScotland1x1,
  FlagScotland4x3,
  FlagSerbia1x1,
  FlagSerbia4x3,
  FlagSlovakia1x1,
  FlagSlovakia4x3,
  FlagSlovenia1x1,
  FlagSlovenia4x3,
  FlagSpain1x1,
  FlagSpain4x3,
  FlagSvalbardAndJanMayen1x1,
  FlagSvalbardAndJanMayen4x3,
  FlagSweden1x1,
  FlagSweden4x3,
  FlagSwitzerland1x1,
  FlagSwitzerland4x3,
  FlagUkraine1x1,
  FlagUkraine4x3,
  FlagUnitedKingdom1x1,
  FlagUnitedKingdom4x3,
  FlagWales1x1,
  FlagWales4x3,
  FlagAlgeria1x1,
  FlagAlgeria4x3,
  FlagAngola1x1,
  FlagAngola4x3,
  FlagAscensionIsland1x1,
  FlagAscensionIsland4x3,
  FlagBenin1x1,
  FlagBenin4x3,
  FlagBotswana1x1,
  FlagBotswana4x3,
  FlagBurkinaFaso1x1,
  FlagBurkinaFaso4x3,
  FlagBurundi1x1,
  FlagBurundi4x3,
  FlagCaboVerde1x1,
  FlagCaboVerde4x3,
  FlagCameroon1x1,
  FlagCameroon4x3,
  FlagCentralAfricanRepublic1x1,
  FlagCentralAfricanRepublic4x3,
  FlagChad1x1,
  FlagChad4x3,
  FlagComoros1x1,
  FlagComoros4x3,
  FlagCoteDIvoire1x1,
  FlagCoteDIvoire4x3,
  FlagDemocraticRepublicOfTheCongo1x1,
  FlagDemocraticRepublicOfTheCongo4x3,
  FlagDjibouti1x1,
  FlagDjibouti4x3,
  FlagEgypt1x1,
  FlagEgypt4x3,
  FlagEquatorialGuinea1x1,
  FlagEquatorialGuinea4x3,
  FlagEritrea1x1,
  FlagEritrea4x3,
  FlagEswatini1x1,
  FlagEswatini4x3,
  FlagEthiopia1x1,
  FlagEthiopia4x3,
  FlagFrenchSouthernTerritories1x1,
  FlagFrenchSouthernTerritories4x3,
  FlagGabon1x1,
  FlagGabon4x3,
  FlagGambia1x1,
  FlagGambia4x3,
  FlagGhana1x1,
  FlagGhana4x3,
  FlagGuinea1x1,
  FlagGuinea4x3,
  FlagGuineaBissau1x1,
  FlagGuineaBissau4x3,
  FlagKenya1x1,
  FlagKenya4x3,
  FlagLesotho1x1,
  FlagLesotho4x3,
  FlagLiberia1x1,
  FlagLiberia4x3,
  FlagLibya1x1,
  FlagLibya4x3,
  FlagMadagascar1x1,
  FlagMadagascar4x3,
  FlagMalawi1x1,
  FlagMalawi4x3,
  FlagMali1x1,
  FlagMali4x3,
  FlagMauritania1x1,
  FlagMauritania4x3,
  FlagMauritius1x1,
  FlagMauritius4x3,
  FlagMayotte1x1,
  FlagMayotte4x3,
  FlagMorocco1x1,
  FlagMorocco4x3,
  FlagMozambique1x1,
  FlagMozambique4x3,
  FlagNamibia1x1,
  FlagNamibia4x3,
  FlagNiger1x1,
  FlagNiger4x3,
  FlagNigeria1x1,
  FlagNigeria4x3,
  FlagRepublicOfTheCongo1x1,
  FlagRepublicOfTheCongo4x3,
  FlagReunion1x1,
  FlagReunion4x3,
  FlagRwanda1x1,
  FlagRwanda4x3,
  FlagSaintHelena1x1,
  FlagSaintHelena4x3,
  FlagSaintHelenaAscensionAndTristanDaCunha1x1,
  FlagSaintHelenaAscensionAndTristanDaCunha4x3,
  FlagSaoTomeAndPrincipe1x1,
  FlagSaoTomeAndPrincipe4x3,
  FlagSenegal1x1,
  FlagSenegal4x3,
  FlagSeychelles1x1,
  FlagSeychelles4x3,
  FlagSierraLeone1x1,
  FlagSierraLeone4x3,
  FlagSomalia1x1,
  FlagSomalia4x3,
  FlagSouthAfrica1x1,
  FlagSouthAfrica4x3,
  FlagSouthSudan1x1,
  FlagSouthSudan4x3,
  FlagSudan1x1,
  FlagSudan4x3,
  FlagTanzania1x1,
  FlagTanzania4x3,
  FlagTogo1x1,
  FlagTogo4x3,
  FlagTristanDaCunha1x1,
  FlagTristanDaCunha4x3,
  FlagTunisia1x1,
  FlagTunisia4x3,
  FlagUganda1x1,
  FlagUganda4x3,
  FlagWesternSahara1x1,
  FlagWesternSahara4x3,
  FlagZambia1x1,
  FlagZambia4x3,
  FlagZimbabwe1x1,
  FlagZimbabwe4x3,
  FlagAfghanistan1x1,
  FlagAfghanistan4x3,
  FlagArmenia1x1,
  FlagArmenia4x3,
  FlagAzerbaijan1x1,
  FlagAzerbaijan4x3,
  FlagBahrain1x1,
  FlagBahrain4x3,
  FlagBangladesh1x1,
  FlagBangladesh4x3,
  FlagBhutan1x1,
  FlagBhutan4x3,
  FlagBritishIndianOceanTerritory1x1,
  FlagBritishIndianOceanTerritory4x3,
  FlagBruneiDarussalam1x1,
  FlagBruneiDarussalam4x3,
  FlagCambodia1x1,
  FlagCambodia4x3,
  FlagChina1x1,
  FlagChina4x3,
  FlagChristmasIsland1x1,
  FlagChristmasIsland4x3,
  FlagCocosKeelingIslands1x1,
  FlagCocosKeelingIslands4x3,
  FlagGeorgia1x1,
  FlagGeorgia4x3,
  FlagHongKong1x1,
  FlagHongKong4x3,
  FlagIndia1x1,
  FlagIndia4x3,
  FlagIndonesia1x1,
  FlagIndonesia4x3,
  FlagIran1x1,
  FlagIran4x3,
  FlagIraq1x1,
  FlagIraq4x3,
  FlagIsrael1x1,
  FlagIsrael4x3,
  FlagJapan1x1,
  FlagJapan4x3,
  FlagJordan1x1,
  FlagJordan4x3,
  FlagKazakhstan1x1,
  FlagKazakhstan4x3,
  FlagKuwait1x1,
  FlagKuwait4x3,
  FlagKyrgyzstan1x1,
  FlagKyrgyzstan4x3,
  FlagLaos1x1,
  FlagLaos4x3,
  FlagLebanon1x1,
  FlagLebanon4x3,
  FlagMacau1x1,
  FlagMacau4x3,
  FlagMalaysia1x1,
  FlagMalaysia4x3,
  FlagMaldives1x1,
  FlagMaldives4x3,
  FlagMongolia1x1,
  FlagMongolia4x3,
  FlagMyanmar1x1,
  FlagMyanmar4x3,
  FlagNepal1x1,
  FlagNepal4x3,
  FlagNorthKorea1x1,
  FlagNorthKorea4x3,
  FlagOman1x1,
  FlagOman4x3,
  FlagPakistan1x1,
  FlagPakistan4x3,
  FlagPhilippines1x1,
  FlagPhilippines4x3,
  FlagQatar1x1,
  FlagQatar4x3,
  FlagSaudiArabia1x1,
  FlagSaudiArabia4x3,
  FlagSingapore1x1,
  FlagSingapore4x3,
  FlagSouthKorea1x1,
  FlagSouthKorea4x3,
  FlagSriLanka1x1,
  FlagSriLanka4x3,
  FlagStateOfPalestine1x1,
  FlagStateOfPalestine4x3,
  FlagSyria1x1,
  FlagSyria4x3,
  FlagTaiwan1x1,
  FlagTaiwan4x3,
  FlagTajikistan1x1,
  FlagTajikistan4x3,
  FlagThailand1x1,
  FlagThailand4x3,
  FlagTimorLeste1x1,
  FlagTimorLeste4x3,
  FlagTurkiye1x1,
  FlagTurkiye4x3,
  FlagTurkmenistan1x1,
  FlagTurkmenistan4x3,
  FlagUnitedArabEmirates1x1,
  FlagUnitedArabEmirates4x3,
  FlagUzbekistan1x1,
  FlagUzbekistan4x3,
  FlagVietnam1x1,
  FlagVietnam4x3,
  FlagYemen1x1,
  FlagYemen4x3,
  FlagAmericanSamoa1x1,
  FlagAmericanSamoa4x3,
  FlagAustralia1x1,
  FlagAustralia4x3,
  FlagCookIslands1x1,
  FlagCookIslands4x3,
  FlagFederatedStatesOfMicronesia1x1,
  FlagFederatedStatesOfMicronesia4x3,
  FlagFiji1x1,
  FlagFiji4x3,
  FlagFrenchPolynesia1x1,
  FlagFrenchPolynesia4x3,
  FlagGuam1x1,
  FlagGuam4x3,
  FlagKiribati1x1,
  FlagKiribati4x3,
  FlagMarshallIslands1x1,
  FlagMarshallIslands4x3,
  FlagNauru1x1,
  FlagNauru4x3,
  FlagNewCaledonia1x1,
  FlagNewCaledonia4x3,
  FlagNewZealand1x1,
  FlagNewZealand4x3,
  FlagNiue1x1,
  FlagNiue4x3,
  FlagNorfolkIsland1x1,
  FlagNorfolkIsland4x3,
  FlagNorthernMarianaIslands1x1,
  FlagNorthernMarianaIslands4x3,
  FlagPalau1x1,
  FlagPalau4x3,
  FlagPapuaNewGuinea1x1,
  FlagPapuaNewGuinea4x3,
  FlagPitcairn1x1,
  FlagPitcairn4x3,
  FlagSamoa1x1,
  FlagSamoa4x3,
  FlagSolomonIslands1x1,
  FlagSolomonIslands4x3,
  FlagTokelau1x1,
  FlagTokelau4x3,
  FlagTonga1x1,
  FlagTonga4x3,
  FlagTuvalu1x1,
  FlagTuvalu4x3,
  FlagVanuatu1x1,
  FlagVanuatu4x3,
  FlagWallisAndFutuna1x1,
  FlagWallisAndFutuna4x3,
  FlagAssociationOfSoutheastAsianNations1x1,
  FlagAssociationOfSoutheastAsianNations4x3,
  FlagBasqueCountry1x1,
  FlagBasqueCountry4x3,
  FlagBouvetIsland1x1,
  FlagBouvetIsland4x3,
  FlagCanaryIslands1x1,
  FlagCanaryIslands4x3,
  FlagCatalonia1x1,
  FlagCatalonia4x3,
  FlagCentralEuropeanFreeTradeAgreement1x1,
  FlagCentralEuropeanFreeTradeAgreement4x3,
  FlagClippertonIsland1x1,
  FlagClippertonIsland4x3,
  FlagDiegoGarcia1x1,
  FlagDiegoGarcia4x3,
  FlagEastAfricanCommunity1x1,
  FlagEastAfricanCommunity4x3,
  FlagEurope1x1,
  FlagEurope4x3,
  FlagGalicia1x1,
  FlagGalicia4x3,
  FlagLeagueOfArabStates1x1,
  FlagLeagueOfArabStates4x3,
  FlagPacificCommunity1x1,
  FlagPacificCommunity4x3,
  FlagUnitedNations1x1,
  FlagUnitedNations4x3,
  FlagUnknown1x1,
  FlagUnknown4x3,
  FlagAntarctica1x1,
  FlagAntarctica4x3,
  FlagHeardIslandAndMcDonaldIslands1x1,
  FlagHeardIslandAndMcDonaldIslands4x3,
  FlagSouthGeorgiaAndTheSouthSandwichIslands1x1,
  FlagSouthGeorgiaAndTheSouthSandwichIslands4x3,
  SvgDocumentation,
} from "@resourcess/resources";

type Continent =
  | "The Americas"
  | "Europe"
  | "Asia"
  | "Africa"
  | "Oceania"
  | "Organizaciones"
  | "Antartida"
  | "Otros";

interface Country {
  name: string;
  flag1x1: ComponentType;
  flag4x3: ComponentType;
}

const countries: Record<Continent, Country[]> = {
  "The Americas": [
    { name: "Bermuda", flag1x1: FlagBermuda1x1, flag4x3: FlagBermuda4x3 },
    { name: "Canada", flag1x1: FlagCanada1x1, flag4x3: FlagCanada4x3 },
    { name: "Greenland", flag1x1: FlagGreenland1x1, flag4x3: FlagGreenland4x3 },
    { name: "Mexico", flag1x1: FlagMexico1x1, flag4x3: FlagMexico4x3 },
    {
      name: "United States Minor Outlying Islands",
      flag1x1: FlagUnitedStatesMinorOutlyingIslands1x1,
      flag4x3: FlagUnitedStatesMinorOutlyingIslands4x3,
    },
    {
      name: "United States of America",
      flag1x1: FlagUnitedStatesOfAmerica1x1,
      flag4x3: FlagUnitedStatesOfAmerica4x3,
    },
    { name: "Belize", flag1x1: FlagBelize1x1, flag4x3: FlagBelize4x3 },
    {
      name: "Costa Rica",
      flag1x1: FlagCostaRica1x1,
      flag4x3: FlagCostaRica4x3,
    },
    {
      name: "El Salvador",
      flag1x1: FlagElSalvador1x1,
      flag4x3: FlagElSalvador4x3,
    },
    { name: "Guatemala", flag1x1: FlagGuatemala1x1, flag4x3: FlagGuatemala4x3 },
    { name: "Honduras", flag1x1: FlagHonduras1x1, flag4x3: FlagHonduras4x3 },
    { name: "Nicaragua", flag1x1: FlagNicaragua1x1, flag4x3: FlagNicaragua4x3 },
    { name: "Panama", flag1x1: FlagPanama1x1, flag4x3: FlagPanama4x3 },
    { name: "Anguilla", flag1x1: FlagAnguilla1x1, flag4x3: FlagAnguilla4x3 },
    {
      name: "Antigua and Barbuda",
      flag1x1: FlagAntiguaAndBarbuda1x1,
      flag4x3: FlagAntiguaAndBarbuda4x3,
    },
    { name: "Bahamas", flag1x1: FlagBahamas1x1, flag4x3: FlagBahamas4x3 },
    { name: "Barbados", flag1x1: FlagBarbados1x1, flag4x3: FlagBarbados4x3 },
    {
      name: "Cayman Islands",
      flag1x1: FlagCaymanIslands1x1,
      flag4x3: FlagCaymanIslands4x3,
    },
    { name: "Cuba", flag1x1: FlagCuba1x1, flag4x3: FlagCuba4x3 },
    { name: "Dominica", flag1x1: FlagDominica1x1, flag4x3: FlagDominica4x3 },
    {
      name: "Dominican Republic",
      flag1x1: FlagDominicanRepublic1x1,
      flag4x3: FlagDominicanRepublic4x3,
    },
    { name: "Grenada", flag1x1: FlagGrenada1x1, flag4x3: FlagGrenada4x3 },
    {
      name: "Guadeloupe",
      flag1x1: FlagGuadeloupe1x1,
      flag4x3: FlagGuadeloupe4x3,
    },
    { name: "Haiti", flag1x1: FlagHaiti1x1, flag4x3: FlagHaiti4x3 },
    { name: "Jamaica", flag1x1: FlagJamaica1x1, flag4x3: FlagJamaica4x3 },
    {
      name: "Martinique",
      flag1x1: FlagMartinique1x1,
      flag4x3: FlagMartinique4x3,
    },
    {
      name: "Montserrat",
      flag1x1: FlagMontserrat1x1,
      flag4x3: FlagMontserrat4x3,
    },
    {
      name: "Puerto Rico",
      flag1x1: FlagPuertoRico1x1,
      flag4x3: FlagPuertoRico4x3,
    },
    {
      name: "Saint Barthélemy",
      flag1x1: FlagSaintBarthelemy1x1,
      flag4x3: FlagSaintBarthelemy4x3,
    },
    {
      name: "Saint Kitts and Nevis",
      flag1x1: FlagSaintKittsAndNevis1x1,
      flag4x3: FlagSaintKittsAndNevis4x3,
    },
    {
      name: "Saint Lucia",
      flag1x1: FlagSaintLucia1x1,
      flag4x3: FlagSaintLucia4x3,
    },
    {
      name: "Saint Martin",
      flag1x1: FlagSaintMartin1x1,
      flag4x3: FlagSaintMartin4x3,
    },
    {
      name: "Saint Pierre and Miquelon",
      flag1x1: FlagSaintPierreAndMiquelon1x1,
      flag4x3: FlagSaintPierreAndMiquelon4x3,
    },
    {
      name: "Saint Vincent and the Grenadines",
      flag1x1: FlagSaintVincentAndTheGrenadines1x1,
      flag4x3: FlagSaintVincentAndTheGrenadines4x3,
    },
    {
      name: "Sint Maarten",
      flag1x1: FlagSintMaarten1x1,
      flag4x3: FlagSintMaarten4x3,
    },
    {
      name: "Turks and Caicos Islands",
      flag1x1: FlagTurksAndCaicosIslands1x1,
      flag4x3: FlagTurksAndCaicosIslands4x3,
    },
    {
      name: "British Virgin Islands",
      flag1x1: FlagVirginIslandsBritish1x1,
      flag4x3: FlagVirginIslandsBritish4x3,
    },
    {
      name: "U.S. Virgin Islands",
      flag1x1: FlagVirginIslandsUS1x1,
      flag4x3: FlagVirginIslandsUS4x3,
    },
    { name: "Argentina", flag1x1: FlagArgentina1x1, flag4x3: FlagArgentina4x3 },
    { name: "Aruba", flag1x1: FlagAruba1x1, flag4x3: FlagAruba4x3 },
    { name: "Bolivia", flag1x1: FlagBolivia1x1, flag4x3: FlagBolivia4x3 },
    {
      name: "Bonaire Sint Eustatius and Saba",
      flag1x1: FlagBonaireSintEustatiusAndSaba1x1,
      flag4x3: FlagBonaireSintEustatiusAndSaba4x3,
    },
    { name: "Brazil", flag1x1: FlagBrazil1x1, flag4x3: FlagBrazil4x3 },
    { name: "Chile", flag1x1: FlagChile1x1, flag4x3: FlagChile4x3 },
    { name: "Colombia", flag1x1: FlagColombia1x1, flag4x3: FlagColombia4x3 },
    { name: "Curacao", flag1x1: FlagCuracao1x1, flag4x3: FlagCuracao4x3 },
    { name: "Ecuador", flag1x1: FlagEcuador1x1, flag4x3: FlagEcuador4x3 },
    {
      name: "Falkland Islands",
      flag1x1: FlagFalklandIslands1x1,
      flag4x3: FlagFalklandIslands4x3,
    },
    {
      name: "French Guiana",
      flag1x1: FlagFrenchGuiana1x1,
      flag4x3: FlagFrenchGuiana4x3,
    },
    { name: "Guyana", flag1x1: FlagGuyana1x1, flag4x3: FlagGuyana4x3 },
    { name: "Paraguay", flag1x1: FlagParaguay1x1, flag4x3: FlagParaguay4x3 },
    { name: "Peru", flag1x1: FlagPeru1x1, flag4x3: FlagPeru4x3 },
    { name: "Suriname", flag1x1: FlagSuriname1x1, flag4x3: FlagSuriname4x3 },
    {
      name: "Trinidad and Tobago",
      flag1x1: FlagTrinidadAndTobago1x1,
      flag4x3: FlagTrinidadAndTobago4x3,
    },
    { name: "Uruguay", flag1x1: FlagUruguay1x1, flag4x3: FlagUruguay4x3 },
    { name: "Venezuela", flag1x1: FlagVenezuela1x1, flag4x3: FlagVenezuela4x3 },
  ],
  Europe: [
    {
      name: "Åland Islands",
      flag1x1: FlagAlandIslands1x1,
      flag4x3: FlagAlandIslands4x3,
    },
    { name: "Albania", flag1x1: FlagAlbania1x1, flag4x3: FlagAlbania4x3 },
    { name: "Andorra", flag1x1: FlagAndorra1x1, flag4x3: FlagAndorra4x3 },
    { name: "Austria", flag1x1: FlagAustria1x1, flag4x3: FlagAustria4x3 },
    { name: "Belarus", flag1x1: FlagBelarus1x1, flag4x3: FlagBelarus4x3 },
    { name: "Belgium", flag1x1: FlagBelgium1x1, flag4x3: FlagBelgium4x3 },
    {
      name: "Bosnia and Herzegovina",
      flag1x1: FlagBosniaAndHerzegovina1x1,
      flag4x3: FlagBosniaAndHerzegovina4x3,
    },
    { name: "Bulgaria", flag1x1: FlagBulgaria1x1, flag4x3: FlagBulgaria4x3 },
    { name: "Croatia", flag1x1: FlagCroatia1x1, flag4x3: FlagCroatia4x3 },
    { name: "Cyprus", flag1x1: FlagCyprus1x1, flag4x3: FlagCyprus4x3 },
    {
      name: "Czech Republic",
      flag1x1: FlagCzechRepublic1x1,
      flag4x3: FlagCzechRepublic4x3,
    },
    { name: "Denmark", flag1x1: FlagDenmark1x1, flag4x3: FlagDenmark4x3 },
    { name: "England", flag1x1: FlagEngland1x1, flag4x3: FlagEngland4x3 },
    { name: "Estonia", flag1x1: FlagEstonia1x1, flag4x3: FlagEstonia4x3 },
    {
      name: "Faroe Islands",
      flag1x1: FlagFaroeIslands1x1,
      flag4x3: FlagFaroeIslands4x3,
    },
    { name: "Finland", flag1x1: FlagFinland1x1, flag4x3: FlagFinland4x3 },
    { name: "France", flag1x1: FlagFrance1x1, flag4x3: FlagFrance4x3 },
    { name: "Germany", flag1x1: FlagGermany1x1, flag4x3: FlagGermany4x3 },
    { name: "Gibraltar", flag1x1: FlagGibraltar1x1, flag4x3: FlagGibraltar4x3 },
    { name: "Greece", flag1x1: FlagGreece1x1, flag4x3: FlagGreece4x3 },
    { name: "Guernsey", flag1x1: FlagGuernsey1x1, flag4x3: FlagGuernsey4x3 },
    { name: "Holy See", flag1x1: FlagHolySee1x1, flag4x3: FlagHolySee4x3 },
    { name: "Hungary", flag1x1: FlagHungary1x1, flag4x3: FlagHungary4x3 },
    { name: "Iceland", flag1x1: FlagIceland1x1, flag4x3: FlagIceland4x3 },
    { name: "Ireland", flag1x1: FlagIreland1x1, flag4x3: FlagIreland4x3 },
    {
      name: "Isle of Man",
      flag1x1: FlagIsleOfMan1x1,
      flag4x3: FlagIsleOfMan4x3,
    },
    { name: "Italy", flag1x1: FlagItaly1x1, flag4x3: FlagItaly4x3 },
    { name: "Jersey", flag1x1: FlagJersey1x1, flag4x3: FlagJersey4x3 },
    { name: "Kosovo", flag1x1: FlagKosovo1x1, flag4x3: FlagKosovo4x3 },
    { name: "Latvia", flag1x1: FlagLatvia1x1, flag4x3: FlagLatvia4x3 },
    {
      name: "Liechtenstein",
      flag1x1: FlagLiechtenstein1x1,
      flag4x3: FlagLiechtenstein4x3,
    },
    { name: "Lithuania", flag1x1: FlagLithuania1x1, flag4x3: FlagLithuania4x3 },
    {
      name: "Luxembourg",
      flag1x1: FlagLuxembourg1x1,
      flag4x3: FlagLuxembourg4x3,
    },
    { name: "Malta", flag1x1: FlagMalta1x1, flag4x3: FlagMalta4x3 },
    { name: "Moldova", flag1x1: FlagMoldova1x1, flag4x3: FlagMoldova4x3 },
    { name: "Monaco", flag1x1: FlagMonaco1x1, flag4x3: FlagMonaco4x3 },
    {
      name: "Montenegro",
      flag1x1: FlagMontenegro1x1,
      flag4x3: FlagMontenegro4x3,
    },
    {
      name: "Netherlands",
      flag1x1: FlagNetherlands1x1,
      flag4x3: FlagNetherlands4x3,
    },
    {
      name: "North Macedonia",
      flag1x1: FlagNorthMacedonia1x1,
      flag4x3: FlagNorthMacedonia4x3,
    },
    {
      name: "Northern Ireland",
      flag1x1: FlagNorthernIreland1x1,
      flag4x3: FlagNorthernIreland4x3,
    },
    { name: "Norway", flag1x1: FlagNorway1x1, flag4x3: FlagNorway4x3 },
    { name: "Poland", flag1x1: FlagPoland1x1, flag4x3: FlagPoland4x3 },
    { name: "Portugal", flag1x1: FlagPortugal1x1, flag4x3: FlagPortugal4x3 },
    { name: "Romania", flag1x1: FlagRomania1x1, flag4x3: FlagRomania4x3 },
    { name: "Russia", flag1x1: FlagRussia1x1, flag4x3: FlagRussia4x3 },
    {
      name: "San Marino",
      flag1x1: FlagSanMarino1x1,
      flag4x3: FlagSanMarino4x3,
    },
    { name: "Scotland", flag1x1: FlagScotland1x1, flag4x3: FlagScotland4x3 },
    { name: "Serbia", flag1x1: FlagSerbia1x1, flag4x3: FlagSerbia4x3 },
    { name: "Slovakia", flag1x1: FlagSlovakia1x1, flag4x3: FlagSlovakia4x3 },
    { name: "Slovenia", flag1x1: FlagSlovenia1x1, flag4x3: FlagSlovenia4x3 },
    { name: "Spain", flag1x1: FlagSpain1x1, flag4x3: FlagSpain4x3 },
    {
      name: "Svalbard and Jan Mayen",
      flag1x1: FlagSvalbardAndJanMayen1x1,
      flag4x3: FlagSvalbardAndJanMayen4x3,
    },
    { name: "Sweden", flag1x1: FlagSweden1x1, flag4x3: FlagSweden4x3 },
    {
      name: "Switzerland",
      flag1x1: FlagSwitzerland1x1,
      flag4x3: FlagSwitzerland4x3,
    },
    { name: "Ukraine", flag1x1: FlagUkraine1x1, flag4x3: FlagUkraine4x3 },
    {
      name: "United Kingdom",
      flag1x1: FlagUnitedKingdom1x1,
      flag4x3: FlagUnitedKingdom4x3,
    },
    { name: "Wales", flag1x1: FlagWales1x1, flag4x3: FlagWales4x3 },
  ],
  Asia: [
    {
      name: "Afghanistan",
      flag1x1: FlagAfghanistan1x1,
      flag4x3: FlagAfghanistan4x3,
    },
    { name: "Armenia", flag1x1: FlagArmenia1x1, flag4x3: FlagArmenia4x3 },
    {
      name: "Azerbaijan",
      flag1x1: FlagAzerbaijan1x1,
      flag4x3: FlagAzerbaijan4x3,
    },
    { name: "Bahrain", flag1x1: FlagBahrain1x1, flag4x3: FlagBahrain4x3 },
    {
      name: "Bangladesh",
      flag1x1: FlagBangladesh1x1,
      flag4x3: FlagBangladesh4x3,
    },
    { name: "Bhutan", flag1x1: FlagBhutan1x1, flag4x3: FlagBhutan4x3 },
    {
      name: "British Indian Ocean Territory",
      flag1x1: FlagBritishIndianOceanTerritory1x1,
      flag4x3: FlagBritishIndianOceanTerritory4x3,
    },
    {
      name: "Brunei Darussalam",
      flag1x1: FlagBruneiDarussalam1x1,
      flag4x3: FlagBruneiDarussalam4x3,
    },
    { name: "Cambodia", flag1x1: FlagCambodia1x1, flag4x3: FlagCambodia4x3 },
    { name: "China", flag1x1: FlagChina1x1, flag4x3: FlagChina4x3 },
    {
      name: "Christmas Island",
      flag1x1: FlagChristmasIsland1x1,
      flag4x3: FlagChristmasIsland4x3,
    },
    {
      name: "Cocos (Keeling) Islands",
      flag1x1: FlagCocosKeelingIslands1x1,
      flag4x3: FlagCocosKeelingIslands4x3,
    },
    { name: "Georgia", flag1x1: FlagGeorgia1x1, flag4x3: FlagGeorgia4x3 },
    { name: "Hong Kong", flag1x1: FlagHongKong1x1, flag4x3: FlagHongKong4x3 },
    { name: "India", flag1x1: FlagIndia1x1, flag4x3: FlagIndia4x3 },
    { name: "Indonesia", flag1x1: FlagIndonesia1x1, flag4x3: FlagIndonesia4x3 },
    { name: "Iran", flag1x1: FlagIran1x1, flag4x3: FlagIran4x3 },
    { name: "Iraq", flag1x1: FlagIraq1x1, flag4x3: FlagIraq4x3 },
    { name: "Israel", flag1x1: FlagIsrael1x1, flag4x3: FlagIsrael4x3 },
    { name: "Japan", flag1x1: FlagJapan1x1, flag4x3: FlagJapan4x3 },
    { name: "Jordan", flag1x1: FlagJordan1x1, flag4x3: FlagJordan4x3 },
    {
      name: "Kazakhstan",
      flag1x1: FlagKazakhstan1x1,
      flag4x3: FlagKazakhstan4x3,
    },
    { name: "Kuwait", flag1x1: FlagKuwait1x1, flag4x3: FlagKuwait4x3 },
    {
      name: "Kyrgyzstan",
      flag1x1: FlagKyrgyzstan1x1,
      flag4x3: FlagKyrgyzstan4x3,
    },
    { name: "Laos", flag1x1: FlagLaos1x1, flag4x3: FlagLaos4x3 },
    { name: "Lebanon", flag1x1: FlagLebanon1x1, flag4x3: FlagLebanon4x3 },
    { name: "Macau", flag1x1: FlagMacau1x1, flag4x3: FlagMacau4x3 },
    { name: "Malaysia", flag1x1: FlagMalaysia1x1, flag4x3: FlagMalaysia4x3 },
    { name: "Maldives", flag1x1: FlagMaldives1x1, flag4x3: FlagMaldives4x3 },
    { name: "Mongolia", flag1x1: FlagMongolia1x1, flag4x3: FlagMongolia4x3 },
    { name: "Myanmar", flag1x1: FlagMyanmar1x1, flag4x3: FlagMyanmar4x3 },
    { name: "Nepal", flag1x1: FlagNepal1x1, flag4x3: FlagNepal4x3 },
    {
      name: "North Korea",
      flag1x1: FlagNorthKorea1x1,
      flag4x3: FlagNorthKorea4x3,
    },
    { name: "Oman", flag1x1: FlagOman1x1, flag4x3: FlagOman4x3 },
    { name: "Pakistan", flag1x1: FlagPakistan1x1, flag4x3: FlagPakistan4x3 },
    {
      name: "Philippines",
      flag1x1: FlagPhilippines1x1,
      flag4x3: FlagPhilippines4x3,
    },
    { name: "Qatar", flag1x1: FlagQatar1x1, flag4x3: FlagQatar4x3 },
    {
      name: "Saudi Arabia",
      flag1x1: FlagSaudiArabia1x1,
      flag4x3: FlagSaudiArabia4x3,
    },
    { name: "Singapore", flag1x1: FlagSingapore1x1, flag4x3: FlagSingapore4x3 },
    {
      name: "South Korea",
      flag1x1: FlagSouthKorea1x1,
      flag4x3: FlagSouthKorea4x3,
    },
    { name: "Sri Lanka", flag1x1: FlagSriLanka1x1, flag4x3: FlagSriLanka4x3 },
    {
      name: "State of Palestine",
      flag1x1: FlagStateOfPalestine1x1,
      flag4x3: FlagStateOfPalestine4x3,
    },
    { name: "Syria", flag1x1: FlagSyria1x1, flag4x3: FlagSyria4x3 },
    { name: "Taiwan", flag1x1: FlagTaiwan1x1, flag4x3: FlagTaiwan4x3 },
    {
      name: "Tajikistan",
      flag1x1: FlagTajikistan1x1,
      flag4x3: FlagTajikistan4x3,
    },
    { name: "Thailand", flag1x1: FlagThailand1x1, flag4x3: FlagThailand4x3 },
    {
      name: "Timor-Leste",
      flag1x1: FlagTimorLeste1x1,
      flag4x3: FlagTimorLeste4x3,
    },
    { name: "Turkiye", flag1x1: FlagTurkiye1x1, flag4x3: FlagTurkiye4x3 },
    {
      name: "Turkmenistan",
      flag1x1: FlagTurkmenistan1x1,
      flag4x3: FlagTurkmenistan4x3,
    },
    {
      name: "United Arab Emirates",
      flag1x1: FlagUnitedArabEmirates1x1,
      flag4x3: FlagUnitedArabEmirates4x3,
    },
    {
      name: "Uzbekistan",
      flag1x1: FlagUzbekistan1x1,
      flag4x3: FlagUzbekistan4x3,
    },
    { name: "Vietnam", flag1x1: FlagVietnam1x1, flag4x3: FlagVietnam4x3 },
    { name: "Yemen", flag1x1: FlagYemen1x1, flag4x3: FlagYemen4x3 },
  ],
  Africa: [
    { name: "Algeria", flag1x1: FlagAlgeria1x1, flag4x3: FlagAlgeria4x3 },
    { name: "Angola", flag1x1: FlagAngola1x1, flag4x3: FlagAngola4x3 },
    {
      name: "Ascension Island",
      flag1x1: FlagAscensionIsland1x1,
      flag4x3: FlagAscensionIsland4x3,
    },
    { name: "Benin", flag1x1: FlagBenin1x1, flag4x3: FlagBenin4x3 },
    { name: "Botswana", flag1x1: FlagBotswana1x1, flag4x3: FlagBotswana4x3 },
    {
      name: "Burkina Faso",
      flag1x1: FlagBurkinaFaso1x1,
      flag4x3: FlagBurkinaFaso4x3,
    },
    { name: "Burundi", flag1x1: FlagBurundi1x1, flag4x3: FlagBurundi4x3 },
    {
      name: "Cabo Verde",
      flag1x1: FlagCaboVerde1x1,
      flag4x3: FlagCaboVerde4x3,
    },
    { name: "Cameroon", flag1x1: FlagCameroon1x1, flag4x3: FlagCameroon4x3 },
    {
      name: "Central African Republic",
      flag1x1: FlagCentralAfricanRepublic1x1,
      flag4x3: FlagCentralAfricanRepublic4x3,
    },
    { name: "Chad", flag1x1: FlagChad1x1, flag4x3: FlagChad4x3 },
    { name: "Comoros", flag1x1: FlagComoros1x1, flag4x3: FlagComoros4x3 },
    {
      name: "Côte d'Ivoire",
      flag1x1: FlagCoteDIvoire1x1,
      flag4x3: FlagCoteDIvoire4x3,
    },
    {
      name: "Democratic Republic of the Congo",
      flag1x1: FlagDemocraticRepublicOfTheCongo1x1,
      flag4x3: FlagDemocraticRepublicOfTheCongo4x3,
    },
    { name: "Djibouti", flag1x1: FlagDjibouti1x1, flag4x3: FlagDjibouti4x3 },
    { name: "Egypt", flag1x1: FlagEgypt1x1, flag4x3: FlagEgypt4x3 },
    {
      name: "Equatorial Guinea",
      flag1x1: FlagEquatorialGuinea1x1,
      flag4x3: FlagEquatorialGuinea4x3,
    },
    { name: "Eritrea", flag1x1: FlagEritrea1x1, flag4x3: FlagEritrea4x3 },
    { name: "Eswatini", flag1x1: FlagEswatini1x1, flag4x3: FlagEswatini4x3 },
    { name: "Ethiopia", flag1x1: FlagEthiopia1x1, flag4x3: FlagEthiopia4x3 },
    {
      name: "French Southern Territories",
      flag1x1: FlagFrenchSouthernTerritories1x1,
      flag4x3: FlagFrenchSouthernTerritories4x3,
    },
    { name: "Gabon", flag1x1: FlagGabon1x1, flag4x3: FlagGabon4x3 },
    { name: "Gambia", flag1x1: FlagGambia1x1, flag4x3: FlagGambia4x3 },
    { name: "Ghana", flag1x1: FlagGhana1x1, flag4x3: FlagGhana4x3 },
    { name: "Guinea", flag1x1: FlagGuinea1x1, flag4x3: FlagGuinea4x3 },
    {
      name: "Guinea-Bissau",
      flag1x1: FlagGuineaBissau1x1,
      flag4x3: FlagGuineaBissau4x3,
    },
    { name: "Kenya", flag1x1: FlagKenya1x1, flag4x3: FlagKenya4x3 },
    { name: "Lesotho", flag1x1: FlagLesotho1x1, flag4x3: FlagLesotho4x3 },
    { name: "Liberia", flag1x1: FlagLiberia1x1, flag4x3: FlagLiberia4x3 },
    { name: "Libya", flag1x1: FlagLibya1x1, flag4x3: FlagLibya4x3 },
    {
      name: "Madagascar",
      flag1x1: FlagMadagascar1x1,
      flag4x3: FlagMadagascar4x3,
    },
    { name: "Malawi", flag1x1: FlagMalawi1x1, flag4x3: FlagMalawi4x3 },
    { name: "Mali", flag1x1: FlagMali1x1, flag4x3: FlagMali4x3 },
    {
      name: "Mauritania",
      flag1x1: FlagMauritania1x1,
      flag4x3: FlagMauritania4x3,
    },
    { name: "Mauritius", flag1x1: FlagMauritius1x1, flag4x3: FlagMauritius4x3 },
    { name: "Mayotte", flag1x1: FlagMayotte1x1, flag4x3: FlagMayotte4x3 },
    { name: "Morocco", flag1x1: FlagMorocco1x1, flag4x3: FlagMorocco4x3 },
    {
      name: "Mozambique",
      flag1x1: FlagMozambique1x1,
      flag4x3: FlagMozambique4x3,
    },
    { name: "Namibia", flag1x1: FlagNamibia1x1, flag4x3: FlagNamibia4x3 },
    { name: "Niger", flag1x1: FlagNiger1x1, flag4x3: FlagNiger4x3 },
    { name: "Nigeria", flag1x1: FlagNigeria1x1, flag4x3: FlagNigeria4x3 },
    {
      name: "Republic of the Congo",
      flag1x1: FlagRepublicOfTheCongo1x1,
      flag4x3: FlagRepublicOfTheCongo4x3,
    },
    { name: "Reunion", flag1x1: FlagReunion1x1, flag4x3: FlagReunion4x3 },
    { name: "Rwanda", flag1x1: FlagRwanda1x1, flag4x3: FlagRwanda4x3 },
    {
      name: "Saint Helena",
      flag1x1: FlagSaintHelena1x1,
      flag4x3: FlagSaintHelena4x3,
    },
    {
      name: "Saint Helena Ascension and Tristan da Cunha",
      flag1x1: FlagSaintHelenaAscensionAndTristanDaCunha1x1,
      flag4x3: FlagSaintHelenaAscensionAndTristanDaCunha4x3,
    },
    {
      name: "São Tomé and Príncipe",
      flag1x1: FlagSaoTomeAndPrincipe1x1,
      flag4x3: FlagSaoTomeAndPrincipe4x3,
    },
    { name: "Senegal", flag1x1: FlagSenegal1x1, flag4x3: FlagSenegal4x3 },
    {
      name: "Seychelles",
      flag1x1: FlagSeychelles1x1,
      flag4x3: FlagSeychelles4x3,
    },
    {
      name: "Sierra Leone",
      flag1x1: FlagSierraLeone1x1,
      flag4x3: FlagSierraLeone4x3,
    },
    { name: "Somalia", flag1x1: FlagSomalia1x1, flag4x3: FlagSomalia4x3 },
    {
      name: "South Africa",
      flag1x1: FlagSouthAfrica1x1,
      flag4x3: FlagSouthAfrica4x3,
    },
    {
      name: "South Sudan",
      flag1x1: FlagSouthSudan1x1,
      flag4x3: FlagSouthSudan4x3,
    },
    { name: "Sudan", flag1x1: FlagSudan1x1, flag4x3: FlagSudan4x3 },
    { name: "Tanzania", flag1x1: FlagTanzania1x1, flag4x3: FlagTanzania4x3 },
    { name: "Togo", flag1x1: FlagTogo1x1, flag4x3: FlagTogo4x3 },
    {
      name: "Tristan da Cunha",
      flag1x1: FlagTristanDaCunha1x1,
      flag4x3: FlagTristanDaCunha4x3,
    },
    { name: "Tunisia", flag1x1: FlagTunisia1x1, flag4x3: FlagTunisia4x3 },
    { name: "Uganda", flag1x1: FlagUganda1x1, flag4x3: FlagUganda4x3 },
    {
      name: "Western Sahara",
      flag1x1: FlagWesternSahara1x1,
      flag4x3: FlagWesternSahara4x3,
    },
    { name: "Zambia", flag1x1: FlagZambia1x1, flag4x3: FlagZambia4x3 },
    { name: "Zimbabwe", flag1x1: FlagZimbabwe1x1, flag4x3: FlagZimbabwe4x3 },
  ],
  Oceania: [
    {
      name: "American Samoa",
      flag1x1: FlagAmericanSamoa1x1,
      flag4x3: FlagAmericanSamoa4x3,
    },
    { name: "Australia", flag1x1: FlagAustralia1x1, flag4x3: FlagAustralia4x3 },
    {
      name: "Cook Islands",
      flag1x1: FlagCookIslands1x1,
      flag4x3: FlagCookIslands4x3,
    },
    {
      name: "Federated States of Micronesia",
      flag1x1: FlagFederatedStatesOfMicronesia1x1,
      flag4x3: FlagFederatedStatesOfMicronesia4x3,
    },
    { name: "Fiji", flag1x1: FlagFiji1x1, flag4x3: FlagFiji4x3 },
    {
      name: "French Polynesia",
      flag1x1: FlagFrenchPolynesia1x1,
      flag4x3: FlagFrenchPolynesia4x3,
    },
    { name: "Guam", flag1x1: FlagGuam1x1, flag4x3: FlagGuam4x3 },
    { name: "Kiribati", flag1x1: FlagKiribati1x1, flag4x3: FlagKiribati4x3 },
    {
      name: "Marshall Islands",
      flag1x1: FlagMarshallIslands1x1,
      flag4x3: FlagMarshallIslands4x3,
    },
    { name: "Nauru", flag1x1: FlagNauru1x1, flag4x3: FlagNauru4x3 },
    {
      name: "New Caledonia",
      flag1x1: FlagNewCaledonia1x1,
      flag4x3: FlagNewCaledonia4x3,
    },
    {
      name: "New Zealand",
      flag1x1: FlagNewZealand1x1,
      flag4x3: FlagNewZealand4x3,
    },
    { name: "Niue", flag1x1: FlagNiue1x1, flag4x3: FlagNiue4x3 },
    {
      name: "Norfolk Island",
      flag1x1: FlagNorfolkIsland1x1,
      flag4x3: FlagNorfolkIsland4x3,
    },
    {
      name: "Northern Mariana Islands",
      flag1x1: FlagNorthernMarianaIslands1x1,
      flag4x3: FlagNorthernMarianaIslands4x3,
    },
    { name: "Palau", flag1x1: FlagPalau1x1, flag4x3: FlagPalau4x3 },
    {
      name: "Papua New Guinea",
      flag1x1: FlagPapuaNewGuinea1x1,
      flag4x3: FlagPapuaNewGuinea4x3,
    },
    { name: "Pitcairn", flag1x1: FlagPitcairn1x1, flag4x3: FlagPitcairn4x3 },
    { name: "Samoa", flag1x1: FlagSamoa1x1, flag4x3: FlagSamoa4x3 },
    {
      name: "Solomon Islands",
      flag1x1: FlagSolomonIslands1x1,
      flag4x3: FlagSolomonIslands4x3,
    },
    { name: "Tokelau", flag1x1: FlagTokelau1x1, flag4x3: FlagTokelau4x3 },
    { name: "Tonga", flag1x1: FlagTonga1x1, flag4x3: FlagTonga4x3 },
    { name: "Tuvalu", flag1x1: FlagTuvalu1x1, flag4x3: FlagTuvalu4x3 },
    { name: "Vanuatu", flag1x1: FlagVanuatu1x1, flag4x3: FlagVanuatu4x3 },
    {
      name: "Wallis and Futuna",
      flag1x1: FlagWallisAndFutuna1x1,
      flag4x3: FlagWallisAndFutuna4x3,
    },
  ],
  Organizaciones: [
    {
      name: "Association of Southeast Asian Nations",
      flag1x1: FlagAssociationOfSoutheastAsianNations1x1,
      flag4x3: FlagAssociationOfSoutheastAsianNations4x3,
    },
    {
      name: "Basque Country",
      flag1x1: FlagBasqueCountry1x1,
      flag4x3: FlagBasqueCountry4x3,
    },
    {
      name: "Bouvet Island",
      flag1x1: FlagBouvetIsland1x1,
      flag4x3: FlagBouvetIsland4x3,
    },
    {
      name: "Canary Islands",
      flag1x1: FlagCanaryIslands1x1,
      flag4x3: FlagCanaryIslands4x3,
    },
    { name: "Catalonia", flag1x1: FlagCatalonia1x1, flag4x3: FlagCatalonia4x3 },
    {
      name: "Central European Free Trade Agreement",
      flag1x1: FlagCentralEuropeanFreeTradeAgreement1x1,
      flag4x3: FlagCentralEuropeanFreeTradeAgreement4x3,
    },
    {
      name: "Clipperton Island",
      flag1x1: FlagClippertonIsland1x1,
      flag4x3: FlagClippertonIsland4x3,
    },
    {
      name: "Diego Garcia",
      flag1x1: FlagDiegoGarcia1x1,
      flag4x3: FlagDiegoGarcia4x3,
    },
    {
      name: "East African Community",
      flag1x1: FlagEastAfricanCommunity1x1,
      flag4x3: FlagEastAfricanCommunity4x3,
    },
    { name: "Europe", flag1x1: FlagEurope1x1, flag4x3: FlagEurope4x3 },
    { name: "Galicia", flag1x1: FlagGalicia1x1, flag4x3: FlagGalicia4x3 },
    {
      name: "League of Arab States",
      flag1x1: FlagLeagueOfArabStates1x1,
      flag4x3: FlagLeagueOfArabStates4x3,
    },
    {
      name: "Pacific Community",
      flag1x1: FlagPacificCommunity1x1,
      flag4x3: FlagPacificCommunity4x3,
    },
    {
      name: "United Nations",
      flag1x1: FlagUnitedNations1x1,
      flag4x3: FlagUnitedNations4x3,
    },
    { name: "Unknown", flag1x1: FlagUnknown1x1, flag4x3: FlagUnknown4x3 },
  ],
  Antartida: [
    {
      name: "Antarctica",
      flag1x1: FlagAntarctica1x1,
      flag4x3: FlagAntarctica4x3,
    },
  ],
  Otros: [
    {
      name: "Heard Island and McDonald Islands",
      flag1x1: FlagHeardIslandAndMcDonaldIslands1x1,
      flag4x3: FlagHeardIslandAndMcDonaldIslands4x3,
    },
    {
      name: "South Georgia and the South Sandwich Islands",
      flag1x1: FlagSouthGeorgiaAndTheSouthSandwichIslands1x1,
      flag4x3: FlagSouthGeorgiaAndTheSouthSandwichIslands4x3,
    },
  ],
};


export default function FlagsPage() {
  const [continent, setContinent] = useState<Continent>("The Americas");
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [search, setSearch] = useState("");

  const rootRef = useRef<HTMLDivElement | null>(null);

  // Animación únicamente al montar la página.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const context = gsap.context(() => {
     

      gsap.from(
        [".continent-buttons", ".country-search", ".country-grid"],
        {
          y: 16,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.12,
          delay: 0.12,
          ease: "power2.out",
          clearProps: "all",
        },
      );
    }, root);

    return () => context.revert();
  }, []);

  const countriesOfContinent = countries[continent].filter((country) =>
    country.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    
   
      <div className="layout flags-page" ref={rootRef}>
         <Sidebar />

      <main className="content flags-content">
        {selectedCountry ? (
          <section className="flags-detail">
            <button
              type="button"
              className="flags-back"
              onClick={() => setSelectedCountry(null)}
            >
              <span aria-hidden="true">←</span>
              Back to flags
            </button>

            <div className="flags-intro flags-detail-intro">
              <span className="flags-eyebrow">FLAG DOCUMENTATION</span>

              <h1>{selectedCountry.name}</h1>

              <p>
                Explore the flag in square and rectangular formats.
                Choose the version that best fits your project.
              </p>
            </div>

          
<div className="flags-documentation">
  <SvgDocumentation
    svg1x1={selectedCountry.flag1x1}
    svg4x3={selectedCountry.flag4x3}
    svgName={`Flag${selectedCountry.name.replaceAll(" ", "")}`}
  />
</div>

          </section>
        ) : (
          <>
            <section className="flags-intro">
              <span className="flags-eyebrow">
                THE FLAG COLLECTION
              </span>

              <h1>
                Flag <span>Icons.</span>
              </h1>

              <p>
                Explore flags from around the world. Browse by continent,
                search for a country, and open each flag to explore its
                available formats.
              </p>

              <div className="flags-stats">
                <div className="flags-stat">
                  <strong>
                    {Object.values(countries).reduce(
                      (total, list) => total + list.length,
                      0,
                    )}
                  </strong>
                  <span>Flags</span>
                </div>

                <div className="flags-stat">
                  <strong>{Object.keys(countries).length}</strong>
                  <span>Collections</span>
                </div>

                <div className="flags-stat">
                  <strong>2</strong>
                  <span>Formats</span>
                </div>
              </div>
            </section>

            <section className="flags-library">
              <div className="flags-section-heading">
                <div>
                  <span className="flags-eyebrow">BROWSE COLLECTION</span>
                  <h2>Explore the world</h2>
                </div>

                <span className="flags-result-count">
                  {countriesOfContinent.length} results
                </span>
              </div>

              <div className="continent-buttons">
                {(Object.keys(countries) as Continent[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={continent === item ? "active" : ""}
                    aria-pressed={continent === item}
                    onClick={() => {
                      setContinent(item);
                      setSearch("");
                    }}
                  >
                    {item}
                    <span>{countries[item].length}</span>
                  </button>
                ))}
              </div>

              <div className="country-search">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="flags-search-icon"
                >
                  <circle
                    cx="11"
                    cy="11"
                    r="7"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <path
                    d="m16 16 4 4"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>

                <input
                  type="search"
                  aria-label="Search flags by country"
                  placeholder="Search for a country..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />

                {search && (
                  <button
                    type="button"
                    className="flags-clear-search"
                    aria-label="Clear search"
                    onClick={() => setSearch("")}
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="flags-grid-heading">
                <h3>{continent}</h3>
                <span>
                  {countriesOfContinent.length}{" "}
                  {countriesOfContinent.length === 1 ? "flag" : "flags"}
                </span>
              </div>

              <div className="country-grid">
                {countriesOfContinent.length === 0 ? (
                  <div className="flags-empty">
                    <span className="flags-empty-symbol">⌕</span>
                    <h3>No flags found</h3>
                    <p>
                      Try another country name or select a different
                      collection.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                    >
                      Clear search
                    </button>
                  </div>
                ) : (
                  countriesOfContinent.map((country) => {
                    const Flag = country.flag4x3;

                    return (
                      <button
                        key={country.name}
                        type="button"
                        className="country-card"
                        onClick={() => setSelectedCountry(country)}
                        aria-label={`View ${country.name} flag details`}
                      >
                        <div className="country-flag">
                          <Flag />
                        </div>

                        <div className="country-card-info">
                          <span>{country.name}</span>
                          <span className="country-card-arrow" aria-hidden="true">
                            ↗
                          </span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

              <footer className="flags-footer">
                <span>FLAG ICONS COLLECTION</span>
                <span>Designed for your next project.</span>
              </footer>
            </section>
          </>
        )}
      </main>
    </div>

  );
}

