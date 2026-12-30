// ─── GENERATED FILE — DO NOT EDIT ────────────────────────
//
// Source of truth: the live catalogue at GET /v1/services.
// Regenerate with `npm run gen:services`.
//
// Only services served by at least one offer are listed: calling one
// that isn't would type-check here and 404 at the API.

/** Every callable extraction service, by platform. */
export const PLATFORM_SERVICES = {
  apollo: [
    "company.info",
    "company.search",
    "profile.info",
    "profile.search",
  ],
  bluesky: [
    "post.info",
  ],
  facebook: [
    "event.info",
    "group.posts",
    "marketplace.listings",
    "page.reviews",
    "post.comments",
    "post.info",
    "profile.info",
    "profile.posts",
    "profile.reels",
  ],
  googlemaps: [
    "place.info",
    "place.reviews",
    "place.search",
  ],
  instagram: [
    "place.search",
    "post.comments",
    "post.info",
    "profile.info",
    "profile.mentions",
    "profile.posts",
    "profile.reels",
    "profile.search",
    "reel.info",
  ],
  linkedin: [
    "company.employees",
    "company.info",
    "company.posts",
    "company.search",
    "job.info",
    "job.search",
    "post.comments",
    "post.info",
    "post.likes",
    "post.search",
    "profile.info",
    "profile.posts",
    "profile.search",
  ],
  pinterest: [
    "pin.info",
    "profile.info",
  ],
  reddit: [
    "post.comments",
    "post.info",
    "subreddit.posts",
  ],
  snapchat: [
    "post.info",
    "profile.info",
  ],
  tiktok: [
    "profile.info",
    "profile.videos",
    "video.comments",
    "video.info",
    "video.search",
  ],
  x: [
    "post.info",
    "profile.info",
  ],
  youtube: [
    "channel.info",
    "channel.shorts",
    "channel.videos",
    "hashtag.videos",
    "playlist.videos",
    "video.comments",
    "video.info",
    "video.search",
    "video.transcript",
  ],
} as const;

/** Every callable enrichment service, by entity. */
export const ENTITY_SERVICES = {
  company: [
    "info",
  ],
  person: [
    "info",
  ],
} as const;

export type Platform = keyof typeof PLATFORM_SERVICES;
export type Entity = keyof typeof ENTITY_SERVICES;

/** The left key of a service slug: a platform, or an enrichment entity. */
export type Subject = Platform | Entity;

export const PLATFORMS = Object.keys(PLATFORM_SERVICES) as Platform[];
export const ENTITIES = Object.keys(ENTITY_SERVICES) as Entity[];
export const SUBJECTS: Subject[] = [...PLATFORMS, ...ENTITIES];

/**
 * Service names valid on a given subject (or across all subjects).
 *
 * Conditional rather than one indexed access: the two vocabularies live
 * in separate consts, so `ServiceName<"linkedin">` resolves against
 * PLATFORM_SERVICES and `ServiceName<"person">` against ENTITY_SERVICES.
 */
export type ServiceName<S extends Subject = Subject> = S extends Platform
  ? (typeof PLATFORM_SERVICES)[S][number]
  : S extends Entity
    ? (typeof ENTITY_SERVICES)[S][number]
    : never;

/** A service, as passed to `run()`: "reddit/subreddit.posts", "person/info". */
export type ServiceSlug = {
  [S in Subject]: `${S}/${ServiceName<S>}`;
}[Subject];

/** The API namespace a service is called under. */
export type Namespace = "extract" | "enrich";

/**
 * The namespace of every callable service.
 *
 * The SDK builds request paths from this map rather than a hardcoded
 * prefix. It used to hardcode `/v1/extract/`, which made every
 * enrichment service silently uncallable.
 */
export const SERVICE_NAMESPACE = {
  "apollo/company.info": "extract",
  "apollo/company.search": "extract",
  "apollo/profile.info": "extract",
  "apollo/profile.search": "extract",
  "bluesky/post.info": "extract",
  "company/info": "enrich",
  "facebook/event.info": "extract",
  "facebook/group.posts": "extract",
  "facebook/marketplace.listings": "extract",
  "facebook/page.reviews": "extract",
  "facebook/post.comments": "extract",
  "facebook/post.info": "extract",
  "facebook/profile.info": "extract",
  "facebook/profile.posts": "extract",
  "facebook/profile.reels": "extract",
  "googlemaps/place.info": "extract",
  "googlemaps/place.reviews": "extract",
  "googlemaps/place.search": "extract",
  "instagram/place.search": "extract",
  "instagram/post.comments": "extract",
  "instagram/post.info": "extract",
  "instagram/profile.info": "extract",
  "instagram/profile.mentions": "extract",
  "instagram/profile.posts": "extract",
  "instagram/profile.reels": "extract",
  "instagram/profile.search": "extract",
  "instagram/reel.info": "extract",
  "linkedin/company.employees": "extract",
  "linkedin/company.info": "extract",
  "linkedin/company.posts": "extract",
  "linkedin/company.search": "extract",
  "linkedin/job.info": "extract",
  "linkedin/job.search": "extract",
  "linkedin/post.comments": "extract",
  "linkedin/post.info": "extract",
  "linkedin/post.likes": "extract",
  "linkedin/post.search": "extract",
  "linkedin/profile.info": "extract",
  "linkedin/profile.posts": "extract",
  "linkedin/profile.search": "extract",
  "person/info": "enrich",
  "pinterest/pin.info": "extract",
  "pinterest/profile.info": "extract",
  "reddit/post.comments": "extract",
  "reddit/post.info": "extract",
  "reddit/subreddit.posts": "extract",
  "snapchat/post.info": "extract",
  "snapchat/profile.info": "extract",
  "tiktok/profile.info": "extract",
  "tiktok/profile.videos": "extract",
  "tiktok/video.comments": "extract",
  "tiktok/video.info": "extract",
  "tiktok/video.search": "extract",
  "x/post.info": "extract",
  "x/profile.info": "extract",
  "youtube/channel.info": "extract",
  "youtube/channel.shorts": "extract",
  "youtube/channel.videos": "extract",
  "youtube/hashtag.videos": "extract",
  "youtube/playlist.videos": "extract",
  "youtube/video.comments": "extract",
  "youtube/video.info": "extract",
  "youtube/video.search": "extract",
  "youtube/video.transcript": "extract",
} as const satisfies Record<ServiceSlug, Namespace>;

/**
 * What each service consumes: a URL per record, a free-text query, or an
 * identifier of the entity (an email, a domain, a profile URL, an id).
 */
export const SERVICE_INPUT_KIND = {
  "apollo/company.info": "identifier",
  "apollo/company.search": "query",
  "apollo/profile.info": "identifier",
  "apollo/profile.search": "query",
  "bluesky/post.info": "url",
  "company/info": "identifier",
  "facebook/event.info": "url",
  "facebook/group.posts": "url",
  "facebook/marketplace.listings": "url",
  "facebook/page.reviews": "url",
  "facebook/post.comments": "url",
  "facebook/post.info": "url",
  "facebook/profile.info": "url",
  "facebook/profile.posts": "url",
  "facebook/profile.reels": "url",
  "googlemaps/place.info": "url",
  "googlemaps/place.reviews": "url",
  "googlemaps/place.search": "query",
  "instagram/place.search": "query",
  "instagram/post.comments": "url",
  "instagram/post.info": "url",
  "instagram/profile.info": "url",
  "instagram/profile.mentions": "url",
  "instagram/profile.posts": "url",
  "instagram/profile.reels": "url",
  "instagram/profile.search": "query",
  "instagram/reel.info": "url",
  "linkedin/company.employees": "url",
  "linkedin/company.info": "url",
  "linkedin/company.posts": "url",
  "linkedin/company.search": "query",
  "linkedin/job.info": "url",
  "linkedin/job.search": "query",
  "linkedin/post.comments": "url",
  "linkedin/post.info": "url",
  "linkedin/post.likes": "url",
  "linkedin/post.search": "query",
  "linkedin/profile.info": "url",
  "linkedin/profile.posts": "url",
  "linkedin/profile.search": "query",
  "person/info": "identifier",
  "pinterest/pin.info": "url",
  "pinterest/profile.info": "url",
  "reddit/post.comments": "url",
  "reddit/post.info": "url",
  "reddit/subreddit.posts": "url",
  "snapchat/post.info": "url",
  "snapchat/profile.info": "url",
  "tiktok/profile.info": "url",
  "tiktok/profile.videos": "url",
  "tiktok/video.comments": "url",
  "tiktok/video.info": "url",
  "tiktok/video.search": "query",
  "x/post.info": "url",
  "x/profile.info": "url",
  "youtube/channel.info": "url",
  "youtube/channel.shorts": "url",
  "youtube/channel.videos": "url",
  "youtube/hashtag.videos": "url",
  "youtube/playlist.videos": "url",
  "youtube/video.comments": "url",
  "youtube/video.info": "url",
  "youtube/video.search": "query",
  "youtube/video.transcript": "url",
} as const satisfies Record<ServiceSlug, "url" | "query" | "identifier">;

export type InputKindOf<S extends ServiceSlug> = (typeof SERVICE_INPUT_KIND)[S];

/**
 * Method name per service, for the typed per-subject accessors:
 * `sr.reddit.subredditPosts(...)` runs "reddit/subreddit.posts", and
 * `sr.person.info(...)` runs "person/info".
 */
export const SERVICE_METHODS = {
  apollo: {
    companyInfo: "company.info",
    companySearch: "company.search",
    profileInfo: "profile.info",
    profileSearch: "profile.search",
  },
  bluesky: {
    postInfo: "post.info",
  },
  company: {
    info: "info",
  },
  facebook: {
    eventInfo: "event.info",
    groupPosts: "group.posts",
    marketplaceListings: "marketplace.listings",
    pageReviews: "page.reviews",
    postComments: "post.comments",
    postInfo: "post.info",
    profileInfo: "profile.info",
    profilePosts: "profile.posts",
    profileReels: "profile.reels",
  },
  googlemaps: {
    placeInfo: "place.info",
    placeReviews: "place.reviews",
    placeSearch: "place.search",
  },
  instagram: {
    placeSearch: "place.search",
    postComments: "post.comments",
    postInfo: "post.info",
    profileInfo: "profile.info",
    profileMentions: "profile.mentions",
    profilePosts: "profile.posts",
    profileReels: "profile.reels",
    profileSearch: "profile.search",
    reelInfo: "reel.info",
  },
  linkedin: {
    companyEmployees: "company.employees",
    companyInfo: "company.info",
    companyPosts: "company.posts",
    companySearch: "company.search",
    jobInfo: "job.info",
    jobSearch: "job.search",
    postComments: "post.comments",
    postInfo: "post.info",
    postLikes: "post.likes",
    postSearch: "post.search",
    profileInfo: "profile.info",
    profilePosts: "profile.posts",
    profileSearch: "profile.search",
  },
  person: {
    info: "info",
  },
  pinterest: {
    pinInfo: "pin.info",
    profileInfo: "profile.info",
  },
  reddit: {
    postComments: "post.comments",
    postInfo: "post.info",
    subredditPosts: "subreddit.posts",
  },
  snapchat: {
    postInfo: "post.info",
    profileInfo: "profile.info",
  },
  tiktok: {
    profileInfo: "profile.info",
    profileVideos: "profile.videos",
    videoComments: "video.comments",
    videoInfo: "video.info",
    videoSearch: "video.search",
  },
  x: {
    postInfo: "post.info",
    profileInfo: "profile.info",
  },
  youtube: {
    channelInfo: "channel.info",
    channelShorts: "channel.shorts",
    channelVideos: "channel.videos",
    hashtagVideos: "hashtag.videos",
    playlistVideos: "playlist.videos",
    videoComments: "video.comments",
    videoInfo: "video.info",
    videoSearch: "video.search",
    videoTranscript: "video.transcript",
  },
} as const;

// ─── Typed options, per service ──────────────────────────

/** Options accepted by `apollo/company.search`. */
export interface ApolloCompanySearchOptions {
  /** What the query matches: the company's industry/keyword tags (default, e.g. "fintech"), or its name. Only honoured by: apollo/company, apollo/apollo. */
  match?: "keywords" | "name";
  /** Comma-separated headquarters locations. */
  locations?: string;
  /** Comma-separated headquarters locations to exclude. */
  excludeLocations?: string;
  /** Headcount range, e.g. "51,200". Format: min,max. */
  employeeRange?: string;
  /** Comma-separated technologies the company uses, e.g. "salesforce, hubspot". */
  technologies?: string;
  /** Minimum annual revenue, in USD. */
  revenueMin?: number;
  /** Maximum annual revenue, in USD. */
  revenueMax?: number;
}

/** Options accepted by `apollo/profile.info`. */
export interface ApolloProfileInfoOptions {
  /** Also return personal email addresses. Consumes extra credits on your own provider account. Default: false. Only honoured by: apollo/person, apollo/apollo. */
  revealPersonalEmails?: boolean;
}

/** Options accepted by `apollo/profile.search`. */
export interface ApolloProfileSearchOptions {
  /** Comma-separated job titles. Similar titles are matched too, e.g. "head of growth, growth lead". */
  titles?: string;
  /** Comma-separated seniority levels: owner, founder, c_suite, partner, vp, head, director, manager, senior, entry, intern. */
  seniorities?: string;
  /** Comma-separated locations the person lives in, e.g. "Paris, London". */
  locations?: string;
  /** Comma-separated locations of the employer's headquarters. */
  companyLocations?: string;
  /** Comma-separated employer domains, e.g. "stripe.com, figma.com". */
  companyDomains?: string;
  /** Employer headcount range, e.g. "11,50". Format: min,max. */
  employeeRange?: string;
  /** Only people whose work email has this status. */
  emailStatus?: "verified" | "unverified" | "likely_to_engage" | "unavailable";
  /** Resolve each hit into a full profile, which is the only way to obtain a LinkedIn URL and an unmasked name. Consumes 1 credit per person matched on your own provider account. Set false for a credit-free preview: masked last names, no LinkedIn URL, is_obfuscated: true on every record. Default: true. Only honoured by: apollo/person, apollo/apollo. */
  enrich?: boolean;
  /** Also return personal email addresses. Consumes extra credits on your own provider account. Default: false. Only honoured by: apollo/person, apollo/apollo. */
  revealPersonalEmails?: boolean;
}

/** Options accepted by `googlemaps/place.search`. */
export interface GooglemapsPlaceSearchOptions {
  /** Language for the search query and the returned place data, as a two-letter code, e.g. "fr", "de", "es". Google Maps localizes both the ranking and the text fields (category, address, opening-hours labels) to it. Defaults to "en". Format: ISO 639-1. Default: "en". */
  language?: string;
  /** Restrict the search to one country, as a lowercase two-letter code, e.g. "us", "fr", "gb". The coarse geographic scope — combine with city/state for a tighter area. Format: ISO 3166-1 alpha-2 (lowercase). */
  countryCode?: string;
  /** City to focus the search on, as free text, e.g. "Brooklyn". Best combined with countryCode. */
  city?: string;
  /** State / region to focus the search on, as free text, e.g. "New York". */
  state?: string;
  /** County to focus the search on, as free text, e.g. "Kings County". */
  county?: string;
  /** Postal / ZIP code to focus the search on, e.g. "11201". The actor only honours it together with countryCode and city, and only for a single search term. */
  postalCode?: string;
}

/** Options accepted by `instagram/profile.mentions`. */
export interface InstagramProfileMentionsOptions {
  /** Only return posts published on or after this UTC date. A relative value works too — "1 day", "2 months", "3 years". Format: YYYY-MM-DD. */
  onlyPostsNewerThan?: string;
}

/** Options accepted by `instagram/profile.posts`. */
export interface InstagramProfilePostsOptions {
  /** Only return posts published on or after this UTC date. A relative value works too — "1 day", "2 months", "3 years". Format: YYYY-MM-DD. */
  onlyPostsNewerThan?: string;
}

/** Options accepted by `instagram/profile.reels`. */
export interface InstagramProfileReelsOptions {
  /** Only return posts published on or after this UTC date. A relative value works too — "1 day", "2 months", "3 years". Format: YYYY-MM-DD. */
  onlyPostsNewerThan?: string;
}

/** Options accepted by `linkedin/company.employees`. */
export interface LinkedinCompanyEmployeesOptions {
  /** Fuzzy free-text search over the company's employees, as you would type it in LinkedIn's people search: a role (e.g. "Marketing Manager"), a name (e.g. "John Doe") or a keyword, 300 characters max. It is one search string, not a list: the provider does not document a comma as a separator. To match several terms use LinkedIn's Boolean operators (`OR`, `AND`, `NOT`, quotes for an exact phrase), e.g. "Founder OR CTO". For a strict list of titles use `jobTitles` instead, which is a comma-separated list applied as a strict filter. Only honoured by: apify/harvestapi. */
  searchQuery?: string;
  /** Comma-separated current job titles to keep, e.g. "Software Engineer,Product Manager". Only honoured by: apify/harvestapi. */
  jobTitles?: string;
  /** Comma-separated past job titles to keep, e.g. "Software Engineer". Only honoured by: apify/harvestapi. */
  pastJobTitles?: string;
  /** Comma-separated LinkedIn locations, e.g. "San Francisco,Paris". Use full names: "UK" resolves to Ukraine, "United Kingdom" to the UK. Only honoured by: apify/harvestapi. */
  locations?: string;
  /** Comma-separated schools attended, e.g. "Stanford University". Only honoured by: apify/harvestapi. */
  schools?: string;
  /** Comma-separated seniority ids: 100 In Training, 110 Entry Level, 120 Senior, 130 Strategic, 200 Entry Level Manager, 210 Experienced Manager, 220 Director, 300 Vice President, 310 CXO, 320 Owner / Partner. Only honoured by: apify/harvestapi. */
  seniorityLevelIds?: string;
}

/** Options accepted by `linkedin/company.posts`. */
export interface LinkedinCompanyPostsOptions {
  /** Only return posts no older than this window. Only honoured by: apify/harvestapi. */
  postedLimit?: "any" | "1h" | "24h" | "week" | "month" | "3months" | "6months" | "year";
  /** Only return posts from now back to and including this date. Format: YYYY-MM-DD. Only honoured by: apify/harvestapi. */
  postedLimitDate?: string;
  /** Include quote posts (shared posts with a comment). Default: true. Only honoured by: apify/harvestapi. */
  includeQuotePosts?: boolean;
  /** Include reposts (shared posts without a comment). Default: true. Only honoured by: apify/harvestapi. */
  includeReposts?: boolean;
  /** Country context LinkedIn is queried from; it can change what is shown. Only honoured by: apify/harvestapi. */
  contextCountry?: "any" | "US" | "GB" | "DE" | "FR";
  /** Only return posts published on or after this date. Format: YYYY-MM-DD. Only honoured by: brightdata/linkedin. */
  startDate?: string;
  /** Only return posts published on or before this date. Format: YYYY-MM-DD. Only honoured by: brightdata/linkedin. */
  endDate?: string;
}

/** Options accepted by `linkedin/company.search`. */
export interface LinkedinCompanySearchOptions {
  /** Result page to read (up to 50 companies per page). Default: 1. Only honoured by: apify/apimaestro. */
  page?: number;
  /** Comma-separated LinkedIn geo ids to restrict the search to, e.g. "103644278,106693272". Only honoured by: apify/apimaestro. */
  locationIds?: string;
  /** Comma-separated LinkedIn industry ids, e.g. "6,4". Only honoured by: apify/apimaestro. */
  industryIds?: string;
  /** Comma-separated headcount buckets: 1-10, 11-50, 51-200, 201-500, 501-1000, 1001-5000, 5001-10,000, 10,001+. Only honoured by: apify/apimaestro. */
  companySizes?: string;
}

/** Options accepted by `linkedin/job.search`. */
export interface LinkedinJobSearchOptions {
  /** Where to search, as LinkedIn spells it: a city, region or country, e.g. "Paris", "Greater London", "United States". LinkedIn scopes a job search to a place, so a keyword on its own is not a search. Required. Example: "Paris". */
  location: string;
  /** Two-letter country code narrowing the location, e.g. "FR", "US". Format: ISO 3166-1 alpha-2. */
  country?: string;
  /** Only return listings posted within this window. */
  timeRange?: "Past 24 hours" | "Past week" | "Past month" | "Any time";
  /** Employment type. */
  jobType?: "Full-time" | "Part-time" | "Contract" | "Temporary" | "Internship" | "Volunteer" | "Other";
  /** Seniority of the role. */
  experienceLevel?: "Internship" | "Entry level" | "Associate" | "Mid-Senior level" | "Director" | "Executive";
  /** Work arrangement. */
  remote?: "Remote" | "On-site" | "Hybrid";
  /** Only return listings from this company. Pass the company name as LinkedIn displays it, e.g. "Microsoft". A LinkedIn company URL is rejected with a 400 before anything is billed, and a numeric company ID matches nothing (empty result, not an error). Applies to every keyword of the request. */
  company?: string;
  /** How far around `location` to search, in LinkedIn's own units, e.g. "25 mi". */
  locationRadius?: string;
  /** Drop listings whose title does not contain the keyword. Fewer results, tighter match, fewer billed records. Default: false. */
  selectiveSearch?: boolean;
}

/** Options accepted by `linkedin/post.comments`. */
export interface LinkedinPostCommentsOptions {
  /** Only return comments posted within this window. Only honoured by: apify/harvestapi. */
  postedLimit?: "any" | "24h" | "week" | "month" | "3months" | "6months" | "year";
}

/** Options accepted by `linkedin/profile.info`. */
export interface LinkedinProfileInfoOptions {
  /** Include the public email lookup. Default: true. Only honoured by: apify/apimaestro. */
  includeEmail?: boolean;
}

/** Options accepted by `linkedin/profile.posts`. */
export interface LinkedinProfilePostsOptions {
  /** Only return posts no older than this window. Only honoured by: apify/harvestapi. */
  postedLimit?: "any" | "1h" | "24h" | "week" | "month" | "3months" | "6months" | "year";
  /** Only return posts from now back to and including this date. Format: YYYY-MM-DD. Only honoured by: apify/harvestapi. */
  postedLimitDate?: string;
  /** Include quote posts (shared posts with a comment). Default: true. Only honoured by: apify/harvestapi. */
  includeQuotePosts?: boolean;
  /** Include reposts (shared posts without a comment). Default: true. Only honoured by: apify/harvestapi. */
  includeReposts?: boolean;
  /** Country context LinkedIn is queried from; it can change what is shown. Only honoured by: apify/harvestapi. */
  contextCountry?: "any" | "US" | "GB" | "DE" | "FR";
  /** Only return posts published on or after this date. Format: YYYY-MM-DD. Only honoured by: brightdata/linkedin. */
  startDate?: string;
  /** Only return posts published on or before this date. Format: YYYY-MM-DD. Only honoured by: brightdata/linkedin. */
  endDate?: string;
  /** Only the posts the profile wrote. Set false to also get what it interacted with (likes, comments). Default: true. Only honoured by: brightdata/linkedin. */
  onlyAuthoredPosts?: boolean;
}

/** Options accepted by `person/info`. */
export interface PersonInfoOptions {
  /** Also return personal email addresses. Consumes extra credits on your own provider account. Default: false. Only honoured by: apollo/person, apollo/apollo. */
  revealPersonalEmails?: boolean;
}

/** Options accepted by `reddit/subreddit.posts`. */
export interface RedditSubredditPostsOptions {
  /** Listing sort. Overrides a sort suffix present in the URL. */
  sort?: "hot" | "new" | "top" | "rising";
  /** Time window, applied when sort is "top". */
  time?: "hour" | "day" | "week" | "month" | "year" | "all";
  /** Only posts created on/after this UTC date. Format: YYYY-MM-DD. Only honoured by: apify/harshmaur, apify/trudax. */
  postedAfter?: string;
  /** Only posts created before this UTC date. Format: YYYY-MM-DD. Only honoured by: apify/harshmaur. */
  postedBefore?: string;
}

/** Options accepted by `tiktok/profile.videos`. */
export interface TiktokProfileVideosOptions {
  /** Only videos published on/after this UTC date. Format: YYYY-MM-DD. Only honoured by: brightdata/tiktok. */
  postedAfter?: string;
  /** Only videos published before this UTC date. Format: YYYY-MM-DD. Only honoured by: brightdata/tiktok. */
  postedBefore?: string;
}

/** Options accepted by `tiktok/video.search`. */
export interface TiktokVideoSearchOptions {
  /** Two-letter country code for the location the search runs from, e.g. "FR". TikTok tailors search results to the viewer, so this is what scopes a query to one market. Format: ISO 3166-1 alpha-2. Only honoured by: brightdata/tiktok. */
  country?: string;
  /** Comma-separated post ids to skip. Feed back the ids already collected so a repeated search is not billed for the same videos twice. Only honoured by: brightdata/tiktok. */
  postsToNotInclude?: string;
}

/** Options accepted by `youtube/channel.shorts`. */
export interface YoutubeChannelShortsOptions {
  /** Order of the channel's videos (e.g. NEWEST, POPULAR, OLDEST). */
  sortVideosBy?: string;
}

/** Options accepted by `youtube/channel.videos`. */
export interface YoutubeChannelVideosOptions {
  /** Order of the channel's videos (e.g. NEWEST, POPULAR, OLDEST). */
  sortVideosBy?: string;
}

/** Options accepted by `youtube/hashtag.videos`. */
export interface YoutubeHashtagVideosOptions {
  /** Result ordering, as the YouTube UI names it (e.g. relevance, date, views). */
  sortingOrder?: string;
  /** Restrict to a video type (e.g. video, movie). */
  videoType?: string;
  /** Video length filter (e.g. under4, between420, over20). */
  lengthFilter?: string;
  /** Only HD videos. */
  isHD?: boolean;
  /** Only videos with subtitles. */
  hasSubtitles?: boolean;
  /** Only Creative Commons videos. */
  hasCC?: boolean;
  /** Only 3D videos. */
  is3D?: boolean;
  /** Only live streams. */
  isLive?: boolean;
  /** Only 4K videos. */
  is4K?: boolean;
  /** Only 360° videos. */
  is360?: boolean;
  /** Only geotagged videos. */
  hasLocation?: boolean;
  /** Only HDR videos. */
  isHDR?: boolean;
  /** Only VR180 videos. */
  isVR180?: boolean;
}

/** Options accepted by `youtube/video.info`. */
export interface YoutubeVideoInfoOptions {
  /** Also fetch the video's subtitles. Default: false. Only honoured by: apify/streamers. */
  downloadSubtitles?: boolean;
  /** Subtitle language code, e.g. "en". Only honoured by: apify/streamers. */
  subtitlesLanguage?: string;
  /** Prefer auto-generated subtitles over uploaded ones. Only honoured by: apify/streamers. */
  preferAutoGeneratedSubtitles?: boolean;
  /** Subtitle format (e.g. srt, vtt). Only honoured by: apify/streamers. */
  subtitlesFormat?: string;
}

/** Options accepted by `youtube/video.search`. */
export interface YoutubeVideoSearchOptions {
  /** Result ordering, as the YouTube UI names it (e.g. relevance, date, views). */
  sortingOrder?: string;
  /** Restrict to a video type (e.g. video, movie). */
  videoType?: string;
  /** Video length filter (e.g. under4, between420, over20). */
  lengthFilter?: string;
  /** Only HD videos. */
  isHD?: boolean;
  /** Only videos with subtitles. */
  hasSubtitles?: boolean;
  /** Only Creative Commons videos. */
  hasCC?: boolean;
  /** Only 3D videos. */
  is3D?: boolean;
  /** Only live streams. */
  isLive?: boolean;
  /** Only 4K videos. */
  is4K?: boolean;
  /** Only 360° videos. */
  is360?: boolean;
  /** Only geotagged videos. */
  hasLocation?: boolean;
  /** Only HDR videos. */
  isHDR?: boolean;
  /** Only VR180 videos. */
  isVR180?: boolean;
  /** Upload date filter (e.g. hour, today, week, month, year). */
  dateFilter?: string;
}

/**
 * Options type per service. Services that declare none map to an empty
 * object — passing any key is a compile error, matching the API, which
 * rejects unknown options with a corrective 400 rather than ignoring them.
 * A service with a required option makes `options` itself required.
 */
export interface ServiceOptionsMap {
  "apollo/company.info": Record<string, never>;
  "apollo/company.search": ApolloCompanySearchOptions;
  "apollo/profile.info": ApolloProfileInfoOptions;
  "apollo/profile.search": ApolloProfileSearchOptions;
  "bluesky/post.info": Record<string, never>;
  "company/info": Record<string, never>;
  "facebook/event.info": Record<string, never>;
  "facebook/group.posts": Record<string, never>;
  "facebook/marketplace.listings": Record<string, never>;
  "facebook/page.reviews": Record<string, never>;
  "facebook/post.comments": Record<string, never>;
  "facebook/post.info": Record<string, never>;
  "facebook/profile.info": Record<string, never>;
  "facebook/profile.posts": Record<string, never>;
  "facebook/profile.reels": Record<string, never>;
  "googlemaps/place.info": Record<string, never>;
  "googlemaps/place.reviews": Record<string, never>;
  "googlemaps/place.search": GooglemapsPlaceSearchOptions;
  "instagram/place.search": Record<string, never>;
  "instagram/post.comments": Record<string, never>;
  "instagram/post.info": Record<string, never>;
  "instagram/profile.info": Record<string, never>;
  "instagram/profile.mentions": InstagramProfileMentionsOptions;
  "instagram/profile.posts": InstagramProfilePostsOptions;
  "instagram/profile.reels": InstagramProfileReelsOptions;
  "instagram/profile.search": Record<string, never>;
  "instagram/reel.info": Record<string, never>;
  "linkedin/company.employees": LinkedinCompanyEmployeesOptions;
  "linkedin/company.info": Record<string, never>;
  "linkedin/company.posts": LinkedinCompanyPostsOptions;
  "linkedin/company.search": LinkedinCompanySearchOptions;
  "linkedin/job.info": Record<string, never>;
  "linkedin/job.search": LinkedinJobSearchOptions;
  "linkedin/post.comments": LinkedinPostCommentsOptions;
  "linkedin/post.info": Record<string, never>;
  "linkedin/post.likes": Record<string, never>;
  "linkedin/post.search": Record<string, never>;
  "linkedin/profile.info": LinkedinProfileInfoOptions;
  "linkedin/profile.posts": LinkedinProfilePostsOptions;
  "linkedin/profile.search": Record<string, never>;
  "person/info": PersonInfoOptions;
  "pinterest/pin.info": Record<string, never>;
  "pinterest/profile.info": Record<string, never>;
  "reddit/post.comments": Record<string, never>;
  "reddit/post.info": Record<string, never>;
  "reddit/subreddit.posts": RedditSubredditPostsOptions;
  "snapchat/post.info": Record<string, never>;
  "snapchat/profile.info": Record<string, never>;
  "tiktok/profile.info": Record<string, never>;
  "tiktok/profile.videos": TiktokProfileVideosOptions;
  "tiktok/video.comments": Record<string, never>;
  "tiktok/video.info": Record<string, never>;
  "tiktok/video.search": TiktokVideoSearchOptions;
  "x/post.info": Record<string, never>;
  "x/profile.info": Record<string, never>;
  "youtube/channel.info": Record<string, never>;
  "youtube/channel.shorts": YoutubeChannelShortsOptions;
  "youtube/channel.videos": YoutubeChannelVideosOptions;
  "youtube/hashtag.videos": YoutubeHashtagVideosOptions;
  "youtube/playlist.videos": Record<string, never>;
  "youtube/video.comments": Record<string, never>;
  "youtube/video.info": YoutubeVideoInfoOptions;
  "youtube/video.search": YoutubeVideoSearchOptions;
  "youtube/video.transcript": Record<string, never>;
}
