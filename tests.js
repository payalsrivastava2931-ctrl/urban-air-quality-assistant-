const assert = require("assert");
const { sanitizeInput, validatePlanSchema, buildPrompt, SAMPLE_PLAN } = require("./app.js");

console.log("Running Urban Air Quality Assistant unit tests...");

// Test 1: Input sanitization strips HTML angle brackets and trims whitespace
const dirty = "  <script>alert('xss')</script>Delhi NCR  ";
const clean = sanitizeInput(dirty);
assert.strictEqual(clean.includes("<"), false, "Sanitized output should not contain '<'");
assert.strictEqual(clean.includes(">"), false, "Sanitized output should not contain '>'");
assert.strictEqual(clean.endsWith("Delhi NCR"), true, "Sanitized output should trim trailing spaces");

// Test 2: Valid plan schema passes validation
assert.strictEqual(validatePlanSchema(SAMPLE_PLAN), true, "SAMPLE_PLAN must pass schema validation");

// Test 3: Malformed plan fails validation
assert.strictEqual(validatePlanSchema({ low_emission_steps: [] }), false, "Incomplete schema should fail");
assert.strictEqual(validatePlanSchema(null), false, "Null payload should fail");

// Test 4: Prompt builder includes user routine context
const prompt = buildPrompt("Gorakhpur AQI 210", "5 km cycle", "Open balcony");
assert.strictEqual(prompt.includes("Gorakhpur AQI 210"), true, "Prompt must include city context");
assert.strictEqual(prompt.includes("5 km cycle"), true, "Prompt must include commute context");
assert.strictEqual(prompt.includes("Open balcony"), true, "Prompt must include home habits");

console.log("All unit tests passed successfully!");
                   
