import * as anihq from "../providers/anihq.js";
import * as reanime from "../providers/reanime.js";
import * as anikoto from "../providers/anikoto.js";
import * as animegg from "../providers/animegg.js";
import * as animenosub from "../providers/animenosub.js";
import * as anizone from "../providers/anizone.js";
import * as pahenime from "../providers/pahenime.js";
import * as animesalt from "../providers/animesalt.js";
import * as kaa from "../providers/kickassanime.js";
import * as animedunya from "../providers/animedunya.js";
import * as animeonsen from "../providers/animeonsen.js";
import * as anipm from "../providers/anipm.js";
import * as animeheaven from "../providers/animeheaven.js";
import * as mmani from "../providers/mmani.js";

export const PROVIDERS = {
  anihq:       { module: anihq,       cache: "match4", episode: "\\d+(?:\\.\\d+)?" },
  reanime:     { module: reanime,     cache: "match4",
                 watchPath: (id, audio, ep) => `/watch/${id}/${audio}/${ep}`,
                 stream: {
                   pattern: /^\/stream\/reanime\/(\d+)\/(sub|dub)\/(\d+)\/?$/,
                   rewrite: ([, id, audio, ep]) => `/stream/${id}/${audio}/${ep}`,
                   route: "/stream/reanime/:id/sub|dub/:ep",
                 } },
  anikoto:     { module: anikoto,     cache: "match4", signed: true },
  animegg:     { module: animegg,     cache: "match4" },
  animenosub:  { module: animenosub,  cache: "match4" },
  anizone:     { module: anizone,     cache: "match4" },
  pahenime:    { module: pahenime,    cache: "match4", signed: true, episode: "\\d+(?:\\.\\d+)?",
                 stream: { pattern: /^\/stream\/pahenime$/ } },
  animesalt:   { module: animesalt,   cache: "match4", signed: true, episode: "[a-z0-9-]+", flags: "i",
                 stream: { pattern: /^\/stream\/animesalt\//i, route: "/stream/animesalt/:episodeSlug/sub|dub" } },
  kaa:         { module: kaa,         cache: "match4" },
  animedunya:  { module: animedunya,  cache: null },
  animeonsen:  { module: animeonsen,  cache: "match4" },
  anipm:       { module: anipm,       cache: "match3", signed: true },
  animeheaven: { module: animeheaven, cache: "match1", signed: true },
  mmani:       { module: mmani,       cache: "match1", signed: true },
};

export const PROVIDER_NAMES = Object.keys(PROVIDERS);

export function episodeCacheKey(name, anilistId) {
  const { cache } = PROVIDERS[name];
  return `epv:${cache ? `${cache}:` : ""}${name}:${anilistId}`;
}
