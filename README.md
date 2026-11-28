# 🌿 Urban Air Quality Assistant

An AI-powered web assistant built for **Google for Developers PromptWars (Challenge 06)** that analyzes a household's daily commute, city air conditions, and indoor habits to generate personalized low-emission actions, indoor air quality hacks, and measurable environmental impact insights.

## 🏗️ Architecture
- **Frontend:** Lightweight, zero-dependency HTML5, CSS3, and Vanilla JavaScript for instant loading and mobile responsiveness.
- **AI Engine:** Integrated with Google's `gemini-2.5-flash` REST API using structured JSON output (`responseMimeType: "application/json"`) for deterministic UI rendering.
- **Security & Demo Mode:** API keys are entered client-side at runtime (never hardcoded in source control), alongside a built-in Demo Mode for instant testing.

## 🧠 Prompt Design
The system prompt instructs Gemini to act as an **Urban Air Quality Assistant** and enforces a strict JSON schema divided into three pillars:
1. `low_emission_steps`: Practical commute and outdoor adjustments tailored to local AQI and traffic windows.
2. `indoor_air_hacks`: Actionable ventilation, cooking, and dust-control steps based on family habits.
3. `impact_insights`: Quantified or clear health and carbon reduction benefits for each recommendation.

## 🚀 Setup & Local Usage
1. Clone this repository:
   ```bash
   git clone <your-repo-url>
   
