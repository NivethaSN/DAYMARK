
export function getUserStorageKey(email, dataType) {
  const normalizedEmail = email.trim().toLowerCase();
  return `daymark_${normalizedEmail}_${dataType}`;
}

export function loadUserData(email, dataType, fallback) {
  try {
    const key = getUserStorageKey(email, dataType);
    const savedData = localStorage.getItem(key);

    return savedData ? JSON.parse(savedData) : fallback;
  } catch (error) {
    console.error("Error loading user data:", error);
    return fallback;
  }
}


export function saveUserData(email, dataType, data) {
  try {
    const key = getUserStorageKey(email, dataType);
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving user data:", error);
  }
}