# Graph Report - my portfolio  (2026-12-11)

## Corpus Check
- 185 files · ~71,158 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .ico 1, .css 1)

## Summary
- 996 nodes · 2102 edges · 55 communities (45 shown, 10 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dbc36158`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- icon.tsx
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
- sliding-number.tsx
- components.json
- utils.ts
- rules/graphify.md
- compilerOptions
- CommandMenu.tsx
- workflows/graphify.md
- contribution-graph.tsx
- lucide-react
- projects/page.tsx
- [slug]/page.tsx
- devDependencies
- app/layout.tsx
- Certifications.tsx
- EasterEgg.tsx
- link-preview.tsx
- global.d.ts
- UI Polish Design Principles
- components/share-menu.tsx
- highlight.tsx
- scripts
- Portfolio Tech Stack & Architecture
- eslint.config.mjs
- overrides
- env.ts
- TimelineItem.tsx
- nav.ts
- postcss.config.mjs
- vercel.json
- 3Skill Logo Asset
- Freelancer Platform Badge Asset
- Google Search Console Verification
- blog/page.tsx
- next
- llms-full.txt/route.ts
- motion
- schemas.ts
- seo-schema.ts
- Button
- PortableTextContent.tsx
- contact/route.ts
- CodeBlock.tsx
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `cn()` - 119 edges
2. `react` - 85 edges
3. `next` - 42 edges
4. `lucide-react` - 31 edges
5. `Home()` - 23 edges
6. `motion` - 23 edges
7. `Button` - 19 edges
8. `compilerOptions` - 16 edges
9. `ShareMenu()` - 15 edges
10. `env` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Featured Project Showcase Preview Asset` --conceptually_related_to--> `Portfolio Features & Integrations`  [INFERRED]
  public/project1.png → README.md
- `TooltipPanel()` --calls--> `cn()`  [EXTRACTED]
  components/animate-ui/components/base/tooltip.tsx → lib/utils.ts
- `CardDescription` --calls--> `cn()`  [EXTRACTED]
  components/ui/Card.tsx → lib/utils.ts
- `DropdownMenuCheckboxItem()` --calls--> `cn()`  [EXTRACTED]
  components/ui/dropdown-menu.tsx → lib/utils.ts
- `DropdownMenuRadioItem()` --calls--> `cn()`  [EXTRACTED]
  components/ui/dropdown-menu.tsx → lib/utils.ts

## Import Cycles
- None detected.

## Communities (55 total, 10 thin omitted)

### Community 0 - "icon.tsx"
Cohesion: 0.13
Nodes (25): AnimateIcon(), run(), AnimateIconContext, AnimateIconContextValue, AnimateIconProps, AnyProps, composeEventHandlers(), DefaultIconProps (+17 more)

### Community 1 - "animate/github-stars.tsx"
Cohesion: 0.15
Nodes (21): buttonStarVariants, buttonVariants, GitHubStarsButton(), GitHubStarsButtonProps, GithubStars(), GithubStarsContextType, GithubStarsIcon(), GithubStarsIconProps (+13 more)

### Community 2 - "sanity"
Cohesion: 0.07
Nodes (18): dynamic, revalidate, next-sanity, sanity, @sanity/code-input, @sanity/image-url, @sanity/vision, apiVersion (+10 more)

### Community 3 - "dependencies"
Cohesion: 0.04
Nodes (55): dependencies, @animate-ui/react, babel-plugin-react-compiler, @base-ui/react, canvas-confetti, class-variance-authority, clsx, cmdk (+47 more)

### Community 4 - "primitives/animate/tabs.tsx"
Cohesion: 0.11
Nodes (24): TabsContentProps, TabsContentsProps, TabsListProps, TabsProps, TabsTriggerProps, BaseTabsProps, ControlledTabsProps, Tabs() (+16 more)

### Community 5 - "primitives/animate/tooltip.tsx"
Cohesion: 0.07
Nodes (39): Tooltip(), TooltipContent(), TooltipContentProps, TooltipProps, TooltipProvider(), TooltipProviderProps, TooltipTrigger(), TooltipTriggerProps (+31 more)

### Community 6 - "components/base/tooltip.tsx"
Cohesion: 0.10
Nodes (26): Tooltip(), TooltipPanel(), TooltipPanelProps, TooltipProps, TooltipProvider(), TooltipProviderProps, TooltipTriggerProps, [LocalTooltipProvider, useTooltip] (+18 more)

### Community 7 - "page-transition.tsx"
Cohesion: 0.09
Nodes (26): backgroundOf(), bandFrames(), clipRadius(), easeOutCubic(), Effect, EffectAnimation, EFFECTS, Frame (+18 more)

### Community 8 - "package.json"
Cohesion: 0.06
Nodes (32): browserslist, name, private, version, babel-plugin-react-compiler, baseline-browser-mapping, cn, eslint (+24 more)

### Community 9 - "react"
Cohesion: 0.13
Nodes (17): Contact(), handleSubmit(), validate(), FormErrors, FormState, MDXContentProps, SpringAnimated(), SpringAnimatedProps (+9 more)

### Community 10 - "app/page.tsx"
Cohesion: 0.19
Nodes (12): Home(), metadata, revalidate, AvailabilityBadge(), AvailabilityBadgeProps, ImageSwiper, LinkWithIcon(), LinkWithIconProps (+4 more)

### Community 11 - "cn"
Cohesion: 0.11
Nodes (24): BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator(), Kbd(), KbdGroup() (+16 more)

### Community 12 - "sliding-number.tsx"
Cohesion: 0.16
Nodes (14): SlidingNumber(), SlidingNumberDisplay(), SlidingNumberDisplayProps, SlidingNumberRoller(), SlidingNumberRollerProps, TypingText(), TypingTextContextType, TypingTextCursorProps (+6 more)

### Community 13 - "components.json"
Cohesion: 0.08
Nodes (23): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+15 more)

### Community 14 - "utils.ts"
Cohesion: 0.20
Nodes (14): handleItemClick(), scrollToHeading(), TOCMinimap(), TOCMinimapProps, useActiveHeading(), HoverCard(), HoverCardContent(), HoverCardTrigger() (+6 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "CommandMenu.tsx"
Cohesion: 0.09
Nodes (27): BackToTopProps, BlogPostItem, CommandMenu(), RecentPage, useSound(), useSound(), click001Sound, click003Sound (+19 more)

### Community 19 - "contribution-graph.tsx"
Cohesion: 0.21
Nodes (12): buildContributionGrid(), ContributionGraphClient(), Props, ContributionGraph(), GridData, MonthLabel, MONTHS, normalizeDateString() (+4 more)

### Community 20 - "lucide-react"
Cohesion: 0.22
Nodes (12): BlogSearchProps, Category, SanityBlogCard(), SanityBlogCardProps, ViewCounter(), ViewCounterProps, formatRelativeTime(), lucide-react (+4 more)

### Community 21 - "projects/page.tsx"
Cohesion: 0.29
Nodes (8): metadata, ProjectPage(), revalidate, Projects(), Props, projectSchema, buildBreadcrumbJsonLd(), buildProjectsCollectionJsonLd()

### Community 22 - "[slug]/page.tsx"
Cohesion: 0.16
Nodes (15): BlogPostPage(), BlogPostPageProps, generateMetadata(), generateStaticParams(), revalidate, sitemap(), BackButton(), BackButtonProps (+7 more)

### Community 23 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, baseline-browser-mapping, eslint, eslint-config-next, @eslint/eslintrc, tailwindcss, @tailwindcss/postcss, tw-animate-css (+5 more)

### Community 24 - "app/layout.tsx"
Cohesion: 0.08
Nodes (24): jetbrainsMono, metadata, RootLayout(), viewport, BelowFoldWidgets(), QuoteBlock, VisitorCounter, ClientShell() (+16 more)

### Community 25 - "Certifications.tsx"
Cohesion: 0.07
Nodes (47): Props, Achievements(), AwardIcon(), AwardItemExpandable(), AwardItemStatic(), AwardMeta(), AwardRightIcons(), Props (+39 more)

### Community 26 - "EasterEgg.tsx"
Cohesion: 0.25
Nodes (12): EasterEgg(), AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay, AlertDialogTitle (+4 more)

### Community 27 - "link-preview.tsx"
Cohesion: 0.17
Nodes (15): About(), AboutProps, getClientGreeting(), Greeting(), LinkPreview(), LinkPreviewProps, ogCache, OgCacheEntry (+7 more)

### Community 28 - "global.d.ts"
Cohesion: 0.33
Nodes (5): *.css, *.less, *.sass, *.scss, *.styl

### Community 29 - "UI Polish Design Principles"
Cohesion: 0.40
Nodes (5): Motion and Interaction Animations, Frontend Rendering Performance Guidelines, UI Polish Design Principles, Surfaces, Borders, and Glassmorphism, Typography Hierarchy and Tabular Numbers

### Community 30 - "components/share-menu.tsx"
Cohesion: 0.11
Nodes (19): ShareButton(), ShareButtonProps, copyText(), IconProps, LinkedInIcon(), ShareMenu(), ShareMenuProps, XIcon() (+11 more)

### Community 31 - "highlight.tsx"
Cohesion: 0.12
Nodes (18): TabsHighlightItem(), BaseHighlightProps, Bounds, ControlledChildrenModeHighlightProps, ControlledParentModeHighlightProps, DEFAULT_BOUNDS_OFFSET, ExtendedChildProps, getNonOverridingDataAttributes() (+10 more)

### Community 32 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 33 - "Portfolio Tech Stack & Architecture"
Cohesion: 0.40
Nodes (5): Featured Project Showcase Preview Asset, Portfolio Features & Integrations, Performance Optimizations & Caching, Sanity CMS Content Management, Portfolio Tech Stack & Architecture

### Community 35 - "overrides"
Cohesion: 0.20
Nodes (10): overrides, adm-zip, glob, minimatch, nodemailer, postcss-selector-parser, @types/react, @types/react-dom (+2 more)

### Community 36 - "env.ts"
Cohesion: 0.28
Nodes (4): clientRuntimeEnv, clientSchema, env, serverSchema

### Community 37 - "TimelineItem.tsx"
Cohesion: 0.26
Nodes (12): Props, Timeline(), COLLAPSE_TRANSITION, getOptimizedLogoUrl(), Props, TimelineItem(), Avatar, AvatarFallback (+4 more)

### Community 44 - "blog/page.tsx"
Cohesion: 0.29
Nodes (9): BlogContent(), BlogPage(), metadata, revalidate, BlogGridSkeleton(), BlogSearch(), Skeleton(), getAllCategories (+1 more)

### Community 45 - "next"
Cohesion: 0.06
Nodes (33): extractOgImage(), GET(), isPrivateIp(), PROGRAMMER_QUOTES, QuoteData, dynamic, GET(), revalidate (+25 more)

### Community 46 - "llms-full.txt/route.ts"
Cohesion: 0.15
Nodes (13): GET(), revalidate, fetchWithTimeout(), GET(), revalidate, fetchWithTimeout(), GET(), revalidate (+5 more)

### Community 47 - "motion"
Cohesion: 0.18
Nodes (14): AnyProps, DOMMotionProps, mergeProps(), mergeRefs(), Slot(), SlotProps, WithAsChild, Align (+6 more)

### Community 48 - "schemas.ts"
Cohesion: 0.22
Nodes (12): Tabs(), TabsContent(), TabsContents(), TabsList(), TabsTrigger(), Experience(), careerSchema, ContactFormSchema (+4 more)

### Community 49 - "seo-schema.ts"
Cohesion: 0.21
Nodes (10): AchievementsPage(), metadata, revalidate, AchievementCard(), getAwards(), BASE_URL, BreadcrumbItem, PERSON_ID (+2 more)

### Community 50 - "Button"
Cohesion: 0.24
Nodes (9): metadata, NotFound(), BlogImage(), BlogImageProps, Counter(), AlertDialogCancel, Button, ButtonProps (+1 more)

### Community 51 - "PortableTextContent.tsx"
Cohesion: 0.39
Nodes (5): portableTextComponents, PortableTextContentProps, getYouTubeId(), YouTubePreview(), YouTubePreviewValue

### Community 52 - "contact/route.ts"
Cohesion: 0.50
Nodes (4): isRateLimited(), POST(), rateLimitMap, nodemailer

### Community 53 - "CodeBlock.tsx"
Cohesion: 0.40
Nodes (3): CodeBlockProps, CodeBlock, react-syntax-highlighter

## Knowledge Gaps
- **368 isolated node(s):** `metadata`, `revalidate`, `rateLimitMap`, `revalidate`, `QuoteData` (+363 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 413 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `icon.tsx`, `animate/github-stars.tsx`, `sanity`, `primitives/animate/tabs.tsx`, `primitives/animate/tooltip.tsx`, `components/base/tooltip.tsx`, `page-transition.tsx`, `package.json`, `app/page.tsx`, `cn`, `sliding-number.tsx`, `utils.ts`, `CommandMenu.tsx`, `contribution-graph.tsx`, `lucide-react`, `[slug]/page.tsx`, `app/layout.tsx`, `Certifications.tsx`, `EasterEgg.tsx`, `link-preview.tsx`, `components/share-menu.tsx`, `highlight.tsx`, `TimelineItem.tsx`, `blog/page.tsx`, `next`, `motion`, `schemas.ts`, `Button`, `CodeBlock.tsx`?**
  _High betweenness centrality (0.341) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `sanity`, `primitives/animate/tooltip.tsx`, `TimelineItem.tsx`, `page-transition.tsx`, `package.json`, `app/page.tsx`, `blog/page.tsx`, `llms-full.txt/route.ts`, `seo-schema.ts`, `Button`, `CommandMenu.tsx`, `contact/route.ts`, `projects/page.tsx`, `[slug]/page.tsx`, `lucide-react`, `app/layout.tsx`, `Certifications.tsx`, `link-preview.tsx`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `icon.tsx`, `animate/github-stars.tsx`, `primitives/animate/tabs.tsx`, `primitives/animate/tooltip.tsx`, `components/base/tooltip.tsx`, `react`, `app/page.tsx`, `utils.ts`, `[slug]/page.tsx`, `Certifications.tsx`, `EasterEgg.tsx`, `link-preview.tsx`, `components/share-menu.tsx`, `highlight.tsx`, `TimelineItem.tsx`, `blog/page.tsx`, `motion`, `schemas.ts`, `Button`, `PortableTextContent.tsx`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **What connects `metadata`, `revalidate`, `rateLimitMap` to the rest of the system?**
  _368 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `icon.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13054187192118227 - nodes in this community are weakly interconnected._
- **Should `animate/github-stars.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14624505928853754 - nodes in this community are weakly interconnected._
- **Should `sanity` be split into smaller, more focused modules?**
  _Cohesion score 0.07419712070874862 - nodes in this community are weakly interconnected._