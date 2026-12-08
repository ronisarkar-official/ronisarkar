# Graph Report - my portfolio  (2026-12-08)

## Corpus Check
- 184 files · ~70,115 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .ico 1, .css 1)

## Summary
- 983 nodes · 2051 edges · 53 communities (41 shown, 12 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `963bd755`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- BelowFoldWidgets.tsx
- animate/github-stars.tsx
- PortableTextComponents.tsx
- dependencies
- primitives/animate/tabs.tsx
- primitives/animate/tooltip.tsx
- components/base/tooltip.tsx
- page-transition.tsx
- package.json
- icon.tsx
- react
- next
- motion
- components.json
- components/share-menu.tsx
- rules/graphify.md
- compilerOptions
- components/toc-minimap.tsx
- workflows/graphify.md
- slot.tsx
- contribution-graph.tsx
- Certifications.tsx
- lucide-react
- devDependencies
- sanity.ts
- ProjectCard.tsx
- app/page.tsx
- link-preview.tsx
- global.d.ts
- UI Polish Design Principles
- Button
- particles.tsx
- scripts
- Portfolio Tech Stack & Architecture
- eslint.config.mjs
- overrides
- cn
- env.ts
- nav.ts
- postcss.config.mjs
- vercel.json
- 3Skill Logo Asset
- Freelancer Platform Badge Asset
- Google Search Console Verification
- EasterEgg.tsx
- llms-full.txt/route.ts
- Posts.tsx
- Greeting.tsx
- getAllSanityPosts
- MDXContent.tsx
- utils.ts
- blog/page.tsx
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `cn()` - 119 edges
2. `react` - 84 edges
3. `next` - 42 edges
4. `lucide-react` - 30 edges
5. `motion` - 22 edges
6. `Home()` - 21 edges
7. `Button` - 19 edges
8. `compilerOptions` - 16 edges
9. `ShareMenu()` - 15 edges
10. `useSound()` - 15 edges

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

## Communities (53 total, 12 thin omitted)

### Community 0 - "BelowFoldWidgets.tsx"
Cohesion: 0.16
Nodes (13): BelowFoldWidgets(), QuoteBlock, VisitorCounter, ClientShell(), CommandMenu, EasterEgg, FALLBACK_QUOTES, QuoteData (+5 more)

### Community 1 - "animate/github-stars.tsx"
Cohesion: 0.17
Nodes (19): buttonStarVariants, buttonVariants, GitHubStarsButton(), GitHubStarsButtonProps, GithubStars(), GithubStarsContextType, GithubStarsIcon(), GithubStarsIconProps (+11 more)

### Community 2 - "PortableTextComponents.tsx"
Cohesion: 0.05
Nodes (28): dynamic, revalidate, CodeBlockProps, CodeBlock, portableTextComponents, portableTextComponents, PortableTextContentProps, getYouTubeId() (+20 more)

### Community 3 - "dependencies"
Cohesion: 0.04
Nodes (55): dependencies, @animate-ui/react, babel-plugin-react-compiler, @base-ui/react, canvas-confetti, class-variance-authority, clsx, cmdk (+47 more)

### Community 4 - "primitives/animate/tabs.tsx"
Cohesion: 0.06
Nodes (48): Tabs(), TabsContent(), TabsContentProps, TabsContents(), TabsContentsProps, TabsList(), TabsListProps, TabsProps (+40 more)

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
Nodes (33): browserslist, name, private, version, babel-plugin-react-compiler, baseline-browser-mapping, clsx, cn (+25 more)

### Community 9 - "icon.tsx"
Cohesion: 0.12
Nodes (26): AnimateIcon(), run(), AnimateIconContext, AnimateIconContextValue, AnimateIconProps, AnyProps, composeEventHandlers(), DefaultIconProps (+18 more)

### Community 10 - "react"
Cohesion: 0.15
Nodes (16): Contact(), handleSubmit(), validate(), FormErrors, FormState, SpringAnimated(), SpringAnimatedProps, Input (+8 more)

### Community 11 - "next"
Cohesion: 0.06
Nodes (33): extractOgImage(), GET(), isPrivateIp(), PROGRAMMER_QUOTES, QuoteData, dynamic, GET(), revalidate (+25 more)

### Community 12 - "motion"
Cohesion: 0.18
Nodes (14): SlidingNumber(), SlidingNumberDisplay(), SlidingNumberDisplayProps, SlidingNumberRoller(), SlidingNumberRollerProps, TypingText(), TypingTextContextType, TypingTextCursorProps (+6 more)

### Community 13 - "components.json"
Cohesion: 0.08
Nodes (23): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+15 more)

### Community 14 - "components/share-menu.tsx"
Cohesion: 0.11
Nodes (19): ShareButton(), ShareButtonProps, copyText(), IconProps, LinkedInIcon(), ShareMenu(), ShareMenuProps, XIcon() (+11 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "components/toc-minimap.tsx"
Cohesion: 0.07
Nodes (38): BackToTopProps, BlogPostItem, CommandMenu(), RecentPage, handleItemClick(), scrollToHeading(), TOCMinimap(), TOCMinimapProps (+30 more)

### Community 19 - "slot.tsx"
Cohesion: 0.25
Nodes (9): AnyProps, DOMMotionProps, mergeProps(), mergeRefs(), Slot(), SlotProps, WithAsChild, Button() (+1 more)

### Community 20 - "contribution-graph.tsx"
Cohesion: 0.21
Nodes (12): buildContributionGrid(), ContributionGraphClient(), Props, ContributionGraph(), GridData, MonthLabel, MONTHS, normalizeDateString() (+4 more)

### Community 21 - "Certifications.tsx"
Cohesion: 0.10
Nodes (31): jetbrainsMono, metadata, RootLayout(), viewport, Achievements(), AwardIcon(), AwardItemExpandable(), AwardItemStatic() (+23 more)

### Community 22 - "lucide-react"
Cohesion: 0.23
Nodes (11): BlogSearchProps, Category, SanityBlogCard(), SanityBlogCardProps, ViewCounter(), ViewCounterProps, lucide-react, PostCard (+3 more)

### Community 23 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, baseline-browser-mapping, eslint, eslint-config-next, @eslint/eslintrc, tailwindcss, @tailwindcss/postcss, tw-animate-css (+5 more)

### Community 24 - "sanity.ts"
Cohesion: 0.22
Nodes (10): AchievementsPage(), metadata, revalidate, AchievementCard(), Props, Props, Award, builder (+2 more)

### Community 25 - "ProjectCard.tsx"
Cohesion: 0.08
Nodes (39): metadata, ProjectPage(), revalidate, CustomIconName, CustomIcons, Icon(), IconProps, ProjectCard() (+31 more)

### Community 26 - "app/page.tsx"
Cohesion: 0.17
Nodes (14): Home(), metadata, revalidate, About(), AboutProps, AvailabilityBadge(), AvailabilityBadgeProps, ImageSwiper (+6 more)

### Community 27 - "link-preview.tsx"
Cohesion: 0.24
Nodes (9): LinkPreview(), LinkPreviewProps, ogCache, OgCacheEntry, pendingFetches, readOgCache(), writeOgCache(), qss (+1 more)

### Community 28 - "global.d.ts"
Cohesion: 0.33
Nodes (5): *.css, *.less, *.sass, *.scss, *.styl

### Community 29 - "UI Polish Design Principles"
Cohesion: 0.40
Nodes (5): Motion and Interaction Animations, Frontend Rendering Performance Guidelines, UI Polish Design Principles, Surfaces, Borders, and Glassmorphism, Typography Hierarchy and Tabular Numbers

### Community 30 - "Button"
Cohesion: 0.26
Nodes (8): metadata, NotFound(), BlogImage(), BlogImageProps, Counter(), Button, ButtonProps, @radix-ui/react-slot

### Community 31 - "particles.tsx"
Cohesion: 0.25
Nodes (7): Align, ParticlesContextType, ParticlesEffectProps, ParticlesProps, [ParticlesProvider, useParticles], Side, getStrictContext()

### Community 32 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 33 - "Portfolio Tech Stack & Architecture"
Cohesion: 0.40
Nodes (5): Featured Project Showcase Preview Asset, Portfolio Features & Integrations, Performance Optimizations & Caching, Sanity CMS Content Management, Portfolio Tech Stack & Architecture

### Community 35 - "overrides"
Cohesion: 0.20
Nodes (10): overrides, adm-zip, glob, minimatch, nodemailer, postcss-selector-parser, @types/react, @types/react-dom (+2 more)

### Community 36 - "cn"
Cohesion: 0.12
Nodes (23): BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator(), Kbd(), KbdGroup() (+15 more)

### Community 37 - "env.ts"
Cohesion: 0.14
Nodes (12): isRateLimited(), POST(), rateLimitMap, generateStaticParams(), sitemap(), clientRuntimeEnv, clientSchema, env (+4 more)

### Community 44 - "EasterEgg.tsx"
Cohesion: 0.22
Nodes (14): EasterEgg(), AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay (+6 more)

### Community 45 - "llms-full.txt/route.ts"
Cohesion: 0.28
Nodes (5): fetchWithTimeout(), GET(), revalidate, TECH_STACK, TechStack

### Community 46 - "Posts.tsx"
Cohesion: 0.33
Nodes (6): Post, PostItem(), Posts(), PostsProps, PostSummary, dayjs

### Community 48 - "getAllSanityPosts"
Cohesion: 0.25
Nodes (7): GET(), revalidate, fetchWithTimeout(), GET(), revalidate, GET(), getAllSanityPosts

### Community 52 - "utils.ts"
Cohesion: 0.27
Nodes (11): BlogPostPage(), BlogPostPageProps, generateMetadata(), revalidate, BackButton(), BackButtonProps, calculateReadingTime(), getSanityPostBySlug (+3 more)

### Community 53 - "blog/page.tsx"
Cohesion: 0.31
Nodes (8): BlogContent(), BlogPage(), metadata, revalidate, BlogGridSkeleton(), BlogSearch(), Skeleton(), getAllCategories

## Knowledge Gaps
- **365 isolated node(s):** `metadata`, `revalidate`, `rateLimitMap`, `revalidate`, `QuoteData` (+360 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 410 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `BelowFoldWidgets.tsx`, `animate/github-stars.tsx`, `PortableTextComponents.tsx`, `primitives/animate/tabs.tsx`, `primitives/animate/tooltip.tsx`, `components/base/tooltip.tsx`, `page-transition.tsx`, `package.json`, `icon.tsx`, `next`, `motion`, `components/share-menu.tsx`, `components/toc-minimap.tsx`, `slot.tsx`, `contribution-graph.tsx`, `Certifications.tsx`, `lucide-react`, `sanity.ts`, `ProjectCard.tsx`, `app/page.tsx`, `link-preview.tsx`, `Button`, `particles.tsx`, `cn`, `EasterEgg.tsx`, `Posts.tsx`, `Greeting.tsx`, `MDXContent.tsx`, `blog/page.tsx`?**
  _High betweenness centrality (0.343) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `BelowFoldWidgets.tsx`, `PortableTextComponents.tsx`, `env.ts`, `primitives/animate/tooltip.tsx`, `page-transition.tsx`, `package.json`, `Posts.tsx`, `getAllSanityPosts`, `components/toc-minimap.tsx`, `utils.ts`, `blog/page.tsx`, `Certifications.tsx`, `lucide-react`, `sanity.ts`, `ProjectCard.tsx`, `app/page.tsx`, `Button`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `animate/github-stars.tsx`, `PortableTextComponents.tsx`, `primitives/animate/tabs.tsx`, `primitives/animate/tooltip.tsx`, `components/base/tooltip.tsx`, `icon.tsx`, `react`, `components/share-menu.tsx`, `components/toc-minimap.tsx`, `slot.tsx`, `Certifications.tsx`, `ProjectCard.tsx`, `app/page.tsx`, `link-preview.tsx`, `Button`, `EasterEgg.tsx`, `Posts.tsx`, `utils.ts`, `blog/page.tsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **What connects `metadata`, `revalidate`, `rateLimitMap` to the rest of the system?**
  _365 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PortableTextComponents.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05480225988700565 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.03636363636363636 - nodes in this community are weakly interconnected._
- **Should `primitives/animate/tabs.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06184012066365008 - nodes in this community are weakly interconnected._