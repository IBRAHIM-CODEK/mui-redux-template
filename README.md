# React + MUI + Redux Template

A modern, scalable React starter template built with TypeScript, Material UI (MUI), Tailwind CSS v4, Redux Toolkit, React Router, Formik, and Yup. It uses a **feature-based folder structure** designed to keep your code organized as your project grows.

---

## 📦 What's Inside This Template?

- **React 19 + TypeScript** – Fast, type-safe UI development.
- **Vite / Vite+** – Lightning-fast dev server, bundler, and tooling.
- **Material UI (MUI)** – Ready-to-use, accessible UI components.
- **Tailwind CSS v4** – Utility-first CSS for quick layout and spacing adjustments.
- **Redux Toolkit & RTK Query** – Global state management and automatic API caching/fetching.
- **React Router** – Client-side page routing.
- **Formik & Yup** – Clean form state management paired with declarative validation schemas.

---

## 🚀 How to Start with This Template

### 1. Create a New Project

Choose **one** of the following ways to copy this template to your computer:

**Option A: Using `degit` (Fastest — no extra setup needed)**

```bash
npx degit IBRAHIM-CODEK/mui-redux-template my-app
cd my-app
```

**Option B: Using GitHub Website**

1. Click the green **Use this template** button at the top of this repository.
2. Name your new repository and click **Create repository**.
3. Clone your new repository to your computer:
   ```bash
   git clone https://github.com
   cd my-app
   ```

**Option C: Using GitHub CLI (`gh`)**

```bash
gh repo create my-app --template IBRAHIM-CODEK/mui-redux-template --public --clone
cd my-app
```

---

## 🛠️ Commands (Install, Run, Lint, Format, Build & Preview)

_(Note: This template uses **pnpm** by default, or you can use **Vite+ (`vp`)** if installed globally)._

### 1. Install Dependencies

```bash
pnpm install
# or using Vite+:
vp install
```

### 2. Start the Development Server

Starts the local server with Hot Module Replacement (HMR) so changes appear instantly in your browser:

```bash
pnpm dev
# or using Vite+:
vp dev
```

### 3. Lint Your Code (Find Bugs & Bad Patterns)

Checks your TypeScript and React code for errors or unused variables:

```bash
pnpm lint
# or using Vite+:
vp lint
```

### 4. Format Your Code (Keep Style Consistent)

Automatically formats spacing, quotes, and indentation across all files:

```bash
pnpm format
# or using Vite+:
vp fmt
```

### 5. Build for Production

Compiles TypeScript and bundles your app into an optimized `dist/` folder ready for deployment:

```bash
pnpm build
# or using Vite+:
vp build
```

### 6. Preview the Production Build

Runs a local server to test your final `dist/` production build before deploying:

```bash
pnpm preview
# or using Vite+:
vp preview
```

---

## 📁 Folder Structure Explained (For Junior Developers)

Instead of dumping all components into one giant folder, this template groups code by **feature** (e.g., `users`, `products`, `auth`).

```text
src/
├── app/                    # 🧠 The "Brain" of the app (global setup)
│   ├── api.ts              # Base RTK Query setup (connects to your backend URL)
│   ├── store.ts            # Combines all Redux slices and API reducers
│   ├── hooks.ts            # Typed hooks (useAppDispatch, useAppSelector)
│   ├── providers.tsx       # Wraps the app in Redux, MUI Theme, and Router
│   └── router.tsx          # Maps URLs (like /users) to their pages
│
├── features/               # 🧩 Where 90% of your daily coding happens
│   └── users/              # Example feature folder (copy this pattern for new features!)
│       ├── api/            # API calls specific to users (usersApi.ts)
│       ├── components/     # UI & Formik forms used ONLY by users (UserForm.tsx, UsersTable.tsx)
│       ├── pages/          # Full pages for routes (UsersPage.tsx)
│       ├── schemas.ts      # Yup validation rules passed into Formik
│       ├── usersSlice.ts   # Local client-side Redux state (only if needed)
│       ├── types.ts        # TypeScript interfaces for a User
│       └── index.ts        # Exports only what other folders are allowed to use
│
├── components/             # 🧱 Shared UI used by 2 or more features
│   ├── form/               # Reusable Formik-bound inputs (FormTextField, FormDatePicker)
│   ├── DataTable.tsx       # Reusable table wrapper with project defaults
│   └── ConfirmDialog.tsx   # Reusable "Are you sure?" popup modal
│
├── layouts/                # 🖼️ Page wrappers (e.g., Navbar + Sidebar in MainLayout)
├── hooks/                  # 🪝 Custom React hooks shared across multiple features
├── lib/                    # 🔧 Helper functions, date formatters (dayjs), utilities
├── theme/                  # 🎨 MUI colors, fonts, and component style overrides
├── types/                  # 📝 Global TypeScript types shared everywhere
├── assets/                 # 🖼️ Images, logos, and static icons
├── App.tsx                 # Welcome/landing component
├── main.tsx                # Entry point that mounts React into index.html
└── index.css               # Global styles and Tailwind CSS import
```
