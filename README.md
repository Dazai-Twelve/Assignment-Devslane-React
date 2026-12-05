<h1 align="center">🛹 Devslane React Storefront</h1>

<p align="center">
  <b>A responsive skateboard shop UI built for the Devslane React assignment.</b><br/>
  A product catalogue with sorting and search, plus a product detail page, made with React 19 and Tailwind CSS v4.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind v4" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 7" />
  <img src="https://img.shields.io/badge/ESLint-9-4B32C3?style=flat-square&logo=eslint&logoColor=white" alt="ESLint" />
</p>

---

## ✨ Features

- 🛍️ **Product catalogue:** a responsive card grid (image, name, description, price in INR) with sale tags
- ↕️ **Sorting:** default, by title, price low → high, price high → low
- 🔍 **Search logic:** case-insensitive filter on product title (the input box is not hooked up yet)
- 📄 **Product detail page:** a large image next to product info, side by side on desktop and stacked on mobile
- 📱 **Mobile first:** Tailwind breakpoints (`md:`) handle the layout changes
- 🧩 **Small components:** each piece of UI is its own file, and state lives in `App`

---

## 🧩 Component tree

```mermaid
flowchart TD
    App["App.jsx<br/><i>products · query · sort state</i>"] --> Header
    App --> ProductList
    App --> ProductDetail
    App --> Footer
    ProductList --> Filter["Filter<br/><i>sort dropdown</i>"]
    ProductList --> Product["Product × n<br/><i>card</i>"]
    ProductList --> Pages["Pages<br/><i>pagination</i>"]
```

`App` currently renders the detail page; swap `<ProductDetail/>` for `<ProductList products={filteredData} … />` to show the catalogue. Sorting and filtering happen in one derived list, so the product data is never mutated:

```js
const filteredData = products
  .filter((item) => item.title.toLowerCase().includes(query.toLowerCase()))
  .sort((a, b) => {
    if (sort === 'lowTohigh') return a.price - b.price;
    if (sort === 'highTolow') return b.price - a.price;
    if (sort === 'title') return a.title.localeCompare(b.title);
    return 0;
  });
```

---

## 🚀 Getting started

```bash
git clone https://github.com/Dazai-Twelve/Assignment-Devslane-React.git
cd Assignment-Devslane-React
npm install
npm run dev
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

---

## 🗂️ Project structure

```
src/
├── App.jsx            # Product data, search + sort state, page layout
├── Header.jsx         # Top banner
├── ProductList.jsx    # Grid of products + sort control + pagination
├── Filter.jsx         # Sort dropdown
├── Product.jsx        # Single product card
├── ProductDetail.jsx  # Product detail view
├── Pages.jsx          # Pagination controls
├── Footer.jsx
└── index.css          # Tailwind entry
```

---

## 🛣️ Possible next steps

- [ ] Add a search input bound to `query`
- [ ] Route between the list and detail views with React Router (right now `App` shows one at a time)
- [ ] Working pagination and a cart
- [ ] Move product images out of inline base64 into `public/`

---

<p align="center">Built by <a href="https://github.com/Dazai-Twelve">Rudra Verma</a> during the Devslane Software Engineer internship</p>
