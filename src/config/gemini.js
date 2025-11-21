export const runChat = async (prompt) => {
  try {
    // 1. Send the prompt to YOUR backend server
    const response = await fetch("http://localhost:5000/chat", { // <-- Change this port if your backend is different
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: prompt }),
    });

    if (!response.ok) {
      // If the backend server itself has an error
      const errorData = await response.json();
      console.error("Backend server error:", errorData.error);
      return `Error from backend: ${errorData.error}`;
    }

    // 2. Get the AI's response FROM your backend
    const data = await response.json();
    return data.text; // Assumes your backend sends back { text: "..." }

  } catch (error) {
    // This catches network errors, e.g., if your backend isn't running
    console.error("Failed to connect to backend server:", error);
    // This is the error message your user will see
    return "Failed to connect to the backend. Is the server running?";
  }
};