const SAVED_BUSINESS_KEY = "dhafra-eye.khalas-demo.saved-business";

export function readSavedBusiness() {
  try {
    return window.localStorage.getItem(SAVED_BUSINESS_KEY) === "khalas-corner";
  } catch {
    return false;
  }
}

export function writeSavedBusiness(saved: boolean) {
  try {
    if (saved) {
      window.localStorage.setItem(SAVED_BUSINESS_KEY, "khalas-corner");
    } else {
      window.localStorage.removeItem(SAVED_BUSINESS_KEY);
    }
  } catch {
    // The visible state still works when browser storage is unavailable.
  }
}
