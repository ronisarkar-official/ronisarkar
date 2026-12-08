# Graph Report - my portfolio  (2026-12-08)

## Corpus Check
- 184 files · ~70,403 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .ico 1, .css 1)

## Summary
- 984 nodes · 2049 edges · 54 communities (44 shown, 10 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ff3f6287`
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
- icon.tsx
- react
- cn
- motion
- components.json
- components/share-menu.tsx
- rules/graphify.md
- compilerOptions
- CommandMenu.tsx
- workflows/graphify.md
- slot.tsx
- components/toc-minimap.tsx
- Header.tsx
- utils.ts
- devDependencies
- BelowFoldWidgets.tsx
- ProjectCard.tsx
- EasterEgg.tsx
- link-preview.tsx
- global.d.ts
- UI Polish Design Principles
- blog/page.tsx
- particles.tsx
- scripts
- Portfolio Tech Stack & Architecture
- eslint.config.mjs
- overrides
- env.ts
- llms-full.txt/route.ts
- nav.ts
- postcss.config.mjs
- vercel.json
- 3Skill Logo Asset
- Freelancer Platform Badge Asset
- Google Search Console Verification
- LayoutContainer.tsx
- next
- next-themes
- contact/page.tsx
- VisitorCounter.tsx
- sanity.ts
- Button
- Posts.tsx
- contact/route.ts
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `cn()` - 119 edges
2. `react` - 85 edges
3. `next` - 42 edges
4. `lucide-react` - 31 edges
5. `motion` - 23 edges
6. `Home()` - 21 edges
7. `Button` - 19 edges
8. `compilerOptions` - 16 edges
9. `ShareMenu()` - 15 edges
10. `useSound()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Featured Project Showcase Preview Asset` --conceptually_related_to--> `Portfolio Features & Integrations`  [INFERRED]
  public/project1.png → README.md
- `GET()` --calls--> `getAllSanityPosts`  [EXTRACTED]
  app/rss.xml/route.ts → lib/sanity.ts
- `TooltipPanel()` --calls--> `cn()`  [EXTRACTED]
  components/animate-ui/components/base/tooltip.tsx → lib/utils.ts
- `CardDescription` --calls--> `cn()`  [EXTRACTED]
  components/ui/Card.tsx → lib/utils.ts
- `DropdownMenuCheckboxItem()` --calls--> `cn()`  [EXTRACTED]
  components/ui/dropdown-menu.tsx → lib/utils.ts

## Import Cycles
- None detected.

## Communities (54 total, 10 thin omitted)

### Community 0 - "app/layout.tsx"
Cohesion: 0.23
Nodes (9): jetbrainsMono, metadata, RootLayout(), viewport, ClientShell(), CommandMenu, EasterEgg, ThemeProvider() (+1 more)

### Community 1 - "animate/github-stars.tsx"
Cohesion: 0.18
Nodes (18): buttonStarVariants, buttonVariants, GitHubStarsButton(), GitHubStarsButtonProps, GithubStars(), GithubStarsContextType, GithubStarsIcon(), GithubStarsIconProps (+10 more)

### Community 2 - "sanity"
Cohesion: 0.06
Nodes (23): dynamic, revalidate, portableTextComponents, PortableTextContentProps, getYouTubeId(), next-sanity, sanity, @sanity/code-input (+15 more)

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
Cohesion: 0.11
Nodes (20): backgroundOf(), bandFrames(), clipRadius(), easeOutCubic(), Effect, EffectAnimation, EFFECTS, Frame (+12 more)

### Community 8 - "package.json"
Cohesion: 0.06
Nodes (33): browserslist, name, private, version, babel-plugin-react-compiler, baseline-browser-mapping, clsx, cn (+25 more)

### Community 9 - "icon.tsx"
Cohesion: 0.13
Nodes (24): AnimateIcon(), run(), AnimateIconContext, AnimateIconContextValue, AnimateIconProps, AnyProps, composeEventHandlers(), DefaultIconProps (+16 more)

### Community 10 - "react"
Cohesion: 0.05
Nodes (61): Home(), metadata, revalidate, AvailabilityBadge(), AvailabilityBadgeProps, BlogSearchProps, Category, SanityBlogCard() (+53 more)

### Community 11 - "cn"
Cohesion: 0.14
Nodes (21): BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator(), SelectContent, SelectItem (+13 more)

### Community 12 - "motion"
Cohesion: 0.16
Nodes (15): SlidingNumber(), SlidingNumberDisplay(), SlidingNumberDisplayProps, SlidingNumberProps, SlidingNumberRoller(), SlidingNumberRollerProps, TypingText(), TypingTextContextType (+7 more)

### Community 13 - "components.json"
Cohesion: 0.08
Nodes (23): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+15 more)

### Community 14 - "components/share-menu.tsx"
Cohesion: 0.11
Nodes (19): ShareButton(), ShareButtonProps, copyText(), IconProps, LinkedInIcon(), ShareMenu(), ShareMenuProps, XIcon() (+11 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "CommandMenu.tsx"
Cohesion: 0.09
Nodes (27): BackToTopProps, BlogPostItem, CommandMenu(), RecentPage, useSound(), useSound(), click001Sound, click003Sound (+19 more)

### Community 19 - "slot.tsx"
Cohesion: 0.25
Nodes (9): AnyProps, DOMMotionProps, mergeProps(), mergeRefs(), Slot(), SlotProps, WithAsChild, Button() (+1 more)

### Community 20 - "components/toc-minimap.tsx"
Cohesion: 0.27
Nodes (11): handleItemClick(), scrollToHeading(), TOCMinimap(), TOCMinimapProps, useActiveHeading(), HoverCard(), HoverCardContent(), HoverCardTrigger() (+3 more)

### Community 21 - "Header.tsx"
Cohesion: 0.31
Nodes (7): Header(), navLinks, ThemeToggle(), Kbd(), KbdGroup(), Separator, @radix-ui/react-separator

### Community 22 - "utils.ts"
Cohesion: 0.17
Nodes (15): BlogPostPage(), BlogPostPageProps, generateMetadata(), revalidate, BackButton(), BackButtonProps, CodeBlockProps, CodeBlock (+7 more)

### Community 23 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, baseline-browser-mapping, eslint, eslint-config-next, @eslint/eslintrc, tailwindcss, @tailwindcss/postcss, tw-animate-css (+5 more)

### Community 24 - "BelowFoldWidgets.tsx"
Cohesion: 0.27
Nodes (7): BelowFoldWidgets(), QuoteBlock, VisitorCounter, FALLBACK_QUOTES, QuoteData, IdleWindow, useDeferredMount()

### Community 25 - "ProjectCard.tsx"
Cohesion: 0.07
Nodes (38): metadata, ProjectPage(), revalidate, Icon(), ProjectCard(), Props, Projects(), Props (+30 more)

### Community 26 - "EasterEgg.tsx"
Cohesion: 0.22
Nodes (14): EasterEgg(), AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay (+6 more)

### Community 27 - "link-preview.tsx"
Cohesion: 0.18
Nodes (13): About(), AboutProps, getClientGreeting(), Greeting(), LinkPreview(), LinkPreviewProps, ogCache, OgCacheEntry (+5 more)

### Community 28 - "global.d.ts"
Cohesion: 0.33
Nodes (5): *.css, *.less, *.sass, *.scss, *.styl

### Community 29 - "UI Polish Design Principles"
Cohesion: 0.40
Nodes (5): Motion and Interaction Animations, Frontend Rendering Performance Guidelines, UI Polish Design Principles, Surfaces, Borders, and Glassmorphism, Typography Hierarchy and Tabular Numbers

### Community 30 - "blog/page.tsx"
Cohesion: 0.31
Nodes (8): BlogContent(), BlogPage(), metadata, revalidate, BlogGridSkeleton(), BlogSearch(), Skeleton(), getAllCategories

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

### Community 36 - "env.ts"
Cohesion: 0.17
Nodes (9): generateStaticParams(), GET(), sitemap(), clientRuntimeEnv, clientSchema, env, serverSchema, getAllPostSlugs (+1 more)

### Community 37 - "llms-full.txt/route.ts"
Cohesion: 0.16
Nodes (12): GET(), revalidate, fetchWithTimeout(), GET(), revalidate, fetchWithTimeout(), GET(), revalidate (+4 more)

### Community 44 - "LayoutContainer.tsx"
Cohesion: 0.43
Nodes (6): BackToTop(), getIsBackNavigation(), getRouteIndex(), LayoutContainer(), LayoutContainerProps, navOrder

### Community 45 - "next"
Cohesion: 0.06
Nodes (33): extractOgImage(), GET(), isPrivateIp(), PROGRAMMER_QUOTES, QuoteData, dynamic, GET(), revalidate (+25 more)

### Community 46 - "next-themes"
Cohesion: 0.40
Nodes (3): ToasterProps, next-themes, sonner

### Community 47 - "contact/page.tsx"
Cohesion: 0.18
Nodes (12): Contact(), handleSubmit(), validate(), FormErrors, FormState, Input, InputProps, Label (+4 more)

### Community 48 - "VisitorCounter.tsx"
Cohesion: 0.50
Nodes (3): formatOrdinal(), VisitorCounter(), VisitorCounterProps

### Community 49 - "sanity.ts"
Cohesion: 0.22
Nodes (10): AchievementsPage(), metadata, revalidate, AchievementCard(), Props, Props, Award, builder (+2 more)

### Community 50 - "Button"
Cohesion: 0.26
Nodes (8): metadata, NotFound(), BlogImage(), BlogImageProps, Counter(), Button, ButtonProps, @radix-ui/react-slot

### Community 51 - "Posts.tsx"
Cohesion: 0.33
Nodes (6): Post, PostItem(), Posts(), PostsProps, PostSummary, dayjs

### Community 52 - "contact/route.ts"
Cohesion: 0.50
Nodes (4): isRateLimited(), POST(), rateLimitMap, nodemailer

## Knowledge Gaps
- **366 isolated node(s):** `metadata`, `revalidate`, `rateLimitMap`, `revalidate`, `QuoteData` (+361 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 411 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `app/layout.tsx`, `animate/github-stars.tsx`, `sanity`, `primitives/animate/tabs.tsx`, `primitives/animate/tooltip.tsx`, `components/base/tooltip.tsx`, `page-transition.tsx`, `package.json`, `icon.tsx`, `cn`, `motion`, `components/share-menu.tsx`, `CommandMenu.tsx`, `slot.tsx`, `components/toc-minimap.tsx`, `Header.tsx`, `utils.ts`, `BelowFoldWidgets.tsx`, `ProjectCard.tsx`, `EasterEgg.tsx`, `link-preview.tsx`, `blog/page.tsx`, `particles.tsx`, `LayoutContainer.tsx`, `next`, `contact/page.tsx`, `VisitorCounter.tsx`, `sanity.ts`, `Button`, `Posts.tsx`?**
  _High betweenness centrality (0.344) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `app/layout.tsx`, `sanity`, `primitives/animate/tooltip.tsx`, `page-transition.tsx`, `package.json`, `react`, `CommandMenu.tsx`, `Header.tsx`, `utils.ts`, `BelowFoldWidgets.tsx`, `ProjectCard.tsx`, `blog/page.tsx`, `env.ts`, `llms-full.txt/route.ts`, `LayoutContainer.tsx`, `sanity.ts`, `Button`, `Posts.tsx`, `contact/route.ts`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `animate/github-stars.tsx`, `sanity`, `primitives/animate/tabs.tsx`, `primitives/animate/tooltip.tsx`, `components/base/tooltip.tsx`, `icon.tsx`, `react`, `components/share-menu.tsx`, `slot.tsx`, `components/toc-minimap.tsx`, `Header.tsx`, `utils.ts`, `ProjectCard.tsx`, `EasterEgg.tsx`, `link-preview.tsx`, `blog/page.tsx`, `contact/page.tsx`, `Button`, `Posts.tsx`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **What connects `metadata`, `revalidate`, `rateLimitMap` to the rest of the system?**
  _366 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sanity` be split into smaller, more focused modules?**
  _Cohesion score 0.06485671191553545 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.03636363636363636 - nodes in this community are weakly interconnected._
- **Should `primitives/animate/tabs.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06184012066365008 - nodes in this community are weakly interconnected._