export function logoutUser() {
    // Remove authentication data
    localStorage.removeItem("access_token");
    localStorage.removeItem("auth_user");

    // Remove authentication cookie
    document.cookie = "access_token=; path=/; max-age=0; SameSite=Lax";
}