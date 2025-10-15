# 📈 Real-Time Crypto Market Dashboard

> Transform cryptocurrency data into actionable insights using CoinGecko API

A high-performance Next.js application featuring real-time market analytics, interactive charts, global crypto statistics, and comprehensive market overview with beautiful glassmorphism UI.

![Next.js](https://img.shields.io/badge/Next.js-15.5.5-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![Recharts](https://img.shields.io/badge/Recharts-2.x-8884d8?style=flat-square)
![CoinGecko](https://img.shields.io/badge/CoinGecko-API-8BC53F?style=flat-square)

---

## ✨ Features

- 🌍 **Global Market Statistics** - Real-time total market cap, volume, and dominance metrics
- 📊 **Market Overview** - Top 20 cryptocurrencies ranked by market capitalization
- 🚀 **Top Movers** - Live tracking of top gainers and losers in 24h
- 📈 **Bitcoin Deep Analysis** - 90-day historical charts (Price, Volume, Market Cap)
- 🔄 **Live Updates** - Real-time data synchronization with CoinGecko API
- 🎨 **Modern UI** - Responsive design with Tailwind CSS and smooth animations
- 📱 **Mobile Optimized** - Adaptive layouts for all screen sizes
- ⚡ **High Performance** - Clean MVC architecture with optimized data fetching

> **Note:** This application uses the CoinGecko Demo API. Some advanced features may require a Pro API key.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- CoinGecko API key (Demo or Pro)

### Installation

```bash
# Install dependencies
npm install

# Configure environment variables
cp .env.example .env.local
# Edit .env.local with your CoinGecko API key

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 15 | React framework with App Router & Turbopack |
| TypeScript | Type-safe development |
| Tailwind CSS | Utility-first styling with custom animations |
| Recharts | Interactive data visualization library |
| CoinGecko SDK | Official TypeScript SDK for API integration |
| Inter Font | Modern, clean typography |

---

## ⚙️ Configuration

### CoinGecko API Setup
1. Get API key from [CoinGecko](https://www.coingecko.com/en/api/pricing)
2. Choose between Demo (free) or Pro plan
3. Create `.env.local` file:

```env
NEXT_PUBLIC_COINGECKO_PRO_API_KEY=your_api_key_here
```

### Environment Configuration
The SDK automatically configures based on your API key type:
- **Demo API**: Uses `api.coingecko.com` endpoint
- **Pro API**: Uses `pro-api.coingecko.com` endpoint

---

## 💡 Usage

### Dashboard Navigation
1. **Market Overview Tab**
   - View top 20 cryptocurrencies by market cap
   - Real-time prices, 24h changes, and volume data
   - Responsive table (desktop) and card (mobile) views

2. **Bitcoin Analysis Tab**
   - 90-day price trend line chart
   - Daily trading volume bar chart
   - Market capitalization area chart
   - Live statistics cards

3. **Top Movers Tab**
   - Top 5 gainers with percentage increases
   - Top 5 losers with percentage decreases
   - Visual indicators and coin details

### Interactive Features
- Click **Refresh Data** to manually update all information
- Hover over charts for detailed tooltips
- Switch between tabs for different data views
- Responsive design adapts to your screen size

---

## 🔒 Security

- ✅ Environment variables for API credentials
- ✅ Official CoinGecko SDK with built-in security
- ✅ No hardcoded API keys
- ✅ Type-safe API calls with TypeScript
- ✅ Automatic retry mechanism with exponential backoff

---

## 📈 Key Implementations

- **Clean Architecture (MVC)**: Separation of models, services, controllers, and views
- **Automatic Retries**: 3 retries with SDK's built-in retry mechanism
- **Data Transformation**: Unified data structure from separate API arrays
- **Real-Time Updates**: Async/await for non-blocking data fetching
- **Performance Optimization**: Parallel API calls with `Promise.all()`
- **Error Handling**: Comprehensive error catching for rate limits and API failures
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Custom Animations**: Smooth fade-in, slide-in effects with staggered delays

---


## 🔍 API Endpoints Used

| Endpoint | Purpose |
|----------|---------|
| `/global` | Global cryptocurrency market statistics |
| `/coins/markets` | List of cryptocurrencies with market data |
| `/coins/{id}/market_chart` | Historical price, volume, market cap data |
| `/search/trending` | Trending search coins and NFTs |

---

## 🎨 Design Features

### Color Scheme
- **Cyan/Blue**: Primary actions and price data
- **Purple/Pink**: Volume and secondary metrics
- **Emerald/Green**: Market cap and positive changes
- **Red**: Negative changes and losses
- **Dark Gradients**: Professional background (gray-900 → black)

### Animations
- Fade-in effects on component mount
- Slide-in effects with staggered delays
- Smooth chart rendering with Recharts animations
- Hover effects on interactive elements
- Loading spinner with pulsing animation

---

## 📊 Data Visualization

### Chart Types
1. **Line Chart** - Smooth monotone curve for price trends
2. **Bar Chart** - Daily volume with gradient opacity
3. **Area Chart** - Market cap with filled gradient area

### Features
- Custom tooltips with formatted data
- Gradient colors for visual appeal
- Aligned X-axis across all charts
- Responsive containers for all screen sizes
- Interactive hover states

---
## 👨‍💻 Developer

**IHEB BEN DHAOU**
- 🔗 [LinkedIn](https://www.linkedin.com/in/iheb-ben-dhaou)
- 🌐 [Portfolio](https://firsthunter.github.io/Portfolio/)

---

<div align="center">

**Built with ❤️ using React, TypeScript, Next.js & CoinGecko API**

⭐ Star this repo if you find it helpful!

</div>
