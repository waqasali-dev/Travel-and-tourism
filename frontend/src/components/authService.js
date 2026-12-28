const API_URL = process.env.REACT_APP_API_URL;
console.log("API_URL", API_URL);

const saveUser = async (name, identifier, password) => {
    try {
        const response = await fetch(`${API_URL}/users/signup`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, identifier, password }),
        });

        if (!response.ok) {
            throw new Error("Failed to save user");
        }

        const data = await response.json();
        console.log("User saved:", data);
        localStorage.setItem("user", JSON.stringify(data));
    } catch (error) {
        console.error("Error saving user:", error);
    }
};

export const loginUser = async (form) => {
    console.log("Logging in user:", form);
    const response = await fetch(`${API_URL}/users/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
    });

    if (!response.ok) {
        throw new Error("Failed to log in user");
    }

    const data = await response.json();
    console.log("User logged in:", data);
    // localStorage.setItem("user", JSON.stringify(data));
    // let's instead of saving user in localstorage, cave it in cache memory, so that it will be cleared when the user closes the browser
    sessionStorage.setItem("user", JSON.stringify(data));
};

export const registerUser = async ({ name, identifier, password }) => {
    console.log("Registering user:", { name, identifier, password });
    saveUser(name || "Traveler", identifier, password);
};

export const loginWithGoogle = async () => {
    throw new Error("Google sign-in is not connected yet.");
};