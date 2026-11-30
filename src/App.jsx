import { useState, useEffect, useRef } from "react";
import "./App.css";

const languages = {
  en: {
    name: "English",
    code: "en-IN",
    title: "Your electricity,",
    highlight: "made simple.",
    subtitle: "A voice-first electricity assistant for everyone.",
    greeting: "Hello! I'm CurrentMitra. How can I help you with electricity today?",
    placeholder: "Type your electricity question...",
    listen: "Tap to speak",
    listening: "Listening...",
    send: "Send",
    features: ["Understand your bill", "Save electricity", "Power cut guidance"],
    disclaimer: "CurrentMitra provides general guidance, not official electricity-board data.",
    suggestions: ["Why is my bill high?", "How can I save electricity?", "What should I do during a power cut?"],
    bill: "A high electricity bill can happen due to increased usage, appliances running for longer, or seasonal changes. Check your meter reading and compare your current usage with the previous month. I can also help you compare two bill amounts.",
    save: "Here are some simple ways to save electricity: switch off unused lights and fans, use LED bulbs, avoid leaving chargers plugged in, set your air conditioner to around 24–26°C, and choose energy-efficient appliances.",
    outage: "If your power goes out, first check whether nearby homes are also affected. Switch off sensitive appliances and keep your phone charged. If the outage continues, contact your local electricity-board helpline. Never touch fallen electrical wires.",
    compare: "To compare your bills, please enter both amounts. For example: previous bill ₹800, current bill ₹1200.",
    general: "I can help explain electricity bills, suggest ways to save energy, and provide power-cut safety guidance. Try asking me one of the suggested questions.",
  },

  ta: {
    name: "தமிழ்",
    code: "ta-IN",
    title: "உங்கள் மின்சாரம்,",
    highlight: "இனி எளிது.",
    subtitle: "அனைவருக்குமான குரல் வழி மின்சார உதவியாளர்.",
    greeting: "வணக்கம்! நான் CurrentMitra. மின்சாரம் தொடர்பாக உங்களுக்கு எப்படி உதவலாம்?",
    placeholder: "உங்கள் மின்சாரக் கேள்வியை உள்ளிடுங்கள்...",
    listen: "பேச தொடங்கவும்",
    listening: "கேட்கிறேன்...",
    send: "அனுப்பு",
    features: ["மின் கட்டணத்தைப் புரிந்துகொள்ள", "மின்சாரத்தைச் சேமிக்க", "மின்தடை வழிகாட்டுதல்"],
    disclaimer: "CurrentMitra பொதுவான வழிகாட்டுதலை மட்டுமே வழங்குகிறது. இது அதிகாரப்பூர்வ மின்வாரியத் தகவல் அல்ல.",
    suggestions: ["என் மின் கட்டணம் ஏன் அதிகம்?", "மின்சாரத்தை எப்படிச் சேமிப்பது?", "மின்தடை ஏற்பட்டால் என்ன செய்வது?"],
    bill: "மின் கட்டணம் அதிகரிக்க அதிக மின்சாரப் பயன்பாடு, சாதனங்களை நீண்ட நேரம் இயக்குவது அல்லது பருவநிலை மாற்றங்கள் காரணமாக இருக்கலாம். உங்கள் மீட்டர் அளவைச் சரிபார்த்து முந்தைய மாதத்துடன் ஒப்பிடுங்கள்.",
    save: "மின்சாரத்தைச் சேமிக்க தேவையில்லாத விளக்குகள் மற்றும் மின்விசிறிகளை அணைக்கவும். LED விளக்குகளைப் பயன்படுத்தவும். சார்ஜர்களைத் தேவையில்லாமல் இணைத்து வைக்காதீர்கள். ஏசி வெப்பநிலையை 24 முதல் 26 டிகிரி வரை வைக்கலாம்.",
    outage: "மின்தடை ஏற்பட்டால் அருகிலுள்ள வீடுகளிலும் மின்சாரம் உள்ளதா எனப் பாருங்கள். முக்கியமான மின்சாதனங்களை அணைக்கவும். மின்கம்பிகள் அறுந்து கிடந்தால் தொடாதீர்கள். உங்கள் உள்ளூர் மின்வாரியத்தைத் தொடர்புகொள்ளுங்கள்.",
    compare: "உங்கள் கட்டணத்தை ஒப்பிட முந்தைய மற்றும் தற்போதைய கட்டணத் தொகைகளை உள்ளிடுங்கள். உதாரணம்: முந்தைய கட்டணம் ₹800, தற்போதைய கட்டணம் ₹1200.",
    general: "மின் கட்டணத்தைப் புரிந்துகொள்ளவும், மின்சாரத்தைச் சேமிக்கவும், மின்தடை பாதுகாப்பு வழிகாட்டுதலைப் பெறவும் என்னிடம் கேளுங்கள்.",
  },

  hi: {
    name: "हिन्दी",
    code: "hi-IN",
    title: "बिजली की जानकारी,",
    highlight: "अब आसान।",
    subtitle: "हर किसी के लिए एक आवाज़ आधारित बिजली सहायक।",
    greeting: "नमस्ते! मैं CurrentMitra हूँ। आज मैं बिजली से जुड़ी आपकी कैसे मदद कर सकता हूँ?",
    placeholder: "अपना बिजली से जुड़ा सवाल लिखें...",
    listen: "बोलने के लिए टैप करें",
    listening: "सुन रहा हूँ...",
    send: "भेजें",
    features: ["बिल समझें", "बिजली बचाएँ", "बिजली कटने पर सहायता"],
    disclaimer: "CurrentMitra सामान्य मार्गदर्शन देता है, आधिकारिक बिजली-बोर्ड डेटा नहीं।",
    suggestions: ["मेरा बिजली बिल ज़्यादा क्यों है?", "बिजली कैसे बचाएँ?", "बिजली जाने पर क्या करें?"],
    bill: "बिजली का बिल अधिक उपयोग, उपकरणों के लंबे समय तक चलने या मौसम में बदलाव के कारण बढ़ सकता है। मीटर रीडिंग जाँचें और पिछले महीने से तुलना करें।",
    save: "बिजली बचाने के लिए इस्तेमाल न होने वाली लाइट और पंखे बंद करें, LED बल्ब इस्तेमाल करें, चार्जर को बेवजह प्लग में न छोड़ें और एसी का तापमान लगभग 24 से 26 डिग्री रखें।",
    outage: "बिजली जाने पर पहले देखें कि आसपास के घरों में भी बिजली नहीं है या नहीं। ज़रूरी उपकरण बंद करें। गिरे हुए बिजली के तारों को कभी न छुएँ। अपने स्थानीय बिजली विभाग से संपर्क करें।",
    compare: "बिल की तुलना करने के लिए कृपया पिछले और वर्तमान बिल की राशि लिखें। उदाहरण: पिछला बिल ₹800, वर्तमान बिल ₹1200।",
    general: "मैं बिजली के बिल समझाने, बिजली बचाने और बिजली कटने पर सुरक्षा संबंधी सुझाव देने में मदद कर सकता हूँ।",
  },
};


function getReply(message, lang) {
  const text = message.toLowerCase().trim();
  const t = languages[lang];

  const outageWords = [
    "power cut", "power outage", "no power",
    "electricity gone", "மின்தடை", "கரண்ட் இல்லை",
    "மின்சாரம் இல்லை", "बिजली गई", "बिजली नहीं"
  ];

  const saveWords = [
    "save", "saving", "reduce usage",
    "மின்சாரத்தை சேம", "மின்சாரத்தை எப்படிச் சேம",
    "சேமிப்பது", "மின்சாரம் சேமிக்க",
    "बचत", "बिजली बच"
  ];

  const compareWords = [
    "compare", "comparison", "difference",
    "ஒப்பிட", "तुलना"
  ];

  const billWords = [
    "bill", "அதிகம்", "கட்டணம்",
    "மின் கட்டணம்", "बिल", "ज़्यादा", "ज्यादा"
  ];

  if (outageWords.some((word) => text.includes(word))) return t.outage;
  if (saveWords.some((word) => text.includes(word))) return t.save;
  if (compareWords.some((word) => text.includes(word))) return t.compare;
  if (billWords.some((word) => text.includes(word))) return t.bill;

  return t.general;
}


export default function App() {
  const [language, setLanguage] = useState("en");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);

  const recognitionRef = useRef(null);
  const tamilAudioRef = useRef(null);

  const t = languages[language];


  useEffect(() => {
    setMessages([{ sender: "bot", text: t.greeting }]);
  }, [language]);


  // STOP PREVIOUS AUDIO
  function stopPreviousAudio() {
    window.speechSynthesis.cancel();

    if (tamilAudioRef.current) {
      tamilAudioRef.current.pause();
      tamilAudioRef.current.currentTime = 0;
      tamilAudioRef.current = null;
    }
  }


  // VOICE FUNCTION
  function speak(text) {
    stopPreviousAudio();

    // TAMIL VOICE USING GENERATED MP3 FILES
    if (language === "ta") {

      const tamilFiles = {
        [languages.ta.greeting]: "/tamil-greeting.mp3",
        [languages.ta.bill]: "/tamil-bill.mp3",
        [languages.ta.save]: "/tamil-save.mp3",
        [languages.ta.outage]: "/tamil-outage.mp3",
        [languages.ta.compare]: "/tamil-compare.mp3",
        [languages.ta.general]: "/tamil-general.mp3",
      };

      const audioFile = tamilFiles[text.trim()];

      if (!audioFile) {
        console.error("Tamil audio file not found for:", text);
        return;
      }

      const audio = new Audio(audioFile);

      audio.volume = 1;

      tamilAudioRef.current = audio;

      audio.onended = () => {
        tamilAudioRef.current = null;
      };

      audio.onerror = () => {
        console.error("Could not load Tamil audio:", audioFile);
      };

      audio.play()
        .then(() => {
          console.log("Tamil voice playing:", audioFile);
        })
        .catch((error) => {
          console.error("Tamil voice playback error:", error);
        });

      return;
    }


    // ENGLISH AND HINDI BROWSER VOICE
    if (!("speechSynthesis" in window)) {
      console.error("Speech synthesis not supported");
      return;
    }

    const synth = window.speechSynthesis;

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = t.code;
    utterance.rate = 0.9;

    const voices = synth.getVoices();

    const voice = voices.find(
      (v) => v.lang.toLowerCase() === t.code.toLowerCase()
    );

    if (voice) {
      utterance.voice = voice;
    }

    synth.speak(utterance);
  }


  // SEND MESSAGE
  function sendMessage(value = input) {
    const question = value.trim();

    if (!question) return;

    const answer = getReply(question, language);

    setMessages((previous) => [
      ...previous,
      { sender: "user", text: question },
      { sender: "bot", text: answer },
    ]);

    setInput("");

    speak(answer);
  }


  // VOICE INPUT
  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = t.code;
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => setListening(true);

    recognition.onend = () => setListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      sendMessage(transcript);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setListening(false);
    };

    recognitionRef.current = recognition;

    recognition.start();
  }


  return (
    <div className="app">

      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">⚡</div>
          <span>
            Current<span className="brand-highlight">Mitra</span>
          </span>
        </div>

        <select
          className="language-select"
          value={language}
          onChange={(e) => {
            stopPreviousAudio();
            setLanguage(e.target.value);
          }}
          aria-label="Choose language"
        >
          <option value="en">English</option>
          <option value="ta">தமிழ்</option>
          <option value="hi">हिन्दी</option>
        </select>
      </header>


      <main className="main-content">

        <section className="hero">

          <div className="hero-copy">

            <div className="eyebrow">
              <span className="live-dot"></span>
              YOUR EVERYDAY ELECTRICITY COMPANION
            </div>

            <h1>
              {t.title}
              <br />
              <span>{t.highlight}</span>
            </h1>

            <p>{t.subtitle}</p>

            <div className="feature-pills">
              {t.features.map((feature) => (
                <span key={feature}>✓ {feature}</span>
              ))}
            </div>

          </div>


          <div className="assistant-card">

            <div className="assistant-top">
              <div>
                <span className="assistant-label">VOICE ASSISTANT</span>
                <h2>Talk to CurrentMitra</h2>
              </div>

              <div className="online-badge">
                <span></span> Ready
              </div>
            </div>


            <button
              className={`mic-button ${listening ? "is-listening" : ""}`}
              onClick={
                listening
                  ? () => recognitionRef.current?.stop()
                  : startListening
              }
              aria-label="Start voice input"
            >
              <span className="mic-symbol">🎙️</span>
            </button>

            <p className="mic-caption">
              {listening ? t.listening : t.listen}
            </p>

            <p className="mic-hint">
              Speak naturally in your selected language
            </p>


            {!speechSupported && (
              <p className="warning">
                Voice recognition isn't supported in this browser.
                Please type your question below.
              </p>
            )}


            <div className="chat-box">

              <div className="chat-heading">
                YOUR CONVERSATION
              </div>

              <div className="messages">

                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`message ${message.sender}`}
                  >
                    <span className="message-label">
                      {message.sender === "bot"
                        ? "⚡ CurrentMitra"
                        : "You"}
                    </span>

                    <p>{message.text}</p>
                  </div>
                ))}

              </div>


              <form
                className="message-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
              >

                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.placeholder}
                />

                <button type="submit">
                  {t.send} ↗
                </button>

              </form>

            </div>

          </div>

        </section>


        <section className="suggestions-section">

          <div className="section-heading">
            <span>TRY ASKING</span>
            <h2>What can I help you with?</h2>
          </div>


          <div className="suggestion-grid">

            {t.suggestions.map((suggestion, index) => (
              <button
                className="suggestion-card"
                key={suggestion}
                onClick={() => sendMessage(suggestion)}
              >
                <span className="suggestion-number">
                  0{index + 1}
                </span>

                <span>{suggestion}</span>

                <span className="arrow">↗</span>
              </button>
            ))}

          </div>

        </section>


        <footer>
          <div className="footer-brand">
            ⚡ CurrentMitra
          </div>

          <p>{t.disclaimer}</p>

          <span>
            BUILT FOR A MORE INFORMED, ENERGY-AWARE INDIA.
          </span>
        </footer>

      </main>

    </div>
  );
}