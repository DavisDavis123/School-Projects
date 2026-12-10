// ===================================================
// Shared enquiry storage — used by hire-catalogue.js
// and quote-calculator.js so selected hire items
// carry over between pages.
// ===================================================

const ENQUIRY_KEY = 'marakimEnquiry';

function loadEnquiry() {
  try {
    return JSON.parse(sessionStorage.getItem(ENQUIRY_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveEnquiry(list) {
  sessionStorage.setItem(ENQUIRY_KEY, JSON.stringify(list));
}
