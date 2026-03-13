import React, { useState, useRef, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import peteImage from "../../assets/images/petlogo2.svg";
import { generateUUID } from "../../components/helper/titleCase";
import { chatbotApi } from "./service";
import { handleChatbotAction } from "@/utils/chatbotRoutes";
import { useNavigate } from "react-router-dom";

const PeteChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ from: string; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [uuid, setUUid] = useState<string | null>(null);
  const [isLoading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const isMessageSentRef = useRef(false);



  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();
  // ⭐ Dragging refs
  const peteRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // ⭐ Voice State
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const isDraggingRef = useRef(false);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = "en-AU";
    recognition.continuous = true; // ✅ IMPORTANT
    recognition.interimResults = true;

    recognition.maxAlternatives = 3; // Get multiple alternatives
    recognition.serviceURI = null; // Use local recognition when possible

    // Improve accuracy with audio settings
    if (recognition.audioTrack) {
      recognition.audioTrack.echoCancellation = true;
      recognition.audioTrack.noiseSuppression = true;
      recognition.audioTrack.autoGainControl = true;
    }
    let silenceTimer: NodeJS.Timeout | null = null;
    const shouldContinueListening = { current: false };

    const stopRecognition = () => {
      shouldContinueListening.current = false;
      isMessageSentRef.current = true;
      recognition.stop();
      setIsListening(false);
      setTimeout(() => {
      isMessageSentRef.current = false;
    }, 300);
      if (silenceTimer) clearTimeout(silenceTimer);
    };

    const resetSilenceTimer = () => {
      if (silenceTimer) clearTimeout(silenceTimer);

      // ⏱️ Wait 2.5 seconds of silence before stopping
      silenceTimer = setTimeout(() => {
        stopRecognition();
      }, 10000);
    };

    recognition.onstart = () => {
      resetSilenceTimer();
    };

    recognition.onspeechstart = () => {
      resetSilenceTimer(); // user started talking again
    };

   recognition.onresult = (event: any) => {
      if (isMessageSentRef.current) return; // Use ref instead of state
      if (!shouldContinueListening.current) return; // 
      let finalTranscript = '';
      let interimTranscript = '';
      
      for (let i = 0; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }
      
      // Update input with final + interim text (no auto-scroll)
      setInput(finalTranscript + interimTranscript);
      resetSilenceTimer();
    };

    recognition.onerror = () => stopRecognition();
      recognition.onend = () => {
    // 🔥 THIS IS THE KEY FIX FOR LONG SENTENCES
    if (shouldContinueListening.current) {
      try {
        recognition.start();
      } catch {
        // Chrome sometimes throws if started too fast
        setTimeout(() => recognition.start(), 200);
      }
    }
  };

     recognitionRef.current = {
    start: () => {
      shouldContinueListening.current = true;
      recognition.start();
      setIsListening(true);
    },
    stop: stopRecognition,
  };


    return () => {
      recognition.stop();
      if (silenceTimer) clearTimeout(silenceTimer);
    };
  }, []);


  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      const id = generateUUID();
      setUUid(id);
      setMessages([{ from: "pete", text: "Welcome! I’m Pete — how can I help you today?" }]);
    } else {
       // Stop voice when Pete is closed
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    window.speechSynthesis.cancel(); // Stop any ongoing speech
      setUUid(null);
      setMessages([]);
    }
  };
const sendMessage = async (e: React.FormEvent) => {
  e.preventDefault();
  const trimmedInput = input.trim();
  if (!trimmedInput) return;

  isMessageSentRef.current = true;

  // 🔥 HARD STOP recognition BEFORE clearing input
  if (recognitionRef.current) {
    recognitionRef.current.stop();
  }

  setIsListening(false);
  setInput(""); // ✅ Now it will stay empty

  setMessages((prev) => [...prev, { from: "user", text: trimmedInput }]);
  setLoading(true);

  setTimeout(() => {
    isMessageSentRef.current = false;
  }, 600);



    const payload = { question: trimmedInput, session_id: uuid };

    try {
      const result = await chatbotApi(payload);
      const responseText =
        result?.data?.response?.trim() || "Sorry, I didn’t understand that.";

      setMessages((prev) => [...prev, { from: "pete", text: responseText }]);
      const action = result?.data?.ui_action?.ui?.target
      if (action) {

        handleChatbotAction(action, navigate)
      }

      // const uiAction = result?.data?.
      console.log("result?.data======================>", action)

      // 🔊 Pete Speaks (female voice)
      // const utter = new SpeechSynthesisUtterance(responseText);
      // utter.rate = 1;
      // utter.pitch = 1;
      // utter.lang = "en-US";
      // window.speechSynthesis.speak(utter);

      // 🔊 Pete Speaks (Male Voice)
      const utter = new SpeechSynthesisUtterance(responseText);
      const voices = window.speechSynthesis.getVoices();
      const maleVoice = voices.find(voice => 
        voice.lang.includes('en') && 
        (voice.name.toLowerCase().includes('male') || 
        voice.name.toLowerCase().includes('david') ||
        voice.name.toLowerCase().includes('alex'))
      );
      if (maleVoice) utter.voice = maleVoice;
      utter.rate = 1;
      utter.pitch = 0.8; // Lower pitch for more masculine sound
      utter.lang = "en-US";
      utter.onstart = () => setIsSpeaking(true);
      utter.onend = () => setIsSpeaking(false);
      utter.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utter);

    } catch (error) {
      console.log("error", error)
      setMessages((prev) => [
        ...prev,
        { from: "pete", text: "⚠️ Something went wrong. Please try again later." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // ⭐ Start Drag
  const handleMouseDown = (e: React.MouseEvent) => {
    const pete = peteRef.current;
    if (!pete) return;

    setIsDragging(true);
    const rect = pete.getBoundingClientRect();

    dragStart.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  // ⭐ Move Drag
  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !peteRef.current) return;

    const pete = peteRef.current;
    pete.style.position = "fixed";
    pete.style.left = e.clientX - dragStart.current.x + "px";
    pete.style.top = e.clientY - dragStart.current.y + "px";
    pete.style.right = "auto";
    pete.style.bottom = "auto";
  };

  // ⭐ End Drag
  const handleMouseUp = () => {
    setIsDragging(false);
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  // const handleButtonClick = () => {
  //   if (isDragging) return;
  //   toggleChat();
  // };

  const handlePointerDown = (e: React.PointerEvent) => {
    const pete = peteRef.current;
    if (!pete) return;
  
    e.preventDefault();
  
    isDraggingRef.current = true;
  
    const rect = pete.getBoundingClientRect();
    dragStart.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  
    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);
  
    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerup", handlePointerUp);
  };
  
  const handlePointerMove = (e: PointerEvent) => {
    if (!isDraggingRef.current || !peteRef.current) return;
  
    const pete = peteRef.current;
  
    pete.style.left = `${e.clientX - dragStart.current.x}px`;
    pete.style.top = `${e.clientY - dragStart.current.y}px`;
    pete.style.right = "auto";
    pete.style.bottom = "auto";
  };
  
  const handlePointerUp = () => {
    isDraggingRef.current = false;
  
    document.removeEventListener("pointermove", handlePointerMove);
    document.removeEventListener("pointerup", handlePointerUp);
  };
 
  const handleButtonClick = (e: React.MouseEvent) => {
    if (isDraggingRef.current) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    toggleChat();
  };  

  const linkify = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s)]+)/g;
    return text.replace(urlRegex, (url) => {
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`;
    });
  };

  return (
    <div>
    {/* ⭐ Draggable Pete Button */}
    <div
      ref={peteRef}
      style={{
        position: "fixed",
        bottom: "25px",
        right: "25px",
        zIndex: 1050,
      }}
    >
      <button
        className="btn border-0 shadow-lg rounded-circle"
        style={{
          width: "68px",
          height: "68px",
          backgroundColor: "#0A1A2F",
          padding: 0,
          cursor: "grab",
          touchAction: "none",
        }}
        onPointerDown={handlePointerDown}
        onClick={handleButtonClick}
      >
        <img
          src={peteImage}
          alt="Pete"
            className="img-fluid rounded-circle"
          style={{
            width: "68px",
            height: "68px",
            objectFit: "cover",
            border: "3px solid white",
            pointerEvents: "none",
          }}
        />
      </button>
    </div>

      {/* Chat Window */}
      {isOpen && (
        <div
          className="card card-pete shadow-lg position-fixed"
          style={{
            bottom: "110px",
            right: "25px",
            width: "380px",
            height: "520px",
            borderRadius: "20px",
            border: "2px solid #FF7A00",
            zIndex: 1049,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Header */}
          <div className="d-flex align-items-center p-3" style={{ backgroundColor: "#1E1E1E", color: "white", borderRadius: "18px 18px 0 0" }}>
            <img
              src={peteImage}
              alt="Pete"
              className="rounded-circle me-3"
              style={{ width: "45px", height: "45px", border: "2px solid #FF7A00" }}
            />
            <div>
              <h6 className="mb-0 fw-bold">Pete the Agent</h6>
              <small style={{ color: "#FF7A00" }}>Always here to help!</small>
            </div>
            <button className="btn btn-sm ms-auto text-light" onClick={toggleChat} style={{ fontSize: "20px" }}>
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="card-body" style={{ background: "#F9F9F9", flex: 1, overflowY: "auto", padding: "15px" }}>
            {messages.map((msg, i) => (
              <div key={i} className={`d-flex mb-3 ${msg.from === "user" ? "justify-content-end" : "justify-content-start"}`}>
                <div
                  className={`p-2 px-3 rounded-4 shadow-sm ${msg.from === "user" ? "text-dark" : "bg-white text-dark border"}`}
                  style={{
                    maxWidth: "80%",
                    border: msg.from === "user" ? "2px solid rgb(255, 122, 0)" : "1px solid #FF7A00",
                    backgroundColor: msg.from === "pete" ? "#FFE5CC" : "transparent",
                  }}
                  dangerouslySetInnerHTML={{ __html: linkify(msg.text) }}
                />
              </div>
            ))}

            {isLoading && (
              <div className="d-flex mb-3 justify-content-start">
                <div className="p-2 px-3 rounded-4 shadow-sm bg-white text-dark border" style={{ border: "1px solid #FF7A00", backgroundColor: "#FFE5CC", maxWidth: "70%" }}>
                  <div className="typing-indicator">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input With Voice Button */}
          <form onSubmit={sendMessage} className="p-3 bg-white border-top d-flex align-items-center" style={{ borderRadius: "0 0 18px 18px" }}>
            <input
              type="text"
              className="form-control me-2 rounded-pill border-2"
              placeholder="Type or talk..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{ borderColor: "#FF7A00", flex: 1, fontSize: "0.95rem" }}
            />
            {/* 🎤 Mic/Mute Toggle Button */}
            <button
              type="button"
              className="btn rounded-circle d-flex align-items-center justify-content-center me-2"
              style={{
                backgroundColor: isListening || isSpeaking ? "#FF4500" : "#0A1A2F",
                width: "45px",
                height: "45px",
                color: "white",
                fontSize: "1.2rem",
                padding: "12px",
              }}
              onClick={() => {
                if (isSpeaking) {
                  // Stop speaking
                  window.speechSynthesis.cancel();
                  setIsSpeaking(false);
                } else if (isListening) {
                  // Stop listening
                  recognitionRef.current.stop();
                  setIsListening(false);
                } else {
                  // Start listening
                  if (!recognitionRef.current)
                    return alert("Voice not supported on this browser 🙁");
                  window.speechSynthesis.cancel();
                  setIsListening(true);
                  recognitionRef.current.start();
                }
              }}
            >
              {isSpeaking ? (
                // Mute icon when speaking
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.5 12C16.5 14.21 14.71 16 12.5 16H11V18H12.5C15.81 18 18.5 15.31 18.5 12V11H16.5V12ZM12 4L9.91 6.09L12 8.18M4.27 3L3 4.27L7.73 9H3V15H7L12 20V13.27L16.25 17.52C15.58 18.04 14.83 18.46 14 18.7V20.77C15.38 20.45 16.63 19.82 17.68 18.96L19.73 21L21 19.73L12 10.73M19 12C19 12.94 18.8 13.82 18.46 14.64L19.97 16.15C20.62 14.91 21 13.5 21 12C21 7.72 18 4.14 14 3.23V5.29C16.89 6.15 19 8.83 19 12Z"/>
                </svg>
              ) : (
                // Mic icon when not speaking
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <g>
                    <path d="M7 5.5a5 5 0 0 1 10 0V11a5 5 0 0 1-10 0z"></path>
                    <path d="M12.006 18h-.012a7.003 7.003 0 0 1-6.485-4.375 1 1 0 0 0-1.854.75A9.008 9.008 0 0 0 11 19.945V23a1 1 0 1 0 2 0v-3.055a9.008 9.008 0 0 0 7.346-5.57 1 1 0 0 0-1.854-.75A7.002 7.002 0 0 1 12.006 18z"></path>
                  </g>
                </svg>
              )}
            </button>


            {/* Send Button */}
            <button
              className="btn rounded-circle text-white d-flex align-items-center justify-content-center"
              type="submit"
              disabled={isLoading}
              style={{ backgroundColor: "#FF7A00", width: "45px", height: "45px", fontSize: "1.2rem", padding: "12px", }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                version="1.1"
                width="512"
                height="512"
                viewBox="0 0 548.244 548.244"

              >
                <g>
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M392.19 156.054 211.268 281.667 22.032 218.58C8.823 214.168-.076 201.775 0 187.852c.077-13.923 9.078-26.24 22.338-30.498L506.15 1.549c11.5-3.697 24.123-.663 32.666 7.88 8.542 8.543 11.577 21.165 7.879 32.666L390.89 525.906c-4.258 13.26-16.575 22.261-30.498 22.338-13.923.076-26.316-8.823-30.728-22.032l-63.393-190.153z"
                    fill="#ffffff"
                    opacity="1"
                  />
                </g>
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Typing animation */}
      <style>{`
        .typing-indicator { display: flex; }
        .typing-indicator span {
          height: 8px;
          width: 8px;
          background: #ff7a00;
          border-radius: 50%;
          margin: 0 2px;
          animation: blink 1.4s infinite both;
        }
        .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
        .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes blink { 0%, 80%, 100% { opacity: 0; } 40% { opacity: 1; } }
      `}</style>
    </div>
  );
};

export default PeteChatbot;
