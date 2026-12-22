
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Sparkles,
  Send,
  MessageCircle,
  PackageSearch,
  CalendarDays,
  ChefHat,
  RefreshCw,
  Leaf,
  User,
  AlertCircle,
  ShoppingBasket,
} from "../../components/ui/icons";

import toast from "react-hot-toast";

import { assistantService } from "../../services/assistant.service";
import { useAuth } from "../../contexts/AuthContext";

const modes = [
  {
    id: "chat",
    label: "AI Chat",
    description: "Ask anything about groceries and food.",
    placeholder: "Ask me about groceries, food or shopping...",
    icon: MessageCircle,
    prompt: "How can I plan healthy daily meals?",
  },
  {
    id: "recommendations",
    label: "Product Finder",
    description: "Find products based on your preferences.",
    placeholder: "Describe your preferences and budget...",
    icon: PackageSearch,
    prompt: "Suggest affordable healthy groceries for my family.",
  },
  {
    id: "alternatives",
    label: "Alternatives",
    description: "Find alternatives for a product.",
    placeholder: "Enter the product name...",
    icon: RefreshCw,
    prompt: "Milk",
  },
  {
    id: "weekly",
    label: "Weekly List",
    description: "Generate a seven-day shopping list.",
    placeholder: "Household size, budget and preferences...",
    icon: CalendarDays,
    prompt: "Create a weekly grocery list for a family of four with a moderate budget.",
  },
  {
    id: "meals",
    label: "Meal Planner",
    description: "Get grocery suggestions for meals.",
    placeholder: "Describe the meal you want to prepare...",
    icon: ChefHat,
    prompt: "Suggest groceries for making chicken biryani.",
  },
];

const initialMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hello! I am GreenBasket AI. I can help you discover groceries, find alternatives, plan weekly shopping and prepare meal ingredient lists. What would you like help with?",
};

const AssistantPage = () => {
  const { user } = useAuth();

  const [mode, setMode] = useState("chat");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([initialMessage]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);
  const activeMode = modes.find((item) => item.id === mode);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  const sendRequest = async (event) => {
    event.preventDefault();

    const message = draft.trim();

    if (!message || loading) return;

    if (message.length > 1500) {
      toast.error("Please keep your message within 1500 characters.");
      return;
    }

    const previousMessages = messages.filter(
      (item) => item.id !== "welcome"
    );

    const userMessage = {
      id: `${Date.now()}-user`,
      role: "user",
      content: message,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setDraft("");
    setLoading(true);

    try {
      let answer;

      switch (mode) {
        case "recommendations":
          answer = await assistantService.getRecommendations(
            message
          );
          break;

        case "alternatives":
          answer = await assistantService.getAlternatives(
            message
          );
          break;

        case "weekly":
          answer = await assistantService.getWeeklyList(
            message
          );
          break;

        case "meals":
          answer = await assistantService.getMealSuggestions(
            message
          );
          break;

        default:
          answer = await assistantService.chat(
            message,
            previousMessages
          );
      }

      setMessages((previous) => [
        ...previous,
        {
          id: `${Date.now()}-assistant`,
          role: "assistant",
          content: answer,
        },
      ]);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "The AI assistant is temporarily unavailable.";

      setMessages((previous) => [
        ...previous,
        {
          id: `${Date.now()}-error`,
          role: "assistant",
          content: errorMessage,
          error: true,
        },
      ]);

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const resetConversation = () => {
    if (loading) return;

    setMessages([initialMessage]);
    setDraft("");
    toast.success("Conversation cleared.");
  };

  const applyPrompt = (prompt) => {
    setDraft(prompt);
  };

  return (
    <div className="container-page py-8 sm:py-10">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-brand-900 via-brand-800 to-brand-600 p-6 text-white shadow-lg sm:p-9">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <Sparkles size={34} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-green-100">
              GREENBASKET INTELLIGENCE
            </p>

            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              Your AI Grocery Assistant
            </h1>

            <p className="mt-2 text-sm leading-6 text-green-100">
              Smart grocery recommendations, meal planning and
              shopping assistance.
            </p>
          </div>

          <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-300" />
            AI Assistant
          </div>
        </div>
      </section>

      <section className="mt-7 grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="space-y-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold text-gray-900">
                Assistant Tools
              </h2>

              <Sparkles size={17} className="text-brand-600" />
            </div>

            <div className="space-y-2">
              {modes.map((item) => {
                const Icon = item.icon;
                const selected = mode === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    disabled={loading}
                    className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition ${
                      selected
                        ? "bg-brand-50 text-brand-800 ring-1 ring-brand-200"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        selected
                          ? "bg-brand-100"
                          : "bg-gray-100"
                      }`}
                    >
                      <Icon size={18} />
                    </span>

                    <span className="min-w-0">
                      <span className="block text-sm font-bold">
                        {item.label}
                      </span>

                      <span className="mt-1 block text-xs leading-5 text-gray-500">
                        {item.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-brand-100 bg-brand-50 p-4">
            <div className="flex items-center gap-2 text-brand-800">
              <Leaf size={19} />
              <h3 className="text-sm font-bold">
                Smart Shopping Tip
              </h3>
            </div>

            <p className="mt-2 text-xs leading-6 text-brand-800/80">
              Tell the assistant your household size, food
              preferences and budget to get more useful grocery
              suggestions.
            </p>
          </div>
        </aside>

        <div className="flex min-h-[650px] flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <Bot size={22} />
              </div>

              <div>
                <h2 className="font-bold text-gray-900">
                  {activeMode?.label}
                </h2>

                <p className="text-xs text-gray-500">
                  {user?.name || "Customer"} · GreenBasket AI
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={resetConversation}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
            >
              <RefreshCw size={14} />
              Clear chat
            </button>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto bg-[#fbfdfb] p-4 sm:p-6">
            {messages.map((item) => {
              const isUser = item.role === "user";

              return (
                <div
                  key={item.id}
                  className={`flex items-start gap-3 ${
                    isUser ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      isUser
                        ? "bg-gray-200 text-gray-700"
                        : item.error
                          ? "bg-red-100 text-red-600"
                          : "bg-brand-100 text-brand-700"
                    }`}
                  >
                    {isUser ? (
                      <User size={17} />
                    ) : item.error ? (
                      <AlertCircle size={17} />
                    ) : (
                      <Bot size={19} />
                    )}
                  </div>

                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-7 shadow-sm sm:max-w-[80%] ${
                      isUser
                        ? "rounded-tr-sm bg-brand-700 text-white"
                        : item.error
                          ? "rounded-tl-sm border border-red-100 bg-red-50 text-red-800"
                          : "rounded-tl-sm border border-gray-100 bg-white text-gray-700"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">
                      {item.content}
                    </p>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  <Bot size={19} />
                </div>

                <div className="rounded-2xl rounded-tl-sm border border-gray-100 bg-white px-4 py-3 text-sm text-gray-500">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-brand-500" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-brand-500 [animation-delay:120ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-brand-500 [animation-delay:240ms]" />
                    GreenBasket AI is thinking...
                  </span>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <div className="border-t border-gray-100 bg-white p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-gray-500">
                {activeMode?.description}
              </p>

              <span className="text-xs text-gray-400">
                {draft.length}/1500
              </span>
            </div>

            <form onSubmit={sendRequest}>
              <div className="flex items-end gap-2 rounded-2xl border border-gray-200 bg-gray-50 p-2 transition focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
                <textarea
                  value={draft}
                  onChange={(event) =>
                    setDraft(event.target.value.slice(0, 1500))
                  }
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" &&
                      !event.shiftKey
                    ) {
                      event.preventDefault();
                      event.currentTarget.form?.requestSubmit();
                    }
                  }}
                  rows={2}
                  maxLength={1500}
                  placeholder={activeMode?.placeholder}
                  disabled={loading}
                  className="max-h-36 min-h-12 flex-1 resize-y bg-transparent px-3 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 disabled:opacity-60"
                  aria-label="Message for GreenBasket AI"
                />

                <button
                  type="submit"
                  disabled={loading || !draft.trim()}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="mr-1 flex items-center text-xs font-semibold text-gray-400">
                Try:
              </span>

              <button
                type="button"
                onClick={() => applyPrompt(activeMode?.prompt || "")}
                disabled={loading}
                className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:border-brand-300 hover:text-brand-700"
              >
                {activeMode?.prompt}
              </button>

              <button
                type="button"
                onClick={() => applyPrompt("Suggest affordable healthy groceries.")}
                disabled={loading}
                className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:border-brand-300 hover:text-brand-700"
              >
                Healthy groceries
              </button>
            </div>

            <p className="mt-3 text-center text-[11px] leading-5 text-gray-400">
              AI suggestions are based on the available GreenBasket
              product catalogue. Please verify product details before
              purchasing.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-100 bg-amber-50 p-4">
        <ShoppingBasket
          size={20}
          className="mt-0.5 shrink-0 text-amber-700"
        />

        <p className="text-xs leading-6 text-amber-900">
          GreenBasket AI provides grocery and meal-planning
          assistance, not medical advice. AI requests are subject
          to the usage limits configured by the platform.
        </p>
      </section>
    </div>
  );
};

export default AssistantPage;
