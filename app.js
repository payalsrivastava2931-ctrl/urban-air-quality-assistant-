const responseCache = new Map();

const SAMPLE_PLAN = {
  summary_badge: "Estimated Potential: ~35% lower indoor PM2.5 exposure & ~4.5 kg/week CO₂ saved",
  low_emission_steps: [
    "Shift your daily commute 30 minutes earlier to avoid peak traffic idling and dense exhaust plumes.",
    "Combine short errands into one trip or use public transit/carpool twice a week to cut tailpipe emissions.",
    "Move evening outdoor exercise away from main arterial roads during high AQI windows."
  ],
  indoor_air_hacks: [
    "Keep windows closed during rush hours (8–11 AM & 6–9 PM) and cross-ventilate between 1–4 PM.",
    "Run the kitchen exhaust fan or crack a kitchen window while cooking on a gas stove.",
    "Wet-mop floors daily instead of dry sweeping so settled PM2.5 dust does not re-enter the air."
  ],
  impact_insights: [
    "Carpooling or taking transit 2 days/week saves ~4.5 kg of CO₂ and cuts personal NOx inhalation.",
    "Active kitchen ventilation reduces indoor particulate spikes by up to 50% during meal preparation.",
    "Timed afternoon ventilation lowers indoor pollutant buildup while preserving healthy oxygen flow."
  ]
};

function sanitizeInput(value, maxLength = 300) {
  if (typeof value !== "string") return "";
  return value.replace(/[<>]/g, "").trim().slice(0, maxLength);
}

function validatePlanSchema(data) {
  if (!data || typeof data !== "object") return false;
  const keys = ["low_emission_steps", "indoor_air_hacks", "impact_insights"];
  return keys.every(
    (key) => Array.isArray(data[key]) && data[key].length > 0 && data[key].every((item) => typeof item === "string")
  );
}

function buildPrompt(city, commute, home) {
  return `You are an Urban Air Quality Assistant. Analyze this household's daily routine and return ONLY valid JSON matching this exact schema:
{
  "summary_badge": "One short sentence quantifying estimated CO2 and indoor PM2.5 improvement",
  "low_emission_steps": ["step 1", "step 2", "step 3"],
  "indoor_air_hacks": ["hack 1", "hack 2", "hack 3"],
  "impact_insights": ["insight 1", "insight 2", "insight 3"]
}
Household Routine:
- City & Air Condition: ${city}
- Commute & Outdoor Routine: ${commute}
- Home & Family Habits: ${home}`;
}

function renderListItems(listElement, items) {
  listElement.textContent = "";
  items.forEach((itemText) => {
    const li = document.createElement("li");
    li.textContent = itemText;
    listElement.appendChild(li);
  });
}

function renderPlan(data) {
  const resultsSection = document.getElementById("results");
  const summaryEl = document.getElementById("impactSummary");
  if (!resultsSection) return;

  summaryEl.textContent = data.summary_badge || SAMPLE_PLAN.summary_badge;
  renderListItems(document.getElementById("emissionList"), data.low_emission_steps);
  renderListItems(document.getElementById("indoorList"), data.indoor_air_hacks);
  renderListItems(document.getElementById("impactList"), data.impact_insights);

  resultsSection.hidden = false;
}

function setStatus(message, isError = false) {
  const banner = document.getElementById("statusMessage");
  if (!banner) return;
  if (!message) {
    banner.hidden = true;
    banner.textContent = "";
    return;
  }
  banner.textContent = message;
  banner.className = isError ? "status-banner error" : "status-banner";
  banner.hidden = false;
}

async function handleGenerate(isDemo) {
  const city = sanitizeInput(document.getElementById("city").value) || "Metro City (Moderate-High AQI)";
  const commute = sanitizeInput(document.getElementById("commute").value) || "Daily 10 km scooter commute";
  const home = sanitizeInput(document.getElementById("home").value) || "Standard apartment, morning ventilation";
  const apiKey = sanitizeInput(document.getElementById("apiKey").value, 120);

  document.getElementById("results").hidden = true;

  if (isDemo) {
    setStatus("Loading sample clean-air plan...");
    setTimeout(() => {
      setStatus("");
      renderPlan(SAMPLE_PLAN);
    }, 300);
    return;
  }

  if (!apiKey) {
    setStatus("Please enter your Gemini API key or click 'Try Sample Output (No Key)'.", true);
    return;
  }

  const cacheKey = `${city}|${commute}|${home}`;
  if (responseCache.has(cacheKey)) {
    setStatus("");
    renderPlan(responseCache.get(cacheKey));
    return;
  }

  setStatus("Analyzing your routine and generating clean-air insights...");

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: buildPrompt(city, commute, home) }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      }
    );

    const payload = await response.json();
    if (!response.ok || payload.error) {
      throw new Error(payload.error?.message || "Failed to fetch response from Gemini API.");
    }

    const rawText = payload.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const parsedData = JSON.parse(rawText);

    if (!validatePlanSchema(parsedData)) {
      throw new Error("Received incomplete recommendation format. Please try again.");
    }

    responseCache.set(cacheKey, parsedData);
    setStatus("");
    renderPlan(parsedData);
  } catch (err) {
    setStatus(`Error: ${err.message}`, true);
  }
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("airQualityForm");
    const demoBtn = document.getElementById("demoBtn");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      handleGenerate(false);
    });

    demoBtn.addEventListener("click", () => {
      handleGenerate(true);
    });
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    sanitizeInput,
    validatePlanSchema,
    buildPrompt,
    SAMPLE_PLAN
  };
  }
      
