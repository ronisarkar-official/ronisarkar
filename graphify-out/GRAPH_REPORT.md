# Graph Report - my portfolio  (2026-12-05)

## Corpus Check
- 180 files · ~68,139 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .ico 1, .css 1)

## Summary
- 949 nodes · 1976 edges · 55 communities (45 shown, 10 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e47e5e5f`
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
- Posts.tsx
- package.json
- icon.tsx
- app/page.tsx
- next
- react
- components.json
- components/share-menu.tsx
- rules/graphify.md
- compilerOptions
- components/toc-minimap.tsx
- workflows/graphify.md
- achievements/page.tsx
- spotify.ts
- Certifications.tsx
- lucide-react
- devDependencies
- link-preview.tsx
- ProjectCard.tsx
- contact/route.ts
- link-preview/route.ts
- global.d.ts
- UI Polish Design Principles
- utils.ts
- template.tsx
- scripts
- Portfolio Tech Stack & Architecture
- eslint.config.mjs
- overrides
- cn
- nav.ts
- postcss.config.mjs
- vercel.json
- 3Skill Logo Asset
- Freelancer Platform Badge Asset
- Google Search Console Verification
- EasterEgg.tsx
- contribution-graph.tsx
- Socials.tsx
- Button
- sanity.ts
- next-themes
- llms-full.txt/route.ts
- dropdown-menu.tsx
- blog/page.tsx
- PortableTextComponents.tsx
- Header.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 119 edges
2. `react` - 84 edges
3. `next` - 42 edges
4. `lucide-react` - 30 edges
5. `Home()` - 21 edges
6. `Button` - 19 edges
7. `motion` - 17 edges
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

## Communities (55 total, 10 thin omitted)

### Community 0 - "app/layout.tsx"
Cohesion: 0.09
Nodes (22): jetbrainsMono, metadata, RootLayout(), viewport, BackToTop(), BelowFoldWidgets(), QuoteBlock, VisitorCounter (+14 more)

### Community 1 - "animate/github-stars.tsx"
Cohesion: 0.07
Nodes (49): buttonStarVariants, buttonVariants, GitHubStarsButton(), GitHubStarsButtonProps, GithubStars(), GithubStarsContextType, GithubStarsIcon(), GithubStarsIconProps (+41 more)

### Community 2 - "sanity"
Cohesion: 0.06
Nodes (23): dynamic, revalidate, portableTextComponents, PortableTextContentProps, getYouTubeId(), next-sanity, sanity, @sanity/code-input (+15 more)

### Community 3 - "dependencies"
Cohesion: 0.04
Nodes (55): dependencies, babel-plugin-react-compiler, @base-ui-components/react, canvas-confetti, class-variance-authority, clsx, cmdk, cn (+47 more)

### Community 4 - "primitives/animate/tabs.tsx"
Cohesion: 0.06
Nodes (48): Tabs(), TabsContent(), TabsContentProps, TabsContents(), TabsContentsProps, TabsList(), TabsListProps, TabsProps (+40 more)

### Community 5 - "primitives/animate/tooltip.tsx"
Cohesion: 0.07
Nodes (39): Tooltip(), TooltipContent(), TooltipContentProps, TooltipProps, TooltipProvider(), TooltipProviderProps, TooltipTrigger(), TooltipTriggerProps (+31 more)

### Community 6 - "components/base/tooltip.tsx"
Cohesion: 0.10
Nodes (26): Tooltip(), TooltipPanel(), TooltipPanelProps, TooltipProps, TooltipProvider(), TooltipProviderProps, TooltipTriggerProps, [LocalTooltipProvider, useTooltip] (+18 more)

### Community 7 - "Posts.tsx"
Cohesion: 0.40
Nodes (5): Post, PostItem(), Posts(), PostsProps, PostSummary

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (36): browserslist, name, private, version, babel-plugin-react-compiler, baseline-browser-mapping, clsx, cn (+28 more)

### Community 9 - "icon.tsx"
Cohesion: 0.13
Nodes (25): AnimateIcon(), run(), AnimateIconContext, AnimateIconContextValue, AnimateIconProps, AnyProps, composeEventHandlers(), DefaultIconProps (+17 more)

### Community 10 - "app/page.tsx"
Cohesion: 0.24
Nodes (10): Home(), metadata, revalidate, AvailabilityBadge(), AvailabilityBadgeProps, Achievements(), ImageSwiper, LinkWithIcon() (+2 more)

### Community 11 - "next"
Cohesion: 0.12
Nodes (7): PROGRAMMER_QUOTES, QuoteData, metadata, ImageSwiperProps, imageLoader(), nextConfig, next

### Community 12 - "react"
Cohesion: 0.09
Nodes (22): Contact(), handleSubmit(), validate(), FormErrors, FormState, BlogCardProps, Post, MDXContentProps (+14 more)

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
Nodes (37): BackToTopProps, BlogPostItem, CommandMenu(), RecentPage, handleItemClick(), scrollToHeading(), TOCMinimap(), TOCMinimapProps (+29 more)

### Community 19 - "achievements/page.tsx"
Cohesion: 0.25
Nodes (9): AchievementsPage(), metadata, revalidate, AchievementCard(), Props, Props, Award, getAwards() (+1 more)

### Community 20 - "spotify.ts"
Cohesion: 0.14
Nodes (20): dynamic, GET(), revalidate, NowPlayingClient(), Props, SpotifyIcon(), NowPlaying(), basic (+12 more)

### Community 21 - "Certifications.tsx"
Cohesion: 0.36
Nodes (9): AwardIcon(), AwardItemExpandable(), AwardItemStatic(), AwardMeta(), AwardRightIcons(), PortableTextContent(), AccordionContent, AccordionItem (+1 more)

### Community 22 - "lucide-react"
Cohesion: 0.23
Nodes (11): BlogSearchProps, Category, SanityBlogCard(), SanityBlogCardProps, ViewCounter(), ViewCounterProps, lucide-react, PostCard (+3 more)

### Community 23 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, baseline-browser-mapping, eslint, eslint-config-next, @eslint/eslintrc, tailwindcss, @tailwindcss/postcss, tw-animate-css (+5 more)

### Community 24 - "link-preview.tsx"
Cohesion: 0.18
Nodes (13): About(), AboutProps, getClientGreeting(), Greeting(), LinkPreview(), LinkPreviewProps, ogCache, OgCacheEntry (+5 more)

### Community 25 - "ProjectCard.tsx"
Cohesion: 0.08
Nodes (38): metadata, ProjectPage(), revalidate, CustomIconName, CustomIcons, Icon(), IconProps, ProjectCard() (+30 more)

### Community 26 - "contact/route.ts"
Cohesion: 0.50
Nodes (4): isRateLimited(), POST(), rateLimitMap, nodemailer

### Community 27 - "link-preview/route.ts"
Cohesion: 0.83
Nodes (3): extractOgImage(), GET(), isPrivateIp()

### Community 28 - "global.d.ts"
Cohesion: 0.33
Nodes (5): *.css, *.less, *.sass, *.scss, *.styl

### Community 29 - "UI Polish Design Principles"
Cohesion: 0.40
Nodes (5): Motion and Interaction Animations, Frontend Rendering Performance Guidelines, UI Polish Design Principles, Surfaces, Borders, and Glassmorphism, Typography Hierarchy and Tabular Numbers

### Community 30 - "utils.ts"
Cohesion: 0.27
Nodes (11): BlogPostPage(), BlogPostPageProps, generateMetadata(), revalidate, BackButton(), BackButtonProps, calculateReadingTime(), getSanityPostBySlug (+3 more)

### Community 31 - "template.tsx"
Cohesion: 0.67
Nodes (3): getRouteIndex(), navOrder, Template()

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
Cohesion: 0.14
Nodes (21): BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator(), SelectContent, SelectItem (+13 more)

### Community 44 - "EasterEgg.tsx"
Cohesion: 0.25
Nodes (12): EasterEgg(), AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay, AlertDialogTitle (+4 more)

### Community 45 - "contribution-graph.tsx"
Cohesion: 0.21
Nodes (12): buildContributionGrid(), ContributionGraphClient(), Props, ContributionGraph(), GridData, MonthLabel, MONTHS, normalizeDateString() (+4 more)

### Community 46 - "Socials.tsx"
Cohesion: 0.44
Nodes (8): Footer(), FooterSurprise(), Socials(), Tooltip(), TooltipContent(), TooltipProvider(), TooltipTrigger(), @radix-ui/react-tooltip

### Community 47 - "Button"
Cohesion: 0.22
Nodes (10): metadata, NotFound(), BlogImage(), BlogImageProps, Counter(), AlertDialogCancel, Button, ButtonProps (+2 more)

### Community 48 - "sanity.ts"
Cohesion: 0.21
Nodes (9): GET(), revalidate, generateStaticParams(), GET(), sitemap(), builder, getAllPostSlugs, getAllSanityPosts (+1 more)

### Community 49 - "next-themes"
Cohesion: 0.40
Nodes (3): ToasterProps, next-themes, sonner

### Community 50 - "llms-full.txt/route.ts"
Cohesion: 0.19
Nodes (9): fetchWithTimeout(), GET(), revalidate, fetchWithTimeout(), GET(), revalidate, getSiteSettings(), TECH_STACK (+1 more)

### Community 51 - "dropdown-menu.tsx"
Cohesion: 0.17
Nodes (7): DropdownMenuCheckboxItem(), DropdownMenuLabel(), DropdownMenuRadioItem(), DropdownMenuSeparator(), DropdownMenuShortcut(), DropdownMenuSubContent(), DropdownMenuSubTrigger()

### Community 52 - "blog/page.tsx"
Cohesion: 0.31
Nodes (8): BlogContent(), BlogPage(), metadata, revalidate, BlogGridSkeleton(), BlogSearch(), Skeleton(), getAllCategories

### Community 53 - "PortableTextComponents.tsx"
Cohesion: 0.29
Nodes (5): CodeBlockProps, CodeBlock, portableTextComponents, @portabletext/react, react-syntax-highlighter

### Community 54 - "Header.tsx"
Cohesion: 0.39
Nodes (5): Header(), navLinks, Kbd(), KbdGroup(), Separator

## Knowledge Gaps
- **350 isolated node(s):** `metadata`, `revalidate`, `rateLimitMap`, `revalidate`, `QuoteData` (+345 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 395 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `app/layout.tsx`, `animate/github-stars.tsx`, `sanity`, `primitives/animate/tabs.tsx`, `primitives/animate/tooltip.tsx`, `components/base/tooltip.tsx`, `Posts.tsx`, `package.json`, `icon.tsx`, `app/page.tsx`, `next`, `components/share-menu.tsx`, `components/toc-minimap.tsx`, `achievements/page.tsx`, `spotify.ts`, `Certifications.tsx`, `lucide-react`, `link-preview.tsx`, `ProjectCard.tsx`, `template.tsx`, `cn`, `EasterEgg.tsx`, `contribution-graph.tsx`, `Socials.tsx`, `Button`, `sanity.ts`, `dropdown-menu.tsx`, `blog/page.tsx`, `PortableTextComponents.tsx`, `Header.tsx`?**
  _High betweenness centrality (0.345) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `app/layout.tsx`, `sanity`, `primitives/animate/tooltip.tsx`, `Posts.tsx`, `package.json`, `app/page.tsx`, `react`, `components/toc-minimap.tsx`, `achievements/page.tsx`, `spotify.ts`, `Certifications.tsx`, `lucide-react`, `ProjectCard.tsx`, `contact/route.ts`, `link-preview/route.ts`, `utils.ts`, `template.tsx`, `Socials.tsx`, `Button`, `sanity.ts`, `blog/page.tsx`, `PortableTextComponents.tsx`, `Header.tsx`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `animate/github-stars.tsx`, `sanity`, `primitives/animate/tabs.tsx`, `primitives/animate/tooltip.tsx`, `components/base/tooltip.tsx`, `Posts.tsx`, `icon.tsx`, `app/page.tsx`, `react`, `components/share-menu.tsx`, `components/toc-minimap.tsx`, `Certifications.tsx`, `link-preview.tsx`, `ProjectCard.tsx`, `utils.ts`, `EasterEgg.tsx`, `Socials.tsx`, `Button`, `dropdown-menu.tsx`, `blog/page.tsx`, `Header.tsx`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **What connects `metadata`, `revalidate`, `rateLimitMap` to the rest of the system?**
  _350 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `app/layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0946969696969697 - nodes in this community are weakly interconnected._
- **Should `animate/github-stars.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Should `sanity` be split into smaller, more focused modules?**
  _Cohesion score 0.061495457721872815 - nodes in this community are weakly interconnected._