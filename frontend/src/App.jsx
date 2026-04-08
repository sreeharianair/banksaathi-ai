import { useState } from "react";
import {
  LayoutDashboard,
  MessageSquare,
  Languages,
  Ticket,
  PhoneCall,
  ShieldCheck,
  Search,
  Send,
  Bell,
  UserCircle2,
  Building2,
  Sparkles,
  Globe2,
  Headphones,
  Clock3,
  Mic,
} from "lucide-react";

function App() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const quickQueries = [
    "I want to open account",
    "I need KYC update",
    "Loan details",
    "Branch timings",
  ];

  const sendMessage = async (customMessage) => {
    const finalMessage = customMessage || message;
    if (!finalMessage.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: finalMessage }),
      });

      const data = await res.json();
      setResponse(data);
      setMessage(finalMessage);

      if (data.reply) {
        window.speechSynthesis.cancel();
        const speech = new SpeechSynthesisUtterance(data.reply);

        const speakMap = {
          en: "en-IN",
          hi: "hi-IN",
          ml: "ml-IN",
          ta: "ta-IN",
        };

        speech.lang = speakMap[data.language] || "en-IN";
        speech.rate = 1;
        speech.pitch = 1;
        window.speechSynthesis.speak(speech);
      }
    } catch (error) {
      setResponse({
        reply: "Backend connection failed. Please check if backend is running.",
        language: "en",
        token: null,
        counter: null,
        phone: null,
      });
    } finally {
      setLoading(false);
    }
  };

  const startVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setMessage(transcript);
      sendMessage(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="w-72 bg-white border-r border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">BankSaathi AI</h1>
                <p className="text-sm text-slate-500">
                  Multilingual Voice Banking Assistant
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" active />
              <NavItem icon={<MessageSquare size={18} />} label="Queries" />
              <NavItem icon={<Languages size={18} />} label="Languages" />
              <NavItem icon={<Ticket size={18} />} label="Token Routing" />
              <NavItem icon={<PhoneCall size={18} />} label="Staff Connect" />
              <NavItem icon={<ShieldCheck size={18} />} label="Security" />
            </div>
          </div>

          <div className="rounded-3xl bg-blue-50 border border-blue-100 p-4">
            <p className="text-sm text-slate-500 mb-1">Live Support System</p>
            <h3 className="font-semibold text-lg text-slate-900">
              Multilingual Banking Desk
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Supports English, Hindi, Malayalam, Tamil and more.
            </p>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 md:p-8 bg-gradient-to-br from-slate-100 via-white to-blue-50 overflow-hidden">
          {/* Top bar */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <p className="text-slate-500 text-sm">
                Voice-enabled multilingual banking support
              </p>
              <h2 className="text-4xl font-bold tracking-tight text-slate-900">
                Multilingual Banking Assistant
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-2xl px-4 py-3 w-full md:w-80 shadow-sm">
                <Search size={18} className="text-slate-400" />
                <input
                  type="text"
                  placeholder="Search banking services..."
                  className="bg-transparent outline-none text-sm w-full placeholder:text-slate-400"
                />
              </div>

              <button className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                <Bell size={18} className="text-slate-700" />
              </button>

              <button className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md">
                <UserCircle2 size={22} className="text-white" />
              </button>
            </div>
          </div>

          {/* Hero */}
          <section className="rounded-[32px] border border-blue-100 bg-gradient-to-r from-blue-600 to-cyan-500 p-8 mb-8 shadow-xl text-white">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-white text-sm mb-4">
                  <Sparkles size={16} />
                  Multilingual AI System
                </div>

                <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                  Speak in your language.
                  <span className="block text-cyan-100">
                    Get banking help instantly.
                  </span>
                </h3>

                <p className="mt-4 max-w-xl text-blue-50">
                  Automatically detects user language, understands voice input,
                  and provides accurate banking assistance with smart token
                  routing and staff support.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 min-w-[280px]">
                <StatCard title="Languages" value="4+" icon={<Globe2 size={18} />} />
                <StatCard title="Response" value="< 2 sec" icon={<Clock3 size={18} />} />
                <StatCard title="Routing" value="Smart" icon={<Ticket size={18} />} />
                <StatCard title="Support" value="Live" icon={<Headphones size={18} />} />
              </div>
            </div>
          </section>

          {/* Main Content */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Query Section */}
            <div className="xl:col-span-2 rounded-[28px] bg-white border border-slate-200 p-6 shadow-sm">
              <div className="mb-5">
                <h4 className="text-2xl font-semibold text-slate-900">
                  Voice & Text Banking Assistant
                </h4>
                <p className="text-slate-500 text-sm">
                  Speak or type your request in any language. The system will
                  understand and assist you instantly.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-4 mb-5">
                <textarea
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Example: I want to open a savings account"
                  className="w-full bg-transparent outline-none resize-none text-slate-800 placeholder:text-slate-400"
                />

                <div className="flex flex-wrap gap-3 justify-end mt-4 items-center">
                  <div className="text-xs text-slate-500 mr-auto">
                    🎤 Tap mic and speak your query
                  </div>

                  <button
                    onClick={startVoiceInput}
                    className={`relative inline-flex items-center justify-center w-14 h-14 rounded-full transition ${
                      isListening
                        ? "bg-red-500 text-white animate-pulse shadow-lg"
                        : "bg-blue-600 text-white hover:bg-blue-700 shadow-md"
                    }`}
                  >
                    <Mic size={22} />
                    {isListening && (
                      <span className="absolute w-14 h-14 rounded-full border-4 border-red-400 animate-ping"></span>
                    )}
                  </button>

                  <button
                    onClick={() => sendMessage()}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-90 transition font-medium shadow-lg text-white"
                  >
                    <Send size={18} />
                    {loading ? "Processing..." : "Send Query"}
                  </button>
                </div>
              </div>

              {/* Quick actions */}
              <div className="mb-6">
                <p className="text-sm text-slate-500 mb-3">Quick actions</p>
                <div className="flex flex-wrap gap-3">
                  {quickQueries.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => sendMessage(item)}
                      className="px-4 py-2 rounded-full bg-slate-100 border border-slate-200 hover:bg-slate-200 text-sm text-slate-700 transition"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Response */}
              <div className="rounded-3xl bg-slate-50 border border-slate-200 p-5 min-h-[220px]">
                <p className="text-sm text-slate-500 mb-3">AI Response</p>

                {loading && (
                  <div className="text-blue-600 font-medium mb-4">
                    Processing your request...
                  </div>
                )}

                {response ? (
                  <div className="space-y-4">
                    {response.language && (
                      <p className="text-sm text-slate-500">
                        🌍 Language detected: {response.language.toUpperCase()}
                      </p>
                    )}

                    <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4 text-slate-800 leading-relaxed">
                      {response.reply}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <InfoCard
                        title="Token"
                        value={response.token || "Not required"}
                        bg="bg-blue-50"
                        border="border-blue-100"
                      />
                      <InfoCard
                        title="Counter"
                        value={response.counter || "N/A"}
                        bg="bg-green-50"
                        border="border-green-100"
                      />
                      <InfoCard
                        title="Staff Contact"
                        value={response.phone || "N/A"}
                        bg="bg-yellow-50"
                        border="border-yellow-100"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-400 text-center py-10">
                    <div>
                      <p className="text-lg font-medium mb-2">
                        🎤 Speak or type your query to begin
                      </p>
                      <p className="text-sm">
                        Your assistant response will appear here.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              <div className="rounded-[28px] bg-white border border-slate-200 p-6 shadow-sm">
                <h4 className="text-xl font-semibold mb-4 text-slate-900">
                  Core Features
                </h4>
                <div className="space-y-4">
                  <FeatureItem
                    title="Auto Language Detection"
                    text="Detects customer language automatically"
                  />
                  <FeatureItem
                    title="Same-language Response"
                    text="Responds in the customer’s preferred language"
                  />
                  <FeatureItem
                    title="Smart Routing"
                    text="Assigns correct counter and staff support"
                  />
                  <FeatureItem
                    title="Reliable Knowledge Base"
                    text="Safe and accurate banking assistance"
                  />
                </div>
              </div>

              <div className="rounded-[28px] bg-white border border-slate-200 p-6 shadow-sm">
                <h4 className="text-xl font-semibold mb-2 text-slate-900">
                  Supported Languages
                </h4>
                <p className="text-slate-500 text-sm mb-4">
                  Built for multilingual customer support
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <LanguageChip label="English" />
                  <LanguageChip label="Hindi" />
                  <LanguageChip label="Malayalam" />
                  <LanguageChip label="Tamil" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
            <BottomCard title="Voice Interaction" text="Simple interaction for all users" />
            <BottomCard title="Multilingual Support" text="Assist users in their own language" />
            <BottomCard title="Smart Token Routing" text="Token and counter guidance" />
            <BottomCard title="Staff Assistance" text="Direct contact for complex issues" />
          </div>
        </main>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition ${
        active
          ? "bg-blue-600 text-white shadow-md"
          : "bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200"
      }`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl bg-white/15 border border-white/20 p-4 text-white transition hover:scale-105">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm">{title}</span>
        {icon}
      </div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  );
}

function InfoCard({ title, value, bg, border }) {
  return (
    <div
      className={`rounded-2xl ${bg} ${border} border p-4 transition hover:scale-105`}
    >
      <p className="text-sm text-slate-500 mb-1">{title}</p>
      <p className="text-lg font-semibold text-slate-900 break-words">{value}</p>
    </div>
  );
}

function FeatureItem({ title, text }) {
  return (
    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 transition hover:scale-[1.02]">
      <p className="font-medium text-slate-900">{title}</p>
      <p className="text-sm text-slate-500 mt-1">{text}</p>
    </div>
  );
}

function LanguageChip({ label }) {
  return (
    <div className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-center font-medium text-slate-800 transition hover:bg-slate-100">
      {label}
    </div>
  );
}

function BottomCard({ title, text }) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm transition hover:scale-[1.02]">
      <p className="font-semibold text-slate-900">{title}</p>
      <p className="text-sm text-slate-500 mt-2">{text}</p>
    </div>
  );
}

export default App;