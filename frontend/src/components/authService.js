const saveUser = (name) => localStorage.setItem("user", JSON.stringify({ name }));

export const loginUser = async ({ identifier }) => {
    const name = identifier.includes("@")
        ? identifier.split("@")[0].split(/[._-]+/).filter(Boolean)
            .map((w) => w[0].toUpperCase() + w.slice(1)).join(" ")
        : "Traveler";
    saveUser(name || "Traveler");
};

export const registerUser = async ({ name }) => saveUser(name.trim() || "Traveler");

export const loginWithGoogle = async () => {
    throw new Error("Google sign-in is not connected yet.");
};