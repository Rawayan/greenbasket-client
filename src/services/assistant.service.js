
import api from "./api";

const getAnswer = (response) => {
  const answer = response.data?.data?.answer;

  if (!answer || typeof answer !== "string") {
    throw new Error("The AI assistant returned an empty response.");
  }

  return answer;
};

export const assistantService = {
  async chat(message, history = []) {
    const previousContext = history
      .slice(-6)
      .map((item) => {
        const speaker =
          item.role === "user" ? "Customer" : "GreenBasket AI";

        return `${speaker}: ${item.content.slice(0, 220)}`;
      })
      .join("\n");

    const contextualMessage = previousContext
      ? `Previous conversation context:\n${previousContext}\n\nCurrent customer message:\n${message}`
      : message;

    const response = await api.post("/assistant/chat", {
      message: contextualMessage.slice(-1950),
    });

    return getAnswer(response);
  },

  async getRecommendations(preferences) {
    const response = await api.post(
      "/assistant/recommendations",
      { preferences }
    );

    return getAnswer(response);
  },

  async getAlternatives(productName) {
    const response = await api.post(
      "/assistant/alternatives",
      { productName }
    );

    return getAnswer(response);
  },

  async getWeeklyList(preferences) {
    const response = await api.post(
      "/assistant/weekly-list",
      { preferences }
    );

    return getAnswer(response);
  },

  async getMealSuggestions(mealDetails) {
    const response = await api.post(
      "/assistant/meal-suggestions",
      { mealDetails }
    );

    return getAnswer(response);
  },
};
