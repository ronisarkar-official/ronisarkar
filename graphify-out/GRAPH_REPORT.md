# Graph Report - my portfolio  (2026-12-11)

## Corpus Check
- 186 files · ~72,930 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .ico 1, .css 1)

## Summary
- 1009 nodes · 2115 edges · 49 communities (39 shown, 10 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2909efe6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app/layout.tsx
- animate/github-stars.tsx
- sanity
- dependencies
- primitives/animate/tabs.tsx
- primitives/animate/tooltip.tsx
- components/base/tooltip.tsx
- page-transition.tsx
- package.json
- react
- app/page.tsx
- cn
- next
- components.json
- components/share-menu.tsx
- rules/graphify.md
- compilerOptions
- components/toc-minimap.tsx
- workflows/graphify.md
- contribution-graph.tsx
- GEO Analysis: `https://roni-sarkar.vercel.app/`
- schemas.ts
- [slug]/page.tsx
- devDependencies
- BelowFoldWidgets.tsx
- Certifications.tsx
- EasterEgg.tsx
- dropdown-menu.tsx
- global.d.ts
- UI Polish Design Principles
- Select.tsx
- link-preview/route.ts
- scripts
- Portfolio Tech Stack & Architecture
- eslint.config.mjs
- overrides
- nav.ts
- postcss.config.mjs
- vercel.json
- 3Skill Logo Asset
- Freelancer Platform Badge Asset
- Google Search Console Verification
- LayoutContainer.tsx
- env.ts
- next-themes
- VisitorCounter.tsx
- seo-schema.ts
- Posts.tsx
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `cn()` - 119 edges
2. `react` - 85 edges
3. `next` - 42 edges
4. `lucide-react` - 31 edges
5. `Home()` - 24 edges
6. `motion` - 23 edges
7. `Button` - 19 edges
8. `compilerOptions` - 16 edges
9. `ShareMenu()` - 15 edges
10. `env` - 15 edges

## Surprising Connections (you probably didn't know these)
- `8. Top 5 Highest-Impact Changes` --references--> `Home()`  [INFERRED]
  GEO-ANALYSIS.md → app/page.tsx
- `8. Top 5 Highest-Impact Changes` --references--> `BreadcrumbList()`  [INFERRED]
  GEO-ANALYSIS.md → components/ui/breadcrumb.tsx
- `Featured Project Showcase Preview Asset` --conceptually_related_to--> `Portfolio Features & Integrations`  [INFERRED]
  public/project1.png → README.md
- `TooltipPanel()` --calls--> `cn()`  [EXTRACTED]
  components/animate-ui/components/base/tooltip.tsx → lib/utils.ts
- `CardDescription` --calls--> `cn()`  [EXTRACTED]
  components/ui/Card.tsx → lib/utils.ts

## Import Cycles
- None detected.

## Communities (49 total, 10 thin omitted)

### Community 0 - "app/layout.tsx"
Cohesion: 0.22
Nodes (10): jetbrainsMono, metadata, RootLayout(), viewport, ClientShell(), CommandMenu, EasterEgg, ThemeProvider() (+2 more)

### Community 1 - "animate/github-stars.tsx"
Cohesion: 0.07
Nodes (50): buttonStarVariants, buttonVariants, GitHubStarsButton(), GitHubStarsButtonProps, GithubStars(), GithubStarsContextType, GithubStarsIcon(), GithubStarsIconProps (+42 more)

### Community 2 - "sanity"
Cohesion: 0.06
Nodes (24): dynamic, revalidate, portableTextComponents, PortableTextContentProps, getYouTubeId(), next-sanity, @portabletext/react, sanity (+16 more)

### Community 3 - "dependencies"
Cohesion: 0.04
Nodes (55): dependencies, @animate-ui/react, babel-plugin-react-compiler, @base-ui/react, canvas-confetti, class-variance-authority, clsx, cmdk (+47 more)

### Community 4 - "primitives/animate/tabs.tsx"
Cohesion: 0.06
Nodes (50): Tabs(), TabsContent(), TabsContentProps, TabsContents(), TabsContentsProps, TabsList(), TabsListProps, TabsProps (+42 more)

### Community 5 - "primitives/animate/tooltip.tsx"
Cohesion: 0.07
Nodes (39): Tooltip(), TooltipContent(), TooltipContentProps, TooltipProps, TooltipProvider(), TooltipProviderProps, TooltipTrigger(), TooltipTriggerProps (+31 more)

### Community 6 - "components/base/tooltip.tsx"
Cohesion: 0.10
Nodes (26): Tooltip(), TooltipPanel(), TooltipPanelProps, TooltipProps, TooltipProvider(), TooltipProviderProps, TooltipTriggerProps, [LocalTooltipProvider, useTooltip] (+18 more)

### Community 7 - "page-transition.tsx"
Cohesion: 0.11
Nodes (20): backgroundOf(), bandFrames(), clipRadius(), easeOutCubic(), Effect, EffectAnimation, EFFECTS, Frame (+12 more)

### Community 8 - "package.json"
Cohesion: 0.06
Nodes (31): browserslist, name, private, version, babel-plugin-react-compiler, baseline-browser-mapping, cn, eslint (+23 more)

### Community 9 - "react"
Cohesion: 0.05
Nodes (52): Contact(), handleSubmit(), validate(), FormErrors, FormState, metadata, NotFound(), AnimateIcon() (+44 more)

### Community 10 - "app/page.tsx"
Cohesion: 0.18
Nodes (13): Home(), metadata, revalidate, AvailabilityBadge(), AvailabilityBadgeProps, ImageSwiper, LinkWithIcon(), LinkWithIconProps (+5 more)

### Community 11 - "cn"
Cohesion: 0.15
Nodes (17): BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbPage(), BreadcrumbSeparator(), Kbd(), KbdGroup(), Switch (+9 more)

### Community 12 - "next"
Cohesion: 0.12
Nodes (7): PROGRAMMER_QUOTES, QuoteData, metadata, ImageSwiperProps, imageLoader(), nextConfig, next

### Community 13 - "components.json"
Cohesion: 0.08
Nodes (23): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+15 more)

### Community 14 - "components/share-menu.tsx"
Cohesion: 0.22
Nodes (12): ShareButton(), ShareButtonProps, copyText(), IconProps, LinkedInIcon(), ShareMenu(), ShareMenuProps, XIcon() (+4 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "components/toc-minimap.tsx"
Cohesion: 0.07
Nodes (39): BackToTopProps, BlogPostItem, CommandMenu(), RecentPage, handleItemClick(), scrollToHeading(), TOCMinimap(), TOCMinimapProps (+31 more)

### Community 19 - "contribution-graph.tsx"
Cohesion: 0.21
Nodes (12): buildContributionGrid(), ContributionGraphClient(), Props, ContributionGraph(), GridData, MonthLabel, MONTHS, normalizeDateString() (+4 more)

### Community 20 - "GEO Analysis: `https://roni-sarkar.vercel.app/`"
Cohesion: 0.13
Nodes (14): BreadcrumbList(), 10. Content Reformatting Suggestions, 1. GEO Readiness Score: 59 / 100, 2. Platform Breakdown, 3. AI Crawler Access Status, 4. `llms.txt` Status, 5. Brand Mention Analysis, 6. Passage-Level Citability (+6 more)

### Community 21 - "schemas.ts"
Cohesion: 0.22
Nodes (10): metadata, ProjectPage(), revalidate, Projects(), Props, ContactFormSchema, IconLink, projectSchema (+2 more)

### Community 22 - "[slug]/page.tsx"
Cohesion: 0.05
Nodes (55): BlogContent(), BlogPage(), metadata, revalidate, BlogPostPage(), BlogPostPageProps, generateMetadata(), generateStaticParams() (+47 more)

### Community 23 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, baseline-browser-mapping, eslint, eslint-config-next, @eslint/eslintrc, tailwindcss, @tailwindcss/postcss, tw-animate-css (+5 more)

### Community 24 - "BelowFoldWidgets.tsx"
Cohesion: 0.27
Nodes (7): BelowFoldWidgets(), QuoteBlock, VisitorCounter, FALLBACK_QUOTES, QuoteData, IdleWindow, useDeferredMount()

### Community 25 - "Certifications.tsx"
Cohesion: 0.07
Nodes (51): Props, Achievements(), AwardIcon(), AwardItemExpandable(), AwardItemStatic(), AwardMeta(), AwardRightIcons(), Props (+43 more)

### Community 26 - "EasterEgg.tsx"
Cohesion: 0.22
Nodes (14): EasterEgg(), AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay (+6 more)

### Community 27 - "dropdown-menu.tsx"
Cohesion: 0.17
Nodes (7): DropdownMenuCheckboxItem(), DropdownMenuLabel(), DropdownMenuRadioItem(), DropdownMenuSeparator(), DropdownMenuShortcut(), DropdownMenuSubContent(), DropdownMenuSubTrigger()

### Community 28 - "global.d.ts"
Cohesion: 0.33
Nodes (5): *.css, *.less, *.sass, *.scss, *.styl

### Community 29 - "UI Polish Design Principles"
Cohesion: 0.40
Nodes (5): Motion and Interaction Animations, Frontend Rendering Performance Guidelines, UI Polish Design Principles, Surfaces, Borders, and Glassmorphism, Typography Hierarchy and Tabular Numbers

### Community 30 - "Select.tsx"
Cohesion: 0.28
Nodes (8): SelectContent, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, @radix-ui/react-select

### Community 31 - "link-preview/route.ts"
Cohesion: 0.83
Nodes (3): extractOgImage(), GET(), isPrivateIp()

### Community 32 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 33 - "Portfolio Tech Stack & Architecture"
Cohesion: 0.40
Nodes (5): Featured Project Showcase Preview Asset, Portfolio Features & Integrations, Performance Optimizations & Caching, Sanity CMS Content Management, Portfolio Tech Stack & Architecture

### Community 35 - "overrides"
Cohesion: 0.20
Nodes (10): overrides, adm-zip, glob, minimatch, nodemailer, postcss-selector-parser, @types/react, @types/react-dom (+2 more)

### Community 44 - "LayoutContainer.tsx"
Cohesion: 0.43
Nodes (6): BackToTop(), getIsBackNavigation(), getRouteIndex(), LayoutContainer(), LayoutContainerProps, navOrder

### Community 45 - "env.ts"
Cohesion: 0.05
Nodes (43): isRateLimited(), POST(), rateLimitMap, GET(), revalidate, dynamic, GET(), revalidate (+35 more)

### Community 46 - "next-themes"
Cohesion: 0.40
Nodes (3): ToasterProps, next-themes, sonner

### Community 48 - "VisitorCounter.tsx"
Cohesion: 0.50
Nodes (3): formatOrdinal(), VisitorCounter(), VisitorCounterProps

### Community 49 - "seo-schema.ts"
Cohesion: 0.27
Nodes (9): AchievementsPage(), metadata, revalidate, AchievementCard(), getAwards(), BASE_URL, BreadcrumbItem, buildBreadcrumbJsonLd() (+1 more)

### Community 51 - "Posts.tsx"
Cohesion: 0.33
Nodes (6): Post, PostItem(), Posts(), PostsProps, PostSummary, dayjs

## Knowledge Gaps
- **378 isolated node(s):** `metadata`, `revalidate`, `rateLimitMap`, `revalidate`, `QuoteData` (+373 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 424 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `app/layout.tsx`, `animate/github-stars.tsx`, `sanity`, `primitives/animate/tabs.tsx`, `primitives/animate/tooltip.tsx`, `components/base/tooltip.tsx`, `page-transition.tsx`, `package.json`, `app/page.tsx`, `cn`, `next`, `components/share-menu.tsx`, `components/toc-minimap.tsx`, `contribution-graph.tsx`, `[slug]/page.tsx`, `BelowFoldWidgets.tsx`, `Certifications.tsx`, `EasterEgg.tsx`, `dropdown-menu.tsx`, `Select.tsx`, `LayoutContainer.tsx`, `env.ts`, `VisitorCounter.tsx`, `Posts.tsx`?**
  _High betweenness centrality (0.315) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `app/layout.tsx`, `sanity`, `primitives/animate/tooltip.tsx`, `page-transition.tsx`, `package.json`, `react`, `app/page.tsx`, `LayoutContainer.tsx`, `env.ts`, `seo-schema.ts`, `components/toc-minimap.tsx`, `Posts.tsx`, `schemas.ts`, `[slug]/page.tsx`, `BelowFoldWidgets.tsx`, `Certifications.tsx`, `link-preview/route.ts`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **What connects `metadata`, `revalidate`, `rateLimitMap` to the rest of the system?**
  _378 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `animate/github-stars.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06557377049180328 - nodes in this community are weakly interconnected._
- **Should `sanity` be split into smaller, more focused modules?**
  _Cohesion score 0.06313497822931785 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.03636363636363636 - nodes in this community are weakly interconnected._