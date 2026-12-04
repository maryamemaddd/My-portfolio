# Maryam Emad Hamdy — AI/ML Engineer & Full-Stack Developer Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live_Demo-maryam--emad.surge.sh-4F46E5?style=for-the-badge&logo=vercel&logoColor=white)](https://maryam-emad.surge.sh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Maryam_Emad_Hamdy-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/maryam-emad-hamdy)
[![GitHub](https://img.shields.io/badge/GitHub-maryamemaddd-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/maryamemaddd)

> Personal engineering portfolio showcasing **AI / Machine Learning systems**, **full-stack web applications**, academic achievements, and production architectures — built with **React 19**, **Vite**, **Tailwind CSS**, and **Framer Motion** with **Light / Dark Mode**.

---

## Highlights & Recognition

| Achievement | Details |
| :--- | :--- |
| **DIGITOPIA Innovation Competition (MCIT)** | **4th Place Nationwide** out of **6,500+ teams** across Egypt (`GenoScene`) |
| **Bachelor's in Computer Science** | Modern Academy for CS & IT · **GPA: 3.38 / 4.00 (A-)** · **Graduation Project Grade: A+** |
| **Engineering Focus** | AI / Machine Learning Engineering & Full-Stack Web Development (`Python`, `React`, `Node.js`) |
| **Systems Shipped** | `GenoScene` (Forensic DNA Phenotyping AI), `Buyora` (E-Commerce), `EventOps` (Event Ticketing) |

---

## Featured Technical Projects

### 1. GenoScene — AI-Powered Forensic DNA Phenotyping Platform
`Graduation Project · Grade: A+` · `DIGITOPIA 4th Place Nationwide` · `08/2025 – 06/2026`

A collaborative forensic DNA phenotyping system built by a three-member AI team to infer visible human traits (**eye color, hair color, and skin pigmentation**) from **40 targeted genomic SNP loci**, paired with AI facial composite synthesis.

- **Pipeline & Engineering**: Additive dosage SNP encoding, feature selection, multi-model benchmarking on held-out test sets, and Bayesian probability calibration.
- **My Core Contribution**:
  - Trained and evaluated multiple machine learning models (**SVC**, **Random Forest**, **HistGradientBoosting**, **Logistic Regression**, and **XGBoost**) for predicting visible traits from SNP data.
  - Contributed to model comparison and selection, with **two final phenotype prediction models** selected from the models I trained (including the **98.45% accurate calibrated SVC**).
- **Validated Results**: `98.45%` Eye Color (Calibrated SVC) · `94.5%` Hair Color · `88.4%` Skin Pigmentation.
- **Stack**: `Python` · `Scikit-learn` · `XGBoost` · `TabNet` · `Optuna` · `Pandas` · `NumPy` · `Matplotlib` · `Seaborn`

---

### 2. Buyora — Full-Stack E-Commerce Web Application
`Full-Stack Project · 2026`

End-to-end e-commerce platform enabling product discovery, shopping cart & order workflows, role-based access control, and online payments.

- **Frontend**: Responsive `React.js` storefront with catalog browsing, filtering, and cart state management.
- **Backend & Security**: Modular `Node.js` / `Express.js` REST API with `JWT` authentication, role guards, `Joi` input validation, and centralized error handling.
- **Data & Payments**: `MongoDB` / `Mongoose` schemas linking users, products, carts, and orders, integrated with **Stripe** checkout.
- **Stack**: `React.js` · `Node.js` · `Express.js` · `MongoDB` · `Mongoose` · `JWT` · `Joi` · `Stripe` · `REST APIs`

---

### 3. EventOps — Full-Stack Event Management & Ticketing Platform
`Full-Stack Project · 2026`

Multi-role event management and ticketing platform supporting **Admins, Organizers, and Users** with dynamic seat reservation and real-time QR check-in.

- **Architecture & Roles**: `Node.js` / `Express.js` REST API with `MongoDB` / `Mongoose` models and a responsive `HTML5`, `CSS3`, `Bootstrap`, and `JavaScript (ES6+)` frontend.
- **Seat Locks & Workflows**: Public/private event invitations, organizer application & approval workflow, and **10-minute timed seat holds** backed by partial unique indexes to prevent double-booking.
- **Payments, QR & Analytics**: Payment gateway integration (`Paymob`), automated QR-code ticket delivery via `Nodemailer`, live QR check-in scanning, support tickets, and `ExcelJS` attendance/revenue exports.
- **Stack**: `Node.js` · `Express.js` · `MongoDB` · `Mongoose` · `REST APIs` · `JavaScript (ES6+)` · `HTML5` · `CSS3` · `Bootstrap` · `JWT` · `Paymob` · `QRCode` · `Nodemailer` · `ExcelJS` · `Git`

---

## Technical Stack

| Domain | Technologies & Skills |
| :--- | :--- |
| **Languages** | `Python`, `Java`, `C++`, `JavaScript (ES6+)` |
| **AI & Machine Learning** | `Scikit-learn`, `TensorFlow`, `Keras`, `XGBoost`, `Pandas`, `NumPy`, `Matplotlib`, `Seaborn`, Feature Engineering, Model Evaluation |
| **Backend & Databases** | `Node.js`, `Express.js`, `REST APIs`, `MongoDB`, `Mongoose`, `SQL`, `JWT`, `Joi`, `Bcrypt` |
| **Frontend** | `React`, `Tailwind CSS`, `Bootstrap`, `HTML5`, `CSS3`, `Framer Motion` |
| **Tools & Platforms** | `Git & GitHub`, `Postman`, `Jupyter Notebook`, `Google Colab`, `VS Code`, `Railway`, `Vercel`, `Surge` |

---

## Portfolio Website Architecture

This repository powers [maryam-emad.surge.sh](https://maryam-emad.surge.sh) and is engineered for fast loading, clean maintainability, and responsive dual-theme UX:

- **Dual Theme (Light / Dark Mode)**: CSS custom properties + Tailwind `darkMode: 'class'`, persisted in `localStorage` with an inline pre-render `<head>` script for zero flash (`src/hooks/useTheme.js`).
- **Single Source of Truth**: All profile info, projects, skills, stats, and certifications live in `src/data/portfolio.js`.
- **On-Demand Spec & Pipeline Modal**: Featured spotlight + compact 2-column project grid on the main page, with full 5-stage system pipelines inside `ProjectModal.jsx`.
- **Code-Splitting & Performance**: Below-the-fold sections are lazy-loaded via `React.lazy` with reserved-height skeletons (`src/App.jsx`) and idle prefetching.
- **Reliable CV Download**: Client-side base64-to-Blob PDF download (`src/utils/downloadCv.js`) with static `/cv.pdf` fallback so downloads work reliably across static hosts.
- **Contact Integration**: `@emailjs/browser` integration with an automatic `mailto:` fallback (`src/sections/Contact.jsx`).

### Project Structure

```text
Portfolio/
├── public/                     # Static icons, og-image, sitemap, robots.txt, and CV PDFs
├── src/
│   ├── assets/projects/        # Compressed WebP project previews
│   ├── components/             # Navbar (with theme toggle), ProjectModal, BackgroundBlobs, ScrollToTop
│   ├── data/portfolio.js       # Central data configuration (profile, projects, skills, certs)
│   ├── hooks/                  # useTheme, useScrollReveal, useLowPower
│   ├── sections/               # Hero, About, Skills, Projects, EducationAchievements, Contact
│   ├── utils/                  # downloadCv & cvData (base64 PDF payload)
│   ├── App.jsx                 # Lazy-loaded section orchestration & scroll progress bar
│   └── index.css               # Light/Dark CSS variables, typography, and reveal animations
├── index.html                  # SEO meta tags, JSON-LD schema & zero-flash theme init
├── tailwind.config.js          # Theme color & font configuration
└── package.json
```

---

## Local Development & Deployment

```bash
# 1. Install dependencies
npm install

# 2. Configure optional EmailJS environment variables
cp .env.example .env

# 3. Start local dev server
npm run dev

# 4. Lint & build for production
npm run lint
npm run build
```

---

## Contact

- **Email**: [maryamemad.nmh@gmail.com](mailto:maryamemad.nmh@gmail.com)
- **LinkedIn**: [linkedin.com/in/maryam-emad-hamdy](https://www.linkedin.com/in/maryam-emad-hamdy)
- **GitHub**: [github.com/maryamemaddd](https://github.com/maryamemaddd)
- **Location**: Cairo, Egypt
