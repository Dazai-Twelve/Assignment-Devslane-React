# 🛒 Assignment-Devslane-React — React E-Commerce Catalog

![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white)

Responsive product catalog and detail storefront built with **React 19**, **Tailwind CSS v4 (`@tailwindcss/vite`)**, and **Vite 7**, supporting live title search and multi-mode price/title sorting.

---

## 🔄 State & Component Flow

```mermaid
flowchart TD
    APP["App.jsx (query, sort state + products array)"] --> HDR["Header.jsx (Search Input -> setQuery)"]
    APP --> LIST["ProductList.jsx"]
    LIST --> FLT["Filter.jsx (default / title / lowTohigh / highTolow)"]
    LIST --> PROD["Product.jsx (Cards)"]
    LIST --> PGS["Pages.jsx (Pagination)"]
    APP --> DET["ProductDetail.jsx (Item View + Add to Cart)"]
    APP --> FTR["Footer.jsx"]
```

---

## 🚀 Run Locally

```bash
npm install
npm run dev
```