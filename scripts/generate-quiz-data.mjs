import { writeFileSync } from "node:fs";
import { geoCentroid, geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import worldAtlas from "world-atlas/countries-110m.json" with { type: "json" };
import worldCountryData from "world-countries";

const worldCountries = feature(worldAtlas, worldAtlas.objects.countries).features;
const worldDataById = new Map(worldCountryData.map((country) => [String(country.ccn3).padStart(3, "0"), country]));

const regionLabels = {
  Africa: "아프리카",
  Americas: "아메리카",
  Asia: "아시아",
  Europe: "유럽",
  Oceania: "오세아니아",
};

const regionColors = {
  Africa: "#f5a400",
  Americas: "#ef4a45",
  Asia: "#7a4be8",
  Europe: "#236de8",
  Oceania: "#00a9b5",
};

const capitalKo = {
  ABW: "오라녜스타트",
  AFG: "카불",
  AGO: "루안다",
  AIA: "더밸리",
  ALB: "티라나",
  AND: "안도라라베야",
  ARE: "아부다비",
  ARG: "부에노스아이레스",
  ARM: "예레반",
  ASM: "파고파고",
  ATG: "세인트존스",
  AUS: "캔버라",
  AUT: "빈",
  AZE: "바쿠",
  BDI: "기테가",
  BEL: "브뤼셀",
  BEN: "포르토노보",
  BFA: "와가두구",
  BGD: "다카",
  BGR: "소피아",
  BHR: "마나마",
  BHS: "나소",
  BIH: "사라예보",
  BLR: "민스크",
  BLZ: "벨모판",
  BMU: "해밀턴",
  BOL: "수크레",
  BRA: "브라질리아",
  BRB: "브리지타운",
  BRN: "반다르스리브가완",
  BTN: "팀부",
  BWA: "가보로네",
  CAF: "방기",
  CAN: "오타와",
  CHE: "베른",
  CHL: "산티아고",
  CHN: "베이징",
  CIV: "야무수크로",
  CMR: "야운데",
  COD: "킨샤사",
  COG: "브라자빌",
  COL: "보고타",
  COM: "모로니",
  CPV: "프라이아",
  CRI: "산호세",
  CUB: "아바나",
  CUW: "빌렘스타트",
  CYM: "조지타운",
  CYP: "니코시아",
  CZE: "프라하",
  DEU: "베를린",
  DJI: "지부티",
  DMA: "로조",
  DNK: "코펜하겐",
  DOM: "산토도밍고",
  DZA: "알제",
  ECU: "키토",
  EGY: "카이로",
  ERI: "아스마라",
  ESP: "마드리드",
  EST: "탈린",
  ETH: "아디스아바바",
  FIN: "헬싱키",
  FJI: "수바",
  FLK: "스탠리",
  FRA: "파리",
  FRO: "토르스하운",
  FSM: "팔리키르",
  GAB: "리브르빌",
  GBR: "런던",
  GEO: "트빌리시",
  GHA: "아크라",
  GIN: "코나크리",
  GMB: "반줄",
  GNB: "비사우",
  GNQ: "말라보",
  GRC: "아테네",
  GRD: "세인트조지스",
  GRL: "누크",
  GTM: "과테말라시티",
  GUM: "하갓냐",
  GUY: "조지타운",
  HND: "테구시갈파",
  HRV: "자그레브",
  HTI: "포르토프랭스",
  HUN: "부다페스트",
  IDN: "자카르타",
  IND: "뉴델리",
  IRL: "더블린",
  IRN: "테헤란",
  IRQ: "바그다드",
  ISL: "레이캬비크",
  ISR: "예루살렘",
  ITA: "로마",
  JAM: "킹스턴",
  JOR: "암만",
  JPN: "도쿄",
  KAZ: "아스타나",
  KEN: "나이로비",
  KGZ: "비슈케크",
  KHM: "프놈펜",
  KIR: "타라와",
  KNA: "바스테르",
  KOR: "서울",
  KWT: "쿠웨이트시티",
  LAO: "비엔티안",
  LBN: "베이루트",
  LBR: "몬로비아",
  LBY: "트리폴리",
  LCA: "캐스트리스",
  LKA: "스리자야와르데네푸라코테",
  LSO: "마세루",
  LTU: "빌뉴스",
  LUX: "룩셈부르크",
  LVA: "리가",
  MAR: "라바트",
  MDA: "키시너우",
  MDG: "안타나나리보",
  MDV: "말레",
  MEX: "멕시코시티",
  MKD: "스코페",
  MLI: "바마코",
  MLT: "발레타",
  MMR: "네피도",
  MNE: "포드고리차",
  MNG: "울란바토르",
  MOZ: "마푸투",
  MRT: "누악쇼트",
  MUS: "포트루이스",
  MWI: "릴롱궤",
  MYS: "쿠알라룸푸르",
  NAM: "빈트후크",
  NCL: "누메아",
  NER: "니아메",
  NGA: "아부자",
  NIC: "마나과",
  NLD: "암스테르담",
  NOR: "오슬로",
  NPL: "카트만두",
  NZL: "웰링턴",
  OMN: "무스카트",
  PAK: "이슬라마바드",
  PAN: "파나마시티",
  PER: "리마",
  PHL: "마닐라",
  PNG: "포트모르즈비",
  POL: "바르샤바",
  PRI: "산후안",
  PRK: "평양",
  PRT: "리스본",
  PRY: "아순시온",
  PSE: "라말라",
  QAT: "도하",
  ROU: "부쿠레슈티",
  RUS: "모스크바",
  RWA: "키갈리",
  SAU: "리야드",
  SDN: "하르툼",
  SEN: "다카르",
  SGP: "싱가포르",
  SLB: "호니아라",
  SLE: "프리타운",
  SLV: "산살바도르",
  SOM: "모가디슈",
  SRB: "베오그라드",
  SSD: "주바",
  SUR: "파라마리보",
  SVK: "브라티슬라바",
  SVN: "류블랴나",
  SWE: "스톡홀름",
  SWZ: "음바바네",
  SYC: "빅토리아",
  SYR: "다마스쿠스",
  TCD: "은자메나",
  TGO: "로메",
  THA: "방콕",
  TJK: "두샨베",
  TKM: "아시가바트",
  TLS: "딜리",
  TON: "누쿠알로파",
  TTO: "포트오브스페인",
  TUN: "튀니스",
  TUR: "앙카라",
  TWN: "타이베이",
  TZA: "도도마",
  UGA: "캄팔라",
  UKR: "키이우",
  URY: "몬테비데오",
  USA: "워싱턴디시",
  UZB: "타슈켄트",
  VAT: "바티칸시국",
  VCT: "킹스타운",
  VEN: "카라카스",
  VNM: "하노이",
  VUT: "포트빌라",
  WSM: "아피아",
  YEM: "사나",
  ZAF: "프리토리아",
  ZMB: "루사카",
  ZWE: "하라레",
};

const syllables = {
  a: "아", b: "브", c: "크", d: "드", e: "에", f: "프", g: "그", h: "흐", i: "이", j: "즈", k: "크", l: "르", m: "므",
  n: "느", o: "오", p: "프", q: "크", r: "르", s: "스", t: "트", u: "우", v: "브", w: "우", x: "크스", y: "이", z: "즈",
};

function fallbackHangul(value) {
  return String(value)
    .replace(/[A-Za-z]+/g, (word) => word.toLowerCase().split("").map((letter) => syllables[letter] || "").join(""))
    .replace(/\s+/g, "")
    .replace(/[.,']/g, "");
}

const symbolsByCountry = {
  AUS: "opera", BRA: "redeemer", CHN: "wall", EGY: "pyramid", FRA: "eiffel", GBR: "clock", GRC: "temple", IND: "taj",
  ITA: "colosseum", JPN: "fuji", KOR: "palace", MEX: "pyramid", NLD: "windmill", RUS: "dome", USA: "liberty",
};

const symbolsByRegion = {
  Africa: ["pyramid", "sun", "savanna"],
  Americas: ["liberty", "mountain", "forest"],
  Asia: ["temple", "mountain", "palace"],
  Europe: ["tower", "clock", "dome"],
  Oceania: ["opera", "wave", "reef"],
};

function symbolFor(country) {
  if (symbolsByCountry[country.cca3]) return symbolsByCountry[country.cca3];
  const symbols = symbolsByRegion[country.region] || ["mountain", "sun", "wave"];
  const code = country.cca3 || country.cca2 || country.name.common;
  const index = [...code].reduce((sum, char) => sum + char.charCodeAt(0), 0) % symbols.length;
  return symbols[index];
}

function countryPath(geo, width = 120, height = 92, padding = 8) {
  const projection = geoMercator().fitExtent(
    [[padding, padding], [width - padding, height - padding]],
    geo,
  );
  return geoPath(projection)(geo) || "";
}

const firstCountryIds = ["392", "410", "156", "356", "036", "250", "818", "840", "076"];

const candidates = worldCountries
  .map((geo) => {
    const topoId = String(geo.id).padStart(3, "0");
    const data = worldDataById.get(topoId);
    const capital = data?.capital?.[0];
    if (!data || !capital) return null;
    const [lon, lat] = geoCentroid(geo);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
    return {
      id: data.cca3.toLowerCase(),
      topoId,
      name: data.translations?.kor?.common || data.name.common,
      englishName: data.name.common,
      capital: capitalKo[data.cca3] || fallbackHangul(capital),
      region: regionLabels[data.region] || data.region || "세계",
      regionKey: data.region || "World",
      color: regionColors[data.region] || "#43bd38",
      coords: { lat: Number(lat.toFixed(4)), lon: Number(lon.toFixed(4)) },
      path: countryPath(geo),
      symbol: symbolFor(data),
      hint: `${data.translations?.kor?.common || data.name.common}의 수도를 떠올려 보세요.`,
    };
  })
  .filter(Boolean);

const byTopoId = new Map(candidates.map((country) => [country.topoId, country]));
const first = firstCountryIds.map((id) => byTopoId.get(id)).filter(Boolean);
const rest = candidates
  .filter((country) => !firstCountryIds.includes(country.topoId))
  .sort((a, b) => a.name.localeCompare(b.name, "ko"));

writeFileSync(
  new URL("../src/quizData.js", import.meta.url),
  `export const quizCountries = ${JSON.stringify([...first, ...rest])};\n`,
);
