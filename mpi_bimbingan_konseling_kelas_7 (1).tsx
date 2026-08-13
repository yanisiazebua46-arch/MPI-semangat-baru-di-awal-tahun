import React, { useState, useEffect, useRef } from 'react';

// --- STYLES & ASSETS ---
// We will use Tailwind CSS via a script tag in the HTML wrapper (handled by the platform).
// The styling prioritizes a friendly, comfortable, and engaging atmosphere suitable for 7th graders.
const colors = {
  primary: 'bg-teal-500',
  primaryHover: 'hover:bg-teal-600',
  secondary: 'bg-orange-400',
  secondaryHover: 'hover:bg-orange-500',
  background: 'bg-sky-50',
  card: 'bg-white',
  text: 'text-slate-800',
  lightText: 'text-slate-600',
  success: 'bg-green-500',
  error: 'bg-red-500',
};

const commonButtonClass = `px-6 py-3 rounded-full text-white font-bold shadow-md transition duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-opacity-50`;

// --- ICONS (SVG Strings as Components for self-containment) ---
const IconHome = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const IconBook = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const IconGamepad = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
  </svg>
);

const IconProject = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
  </svg>
);

const IconBrain = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
);

const IconFullscreen = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
  </svg>
);
const IconFullscreenExit = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 11a2 2 0 100-4h2a2 2 0 100 4H9zm6 2a2 2 0 100 4h-2a2 2 0 100-4h2zm-4-4a2 2 0 100-4h2a2 2 0 100 4h-2zm-6 2a2 2 0 100 4h-2a2 2 0 100-4h2zm10 4a2 2 0 100-4h2a2 2 0 100 4h-2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 14h6m-6-4h6m8 4h6m-6-4h6" />
    </svg>
);

const IconCheck = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 inline-block mr-1" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const IconLock = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 inline-block mr-1" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
    </svg>
);

// --- DATA STRUCTURES ---
const contentData = {
  materi: [
    { title: "Mengenal Lingkungan Baru", content: "Memasuki SMP adalah awal yang baru! Wajar jika merasa sedikit cemas, tapi ingatlah bahwa semua teman sekelasmu juga merasakan hal yang sama. Mari kita buka diri untuk berteman dan menjelajahi lingkungan sekolah ini bersama-sama." },
    { title: "Membangun Pikiran Positif", content: "Pikiran yang positif akan membuat hati lebih tenang. Jika kamu merasa takut, cobalah ubah kalimat 'Aku tidak bisa' menjadi 'Aku akan mencoba sebaik mungkin'. Senyum juga bisa menular lho, cobalah tersenyum pada teman barumu!" },
    { title: "Pentingnya Komunikasi", content: "Jangan ragu untuk bertanya jika ada yang tidak dimengerti, baik kepada guru maupun teman. Berbicara dengan jujur dan sopan akan membantumu menciptakan suasana yang nyaman di kelas." }
  ],
  adventureLevels: [
    {
      id: 1,
      title: "Level 1: Menyapa Teman Baru",
      description: "Langkah pertama untuk merasa nyaman adalah saling mengenal.",
      challenges: [
        { id: '1-mudah', difficulty: 'Mudah', type: 'mcq', question: "Saat bertemu teman baru yang duduk di sebelahmu, apa yang sebaiknya kamu lakukan?", options: ["Diam saja membuang muka", "Tersenyum dan menyapa namanya", "Langsung meminjam barangnya", "Pura-pura tidur"], correctAnswer: 1, explanation: "Senyum dan sapaan adalah cara terbaik memulai pertemanan!" },
        { id: '1-sedang', difficulty: 'Sedang', type: 'scenario', question: "Teman sebangkumu terlihat murung di hari pertama. Respon terbaikmu:", options: ["'Kamu kenapa sedih? Jangan cengeng ah.'", "'Hai, aku [Namamu]. Boleh kenalan? Kalau ada yang mau diceritakan, aku siap dengar.'", "Mengabaikannya karena tidak kenal.", "Melaporkannya ke guru karena mengganggu."], correctAnswer: 1, explanation: "Menawarkan perkenalan dan telinga untuk mendengar menunjukkan empati." },
        { id: '1-sulit', difficulty: 'Sulit', type: 'sort', question: "Urutkan langkah berkenalan yang baik dan sopan:", items: ["Senyum", "Ucapkan Salam", "Sebutkan Nama", "Tanya Nama Teman"], correctAnswer: ["Senyum", "Ucapkan Salam", "Sebutkan Nama", "Tanya Nama Teman"] }
      ]
    },
    {
      id: 2,
      title: "Level 2: Menghadapi Kecemasan",
      description: "Wajar merasa gugup, mari kita belajar mengatasinya.",
      challenges: [
        { id: '2-mudah', difficulty: 'Mudah', type: 'mcq', question: "Jantungmu berdebar kencang saat diminta perkenalan diri di depan kelas. Apa cara termudah untuk sedikit tenang?", options: ["Berteriak", "Tarik napas dalam-dalam lalu hembuskan perlahan", "Lari keluar kelas", "Menangis"], correctAnswer: 1, explanation: "Pernapasan dalam membantu mengirim sinyal santai ke otak." },
        { id: '2-sedang', difficulty: 'Sedang', type: 'scenario', question: "Kamu tidak sengaja menjatuhkan buku di depan kelas dan merasa sangat malu. Apa pemikiran positif yang bisa kamu terapkan?", options: ["'Aduh, aku memang selalu ceroboh!'", "'Semua orang pasti tertawaiku, aku tidak mau sekolah lagi.'", "'Yah, namanya juga tidak sengaja. Tinggal dipungut saja, semua orang pernah melakukan kesalahan kecil.'", "'Ini salah sepatuku yang licin!'"], correctAnswer: 2, explanation: "Menerima kesalahan kecil sebagai hal yang wajar membantu mengurangi rasa malu." },
        { id: '2-sulit', difficulty: 'Sulit', type: 'sort', question: "Urutkan langkah 'STOP' untuk menghentikan pikiran negatif saat cemas:", items: ["S - Stop (Berhenti sejenak)", "T - Take a breath (Tarik napas)", "O - Observe (Amati pikiran/perasaan)", "P - Proceed (Lanjutkan aktivitas)"], correctAnswer: ["S - Stop (Berhenti sejenak)", "T - Take a breath (Tarik napas)", "O - Observe (Amati pikiran/perasaan)", "P - Proceed (Lanjutkan aktivitas)"] }
      ]
    },
    {
      id: 3,
      title: "Level 3: Menciptakan Kelas Nyaman",
      description: "Kenyamanan adalah tanggung jawab kita bersama.",
      challenges: [
        { id: '3-mudah', difficulty: 'Mudah', type: 'mcq', question: "Agar kelas terasa nyaman untuk belajar, maka kita harus menjaga...", options: ["Kebisingan", "Kebersihan dan Ketertiban", "Pertengkaran", "Kekacauan"], correctAnswer: 1, explanation: "Lingkungan yang bersih dan tertib mendukung konsentrasi belajar." },
        { id: '3-sedang', difficulty: 'Sedang', type: 'scenario', question: "Ada teman yang mengejek teman lainnya di kelas. Tindakan apa yang mendukung suasana nyaman?", options: ["Ikut mengejek agar terlihat keren", "Diam saja karena bukan urusanku", "Menegur dengan baik atau memberitahu guru jika diperlukan", "Merekam dengan HP"], correctAnswer: 2, explanation: "Mencegah perundungan (bullying) sangat penting untuk kenyamanan bersama." },
        { id: '3-sulit', difficulty: 'Sulit', type: 'sort', question: "Urutkan kesepakatan kelas yang paling penting untuk kenyamanan (berdasarkan urutan prioritas umum):", items: ["Saling Menghargai", "Menjaga Kebersihan", "Aktif dalam Belajar", "Tertib saat Guru Menjelaskan"], correctAnswer: ["Saling Menghargai", "Menjaga Kebersihan", "Tertib saat Guru Menjelaskan", "Aktif dalam Belajar"] } // Simplification for game mechanics
      ]
    }
  ],
  asesmen: {
    title: "Proyek: 'Pohon Harapan Kelasku'",
    description: "Buatlah sebuah 'Pohon Harapan' bersama teman kelompokmu (3-4 orang).",
    steps: [
      "1. Siapkan kertas karton besar, spidol warna-warni, dan kertas post-it (atau kertas kecil yang dipotong-potong).",
      "2. Gambarlah batang dan ranting pohon yang besar di atas kertas karton.",
      "3. Setiap anggota kelompok menuliskan 1 hal yang membuat mereka merasa NYAMAN di kelas pada selembar post-it (misal: 'Teman yang ramah', 'Kelas yang bersih', 'Guru yang sabar').",
      "4. Tuliskan juga 1 HARAPAN untuk kelas ini ke depannya (misal: 'Semoga kita selalu kompak', 'Semoga tidak ada yang bertengkar').",
      "5. Tempelkan post-it tersebut sebagai 'daun-daun' pada pohon yang sudah digambar.",
      "6. Presentasikan hasil 'Pohon Harapan' kelompokmu di depan kelas!"
    ],
    rubrik: "Penilaian difokuskan pada: Kerjasama kelompok, kreativitas penyajian, dan kedalaman makna harapan yang dituliskan."
  },
  tantanganHots: {
    title: "Tantangan Analisis Cerita",
    story: "Budi baru saja pindah ke SMP Harapan Bangsa. Di hari pertama, ia merasa sangat asing. Ia melihat kelompok-kelompok anak yang sudah saling kenal sedang tertawa di sudut kelas, sementara ia duduk sendirian di bangku belakang. Budi merasa cemas, tangannya berkeringat, dan ia berpikir, 'Pasti mereka tidak mau berteman denganku karena aku anak baru. Lebih baik aku diam saja agar tidak salah bicara.' Seharian itu, Budi tidak berbicara dengan siapapun dan pulang dengan perasaan sedih.",
    questions: [
      "1. Berdasarkan cerita di atas, identifikasilah apa saja faktor yang membuat Budi merasa tidak nyaman di kelas barunya?",
      "2. Analisislah pikiran negatif yang dimiliki Budi. Mengapa pikiran tersebut justru merugikannya?",
      "3. Sebagai teman sekelas yang baik, jika kamu melihat Budi dalam situasi tersebut, langkah konkret apa yang akan kamu lakukan untuk membantunya merasa nyaman? Berikan alasanmu!"
    ]
  }
};

// --- MAIN COMPONENT ---
const App = () => {
  // State Management
  const [currentScreen, setCurrentScreen] = useState('intro'); // intro, menu, tujuan, materi, petualang, asesmen, hots
  const [userData, setUserData] = useState({ name: '', school: '' });
  const [progress, setProgress] = useState({
    level1: { mudah: false, sedang: false, sulit: false },
    level2: { mudah: false, sedang: false, sulit: false },
    level3: { mudah: false, sedang: false, sulit: false },
  });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const appRef = useRef(null);

  // Audio refs (using simple web audio API synth for self-containment instead of external files)
  const playSound = (type) => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } else if (type === 'success') {
         osc.type = 'triangle';
         osc.frequency.setValueAtTime(400, ctx.currentTime);
         osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.2);
         gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
         gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
         osc.start();
         osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'error') {
         osc.type = 'sawtooth';
         osc.frequency.setValueAtTime(300, ctx.currentTime);
         osc.frequency.linearRampToValueAtTime(200, ctx.currentTime + 0.2);
         gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
         gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2);
         osc.start();
         osc.stop(ctx.currentTime + 0.2);
      }
    } catch (e) { console.log("Audio not supported or blocked"); }
  };

  // Fullscreen Logic
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      if (appRef.current.requestFullscreen) {
        appRef.current.requestFullscreen();
      } else if (appRef.current.webkitRequestFullscreen) { /* Safari */
        appRef.current.webkitRequestFullscreen();
      } else if (appRef.current.msRequestFullscreen) { /* IE11 */
        appRef.current.msRequestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) { /* Safari */
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) { /* IE11 */
        document.msExitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleNavigate = (screen) => {
    playSound('click');
    setCurrentScreen(screen);
  };

  const updateProgress = (levelId, difficulty) => {
    setProgress(prev => ({
      ...prev,
      [`level${levelId}`]: {
        ...prev[`level${levelId}`],
        [difficulty]: true
      }
    }));
  };

  const calculateTotalProgress = () => {
      let completed = 0;
      let total = 9; // 3 levels * 3 difficulties
      Object.values(progress).forEach(level => {
          Object.values(level).forEach(task => {
              if (task) completed++;
          });
      });
      return Math.round((completed / total) * 100);
  };

  // --- SUB-COMPONENTS ---

  const ScreenIntro = () => {
    const [nameInput, setNameInput] = useState(userData.name);
    const [schoolInput, setSchoolInput] = useState(userData.school);
    const [errorMsg, setErrorMsg] = useState('');

    const handleStart = () => {
      if (!nameInput.trim() || !schoolInput.trim()) {
        setErrorMsg('Silakan isi nama dan asal sekolahmu dulu ya!');
        playSound('error');
        return;
      }
      setUserData({ name: nameInput, school: schoolInput });
      playSound('success');
      handleNavigate('menu');
    };

    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center animate-fade-in relative z-10">
        <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl max-w-3xl border-4 border-teal-200">
           {/* Mascots or illustrations could go here - using emoji as placeholders for single file */}
          <div className="text-6xl mb-6 flex justify-center space-x-4">
             <span role="img" aria-label="student">👩‍🎓</span>
             <span role="img" aria-label="student">👨‍🎓</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-teal-600 mb-4 tracking-wide">
            Halo Sobat Hebat!
          </h1>
          <p className="text-lg md:text-xl text-slate-700 mb-8 leading-relaxed font-medium">
            "Selamat datang di dunia SMP! Ibu Yanisia sangat bangga melihat semangat kalian. Di sini, wajar jika merasa sedikit cemas, tapi percayalah, kita akan belajar membuat suasana belajar menjadi sangat <strong className="text-orange-500">NYAMAN</strong> dan <strong className="text-orange-500">MENYENANGKAN</strong>. Yuk, mulai petualangan kita!"
          </p>
          
          <div className="space-y-4 mb-8">
            <div>
              <input 
                type="text" 
                placeholder="Namamu Panggilanmu..." 
                className="w-full max-w-sm px-6 py-4 rounded-full border-2 border-teal-300 focus:outline-none focus:border-teal-500 text-center text-lg font-semibold shadow-inner"
                value={nameInput}
                onChange={(e) => {setNameInput(e.target.value); setErrorMsg('');}}
              />
            </div>
            <div>
              <input 
                type="text" 
                placeholder="Asal Sekolah (SMP)..." 
                className="w-full max-w-sm px-6 py-4 rounded-full border-2 border-teal-300 focus:outline-none focus:border-teal-500 text-center text-lg font-semibold shadow-inner"
                value={schoolInput}
                onChange={(e) => {setSchoolInput(e.target.value); setErrorMsg('');}}
              />
            </div>
            {errorMsg && <p className="text-red-500 font-semibold animate-pulse">{errorMsg}</p>}
          </div>

          <button 
            onClick={handleStart}
            className={`${colors.secondary} ${colors.secondaryHover} ${commonButtonClass} text-xl px-10 py-4 w-full max-w-sm`}
          >
            Mulai Petualangan! 🚀
          </button>
        </div>
        
        {/* Decorative Background Elements */}
        <div className="absolute top-10 left-10 text-8xl opacity-20 transform -rotate-12 animate-float">✨</div>
        <div className="absolute bottom-10 right-10 text-8xl opacity-20 transform rotate-12 animate-float-delay">🌟</div>
      </div>
    );
  };

  const ScreenMenu = () => {
    const menuItems = [
      { id: 'tujuan', title: 'Tujuan & Panduan', icon: <IconBook />, color: 'bg-blue-400', hover: 'hover:bg-blue-500' },
      { id: 'materi', title: 'Materi Semangat Baru', icon: <IconHome />, color: 'bg-green-400', hover: 'hover:bg-green-500' },
      { id: 'petualang', title: 'Ayo Berpetualang!', icon: <IconGamepad />, color: 'bg-orange-400', hover: 'hover:bg-orange-500' },
      { id: 'asesmen', title: 'Proyek Sumatif', icon: <IconProject />, color: 'bg-purple-400', hover: 'hover:bg-purple-500' },
      { id: 'hots', title: 'Tantangan HOTS', icon: <IconBrain />, color: 'bg-pink-400', hover: 'hover:bg-pink-500' },
    ];

    const currentProgress = calculateTotalProgress();

    return (
      <div className="flex flex-col items-center justify-start h-full p-6 animate-fade-in overflow-y-auto">
        <header className="w-full bg-white rounded-2xl p-4 shadow-sm mb-8 flex justify-between items-center border-b-4 border-teal-400">
            <div>
                <h2 className="text-2xl font-bold text-teal-700">Hai, {userData.name}! 👋</h2>
                <p className="text-sm text-slate-500">{userData.school}</p>
            </div>
            <div className="text-right">
                <p className="text-sm font-bold text-slate-600 mb-1">Progres Petualangan</p>
                <div className="w-48 bg-gray-200 rounded-full h-4 shadow-inner">
                    <div className="bg-gradient-to-r from-orange-400 to-yellow-400 h-4 rounded-full transition-all duration-1000" style={{ width: `${currentProgress}%` }}></div>
                </div>
                <p className="text-xs text-orange-600 font-bold mt-1">{currentProgress}% Selesai</p>
            </div>
        </header>

        <h2 className="text-3xl font-extrabold text-slate-800 mb-8 text-center drop-shadow-sm">Menu Utama</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`${item.color} ${item.hover} rounded-3xl p-8 flex flex-col items-center justify-center text-white shadow-lg transition duration-300 transform hover:-translate-y-2 hover:shadow-xl focus:outline-none`}
            >
              <div className="bg-white/20 p-4 rounded-full mb-4">
                {React.cloneElement(item.icon, { className: 'h-12 w-12' })}
              </div>
              <h3 className="text-xl font-bold text-center">{item.title}</h3>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const ScreenTujuan = () => (
    <div className="flex flex-col h-full p-6 animate-fade-in max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-blue-400 flex-grow overflow-y-auto">
        <h2 className="text-3xl font-bold text-blue-600 mb-6 flex items-center border-b-2 border-gray-100 pb-4">
          <IconBook /> <span className="ml-3">Tujuan & Panduan</span>
        </h2>
        
        <div className="mb-8 bg-blue-50 p-6 rounded-2xl border border-blue-100">
          <h3 className="text-xl font-bold text-blue-800 mb-3">🎯 Tujuan Pembelajaran</h3>
          <p className="text-lg text-slate-700 leading-relaxed font-medium">
            Melalui multimedia interaktif ini, diharapkan:
            <br/><br/>
            <strong className="text-xl text-teal-600 bg-teal-100 px-2 py-1 rounded">"Peserta didik mampu merasakan suasana nyaman di lingkungan sekolah yang baru."</strong>
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-4">📖 Panduan Penggunaan MPI</h3>
          <ul className="space-y-4 text-slate-600">
            <li className="flex items-start">
              <span className="bg-blue-100 text-blue-600 rounded-full h-8 w-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">1</span>
              <p>Mulai dengan membaca <strong>Rangkuman Materi</strong> untuk mendapatkan bekal semangat baru.</p>
            </li>
            <li className="flex items-start">
              <span className="bg-blue-100 text-blue-600 rounded-full h-8 w-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">2</span>
              <p>Masuk ke menu <strong>Ayo Berpetualang!</strong> Selesaikan 3 Level berurutan. Setiap level memiliki tantangan Mudah, Sedang, dan Sulit yang harus kamu taklukkan.</p>
            </li>
            <li className="flex items-start">
              <span className="bg-blue-100 text-blue-600 rounded-full h-8 w-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">3</span>
              <p>Kerjakan <strong>Proyek Sumatif</strong> bersama teman-temanmu di kelas secara nyata.</p>
            </li>
            <li className="flex items-start">
              <span className="bg-blue-100 text-blue-600 rounded-full h-8 w-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">4</span>
              <p>Uji kemampuan analisis dan empatimu di <strong>Tantangan HOTS</strong>.</p>
            </li>
            <li className="flex items-start">
              <span className="bg-blue-100 text-blue-600 rounded-full h-8 w-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">5</span>
              <p>Gunakan tombol <IconFullscreen /> di sudut kanan atas untuk pengalaman layar penuh yang lebih baik di Interactive Flat Panel.</p>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-6 text-center">
        <button onClick={() => handleNavigate('menu')} className={`${colors.primary} ${colors.primaryHover} ${commonButtonClass} px-10`}>Kembali ke Menu</button>
      </div>
    </div>
  );

  const ScreenMateri = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
      if (currentSlide < contentData.materi.length - 1) {
          playSound('click');
          setCurrentSlide(prev => prev + 1);
      }
    };
    const prevSlide = () => {
      if (currentSlide > 0) {
          playSound('click');
          setCurrentSlide(prev => prev - 1);
      }
    };

    return (
      <div className="flex flex-col h-full p-6 animate-fade-in max-w-4xl mx-auto w-full">
        <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-green-400 flex-grow flex flex-col relative overflow-hidden">
          
          <div className="absolute top-0 left-0 w-full h-2 bg-gray-100">
             <div className="h-full bg-green-400 transition-all duration-500" style={{ width: `${((currentSlide + 1) / contentData.materi.length) * 100}%` }}></div>
          </div>

          <h2 className="text-3xl font-bold text-green-600 mb-8 flex items-center justify-center pt-4">
            Materi: Semangat Baru! ✨
          </h2>
          
          <div className="flex-grow flex flex-col justify-center items-center text-center px-4 md:px-12 animate-slide-up" key={currentSlide}>
             <div className="w-24 h-24 mb-6 bg-green-100 rounded-full flex items-center justify-center text-5xl">
                {currentSlide === 0 ? '🏫' : currentSlide === 1 ? '😊' : '💬'}
             </div>
             <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">{contentData.materi[currentSlide].title}</h3>
             <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
               {contentData.materi[currentSlide].content}
             </p>
          </div>

          <div className="flex justify-between items-center mt-8 pt-4 border-t border-gray-100">
            <button 
              onClick={prevSlide} 
              disabled={currentSlide === 0}
              className={`px-6 py-2 rounded-full font-bold transition-all ${currentSlide === 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-gray-100 text-slate-700 hover:bg-gray-200'}`}
            >
              &larr; Sebelumnya
            </button>
            <span className="text-slate-400 font-semibold">{currentSlide + 1} / {contentData.materi.length}</span>
            <button 
              onClick={nextSlide} 
              disabled={currentSlide === contentData.materi.length - 1}
              className={`px-6 py-2 rounded-full font-bold transition-all ${currentSlide === contentData.materi.length - 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-green-500 text-white hover:bg-green-600 shadow-md'}`}
            >
              Selanjutnya &rarr;
            </button>
          </div>
        </div>
        <div className="mt-6 text-center">
          <button onClick={() => handleNavigate('menu')} className={`${colors.primary} ${colors.primaryHover} ${commonButtonClass} px-10`}>Kembali ke Menu</button>
        </div>
      </div>
    );
  };

  const ScreenPetualang = () => {
    const [selectedLevel, setSelectedLevel] = useState(null);
    const [activeChallenge, setActiveChallenge] = useState(null);
    const [feedback, setFeedback] = useState({ show: false, isCorrect: false, text: '' });
    
    // Sort logic state
    const [sortItems, setSortItems] = useState([]);

    const handleLevelSelect = (levelIndex) => {
        // Simple linear progression check
        if (levelIndex > 0) {
            const prevLevelId = contentData.adventureLevels[levelIndex - 1].id;
            const prevLevelProgress = progress[`level${prevLevelId}`];
            if (!prevLevelProgress.mudah || !prevLevelProgress.sedang || !prevLevelProgress.sulit) {
                // Show message instead of native alert
                setFeedback({
                    show: true, 
                    isCorrect: false, 
                    text: `Ups! Selesaikan Level ${prevLevelId} beserta semua tantangannya dulu ya!`
                });
                setTimeout(() => setFeedback({show: false, isCorrect: false, text: ''}), 3000);
                playSound('error');
                return;
            }
        }
        playSound('click');
        setSelectedLevel(contentData.adventureLevels[levelIndex]);
    };

    const handleChallengeSelect = (challenge) => {
        playSound('click');
        setActiveChallenge(challenge);
        setFeedback({ show: false, isCorrect: false, text: '' });
        if (challenge.type === 'sort') {
            // Shuffle items for initial render
            setSortItems([...challenge.items].sort(() => Math.random() - 0.5));
        }
    };

    const handleAnswerMCQ = (selectedIndex) => {
        if (selectedIndex === activeChallenge.correctAnswer) {
            playSound('success');
            setFeedback({ show: true, isCorrect: true, text: `Benar Hebat! 🎉 ${activeChallenge.explanation}` });
            updateProgress(selectedLevel.id, activeChallenge.difficulty.toLowerCase());
        } else {
            playSound('error');
            setFeedback({ show: true, isCorrect: false, text: "Ah sayang sekali, coba pikirkan lagi ya. Semangat!" });
        }
    };

    // Simple sorting mechanics (Click to move up/down)
    const moveSortItem = (index, direction) => {
        if (direction === 'up' && index > 0) {
            const newItems = [...sortItems];
            [newItems[index - 1], newItems[index]] = [newItems[index], newItems[index - 1]];
            setSortItems(newItems);
            playSound('click');
        } else if (direction === 'down' && index < sortItems.length - 1) {
            const newItems = [...sortItems];
            [newItems[index + 1], newItems[index]] = [newItems[index], newItems[index + 1]];
            setSortItems(newItems);
            playSound('click');
        }
    };

    const checkSortAnswer = () => {
        const isCorrect = JSON.stringify(sortItems) === JSON.stringify(activeChallenge.correctAnswer);
        if (isCorrect) {
            playSound('success');
            setFeedback({ show: true, isCorrect: true, text: "Luar Biasa! Urutanmu sangat tepat. 🌟" });
            updateProgress(selectedLevel.id, activeChallenge.difficulty.toLowerCase());
        } else {
            playSound('error');
             setFeedback({ show: true, isCorrect: false, text: "Urutannya belum pas nih. Coba perhatikan lagi langkah-langkahnya." });
        }
    };

    const isLevelUnlocked = (levelIndex) => {
        if (levelIndex === 0) return true;
        const prevLevelId = contentData.adventureLevels[levelIndex - 1].id;
        const p = progress[`level${prevLevelId}`];
        return p.mudah && p.sedang && p.sulit;
    };

    // Render View: Main Adventure Map
    if (!selectedLevel) {
        return (
            <div className="flex flex-col h-full p-6 animate-fade-in w-full max-w-5xl mx-auto">
                <h2 className="text-3xl font-extrabold text-orange-500 mb-2 text-center drop-shadow-sm">Peta Petualangan Nyaman</h2>
                <p className="text-center text-slate-600 mb-8 font-medium">Selesaikan tantangan di setiap area untuk menaklukkan rasa cemasmu!</p>
                
                <div className="flex-grow flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 relative">
                    {/* Connecting line (desktop) */}
                    <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-2 bg-orange-200 -z-10 transform -translate-y-1/2 rounded-full border-dashed border-4 border-orange-300"></div>

                    {contentData.adventureLevels.map((level, index) => {
                        const unlocked = isLevelUnlocked(index);
                        const lvlProgress = progress[`level${level.id}`];
                        const isCompleted = lvlProgress.mudah && lvlProgress.sedang && lvlProgress.sulit;
                        const completedCount = [lvlProgress.mudah, lvlProgress.sedang, lvlProgress.sulit].filter(Boolean).length;

                        return (
                            <button 
                                key={level.id}
                                onClick={() => handleLevelSelect(index)}
                                className={`relative group flex flex-col items-center transition-all duration-300 ${unlocked ? 'cursor-pointer hover:-translate-y-4' : 'cursor-not-allowed opacity-75'}`}
                            >
                                <div className={`w-32 h-32 rounded-full flex items-center justify-center text-white shadow-2xl border-8 ${unlocked ? (isCompleted ? 'bg-green-500 border-green-200' : 'bg-orange-400 border-orange-200 animate-pulse-slow') : 'bg-gray-400 border-gray-300'}`}>
                                    <span className="text-4xl">
                                        {isCompleted ? '🏆' : (!unlocked ? '🔒' : (index === 0 ? '🙋‍♂️' : index === 1 ? '🧘' : '🏫'))}
                                    </span>
                                </div>
                                
                                <div className="mt-4 bg-white p-3 rounded-xl shadow-md border text-center min-w-[160px]">
                                    <h3 className="font-bold text-slate-800 text-sm">{level.title}</h3>
                                    {unlocked && (
                                        <div className="mt-2 flex justify-center space-x-1">
                                            <div className={`h-2 w-8 rounded-full ${lvlProgress.mudah ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                                            <div className={`h-2 w-8 rounded-full ${lvlProgress.sedang ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                                            <div className={`h-2 w-8 rounded-full ${lvlProgress.sulit ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                                        </div>
                                    )}
                                </div>
                            </button>
                        );
                    })}
                </div>
                 {/* Feedback Message Overlay for locked levels */}
                {feedback.show && !feedback.isCorrect && (
                     <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-full font-bold shadow-2xl animate-bounce z-50">
                        {feedback.text}
                    </div>
                )}
                <div className="mt-8 text-center">
                    <button onClick={() => handleNavigate('menu')} className={`${colors.primary} ${colors.primaryHover} ${commonButtonClass} px-10`}>Kembali ke Menu</button>
                </div>
            </div>
        );
    }

    // Render View: Inside a Level (Selecting Difficulty)
    if (selectedLevel && !activeChallenge) {
        return (
             <div className="flex flex-col h-full p-6 animate-fade-in w-full max-w-4xl mx-auto">
                <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-orange-400 flex-grow">
                     <button onClick={() => { setSelectedLevel(null); playSound('click'); }} className="text-orange-500 font-bold mb-4 hover:underline">&larr; Kembali ke Peta</button>
                     <h2 className="text-3xl font-bold text-slate-800 mb-2">{selectedLevel.title}</h2>
                     <p className="text-slate-600 mb-8">{selectedLevel.description}</p>

                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {selectedLevel.challenges.map((challenge) => {
                             const isDone = progress[`level${selectedLevel.id}`][challenge.difficulty.toLowerCase()];
                             return (
                                <button
                                    key={challenge.id}
                                    onClick={() => handleChallengeSelect(challenge)}
                                    className={`relative p-6 rounded-2xl border-4 transition-all duration-300 transform hover:scale-105 flex flex-col items-center justify-center min-h-[150px]
                                        ${isDone ? 'bg-green-50 border-green-400' : 'bg-white border-orange-200 hover:border-orange-400 shadow-md'}
                                    `}
                                >
                                    {isDone && <div className="absolute top-2 right-2 text-green-500 text-2xl">✅</div>}
                                    <div className="text-4xl mb-3">
                                        {challenge.difficulty === 'Mudah' ? '⭐' : challenge.difficulty === 'Sedang' ? '⭐⭐' : '⭐⭐⭐'}
                                    </div>
                                    <h3 className="font-bold text-xl text-slate-700">{challenge.difficulty}</h3>
                                </button>
                             );
                        })}
                     </div>
                </div>
             </div>
        );
    }

    // Render View: Active Challenge Playing
    return (
        <div className="flex flex-col h-full p-6 animate-fade-in w-full max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border-t-8 border-yellow-400 flex-grow flex flex-col relative">
                <div className="flex justify-between items-center mb-6">
                    <button onClick={() => { setActiveChallenge(null); setFeedback({show:false}); playSound('click'); }} className="text-yellow-600 font-bold hover:underline bg-yellow-50 px-4 py-2 rounded-lg">&larr; Peta Tantangan</button>
                    <span className="bg-yellow-200 text-yellow-800 px-4 py-1 rounded-full font-bold text-sm tracking-wide">
                        {selectedLevel.title.split(':')[0]} - {activeChallenge.difficulty}
                    </span>
                </div>

                <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-slate-800 mb-6 leading-snug">{activeChallenge.question}</h3>

                    {/* MCQ or Scenario Type */}
                    {(activeChallenge.type === 'mcq' || activeChallenge.type === 'scenario') && (
                        <div className="space-y-4">
                            {activeChallenge.options.map((option, index) => {
                                // Determine styling based on feedback state to show correct/wrong
                                let btnClass = "w-full text-left p-4 md:p-6 rounded-xl border-2 border-slate-200 hover:border-yellow-400 hover:bg-yellow-50 transition-all font-medium text-lg text-slate-700 shadow-sm";
                                if (feedback.show) {
                                    if (index === activeChallenge.correctAnswer) {
                                        btnClass = "w-full text-left p-4 md:p-6 rounded-xl border-2 border-green-500 bg-green-100 font-bold text-green-900 shadow-sm";
                                    } else if (!feedback.isCorrect) { // Just highlight normal if they got it wrong, let them guess again or show correct
                                         btnClass += " opacity-50"; // Dim incorrect options slightly
                                    }
                                }

                                return (
                                    <button 
                                        key={index}
                                        onClick={() => !feedback.isCorrect && handleAnswerMCQ(index)} // Disable click if already correct
                                        disabled={feedback.isCorrect}
                                        className={btnClass}
                                    >
                                        <div className="flex items-start">
                                            <span className="font-bold mr-4 text-slate-400">{String.fromCharCode(65 + index)}.</span>
                                            <span>{option}</span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* Sorting Type */}
                    {activeChallenge.type === 'sort' && (
                        <div className="space-y-3 mt-4">
                            <p className="text-sm text-slate-500 mb-4 bg-gray-50 p-2 rounded inline-block">💡 Gunakan panah atas/bawah untuk menyusun urutan yang benar.</p>
                            {sortItems.map((item, index) => (
                                <div key={index} className={`flex items-center p-3 md:p-4 rounded-xl border-2 ${feedback.isCorrect ? 'border-green-400 bg-green-50' : 'border-slate-200 bg-white'} shadow-sm`}>
                                    <div className="flex flex-col mr-4">
                                        <button 
                                            onClick={() => !feedback.isCorrect && moveSortItem(index, 'up')}
                                            disabled={index === 0 || feedback.isCorrect}
                                            className="text-slate-400 hover:text-orange-500 disabled:opacity-20"
                                        >
                                            ▲
                                        </button>
                                        <button 
                                            onClick={() => !feedback.isCorrect && moveSortItem(index, 'down')}
                                            disabled={index === sortItems.length - 1 || feedback.isCorrect}
                                            className="text-slate-400 hover:text-orange-500 disabled:opacity-20"
                                        >
                                            ▼
                                        </button>
                                    </div>
                                    <div className="flex-grow font-medium text-lg text-slate-700">
                                        <span className="font-bold mr-3 text-orange-500">{index + 1}.</span> {item}
                                    </div>
                                </div>
                            ))}
                            {!feedback.isCorrect && (
                                <button 
                                    onClick={checkSortAnswer}
                                    className="mt-6 w-full py-4 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl shadow-md transition-colors"
                                >
                                    Cek Jawaban
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* Feedback Panel */}
                {feedback.show && (
                    <div className={`mt-6 p-6 rounded-2xl animate-slide-up ${feedback.isCorrect ? 'bg-green-100 border-l-8 border-green-500' : 'bg-red-100 border-l-8 border-red-500'}`}>
                        <div className="flex items-start">
                            <div className="text-3xl mr-4">{feedback.isCorrect ? '🎉' : '🤔'}</div>
                            <div>
                                <h4 className={`font-bold text-xl mb-1 ${feedback.isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                                    {feedback.isCorrect ? 'Luar Biasa!' : 'Yuk, coba lagi!'}
                                </h4>
                                <p className={`font-medium ${feedback.isCorrect ? 'text-green-700' : 'text-red-700'}`}>{feedback.text}</p>
                            </div>
                        </div>
                        {feedback.isCorrect && (
                            <button 
                                onClick={() => {setActiveChallenge(null); playSound('click');}} 
                                className="mt-4 px-6 py-2 bg-white rounded-full font-bold text-slate-700 shadow hover:bg-gray-50 float-right"
                            >
                                Lanjut &rarr;
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
  };

  const ScreenAsesmen = () => (
    <div className="flex flex-col h-full p-6 animate-fade-in max-w-5xl mx-auto w-full">
      <div className="bg-white rounded-3xl shadow-xl border-t-8 border-purple-400 flex-grow overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Info */}
        <div className="w-full md:w-2/5 bg-purple-50 p-8 border-r border-purple-100 flex flex-col justify-center">
             <div className="text-6xl mb-6 text-center animate-bounce-slow">🌳</div>
             <h2 className="text-3xl font-extrabold text-purple-700 mb-4 text-center">{contentData.asesmen.title}</h2>
             <p className="text-lg text-slate-700 text-center font-medium mb-6 bg-white p-4 rounded-xl shadow-inner">
                {contentData.asesmen.description}
             </p>
             <div className="mt-auto">
                 <h4 className="font-bold text-purple-800 mb-2">📌 Rubrik Penilaian:</h4>
                 <p className="text-sm text-slate-600 bg-purple-100 p-3 rounded-lg">{contentData.asesmen.rubrik}</p>
             </div>
        </div>

        {/* Right Side: Steps */}
        <div className="w-full md:w-3/5 p-8 overflow-y-auto bg-white">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-gray-100 pb-2">Langkah-langkah Proyek:</h3>
            <div className="space-y-4">
                {contentData.asesmen.steps.map((step, idx) => (
                    <div key={idx} className="flex p-4 rounded-xl bg-gray-50 border border-gray-100 hover:shadow-md transition-shadow">
                        <p className="text-slate-700 font-medium leading-relaxed">{step}</p>
                    </div>
                ))}
            </div>
            <div className="mt-8 p-6 bg-yellow-50 rounded-2xl border-2 border-yellow-200 text-center">
                <p className="font-bold text-yellow-800">
                    "Kerjakan proyek ini secara berkelompok di kelas sesungguhnya ya! Jadikan kelasmu tempat paling nyaman."
                </p>
            </div>
        </div>

      </div>
      <div className="mt-6 text-center">
        <button onClick={() => handleNavigate('menu')} className={`${colors.primary} ${colors.primaryHover} ${commonButtonClass} px-10`}>Kembali ke Menu Utama</button>
      </div>
    </div>
  );

  const ScreenHOTS = () => (
     <div className="flex flex-col h-full p-6 animate-fade-in max-w-4xl mx-auto w-full">
        <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-pink-400 flex-grow overflow-y-auto">
            <h2 className="text-3xl font-extrabold text-pink-600 mb-6 flex items-center">
                <IconBrain /> <span className="ml-3">{contentData.tantanganHots.title}</span>
            </h2>
            
            <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-slate-400 mb-8 shadow-inner">
                <h3 className="font-bold text-slate-500 uppercase tracking-wider text-sm mb-2">Studi Kasus: Cerita Budi</h3>
                <p className="text-lg text-slate-800 leading-relaxed italic">
                    "{contentData.tantanganHots.story}"
                </p>
            </div>

            <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-800 border-b-2 border-pink-100 pb-2">Jawablah pertanyaan analisis berikut di buku tugasmu:</h3>
                {contentData.tantanganHots.questions.map((q, idx) => (
                    <div key={idx} className="p-5 rounded-xl bg-pink-50 border border-pink-100">
                        <p className="font-bold text-pink-900">{q}</p>
                        {/* Interactive Flat Panel often implies group discussion or separate notebook writing for long form, 
                            so we just present the question clearly rather than a tiny input box. */}
                        <div className="mt-3 w-full h-12 bg-white rounded border border-dashed border-pink-300 opacity-50 flex items-center px-4">
                            <span className="text-sm text-pink-300 italic">Diskusikan atau tuliskan jawaban uraianmu...</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        <div className="mt-6 text-center">
            <button onClick={() => handleNavigate('menu')} className={`${colors.primary} ${colors.primaryHover} ${commonButtonClass} px-10`}>Kembali ke Menu</button>
        </div>
     </div>
  );

  // --- RENDER MAIN LAYOUT ---
  return (
    <div 
        ref={appRef}
        className={`w-full h-screen ${colors.background} font-sans flex flex-col relative overflow-hidden bg-cover bg-center`}
        style={{ 
            // Subtle abstract pattern background
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
    >
      {/* Top Navigation Bar - Only show if not on intro screen */}
      {currentScreen !== 'intro' && (
        <nav className="w-full bg-white/80 backdrop-blur-md shadow-sm p-4 flex justify-between items-center z-50">
          <div className="flex items-center space-x-3">
             <div className="bg-teal-500 text-white p-2 rounded-lg font-bold shadow">BK 7</div>
             <h1 className="text-xl font-bold text-teal-800 hidden md:block">Bimbingan & Konseling: Nyaman di Sekolah Baru</h1>
          </div>
          <div className="flex space-x-2">
             <button 
                onClick={() => handleNavigate('menu')} 
                className="p-2 rounded-full hover:bg-gray-100 text-slate-600 transition"
                title="Menu Utama"
             >
                <IconHome />
             </button>
             <button 
                onClick={toggleFullscreen} 
                className="p-2 rounded-full hover:bg-gray-100 text-slate-600 transition"
                title="Toggle Fullscreen"
             >
                {isFullscreen ? <IconFullscreenExit /> : <IconFullscreen />}
             </button>
          </div>
        </nav>
      )}

      {/* Main Content Area */}
      <main className="flex-grow overflow-hidden relative">
        {currentScreen === 'intro' && <ScreenIntro />}
        {currentScreen === 'menu' && <ScreenMenu />}
        {currentScreen === 'tujuan' && <ScreenTujuan />}
        {currentScreen === 'materi' && <ScreenMateri />}
        {currentScreen === 'petualang' && <ScreenPetualang />}
        {currentScreen === 'asesmen' && <ScreenAsesmen />}
        {currentScreen === 'hots' && <ScreenHOTS />}
      </main>

      {/* Global CSS required for specific animations not easily done with standard tailwind classes */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        
        @keyframes slide-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-slide-up { animation: slide-up 0.4s ease-out forwards; }

        @keyframes float { 0%, 100% { transform: translateY(0) rotate(-12deg); } 50% { transform: translateY(-20px) rotate(-5deg); } }
        .animate-float { animation: float 6s ease-in-out infinite; }

        @keyframes float-delay { 0%, 100% { transform: translateY(0) rotate(12deg); } 50% { transform: translateY(-15px) rotate(20deg); } }
        .animate-float-delay { animation: float-delay 7s ease-in-out infinite 2s; }

        @keyframes pulse-slow { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }

        @keyframes bounce-slow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
        
        /* Custom Scrollbar for better look on large displays */
        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; border-radius: 8px; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 8px; }
        ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
      `}} />
    </div>
  );
};

export default App;