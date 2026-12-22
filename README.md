=======
# ✈️ Avora – AI Trip Planner

**Plan smarter. Travel farther. Explore better.**

Avora is an AI-powered travel planning web application designed to make trip planning easier, faster, and more personalized. It uses artificial intelligence to generate customized travel itineraries based on users' preferences, budget, travel duration, number of travelers, and preferred activities.

Whether you're planning a weekend getaway, an adventurous vacation, or a peaceful escape, Avora helps turn your travel ideas into organized trip plans.

## 🌟 Features

- 🤖 **AI-Powered Trip Planning:** Generate personalized travel itineraries using AI.
- 🗺️ **Smart Destination Planning:** Discover destinations and plan your journey.
- 💰 **Budget-Based Planning:** Customize trips according to your budget.
- 👥 **Flexible Travelers:** Plan trips for solo travelers, couples, families, and groups.
- 📅 **Custom Trip Duration:** Generate plans based on your preferred number of days.
- 🎯 **Activity Preferences:** Customize itineraries based on your interests.
- 💬 **AI Chat Interface:** Interact with the AI assistant to plan your trip.
- 🔐 **Authentication:** Secure user authentication and account management.
- 💾 **Trip Management:** Save and manage your generated travel plans.
- 🎨 **Modern UI:** Clean, responsive, and user-friendly interface.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend and application framework |
| React.js | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive design |
| Shadcn UI | UI components |
| Clerk | Authentication |
| Convex | Backend and database |
| OpenRouter API | AI model integration |
| Axios | API requests |
| Lucide React | Icons |
| Motion | Animations |

## ⚙️ Getting Started

Follow these steps to run Avora locally.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

### 2. Navigate to the project directory

```bash
cd YOUR_REPOSITORY
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory.

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

NEXT_PUBLIC_CONVEX_URL=

OPENROUTER_API_KEY=
```

Add your respective API keys and configuration values.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```text
avora/
│
├── app/
│   ├── api/
│   │   └── aimodel/
│   ├── sign-in/
│   ├── sign-up/
│   ├── _components/
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   └── ui/
│
├── convex/
│
├── lib/
│
├── public/
│   ├── images/
│   └── videos/
│
├── .env.local
├── next.config.ts
├── package.json
└── README.md
```

*The structure above is illustrative; adjust it to match your actual project.*

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk public key |
| `CLERK_SECRET_KEY` | Clerk secret key |
| `NEXT_PUBLIC_CONVEX_URL` | Convex deployment URL |
| `OPENROUTER_API_KEY` | OpenRouter API key |

**Important:** Never commit `.env.local` or expose secret API keys on GitHub.

## 🚀 Future Improvements

- Interactive maps and route visualization.
- Real-time weather integration.
- Hotel and flight recommendations.
- Travel expense tracking.
- Collaborative trip planning.
- Export itineraries as PDF.
- Multi-language support.

## 👨‍💻 Developer

**Khilesh Kumar**

- GitHub: [@Khilesh81](https://github.com/Khilesh81)
- LinkedIn: [Connect with me](https://linkedin.com/in/khilesh-41a084333/)

## ⭐ Support

If you find Avora interesting, consider giving this repository a ⭐ on GitHub!

---

**Avora – Your journey starts here. ✈️**
>>>>>>> d44a20e87aa7141b4390ea14db972a4594289548
