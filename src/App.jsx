import React, { useState, useEffect, useRef } from 'react';
import { 
  Wifi, Smartphone, Monitor, Tv, Globe, Router, 
  Send, Users, CheckCircle, AlertCircle, ArrowRight, Activity, Scan, Mail, Sparkles,
  BookOpen, PlayCircle, RotateCcw, Home, Server
} from 'lucide-react';

// --- CẤU TRÚC KỊCH BẢN THEO CHƯƠNG ---
const CHAPTERS = {
  1: {
    id: 1,
    title: "Network Basics & Topology",
    description: "Learn about Wi-Fi, Routers, local networks, and how multiple devices share bandwidth.",
    script: [
      { id: 1, sender: 'relative', name: 'Uncle Tu', text: 'Happy New Year family! 🧧 Minh, can you give me the home **Wi-Fi password**?' },
      { id: 2, type: 'action_button', action: 'password', text: 'Enter Wi-Fi Password' },
      { id: 3, sender: 'minh', name: 'Minh', text: 'Yes, our password is "happynewyear", uncle! 🌸' },
      { id: 4, sender: 'relative', name: 'Uncle Tu', text: 'I got in, thanks! Let me scroll Facebook to wish everyone a Happy New Year.' },
      { id: 5, sender: 'system', text: '--- 10 minutes later ---' },
      { id: 6, sender: 'minh', name: 'Minh', text: 'Dad, why is our **network** suddenly so laggy? **YouTube** keeps buffering.' },
      { id: 7, sender: 'dad', name: 'Dad', text: 'Well, during Tet, many relatives visit us. When multiple people connect to and share **1 single Wi-Fi network**, the **bandwidth is divided**, so the network will slow down a bit, son.', illustration: 'family' },
      { id: 8, sender: 'minh', name: 'Minh', text: 'I see... But I noticed your desktop PC and the living room TV are also slow?' },
      { id: 9, sender: 'dad', name: 'Dad', text: 'That\'s right. The TV uses **Wi-Fi** like phones, while my PC is connected via an **ETHERNET CABLE**. However, they are all connected to **ONE single network** of our house.', illustration: 'devices' },
      { id: 10, sender: 'dad', name: 'Dad', text: 'Try counting how many devices are currently connected to our network?' },
      { id: 11, type: 'action_button', action: 'count', text: 'Count Devices' },
      { id: 12, sender: 'minh', name: 'Minh', text: 'Wow, there are exactly **8 devices** connected at the same time!' },
      { id: 13, sender: 'minh', name: 'Minh', text: 'Uncle Tu\'s 2 phones, Aunt Ba\'s 1 phone, Dad\'s, Mom\'s, mine, plus the TV and desktop PC. Exactly 8!' },
      { id: 14, sender: 'minh', name: 'Minh', text: 'By the way Dad, why do we need to connect to **Wi-Fi** anyway?' },
      { id: 15, sender: 'dad', name: 'Dad', text: 'Good question! Connecting to **Wi-Fi** means connecting your device to the **INTERNET**. With the **Internet**, you can watch YouTube, scroll Facebook, or download games.' },
      { id: 16, sender: 'minh', name: 'Minh', text: 'So where does **Wi-Fi** come from? And how do devices connect to the Internet, Dad?' },
      { id: 17, sender: 'dad', name: 'Dad', text: 'Thanks to the **Wi-Fi Router**, son. Phones and computers connect to the **Router** to form a **"Local Network"**. Then, this Router acts as a bridge, connecting that local network to the global **Internet**.', illustration: 'router' },
      { id: 18, sender: 'dad', name: 'Dad', text: 'Try setting up the connection for our home network yourself to see if you understand!' },
      { id: 19, type: 'action_button', action: 'topology', text: 'Set up Network Topology' },
      { id: 20, sender: 'minh', name: 'Minh', text: 'Awesome, I connected them successfully! So the **Router** is like a "transit hub" connecting all home devices to the outside **Internet** world.' },
      { id: 'end_1', type: 'chapter_end', nextChapter: 2 }
    ]
  },
  2: {
    id: 2,
    title: "The Digital Address (IP)",
    description: "Dive deeper into IP Addresses, Network IDs, Host IDs, and how Routers route data packets.",
    script: [
      { id: 21, type: 'chapter_title', text: 'CHAPTER 2:THE DIGITAL ADDRESS' },
      { id: 22, sender: 'minh', name: 'Minh', text: 'Dad, with 8 devices connected to the same **Router**, how does the **Router** know which YouTube video belongs to the TV and which belongs to my phone? Won\'t the data get mixed up?' },
      { id: 23, sender: 'dad', name: 'Dad', text: 'Excellent question! Just like every house needs a physical street address to receive mail, every device on a network needs a **"Digital Address"** to send and receive data.', illustration: 'ip_address' },
      { id: 24, sender: 'dad', name: 'Dad', text: 'We call this an **"IP Address"** (Internet Protocol Address). When a device connects to Wi-Fi, the **Router** automatically assigns it a unique **IP address**.' },
      { id: 25, sender: 'dad', name: 'Dad', text: 'Let\'s scan our network to see what **IP addresses** the **Router** has assigned to our devices!' },
      { id: 26, type: 'action_button', action: 'ip_inspect', text: 'Scan IP Addresses' },
      { id: 27, sender: 'minh', name: 'Minh', text: 'Oh, I see! My phone is **192.168.1.15**, and the TV is **192.168.1.20**. They all start with **192.168.1.x**!' },
      { id: 28, sender: 'dad', name: 'Dad', text: 'Correct! That common prefix means they are all in the same **"Local Network"**. The **Router** itself acts as the manager and usually takes the first address: **192.168.1.1**.' },
      { id: 29, sender: 'minh', name: 'Minh', text: 'So the **"192.168.1"** part is the same for all of us?' },
      { id: 30, sender: 'dad', name: 'Dad', text: 'Yes! Think of **"192.168.1"** as the street name, called the **NETWORK ID**. And the last number (**.1**, **.15**, **.20**) is the house number, called the **HOST ID**.', illustration: 'network_host_id' },
      { id: 31, sender: 'minh', name: 'Minh', text: 'Got it! **Network ID** = Street name, **Host ID** = House number.' },
      { id: 32, sender: 'dad', name: 'Dad', text: 'Now, everyone is sending New Year greetings at once! Aunt Ba sends a video to the TV, Uncle Tu sends a picture to your phone, and I am sending a document to my PC.' },
      { id: 33, sender: 'dad', name: 'Dad', text: 'Act as the **Router** and deliver ALL these data packets correctly based on their **Host IDs**!' },
      { id: 34, type: 'action_button', action: 'packet_routing', text: 'Route Multiple Packets' },
      { id: 35, sender: 'minh', name: 'Minh', text: 'Phew, I routed all of them perfectly! The **Router** really has to work hard during Tet.' },
      { id: 36, sender: 'dad', name: 'Dad', text: 'Exactly! Thanks to **IP addresses**, data never gets lost in the network. Now you are a true home network master!', illustration: null },
      { id: 'end_2', type: 'chapter_end', nextChapter: 3 }
    ]
  },
  3: {
    id: 3,
    title: "DNS: The Phonebook",
    description: "Discover how DNS translates human-readable websites into numerical IP addresses.",
    script: [
      { id: 40, type: 'chapter_title', text: 'CHAPTER 3:THE INTERNET PHONEBOOK' },
      { id: 41, sender: 'minh', name: 'Minh', text: 'Dad, you said devices use **IP Addresses** to talk. But when Uncle Tu scrolls Facebook, he types "facebook.com", not a number!' },
      { id: 42, sender: 'dad', name: 'Dad', text: 'Sharp observation! Humans remember words, but computers need numbers. That\'s why we have **DNS** (Domain Name System).' },
      { id: 43, sender: 'dad', name: 'Dad', text: '**DNS** is like a giant phonebook. It translates names like "youtube.com" into IP addresses so the **Router** knows where to go.' },
      { id: 44, type: 'action_button', action: 'dns_lookup', text: 'Act as a DNS Server' },
      { id: 45, sender: 'minh', name: 'Minh', text: 'Whoa, so every website is actually an IP address behind the scenes!' },
      { id: 46, sender: 'dad', name: 'Dad', text: 'Exactly. You\'ve mastered Wi-Fi, Routing, and DNS! You are officially the Home Network Master! 🏆' },
      { id: 'end_3', type: 'chapter_end', nextChapter: null }
    ]
  }
};

// --- TRÌNH KÍCH HOẠT NHÃN TỪ KHÓA ---
const renderTextWithHighlights = (text, isMe) => {
  if (!text) return null;
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      const keyword = part.slice(2, -2);
      return (
        <strong key={i} className={`font-extrabold px-1.5 py-0.5 rounded-md mx-0.5 shadow-sm inline-block ${isMe ? 'bg-red-800/40 text-yellow-300 border border-red-800' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          {keyword}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
};

export default function App() {
  const [currentView, setCurrentView] = useState('menu');
  const [activeChapter, setActiveChapter] = useState(1);
  const [messages, setMessages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeInteraction, setActiveInteraction] = useState(null);
  const chatEndRef = useRef(null);

  const startChapter = (chapterId) => {
    setActiveChapter(chapterId);
    setCurrentIndex(0);
    setMessages([]);
    setActiveInteraction(null);
    setCurrentView('chat');
  };

  useEffect(() => {
    if (currentView === 'chat') {
      setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  }, [messages, activeInteraction, currentView]);

  useEffect(() => {
    if (currentView === 'chat') {
      const currentScript = CHAPTERS[activeChapter].script;
      if (currentIndex < currentScript.length) {
        setMessages(currentScript.slice(0, currentIndex + 1));
      }
    }
  }, [currentIndex, currentView, activeChapter]);

  const handleInteractionComplete = () => {
    setTimeout(() => {
      setActiveInteraction(null);
      setCurrentIndex(prev => prev + 1);
    }, 2000);
  };

  return (
    // BAO BỌC NGOÀI CÙNG: Căn giữa toàn màn hình với nền mờ
    <div className="w-screen h-screen flex items-center justify-center bg-red-950 overflow-hidden font-sans">
      
      {/* KHUNG GAME CHÍNH: Chiếm đúng 80% chiều rộng và 80% chiều cao của màn hình */}
      <div className="w-[80vw] h-[80vh] relative bg-[#fffcf5] overflow-hidden flex flex-col rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] border-4 border-yellow-500">
        <style>{`
          @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
          .animate-fade-in { animation: fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
          @keyframes slideUpPanel { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
          .animate-slide-up-panel { animation: slideUpPanel 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
          @keyframes dash { from { stroke-dashoffset: 10; } to { stroke-dashoffset: 0; } }
          .animate-flow { animation: dash 0.5s linear infinite; }
          @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-5px); } }
          .animate-float { animation: float 3s ease-in-out infinite; }
          .custom-scrollbar::-webkit-scrollbar { width: 6px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #fcd34d; border-radius: 10px; }
        `}</style>

        {/* MENU CHÍNH */}
        {currentView === 'menu' && (
          <div className="absolute inset-0 z-50 bg-red-900 flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden">
            <div className="max-w-6xl w-full max-h-full flex flex-col items-center justify-center animate-fade-in relative z-10">
              
              <div className="relative mb-4 mt-2">
                <div className="absolute inset-0 bg-yellow-400 blur-xl opacity-40 rounded-full animate-pulse"></div>
                <Router size={60} className="text-yellow-400 relative z-10 drop-shadow-md" />
              </div>
              
              <h1 className="text-3xl md:text-5xl font-black text-white mb-2 tracking-tight uppercase text-center leading-tight">
                Home Network <span className="text-yellow-400">Master</span>
              </h1>
              <div className="w-24 h-1.5 bg-yellow-500 mb-4 rounded-full shrink-0"></div>
              
              <p className="text-sm md:text-base text-red-100 mb-6 text-center max-w-2xl leading-relaxed font-medium shrink-0">
                Spring is here, but the Wi-Fi is lagging! Join Minh and his Dad to uncover the mysteries of home networking, IP addresses, and how Routers manage data traffic. Select a chapter below to start learning!
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full flex-1 min-h-0">
                {Object.values(CHAPTERS).map((chapter) => (
                  <div key={chapter.id} className="bg-[#fffcf5] rounded-3xl p-4 md:p-5 border-4 border-transparent hover:border-yellow-400 transition-all shadow-xl flex flex-col group overflow-hidden">
                    <div className="absolute top-0 right-0 bg-yellow-400 text-red-900 font-black px-3 py-1.5 rounded-bl-xl rounded-tr-2xl text-[10px] md:text-xs uppercase">Ch. {chapter.id}</div>
                    <div className="bg-red-100 w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center mb-3 text-red-600 shrink-0"><BookOpen size={20} /></div>
                    <h3 className="text-lg md:text-xl font-bold text-red-900 mb-1 leading-tight shrink-0">{chapter.title}</h3>
                    <p className="text-gray-600 mb-4 flex-1 text-[11px] md:text-xs leading-relaxed overflow-hidden">{chapter.description}</p>
                    <button onClick={() => startChapter(chapter.id)} className="w-full shrink-0 bg-red-600 hover:bg-red-700 text-white font-bold py-2 md:py-3 rounded-xl flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-red-600 group-hover:to-yellow-500 transition-all text-sm">
                      <PlayCircle size={18} className="mr-2" /> Play Chapter
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="absolute top-0 left-0 text-red-800 opacity-10 pointer-events-none -translate-x-1/4 -translate-y-1/4"><Wifi size={350} /></div>
            <div className="absolute bottom-0 right-0 text-red-800 opacity-10 pointer-events-none translate-x-1/4 translate-y-1/4"><Globe size={350} /></div>
          </div>
        )}

        {/* MÀN HÌNH CHAT HỌC TẬP */}
        {currentView === 'chat' && (
          <>
            <div className="bg-red-600 text-white p-3 md:p-4 flex items-center justify-between shadow-md z-30 shrink-0 border-b-2 border-yellow-400">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-yellow-400 text-red-700 rounded-full flex items-center justify-center mr-3 shadow-inner"><Users size={20} /></div>
                <div>
                  <h1 className="font-bold text-base md:text-lg leading-tight">🏮 Happy Family 🏮</h1>
                  <p className="text-[10px] md:text-xs text-yellow-200 mt-0.5">Chapter {activeChapter}</p>
                </div>
              </div>
              <button onClick={() => setCurrentView('menu')} className="bg-red-800 hover:bg-red-900 p-2 rounded-full border border-red-500"><Home size={18} /></button>
            </div>

            <div className={`transition-all duration-700 w-full flex flex-col z-10 overflow-hidden ${activeInteraction === 'topology' || activeInteraction === 'packet_routing' ? 'h-0' : activeInteraction ? 'h-[30%]' : 'h-full'}`}>
              <div className="flex-1 overflow-y-auto p-4 md:p-5 custom-scrollbar bg-[#fffcf5]">
                {messages.map((msg, index) => (
                  <MessageBubble 
                    key={msg.id} msg={msg} isCurrent={index === currentIndex} isCompleted={index < currentIndex}
                    onComplete={() => setCurrentIndex(i => i + 1)} onStartInteraction={setActiveInteraction}
                    onReplay={() => startChapter(activeChapter)} onMenu={() => setCurrentView('menu')}
                    onNextChapter={() => startChapter(msg.nextChapter)}
                  />
                ))}
                <div ref={chatEndRef} className="h-4" />
              </div>
            </div>

            {activeInteraction && (
              <div className={`w-full bg-red-50 shadow-[0_-10px_30px_rgba(0,0,0,0.1)] z-40 animate-slide-up-panel overflow-hidden flex flex-col ${activeInteraction === 'topology' || activeInteraction === 'packet_routing' ? 'absolute inset-0 h-full' : 'absolute bottom-0 h-[70%]'}`}>
                {activeInteraction === 'password' && <PasswordInteraction onComplete={handleInteractionComplete} />}
                {activeInteraction === 'count' && <CountInteraction onComplete={handleInteractionComplete} />}
                {activeInteraction === 'topology' && <TopologyInteraction onComplete={handleInteractionComplete} />}
                {activeInteraction === 'ip_inspect' && <IpInspectInteraction onComplete={handleInteractionComplete} />}
                {activeInteraction === 'packet_routing' && <PacketRoutingInteraction onComplete={handleInteractionComplete} />}
                {activeInteraction === 'dns_lookup' && <DnsInteraction onComplete={handleInteractionComplete} />}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// --- CÁC COMPONENT CON (MESSAGE, INTERACTIONS...) ---
function MessageBubble({ msg, isCurrent, isCompleted, onComplete, onStartInteraction, onReplay, onMenu, onNextChapter }) {
  if (msg.type === 'chapter_end') {
    useEffect(() => { if (isCurrent) onComplete(); }, [isCurrent]);
    return (
      <div className="flex flex-col items-center justify-center my-8 p-6 bg-white/80 rounded-3xl border-2 border-dashed border-red-300 animate-fade-in">
        <CheckCircle size={40} className="text-green-500 mb-3" />
        <h3 className="text-xl md:text-2xl font-bold text-red-900 mb-5 uppercase text-center">Chapter Completed!</h3>
        <div className="flex flex-wrap justify-center gap-3 w-full">
          <button onClick={onReplay} className="flex-1 flex justify-center items-center px-4 py-2 bg-red-100 text-red-800 font-bold rounded-xl border border-red-300 hover:bg-red-200 text-sm md:text-base"><RotateCcw size={16} className="mr-2" /> Replay</button>
          <button onClick={onMenu} className="flex-1 flex justify-center items-center px-4 py-2 bg-yellow-100 text-yellow-800 font-bold rounded-xl border border-yellow-300 hover:bg-yellow-200 text-sm md:text-base"><Home size={16} className="mr-2" /> Menu</button>
          {msg.nextChapter && <button onClick={onNextChapter} className="w-full flex justify-center items-center px-4 py-3 mt-1 bg-red-600 text-white font-bold rounded-xl shadow-md hover:bg-red-700 text-sm md:text-base">Next Chapter <ArrowRight size={16} className="ml-2" /></button>}
        </div>
      </div>
    );
  }

  if (msg.type === 'chapter_title') {
    useEffect(() => { if (isCurrent) setTimeout(onComplete, 3000); }, [isCurrent]);
    const titleParts = msg.text.split(':');
    return (
      <div className="flex justify-center my-8 animate-fade-in w-full">
        <div className="bg-gradient-to-r from-red-600 via-yellow-500 to-red-600 p-1 rounded-3xl shadow-xl max-w-lg w-full">
          <div className="bg-[#fffcf5] px-4 py-6 rounded-2xl border-4 border-yellow-300 text-center flex flex-col items-center relative">
            <h2 className="text-2xl md:text-3xl font-black text-red-800 uppercase mb-2">{titleParts[0]}</h2>
            <div className="w-12 h-1 bg-yellow-400 mb-2 rounded-full"></div>
            <p className="text-sm md:text-lg font-bold text-yellow-600 uppercase tracking-widest">{titleParts[1]}</p>
          </div>
        </div>
      </div>
    );
  }

  if (msg.type === 'action_button') {
    return (
      <div className="flex justify-center my-5">
        <button onClick={() => !isCompleted && onStartInteraction(msg.action)} disabled={isCompleted} className={`px-5 py-3 rounded-2xl font-bold text-sm md:text-base flex items-center border-2 transition-all ${isCompleted ? 'bg-orange-50 text-orange-600 border-orange-200 opacity-60' : 'bg-gradient-to-r from-red-600 to-yellow-500 text-white border-yellow-300 animate-pulse shadow-lg hover:scale-[1.03]'}`}>
          {isCompleted ? <CheckCircle size={18} className="mr-2"/> : <ArrowRight size={18} className="mr-2"/>}
          {isCompleted ? `Completed: ${msg.text}` : `Click to: ${msg.text}`}
        </button>
      </div>
    );
  }

  if (msg.sender === 'system') {
    useEffect(() => { if (isCurrent) setTimeout(onComplete, 2000); }, [isCurrent]);
    return <div className="text-center my-4 text-xs md:text-sm font-bold text-red-300 uppercase tracking-widest flex items-center justify-center"><span className="w-8 h-px bg-red-300 mr-2"></span>{msg.text}<span className="w-8 h-px bg-red-300 ml-2"></span></div>;
  }

  const isMe = msg.sender === 'minh';
  useEffect(() => { if (isCurrent && msg.text) setTimeout(onComplete, 2000); }, [isCurrent, msg.text]);

  return (
    <div className={`flex flex-col mb-5 ${isMe ? 'items-end' : 'items-start'} animate-fade-in w-full`}>
      {!isMe && <span className="text-xs font-bold text-gray-500 mb-1 ml-3">{msg.name}</span>}
      <div className={`max-w-[90%] md:max-w-[70%] rounded-3xl px-4 py-3 border ${isMe ? 'bg-red-600 text-white border-red-700' : 'bg-white border-yellow-200 text-gray-800'}`}>
        <p className="text-base md:text-[18px] leading-relaxed">{renderTextWithHighlights(msg.text, isMe)}</p>
        {msg.illustration && <div className="mt-3"><ChatIllustration type={msg.illustration} /></div>}
      </div>
    </div>
  );
}

// --- CÁC HÌNH MINH HỌA TRONG CHAT ---
function ChatIllustration({ type }) {
  const commonBox = "mt-3 p-3 rounded-xl border flex items-center shadow-sm overflow-hidden";
  if (type === 'family') return <div className={`${commonBox} bg-orange-50 border-orange-200 justify-between`}><Smartphone className="text-gray-400" size={20}/><Activity className="text-red-500 animate-pulse" size={20}/><Router className="text-red-600" size={24}/></div>;
  if (type === 'devices') return <div className={`${commonBox} bg-white border-red-100 justify-around`}><Tv className="text-orange-500" size={24}/><Monitor className="text-red-600" size={24}/></div>;
  if (type === 'router') return <div className={`${commonBox} bg-red-900 border-red-700 text-yellow-300 justify-between`}><Smartphone size={16}/><div className="h-px flex-1 bg-yellow-500/50 mx-2"/><Router size={20}/><div className="h-px flex-1 bg-yellow-500/50 mx-2"/><Globe size={20}/></div>;
  if (type === 'ip_address') return <div className={`${commonBox} bg-blue-50 border-blue-200 gap-3 text-sm`}><Mail className="text-blue-600" size={18}/> <ArrowRight className="text-blue-300" size={16}/> <Send className="text-red-600" size={18}/> <span>192.168.1.15</span></div>;
  if (type === 'network_host_id') return <div className="mt-3 font-mono font-bold flex rounded-lg overflow-hidden border-2 border-emerald-300 text-xs md:text-sm"><div className="bg-emerald-100 px-2 py-1.5 w-3/5 text-emerald-800 text-center">192.168.1 (Net ID)</div><div className="bg-amber-100 px-2 py-1.5 w-2/5 text-amber-800 text-center">.15 (Host ID)</div></div>;
  return null;
}

// --- CÁC MINI-GAME TƯƠNG TÁC ---
function PasswordInteraction({ onComplete }) {
  const [input, setInput] = useState('');
  const [success, setSuccess] = useState(false);
  const handleSubmit = () => { if (input.toLowerCase().trim() === 'happynewyear') { setSuccess(true); onComplete(); } };
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 bg-white overflow-hidden">
      <Wifi size={50} className="text-red-600 mb-3 animate-bounce" />
      <h3 className="text-xl md:text-2xl font-bold text-red-800 mb-4 text-center">Home Wi-Fi Password</h3>
      <input type="text" placeholder="Type: happynewyear" className="w-full max-w-xs border-2 border-yellow-400 rounded-2xl p-3 text-center text-lg mb-4 focus:outline-none focus:border-red-500" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
      <button onClick={handleSubmit} className={`w-full max-w-xs py-3 rounded-2xl text-white font-bold text-lg transition-colors ${success ? 'bg-green-500' : 'bg-red-600 hover:bg-red-700 shadow-lg'}`}>{success ? 'Connected!' : 'Connect'}</button>
    </div>
  );
}

function CountInteraction({ onComplete }) {
  const [success, setSuccess] = useState(false);
  const devices = Array(8).fill({ icon: Smartphone });
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 bg-red-50 overflow-hidden">
      <h3 className="text-lg md:text-xl font-bold text-red-800 mb-4 text-center">How many devices are on the network?</h3>
      <div className="grid grid-cols-4 gap-2 md:gap-4 mb-6">
        {devices.map((d, i) => <div key={i} className="bg-white p-3 md:p-4 rounded-xl border-2 border-yellow-300 flex justify-center"><Smartphone size={30} className="text-red-600"/></div>)}
      </div>
      <div className="flex gap-4">
        {[6, 8, 9].map(n => <button key={n} onClick={() => n === 8 && (setSuccess(true), onComplete())} className="w-16 h-16 md:w-20 md:h-20 bg-red-800 hover:bg-red-700 text-yellow-400 rounded-full text-2xl font-bold hover:scale-110 transition-all shadow-md">{n}</button>)}
      </div>
      {success && <p className="mt-4 text-green-600 font-bold text-lg animate-bounce">Correct!</p>}
    </div>
  );
}

function TopologyInteraction({ onComplete }) {
  const [con, setCon] = useState({ phone: false, tv: false, pc: false, router: false });
  useEffect(() => { if (con.phone && con.tv && con.pc && con.router) onComplete(); }, [con]);
  return (
    <div className="flex-1 bg-red-950 flex flex-col items-center p-4 md:p-8 overflow-hidden">
      <h3 className="text-xl md:text-2xl font-bold text-yellow-400 mb-4 md:mb-8 shrink-0 text-center">Setup Network Connections</h3>
      <div className="flex-1 w-full max-w-5xl flex items-center justify-between relative bg-black/40 rounded-[2rem] md:rounded-[3rem] border-2 border-red-900 p-4 md:p-10 min-h-0">
        <div className="flex flex-col gap-6 md:gap-10 z-10 justify-center h-full">
          <Device icon={Smartphone} label="Phone" active={con.phone} onClick={() => setCon(p => ({...p, phone: true}))} />
          <Device icon={Tv} label="TV" active={con.tv} onClick={() => setCon(p => ({...p, tv: true}))} />
          <Device icon={Monitor} label="PC" active={con.pc} onClick={() => setCon(p => ({...p, pc: true}))} />
        </div>
        <div className="flex flex-col items-center z-10 shrink-0 mx-2">
          <button onClick={() => con.phone && con.tv && con.pc && setCon(p => ({...p, router: true}))} className={`w-20 h-20 md:w-32 md:h-32 rounded-2xl md:rounded-3xl flex flex-col items-center justify-center border-4 ${con.router ? 'bg-green-600 border-green-400 shadow-[0_0_40px_rgba(34,197,94,0.6)]' : con.phone && con.tv && con.pc ? 'bg-red-600 border-yellow-400 animate-pulse' : 'bg-red-900 border-red-800'}`}>
            <Router className="text-white mb-1 md:mb-2 w-8 h-8 md:w-12 md:h-12" />
            <span className="text-[10px] md:text-xs font-bold text-white">ROUTER</span>
          </button>
        </div>
        <div className="flex flex-col items-center z-10 shrink-0">
          <div className={`w-24 h-24 md:w-36 md:h-36 rounded-full flex flex-col items-center justify-center border-4 transition-all ${con.router ? 'bg-orange-600 border-yellow-400 shadow-[0_0_50px_rgba(234,88,12,0.6)]' : 'bg-red-950 border-red-900 opacity-30'}`}>
            <Globe className={`text-white w-10 h-10 md:w-16 md:h-16 ${con.router && 'animate-[spin_10s_linear_infinite]'}`} />
            <span className="text-[10px] md:text-xs font-bold text-white mt-1 md:mt-2">INTERNET</span>
          </div>
        </div>
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-50 z-0">
          <line x1="15%" y1="20%" x2="50%" y2="50%" className={`${con.phone ? 'stroke-yellow-400' : 'stroke-red-900'} transition-all`} strokeWidth="3" />
          <line x1="15%" y1="50%" x2="50%" y2="50%" className={`${con.tv ? 'stroke-yellow-400' : 'stroke-red-900'} transition-all`} strokeWidth="3" />
          <line x1="15%" y1="80%" x2="50%" y2="50%" className={`${con.pc ? 'stroke-yellow-400' : 'stroke-red-900'} transition-all`} strokeWidth="3" />
          <line x1="50%" y1="50%" x2="85%" y2="50%" className={`${con.router ? 'stroke-orange-500' : 'stroke-red-900'} transition-all`} strokeWidth="5" />
        </svg>
      </div>
    </div>
  );
}

function Device({ icon: Icon, label, active, onClick }) {
  return (
    <div onClick={onClick} className="flex flex-col items-center cursor-pointer group shrink-0">
      <div className={`w-14 h-14 md:w-20 md:h-20 rounded-xl md:rounded-2xl flex items-center justify-center border-2 md:border-4 transition-all ${active ? 'bg-red-600 border-yellow-400 scale-110 shadow-lg shadow-red-500/50' : 'bg-red-900 border-red-800 hover:bg-red-800'}`}>
        <Icon className={`w-6 h-6 md:w-10 md:h-10 ${active ? 'text-yellow-300' : 'text-red-400'}`} />
      </div>
      <span className="text-[10px] md:text-sm font-bold mt-1 md:mt-2 text-red-200">{label}</span>
    </div>
  );
}

function IpInspectInteraction({ onComplete }) {
  const [rev, setRev] = useState([]);
  const nodes = [
    { id: 'router', icon: Router, name: 'Router', ip: '192.168.1.1' },
    { id: 'pc', icon: Monitor, name: "Dad's PC", ip: '192.168.1.10' },
    { id: 'minh', icon: Smartphone, name: "Minh's Phone", ip: '192.168.1.15' },
    { id: 'tv', icon: Tv, name: "Smart TV", ip: '192.168.1.20' },
  ];
  const click = id => { if (!rev.includes(id)) { const next = [...rev, id]; setRev(next); if (next.length === 4) onComplete(); } };
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 bg-white overflow-y-auto">
      <h3 className="text-xl md:text-3xl font-bold text-red-800 mb-2 shrink-0 text-center">Network IP Scanner</h3>
      <p className="text-sm md:text-base text-gray-600 mb-6 shrink-0 text-center">Click each device to discover its local IP Address.</p>
      <div className="flex flex-wrap justify-center gap-3 md:gap-6 w-full max-w-3xl">
        {nodes.map(n => (
          <div key={n.id} onClick={() => click(n.id)} className={`w-[45%] md:w-44 p-4 md:p-6 rounded-2xl md:rounded-3xl border-2 md:border-4 cursor-pointer transition-all flex flex-col items-center ${rev.includes(n.id) ? 'bg-blue-50 border-blue-400' : 'bg-gray-50 border-gray-200 hover:border-yellow-400 hover:bg-yellow-50'}`}>
            <n.icon className={`w-8 h-8 md:w-12 md:h-12 ${rev.includes(n.id) ? 'text-blue-600' : 'text-gray-300'}`} />
            <span className="font-bold mt-2 md:mt-3 text-gray-700 text-xs md:text-base text-center">{n.name}</span>
            {rev.includes(n.id) ? <div className="mt-2 md:mt-3 bg-white px-2 py-1 rounded text-[10px] md:text-sm border border-blue-200 font-mono text-blue-700 font-bold">{n.ip}</div> : <div className="mt-2 md:mt-3 text-[10px] md:text-xs text-gray-400 italic">Scan required</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function PacketRoutingInteraction({ onComplete }) {
  const [idx, setIdx] = useState(0);
  const [success, setSuccess] = useState(false);
  const packets = [
    { from: "Uncle Tu", target: "192.168.1.15", payload: "📸 Picture" },
    { from: "Aunt Ba", target: "192.168.1.20", payload: "🎥 Video" },
    { from: "Dad", target: "192.168.1.10", payload: "📄 Docs" }
  ];
  const curr = packets[idx];
  const handle = ip => {
    if (ip === curr.target) {
      setSuccess(true);
      setTimeout(() => {
        if (idx < 2) { setIdx(i => i + 1); setSuccess(false); } else onComplete();
      }, 1500);
    }
  };
  return (
    <div className="flex-1 bg-[#0f172a] text-white flex flex-col items-center justify-center p-4 md:p-10 overflow-hidden">
      <h3 className="text-xl md:text-3xl font-bold text-blue-400 mb-2 md:mb-6 uppercase tracking-widest text-center shrink-0">Routing Packets</h3>
      <div className="bg-blue-900/30 border border-blue-800 px-4 py-2 md:px-6 md:py-3 rounded-full mb-4 md:mb-10 text-sm md:text-xl shrink-0 text-center">Deliver to Host ID: <strong className="text-yellow-400">.{curr.target.split('.').pop()}</strong></div>
      <div className="flex items-center justify-between w-full max-w-5xl bg-slate-900 border-2 border-slate-700 rounded-[2rem] md:rounded-[3rem] p-4 md:p-12 relative overflow-hidden flex-1 min-h-0">
        <div className="flex flex-col items-center w-1/4 z-10 shrink-0">
          <Smartphone className="w-8 h-8 md:w-12 md:h-12 text-slate-500 mb-1 md:mb-2"/>
          <span className="text-[10px] md:text-xs text-slate-400 font-bold text-center">{curr.from}</span>
        </div>
        <div className="w-1/2 h-full flex flex-col items-center justify-center border-x border-slate-800 border-dashed relative z-10 shrink-0">
           <div className={`bg-blue-600 p-3 md:p-6 rounded-xl md:rounded-2xl shadow-xl flex flex-col items-center transition-all ${success ? 'opacity-0 scale-50' : 'animate-float'}`}>
              <span className="text-lg md:text-2xl mb-1">{curr.payload.split(' ')[1]}</span>
              <span className="font-bold text-[10px] md:text-xs uppercase text-blue-100">{curr.payload.split(' ')[0]}</span>
           </div>
        </div>
        <div className="w-1/4 flex flex-col gap-3 md:gap-6 items-end z-10 shrink-0">
          {[ {id:'pc', n:'PC', ip:'192.168.1.10'}, {id:'minh', n:'Phone', ip:'192.168.1.15'}, {id:'tv', n:'TV', ip:'192.168.1.20'} ].map(d => (
            <button key={d.id} onClick={() => handle(d.ip)} className={`w-full max-w-[120px] md:max-w-[180px] p-2 md:p-4 rounded-xl md:rounded-2xl border-2 transition-all text-left ${success && curr.target === d.ip ? 'bg-green-600 border-green-400 shadow-[0_0_20px_rgba(34,197,94,0.6)]' : 'bg-slate-800 border-slate-600 hover:border-blue-400'}`}>
              <div className="text-[10px] md:text-xs font-bold text-slate-300">{d.n}</div>
              <div className="font-mono text-[9px] md:text-sm text-blue-400">{d.ip}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function DnsInteraction({ onComplete }) {
  const [success, setSuccess] = useState(false);
  const target = 'facebook.com';
  const targetIp = '157.240.22.35';
  const records = [ { d: 'google.com', ip: '142.250.190.46' }, { d: 'facebook.com', ip: '157.240.22.35' }, { d: 'youtube.com', ip: '142.251.40.110' } ];
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 bg-white overflow-y-auto">
      <Server className="text-indigo-600 mb-2 md:mb-4 w-10 h-10 md:w-12 md:h-12 shrink-0" />
      <h3 className="text-xl md:text-3xl font-bold text-indigo-900 mb-2 text-center shrink-0">DNS Phonebook</h3>
      <p className="text-xs md:text-base text-gray-600 mb-4 md:mb-8 text-center shrink-0">Uncle Tu wants to visit <strong className="text-indigo-600">{target}</strong>. Find its numerical IP address!</p>
      <div className="flex flex-col md:flex-row gap-4 md:gap-10 w-full max-w-4xl shrink-0">
        <div className="flex-1 bg-indigo-50 border-2 border-indigo-200 rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-md">
           <h4 className="font-bold text-indigo-900 mb-3 border-b border-indigo-200 pb-2 flex items-center text-sm md:text-base"><BookOpen className="mr-2" size={16}/> DNS Records</h4>
           {records.map((r, i) => <div key={i} className="flex justify-between py-1.5 md:py-2 border-b border-white font-mono text-[11px] md:text-sm"><span className="text-gray-600 font-bold">{r.d}</span><span className="text-indigo-700">{r.ip}</span></div>)}
        </div>
        <div className="flex-1 flex flex-col gap-3 justify-center">
           {records.map((r, i) => <button key={i} onClick={() => r.ip === targetIp && (setSuccess(true), onComplete())} className={`py-3 md:py-4 px-4 md:px-6 rounded-xl md:rounded-2xl border-2 font-mono font-bold text-sm md:text-lg transition-all ${success && r.ip === targetIp ? 'bg-green-500 border-green-600 text-white shadow-lg scale-105' : 'bg-white border-indigo-300 text-indigo-800 hover:bg-indigo-600 hover:text-white'}`}>{r.ip}</button>)}
        </div>
      </div>
      {success && <div className="mt-4 md:mt-8 flex items-center text-green-600 font-bold animate-fade-in text-sm md:text-base shrink-0"><CheckCircle className="mr-2"/> Domain Resolved Successfully!</div>}
    </div>
  );
}