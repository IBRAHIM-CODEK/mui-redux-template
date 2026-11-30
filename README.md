## 📦 What's Inside This Template?

- **React 19 + TypeScript** – Fast, type-safe client-side UI development.
- **Vite / Vite+** – Lightning-fast dev server, bundler, and tooling.
- **Material UI (MUI)** – Ready-to-use, accessible UI components.
- **Tailwind CSS v4** – Utility-first CSS for quick layout and spacing adjustments.
- **Redux Toolkit & RTK Query** – Client-side global state and automatic API caching/fetching.
- **React Router** – Client-side page routing (`BrowserRouter`).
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

Starts the local client-side dev server with Hot Module Replacement (HMR) so changes appear instantly in your browser:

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

Compiles TypeScript and bundles your client-side app into a static `dist/` folder ready to deploy anywhere (Vercel, Netlify, Nginx, S3, etc.):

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

This template uses a **regular, straightforward structure** where every file has one clear home based on its role:

```text
src/
├── app/                    # 🧠 App-wide setup (connects everything together)
│   ├── api.ts              # Base RTK Query setup (connects to your backend API URL)
│   ├── store.ts            # Combines all Redux slices and API reducers
│   ├── hooks.ts            # Typed hooks (useAppDispatch, useAppSelector)
│   ├── providers.tsx       # Wraps the app in Redux, MUI Theme, and BrowserRouter
│   └── router.tsx          # Maps client-side URLs (like /users) to pages in src/pages/
│
├── pages/                  # 📄 Full screens/routes (e.g., HomePage.tsx, UsersPage.tsx)
├── components/             # 🧱 Reusable UI pieces (buttons, modals, tables, cards)
│   ├── form/               # Reusable Formik-bound inputs (FormTextField, FormDatePicker)
│   ├── DataTable.tsx       # Reusable table wrapper with project defaults
│   └── ConfirmDialog.tsx   # Reusable "Are you sure?" popup modal
│
├── layouts/                # 🖼️ Page wrappers (e.g., Navbar + Sidebar in MainLayout.tsx)
├── services/               # 🌐 API endpoints using RTK Query (e.g., usersApi.ts)
├── store/                  # 📦 Redux slices for client-side state (e.g., authSlice.ts)
├── schemas/                # ✅ Yup validation rules for Formik forms (e.g., userSchema.ts)
├── hooks/                  # 🪝 Custom reusable React hooks (e.g., useDebounce.ts)
├── lib/                    # 🔧 Helper functions, date setup (dayjs), and formatters
├── theme/                  # 🎨 MUI colors, typography, and component style overrides
├── types/                  # 📝 Shared TypeScript interfaces and types
├── assets/                 # 🖼️ Images, logos, and static icons
├── App.tsx                 # Welcome/landing component
├── main.tsx                # Client entry point that mounts React into index.html
└── index.css               # Global styles and Tailwind CSS import
```

---
