# 🏛️ LSVA Architectural Website

A modern, CMS-driven architectural portfolio platform built with a **Next.js frontend** and **Strapi backend**, designed to provide dynamic content management while preserving strict design control and visual identity.

---

## 🚀 Project Overview

LSVA follows a **hybrid CMS + frontend-controlled architecture**:

- ✨ Admins manage dynamic content (Projects, Presentations, Newsletters, Talks)
- 🎨 Frontend controls layout, animations, and user experience
- 🔒 Critical sections are hardcoded to maintain brand identity

---

## 🧱 Tech Stack

### 🔹 Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

### 🔹 Backend
- Strapi v5 (Headless CMS)
- PostgreSQL

---

## 🧩 Architecture
-Frontend (Next.js)
-↓ API Calls
-Strapi CMS (Content Management)
-↓
-PostgreSQL Database


---

## 📦 Features

### ✅ CMS-Driven Content
- Projects
- Presentations
- Newsletters
- Talks / Sessions
- Applications (Join Us form)

### ✅ Frontend-Controlled Sections
- Home page layout
- About Us (hardcoded)
- Vision text (fixed)
- Join Us page design

### ✅ Dynamic Pages
- Developments Listing (`/developments`)
- Project Detail Page (`/developments/[slug]`)

### ✅ Editorial Control
- Content Editor role
- CRUD access to content
- Restricted access to schema/settings

---

## 🎯 Key Functionalities

### 🔹 Projects System
- Featured projects support
- Image, description, and year
- Slug-based routing

### 🔹 Home Page Structure
1. Hero (video + overlay text)
2. Typography section
3. Sketch visuals
4. Featured projects slider
5. Newsletter preview
6. Vision section
7. Footer

### 🔹 Join Us Page
- Split-screen UI
- API-based form submission
- Stored in CMS (Applications)

---

## 🗂️ Content Models (Strapi)

### 📁 Project (Sketch)
- `title` (required)
- `description`
- `image` (required)
- `year`
- `featured` (boolean)

### 📁 Other Collections
- Presentations
- Newsletters
- Talks / Sessions
- Applications

---

## 🔌 API Integration

```ts
// lib/strapi.ts
export async function fetchAPI(endpoint: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}${endpoint}`);
  return res.json();
}
