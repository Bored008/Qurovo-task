# Graph Report - Qurovo  (2026-12-04)

## Corpus Check
- 20 files · ~5,298 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 1, .ico 1, .css 1)

## Summary
- 126 nodes · 245 edges · 7 communities (6 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- package.json
- auth.ts
- AuthPortal.tsx
- compilerOptions
- userStore.ts
- dependencies
- layout.tsx

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `next` - 12 edges
3. `getCurrentUser()` - 12 edges
4. `getSessionCookieOptions()` - 9 edges
5. `PublicUser` - 9 edges
6. `readUsersRaw()` - 8 edges
7. `createUser()` - 8 edges
8. `toPublicUser()` - 7 edges
9. `updateUserPassword()` - 7 edges
10. `react` - 6 edges

## Surprising Connections (you probably didn't know these)
- `POST()` --calls--> `getSessionCookieOptions()`  [EXTRACTED]
  src/app/api/auth/logout/route.ts → src/lib/auth.ts
- `GET()` --calls--> `getCurrentUser()`  [EXTRACTED]
  src/app/api/auth/me/route.ts → src/lib/auth.ts
- `POST()` --calls--> `hashPassword()`  [EXTRACTED]
  src/app/api/auth/reset-password/route.ts → src/lib/auth.ts
- `POST()` --calls--> `createUser()`  [EXTRACTED]
  src/app/api/auth/signup/route.ts → src/lib/userStore.ts
- `DELETE()` --calls--> `deleteUserById()`  [EXTRACTED]
  src/app/api/users/[id]/route.ts → src/lib/userStore.ts

## Import Cycles
- None detected.

## Communities (7 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.10
Nodes (26): eslintConfig, devDependencies, eslint@^10, eslint-config-next@16.5.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^20, @types/react@^19 (+18 more)

### Community 1 - "auth.ts"
Cohesion: 0.19
Nodes (19): nextConfig, next, POST(), POST(), GET(), POST(), DELETE(), GET() (+11 more)

### Community 2 - "AuthPortal.tsx"
Cohesion: 0.16
Nodes (14): lucide-react@^1.87.0, lucide-react, react, AuthSessionGate(), HomePage(), AuthCard(), AuthCardProps, AuthPortal() (+6 more)

### Community 3 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 4 - "userStore.ts"
Cohesion: 0.22
Nodes (13): POST(), createUser(), DATA_DIR, deleteUserById(), ensureUsersFile(), findUserById(), normalizeEmail(), readUsersRaw() (+5 more)

### Community 5 - "dependencies"
Cohesion: 0.40
Nodes (5): dependencies, next@16.5.0, react@19.3.1, react-dom@19.3.1, react-dom

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `auth.ts` to `package.json`, `userStore.ts`, `dependencies`, `layout.tsx`?**
  _High betweenness centrality (0.280) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `react` connect `AuthPortal.tsx` to `package.json`, `dependencies`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._