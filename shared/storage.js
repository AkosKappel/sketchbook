// Best scores and times are kept in localStorage. Reading or writing it throws when storage is
// unavailable (private mode, blocked site data); the value then just isn't kept.
function loadNumber(key) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? null : Number(value);
  } catch {
    return null;
  }
}

function saveNumber(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // storage unavailable, see above
  }
}
