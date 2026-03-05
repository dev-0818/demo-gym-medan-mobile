This Product Requirements Document (PRD) outlines the frontend-only implementation of a high-end, minimalist gym web view. The focus is on a monochrome aesthetic, modern interactions, and a functional prototype using 2026's latest frontend standards.

---

## 1. Project Overview

**Project Name:** Onyx Gym Web Interface

**Vision:** A "luxury-boutique" digital experience that feels like a high-end fashion app.

**Core Aesthetic:** Absolute Monochrome (#000000 & #FFFFFF), extreme whitespace, thin borders (0.5px), and high-fidelity typography.

---

## 2. Page Specifications

### **Page 1: The Pulse (Home)**

* **Promo Carousel:** Edge-to-edge, high-contrast imagery with minimal overlay text. Auto-playing with a progress bar indicator.
* **Upcoming Class:** A "Now/Next" section showing the user’s next booked session with a "Check-in" shortcut.
* **PT Schedule:** A dedicated card displaying the assigned Personal Trainer’s name, time slot, and a "Message" button.

### **Page 2: The Vault (Catalog)**

* **Grid Layout:** A 2-column minimalist grid for gym supplements and gear.
* **Details:** Product images are greyscale, turning color only on interaction.
* **Functional Cart:** A "Quick Add" feature that updates a local dummy checkout state instantly.

### **Page 3: The Grid (Class Schedule)**

* **Date Selector:** A horizontal "Week View" (Mon-Sun) using thin typography.
* **Class Cards:** Vertical list showing:
* Class Name (e.g., *Metabolic Burn*)
* Intensity Level (1-5 dots)
* "Book" Button: Toggles state to "Booked" using dummy seed data.



### **Page 4: The Identity (User Profile)**

* **Status Header:** Large, bold "ACTIVE" or "EXPIRED" indicator.
* **Membership Detail:** Displays "Elite Tier" and "Renewal Date: Oct 2026."
* **Action Hub:** A clean list of navigation links for:
* **Change Password**
* **History Check-in** (List of past dates)
* **Product Purchase** (Order history)
* **Emergency Contact** (Inline editing)
* **Personal Trainer (PT)** (Trainer bio and stats)
* **Logout** (Red accent or ghost button)



---

## 3. Navigation & Interactive Logic

The app uses a **Persistent Bottom Navigation Bar** with five primary touchpoints and a central focal point.

* **Structure:** [Home] [Catalog] **[SCAN]** [Schedule] [Profile]
* **The Scan Button:** A circular, black-filled button at the exact center. When clicked, it triggers a mock "Camera View" overlay for QR check-in.
* **Consistency:** The navigation bar remains identical across all sub-pages (Checkout, History, etc.) to ensure the user never feels lost.
* **Functional Dummy Data:** Every button (Book, Add to Cart, Save Contact) must trigger a UI state change (e.g., a "Success" toast or a label change) to simulate a real app experience.

---

## 4. Visual Design Requirements

* **Backgrounds:** Pure white (#FFFFFF) for light mode or deep pitch black (#000000) for dark mode.
* **Buttons:** Rectangular with sharp corners (0px radius) or very slight (2px) radius for an architectural feel.
* **Transitions:** "Slide-up" transitions for sub-pages (like Checkout) to maintain the web-view feel.

---

## 5. Technology Stack

* Next.js 15 (App Router)
* React 19 (Experimental/Latest)
* Tailwind CSS 4.0
* Framer Motion 12
* Zustand (State Management)
* Lucide React (Icons)
* Geist Sans (Typography)
