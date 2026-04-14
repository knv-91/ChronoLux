export function requireLogin(navigate, action) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    localStorage.setItem("pendingAction", JSON.stringify(action));
    navigate("/login");
    return false;
  }

  return true;
}