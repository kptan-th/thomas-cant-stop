// GLOBAL ERROR CAPTURE FOR REMOTE DEBUGGING
window.addEventListener('error', (event) => {
  const errDiv = document.createElement('div');
  errDiv.className = 'debug-error-banner';
  errDiv.innerHTML = `⚠️ <b>JS Error:</b> ${event.message} <br> <small>at ${event.filename}:${event.lineno}</small>`;
  document.body.appendChild(errDiv);
});

window.addEventListener('unhandledrejection', (event) => {
  const errDiv = document.createElement('div');
  errDiv.className = 'debug-error-banner';
  errDiv.innerHTML = `⚠️ <b>Promise Reject:</b> ${event.reason}`;
  document.body.appendChild(errDiv);
});

// CHARACTER DEFINITIONS & PERKS
const CHARACTERS = [
  {
    id: 'thomas',
    name: 'Thomas',
    color: '#3b82f6', // Blue
    cost: 0,
    perkTitle: 'Balanced Engine',
    perkDesc: 'Thomas is reliable and balanced. Perfect for learning Sodor\'s routes!',
    timeLimitMod: 0,
    coinMod: 1.0,
    perk: {}
  },
  {
    id: 'percy',
    name: 'Percy',
    color: '#10b981', // Green
    cost: 50,
    perkTitle: 'Slow & Steady',
    perkDesc: 'Percy gets an extra +5 seconds to decide on every single level.',
    timeLimitMod: 5,
    coinMod: 1.0,
    perk: { extraTime: true }
  },
  {
    id: 'james',
    name: 'James',
    color: '#ef4444', // Red
    cost: 100,
    perkTitle: 'Splendid Double',
    perkDesc: 'James loves to shine! Earns double coins (2.0x) on every success.',
    timeLimitMod: -2,
    coinMod: 2.0,
    perk: {}
  },
  {
    id: 'emily',
    name: 'Emily',
    color: '#064e3b', // Dark Green
    cost: 150,
    perkTitle: 'Wise Hint Light',
    perkDesc: 'Emily\'s smart lanterns reveal and disable one incorrect choice.',
    timeLimitMod: 0,
    coinMod: 1.0,
    perk: { hint: true }
  },
  {
    id: 'rebecca',
    name: 'Rebecca',
    color: '#f59e0b', // Yellow
    cost: 200,
    perkTitle: 'Lucky Shield',
    perkDesc: 'Rebecca is friendly and lucky. Survives 1 crash per run!',
    timeLimitMod: 0,
    coinMod: 1.0,
    perk: { shield: true }
  },
  {
    id: 'gordon',
    name: 'Gordon',
    color: '#1d4ed8', // Dark Blue
    cost: 300,
    perkTitle: 'Express Run',
    perkDesc: 'Gordon is fast! Shorter timers, but rewards you with 3.0x coins.',
    timeLimitMod: -5,
    coinMod: 3.0,
    perk: {}
  },
  {
    id: 'henry',
    name: 'Henry',
    color: '#059669', // Emerald
    cost: 400,
    perkTitle: 'Heavy Duty',
    perkDesc: 'Henry is strong. Completely immune to mechanical failure crashes.',
    timeLimitMod: 0,
    coinMod: 1.2,
    perk: { immuneMechanical: true }
  },
  {
    id: 'barry',
    name: 'Barry',
    color: '#881337', // Crimson
    cost: 1000, // Secret unlock fallback if they try to buy, but unlocked via lvl 1000
    perkTitle: 'Sodor Legend',
    perkDesc: 'Barry is legendary! 2x coins, +3 seconds, and immune to mechanical failures.',
    timeLimitMod: 3,
    coinMod: 2.0,
    perk: { immuneMechanical: true }
  },
  {
    id: 'edie',
    name: 'Super ED',
    color: '#7c3aed', // Purple
    cost: 1000, // Secret unlock fallback
    perkTitle: 'Futuristic Booster',
    perkDesc: 'Super ED has neon boosters! 4.0x coins and Emily\'s hint logic.',
    timeLimitMod: -1,
    coinMod: 4.0,
    perk: { hint: true }
  }
];

// DYNAMIC TRAIN SVG RENDERER
function renderTrainSVG(id, customColor = null, animate = false) {
  const char = CHARACTERS.find(c => c.id === id) || CHARACTERS[0];
  const color = customColor || (gameState.customColors ? (gameState.customColors[id] || char.color) : char.color);
  const wheelColor = '#1e293b';
  const rodColor = '#cbd5e1';
  
  // Custom details for different trains
  let faceDetails = '';
  let specialCabin = '';
  let dome = `<rect x="55" y="15" width="10" height="15" rx="3" fill="#e2e8f0"/>`;
  let numberBadge = '';

  if (id === 'thomas') {
    numberBadge = `<text x="43" y="58" font-family="Outfit" font-size="16" font-weight="900" fill="#facc15" text-anchor="middle">1</text>`;
  } else if (id === 'percy') {
    numberBadge = `<text x="43" y="58" font-family="Outfit" font-size="16" font-weight="900" fill="#facc15" text-anchor="middle">6</text>`;
  } else if (id === 'james') {
    numberBadge = `<text x="43" y="58" font-family="Outfit" font-size="16" font-weight="900" fill="#facc15" text-anchor="middle">5</text>`;
    dome = `<rect x="55" y="10" width="12" height="20" rx="4" fill="#000"/>`;
  } else if (id === 'gordon') {
    numberBadge = `<text x="43" y="58" font-family="Outfit" font-size="16" font-weight="900" fill="#facc15" text-anchor="middle">4</text>`;
  } else if (id === 'henry') {
    numberBadge = `<text x="43" y="58" font-family="Outfit" font-size="16" font-weight="900" fill="#facc15" text-anchor="middle">3</text>`;
  } else if (id === 'emily') {
    dome = `<rect x="55" y="15" width="10" height="15" rx="3" fill="#fbbf24"/>`; // Gold dome
  } else if (id === 'rebecca') {
    specialCabin = `<path d="M75,20 L100,50 L100,75 L75,75 Z" fill="${color}"/>`;
  } else if (id === 'edie') {
    faceDetails = `<circle cx="85" cy="50" r="3" fill="#a78bfa" filter="drop-shadow(0 0 4px #7c3aed)"/>`;
    dome = `<path d="M50,15 L65,30 L50,30 Z" fill="#a78bfa"/>`;
  }

  const animationStyle = animate ? `style="animation: rideWobble 0.25s infinite linear;"` : '';

  return `
    <svg viewBox="0 0 120 90" width="100%" height="100%" ${animationStyle} xmlns="http://www.w3.org/2000/svg">
      <!-- Smoke Stack -->
      <rect x="78" y="10" width="10" height="25" fill="#1e293b"/>
      <rect x="76" y="8" width="14" height="4" fill="#64748b" rx="1"/>
      
      <!-- Boiler Domes -->
      ${dome}
      
      <!-- Cabin (Back) -->
      <rect x="15" y="20" width="38" height="55" rx="4" fill="${color}"/>
      <!-- Cabin Window -->
      <rect x="22" y="28" width="18" height="18" rx="2" fill="#0f172a"/>
      <!-- Window Rim / Glass reflection -->
      <line x1="22" y1="28" x2="40" y2="46" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>

      <!-- Main Boiler Body -->
      <rect x="50" y="32" width="38" height="43" fill="${color}"/>
      <rect x="50" y="35" width="38" height="4" fill="rgba(255,255,255,0.15)"/>
      
      <!-- Front Face / Smoke box -->
      <path d="M88,32 Q98,32 98,53 Q98,75 88,75 Z" fill="#475569"/>
      <!-- Face details -->
      <circle cx="93" cy="52" r="10" fill="#cbd5e1"/>
      <!-- Eyes -->
      <circle cx="91" cy="50" r="2.5" fill="#000"/>
      <circle cx="96" cy="50" r="2.5" fill="#000"/>
      <circle cx="92" cy="49" r="0.75" fill="#fff"/>
      <circle cx="97" cy="49" r="0.75" fill="#fff"/>
      <!-- Smile -->
      <path d="M91,56 Q93.5,59 96,56" stroke="#475569" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      ${faceDetails}

      <!-- Bottom Chassis -->
      <rect x="8" y="70" width="104" height="8" rx="3" fill="#ef4444"/>
      
      <!-- Number plate or Logo -->
      ${numberBadge}
      ${specialCabin}

      <!-- Wheels & Rods -->
      <circle cx="26" cy="78" r="11" fill="${wheelColor}" stroke="#fff" stroke-width="1.5"/>
      <circle cx="26" cy="78" r="4" fill="#cbd5e1"/>
      
      <circle cx="56" cy="78" r="11" fill="${wheelColor}" stroke="#fff" stroke-width="1.5"/>
      <circle cx="56" cy="78" r="4" fill="#cbd5e1"/>
      
      <circle cx="86" cy="78" r="11" fill="${wheelColor}" stroke="#fff" stroke-width="1.5"/>
      <circle cx="86" cy="78" r="4" fill="#cbd5e1"/>

      <!-- Connecting Rod -->
      <line x1="26" y1="78" x2="86" y2="78" stroke="${rodColor}" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `;
}

// DYNAMIC CARRIAGE/TENDER RENDERER
function renderCarriageSVG(id, customColor = null) {
  const char = CHARACTERS.find(c => c.id === id) || CHARACTERS[0];
  const color = customColor || (gameState.customColors ? (gameState.customColors[id] || char.color) : char.color);
  const wheelColor = '#1e293b';
  const rodColor = '#cbd5e1';

  if (id === 'percy') {
    // Percy gets a Troublesome Truck full of Sodor coal
    return `
      <svg viewBox="0 0 100 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M15,40 Q30,20 50,30 Q70,25 85,40 Z" fill="#111318"/>
        <rect x="10" y="38" width="80" height="28" fill="#475569" rx="2"/>
        <line x1="10" y1="46" x2="90" y2="46" stroke="rgba(255,255,255,0.08)" stroke-width="2"/>
        <line x1="25" y1="38" x2="25" y2="66" stroke="rgba(0,0,0,0.2)" stroke-width="2"/>
        <line x1="50" y1="38" x2="50" y2="66" stroke="rgba(0,0,0,0.2)" stroke-width="2"/>
        <line x1="75" y1="38" x2="75" y2="66" stroke="rgba(0,0,0,0.2)" stroke-width="2"/>
        <rect x="5" y="66" width="90" height="6" rx="2" fill="#1e293b"/>
        <circle cx="28" cy="72" r="8" fill="${wheelColor}" stroke="#fff" stroke-width="1"/>
        <circle cx="72" cy="72" r="8" fill="${wheelColor}" stroke="#fff" stroke-width="1"/>
        <rect x="90" y="58" width="10" height="4" fill="#64748b"/>
      </svg>
    `;
  }
  
  if (id === 'thomas' || id === 'emily') {
    // Annie/Clarabel orange-brown coach or Emily's emerald green coach
    const coachColor = id === 'emily' ? '#064e3b' : '#b45309';
    return `
      <svg viewBox="0 0 100 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="22" width="84" height="44" rx="6" fill="${coachColor}"/>
        <path d="M5,22 Q50,15 95,22 Z" fill="#334155"/>
        <rect x="16" y="30" width="14" height="14" rx="2" fill="#1e293b"/>
        <rect x="36" y="30" width="14" height="14" rx="2" fill="#1e293b"/>
        <rect x="56" y="30" width="14" height="14" rx="2" fill="#1e293b"/>
        <rect x="76" y="30" width="14" height="14" rx="2" fill="#1e293b"/>
        <circle cx="23" cy="38" r="3" fill="#cbd5e1" opacity="0.4"/>
        <circle cx="63" cy="38" r="3" fill="#cbd5e1" opacity="0.4"/>
        <rect x="5" y="66" width="90" height="6" rx="2" fill="#1e293b"/>
        <circle cx="26" cy="72" r="8" fill="${wheelColor}" stroke="#fff" stroke-width="1"/>
        <circle cx="74" cy="72" r="8" fill="${wheelColor}" stroke="#fff" stroke-width="1"/>
        <rect x="90" y="58" width="10" height="4" fill="#64748b"/>
      </svg>
    `;
  }

  if (id === 'edie') {
    // Cyber ED hover cargo pod
    return `
      <svg viewBox="0 0 100 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="24" width="80" height="38" rx="12" fill="#1e1b4b" stroke="#7c3aed" stroke-width="2"/>
        <rect x="20" y="32" width="60" height="12" rx="4" fill="#7c3aed" opacity="0.2"/>
        <line x1="20" y1="38" x2="80" y2="38" stroke="#a78bfa" stroke-width="4" stroke-linecap="round" filter="drop-shadow(0 0 4px #7c3aed)"/>
        <rect x="22" y="64" width="16" height="6" rx="2" fill="#4c1d95"/>
        <rect x="62" y="64" width="16" height="6" rx="2" fill="#4c1d95"/>
        <path d="M22,70 L38,70 L34,76 L26,76 Z" fill="#a78bfa" opacity="0.7"/>
        <path d="M62,70 L78,70 L74,76 L66,76 Z" fill="#a78bfa" opacity="0.7"/>
        <rect x="90" y="42" width="10" height="4" fill="#a78bfa" filter="drop-shadow(0 0 2px #7c3aed)"/>
      </svg>
    `;
  }

  // General Tender for coal/water matching train color (Gordon, Henry, James, Rebecca, Barry)
  let numberPlate = '';
  if (id === 'james') numberPlate = `<text x="50" y="54" font-family="Outfit" font-size="14" font-weight="900" fill="#facc15" text-anchor="middle">5</text>`;
  if (id === 'gordon') numberPlate = `<text x="50" y="54" font-family="Outfit" font-size="14" font-weight="900" fill="#facc15" text-anchor="middle">4</text>`;
  if (id === 'henry') numberPlate = `<text x="50" y="54" font-family="Outfit" font-size="14" font-weight="900" fill="#facc15" text-anchor="middle">3</text>`;

  return `
    <svg viewBox="0 0 100 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path d="M15,34 Q35,16 60,25 Q80,20 85,34 Z" fill="#111318"/>
      <rect x="10" y="30" width="80" height="36" rx="4" fill="${color}"/>
      <rect x="10" y="34" width="80" height="3" fill="rgba(255, 255, 255, 0.15)"/>
      ${numberPlate}
      <rect x="5" y="66" width="90" height="6" rx="2" fill="#ef4444"/>
      <circle cx="24" cy="72" r="8" fill="${wheelColor}" stroke="#fff" stroke-width="1"/>
      <circle cx="50" cy="72" r="8" fill="${wheelColor}" stroke="#fff" stroke-width="1"/>
      <circle cx="76" cy="72" r="8" fill="${wheelColor}" stroke="#fff" stroke-width="1"/>
      <rect x="90" y="58" width="10" height="4" fill="#64748b"/>
    </svg>
  `;
}

// GET COMPOSITE TRAIN WITH CARRIAGE
function getTrainHTML(id, animate = false) {
  const char = CHARACTERS.find(c => c.id === id) || CHARACTERS[0];
  const color = gameState.customColors ? (gameState.customColors[id] || char.color) : char.color;
  
  const animationLoco = animate ? `style="animation: rideWobble 0.28s infinite linear;"` : '';
  const animationCarriage = animate ? `style="animation: rideWobble 0.32s infinite linear; animation-delay: 0.05s;"` : '';

  return `
    <div class="train-composite">
      <div class="carriage-wrapper" ${animationCarriage}>
        ${renderCarriageSVG(id, color)}
      </div>
      <div class="locomotive-wrapper" ${animationLoco}>
        ${renderTrainSVG(id, color, false)}
      </div>
    </div>
  `;
}

// SYNTHESIZED WEB AUDIO EFFECTS (No external files!)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSynthSound(type) {
  if (!gameState.settings.sound) return;
  
  // Resume context if suspended (browser security rules)
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const dest = audioCtx.destination;

  switch(type) {
    case 'whistle': {
      // Train whistle: dual oscillator (e.g. 880Hz + 885Hz) with a fast ramp up and slow decay
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      osc1.type = 'triangle';
      osc2.type = 'sine';

      osc1.frequency.setValueAtTime(880, audioCtx.currentTime);
      osc2.frequency.setValueAtTime(940, audioCtx.currentTime);

      gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime + 0.6);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.9);

      osc1.connect(gainNode);
      osc2.connect(gainNode);
      gainNode.connect(dest);

      osc1.start();
      osc2.start();
      osc1.stop(audioCtx.currentTime + 0.9);
      osc2.stop(audioCtx.currentTime + 0.9);
      break;
    }
    case 'bell': {
      // Railway bell: metallic high pitch ring
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
      
      gainNode.gain.setValueAtTime(0.25, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);

      osc.connect(gainNode);
      gainNode.connect(dest);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.8);
      break;
    }
    case 'coin': {
      // Retro arcade coin sound (B5 then E6)
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(987.77, audioCtx.currentTime); // B5
      osc.frequency.setValueAtTime(1318.51, audioCtx.currentTime + 0.08); // E6

      gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);

      osc.connect(gainNode);
      gainNode.connect(dest);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.35);
      break;
    }
    case 'crash': {
      // Noise buffer crash explosion sound
      const bufferSize = audioCtx.sampleRate * 0.6; // 0.6 seconds
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseNode = audioCtx.createBufferSource();
      noiseNode.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(10, audioCtx.currentTime + 0.55);

      const gainNode = audioCtx.createGain();
      gainNode.gain.setValueAtTime(0.4, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);

      noiseNode.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(dest);

      noiseNode.start();
      break;
    }
    case 'success': {
      // Victory fanfare
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, index) => {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + index * 0.1);
        
        gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime + index * 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + index * 0.1 + 0.25);

        osc.connect(gainNode);
        gainNode.connect(dest);
        osc.start(audioCtx.currentTime + index * 0.1);
        osc.stop(audioCtx.currentTime + index * 0.1 + 0.25);
      });
      break;
    }
  }
}

// PROCEDURAL SCENARIO GENERATOR (Ensures 500 completely unique questions & answers!)
function getProceduralScenario(level) {
  const lang = gameState.settings.lang || 'en';
  
  const characters = (lang === 'th') 
    ? ["โธมัส", "เพอร์ซี่", "เจมส์", "เอมิลี่", "รีเบคก้า", "กอร์ดอน", "เฮนรี่", "โทบี้", "แบร์รี่", "ซูเปอร์ เอ็ด"] 
    : ["Thomas", "Percy", "James", "Emily", "Rebecca", "Gordon", "Henry", "Toby", "Barry", "Super ED"];
    
  const locations = (lang === 'th') 
    ? ["สถานีแคนฟอร์ด", "อู่ทิดเมาธ์", "อู่เอลส์บริดจ์", "ทางข้ามเวลส์เวิร์ท", "สถานีวิคาร์สทาวน์", "เหมืองบลูเมาน์เทน", "โรงซ่อมโซดอร์", "ท่าเรือเกาะหมอก"] 
    : ["Knapford Station", "Tidmouth Sheds", "Elsbridge Depot", "Wellsworth Crossing", "Vicarstown Station", "Blue Mountain Quarry", "Sodor Steamworks", "Misty Island Harbour"];
  
  // Seed indices based on level to guarantee unique configurations
  const char1 = characters[(level * 2) % characters.length];
  const char2 = characters[(level * 3) % characters.length] === char1 ? characters[(level * 3 + 1) % characters.length] : characters[(level * 3) % characters.length];
  const loc = locations[(level * 5) % locations.length];
  
  const typeIdx = level % 5;
  
  if (typeIdx === 1) {
    // MATH CHALLENGE (Addition/Subtraction)
    const isAddition = (level % 2 === 1);
    const a = (level * 3) % 7 + 4; // 4 to 10
    const b = (level * 7) % 3 + 1; // 1 to 3
    
    if (isAddition) {
      const correctVal = a + b;
      return {
        type: 'mechanical',
        title: (lang === 'th') ? `โจทย์เลขคณิต: เลเวล ${level}` : `Math Run: Level ${level}`,
        desc: (lang === 'th') 
          ? `${char1} ลากตู้บรรทุกถ่านหินอยู่ ${a} ตู้ ${char2} วิ่งมาช่วยพ่วงเพิ่มให้อีก ${b} ตู้ที่${loc} รวมแล้วพวกเขาช่วยกันลากตู้ถ่านหินทั้งหมดกี่ตู้?`
          : `${char1} has ${a} trucks of coal. ${char2} couples up and adds ${b} more trucks at ${loc}. How many trucks are they pulling in total?`,
        correct: (lang === 'th') ? `ลากตู้บรรทุกรวม ${correctVal} ตู้` : `${correctVal} coal trucks in total`,
        options: [
          { text: (lang === 'th') ? `ลากตู้บรรทุกรวม ${correctVal} ตู้` : `${correctVal} coal trucks in total`, correct: true },
          { 
            text: (lang === 'th') ? `ลากตู้บรรทุกรวม ${correctVal + 2} ตู้` : `${correctVal + 2} coal trucks in total`, 
            correct: false, 
            failReason: (lang === 'th') 
              ? `คณิตศาสตร์ขบวนรถไฟ: ${a} + ${b} ได้เท่ากับ ${correctVal} ไม่ใช่ ${correctVal + 2} นะเด็กๆ!` 
              : `Math check: ${a} + ${b} is equal to ${correctVal}, not ${correctVal + 2}!` 
          },
          { 
            text: (lang === 'th') ? `ลากตู้บรรทุกรวม ${correctVal - 1} ตู้` : `${correctVal - 1} coal trucks in total`, 
            correct: false, 
            failReason: (lang === 'th') 
              ? `คณิตศาสตร์ขบวนรถไฟ: ${a} + ${b} ได้เท่ากับ ${correctVal} ไม่ใช่ ${correctVal - 1} นะเด็กๆ!` 
              : `Math check: ${a} + ${b} is equal to ${correctVal}, not ${correctVal - 1}!` 
          }
        ]
      };
    } else {
      const correctVal = a - b;
      return {
        type: 'mechanical',
        title: (lang === 'th') ? `โจทย์จดหมาย: เลเวล ${level}` : `Mail Math: Level ${level}`,
        desc: (lang === 'th') 
          ? `${char1} เริ่มเดินทางพร้อมถุงไปรษณีย์ ${a} ถุงที่${loc} เขาทำการส่งจดหมายไปแล้ว ${b} ถุง ตอนนี้ในรถจะเหลือถุงไปรษณีย์กี่ถุง?`
          : `${char1} starts with ${a} mail bags at ${loc}. He delivers ${b} bags to Sodor dairy. How many mail bags are left in his carriage?`,
        correct: (lang === 'th') ? `เหลือถุงไปรษณีย์ ${correctVal} ถุง` : `${correctVal} mail bags remaining`,
        options: [
          { text: (lang === 'th') ? `เหลือถุงไปรษณีย์ ${correctVal} ถุง` : `${correctVal} mail bags remaining`, correct: true },
          { 
            text: (lang === 'th') ? `เหลือถุงไปรษณีย์ ${correctVal + 1} ถุง` : `${correctVal + 1} mail bags remaining`, 
            correct: false, 
            failReason: (lang === 'th') 
              ? `คณิตศาสตร์ขบวนรถไฟ: ${a} หักออก ${b} จะเหลือ ${correctVal} ไม่ใช่ ${correctVal + 1} นะจ๊ะ!` 
              : `Math check: ${a} minus ${b} is equal to ${correctVal}, not ${correctVal + 1}!` 
          },
          { 
            text: (lang === 'th') ? `เหลือถุงไปรษณีย์ ${correctVal - 2} ถุง` : `${correctVal - 2} mail bags remaining`, 
            correct: false, 
            failReason: (lang === 'th') 
              ? `คณิตศาสตร์ขบวนรถไฟ: ${a} หักออก ${b} จะเหลือ ${correctVal} ไม่ใช่ ${correctVal - 2} นะจ๊ะ!` 
              : `Math check: ${a} minus ${b} is equal to ${correctVal}, not ${correctVal - 2}!` 
          }
        ]
      };
    }
  }
  
  if (typeIdx === 2) {
    // EMPATHY, HELPING & ANIMAL CARE
    const animalsEN = ["lost puppy", "baby deer", "stray sheep", "injured squirrel", "mother goose", "cute kitten", "lost calf", "baby bunny", "friendly turtle"];
    const animalsTH = ["ลูกหมาหลงทาง", "ลูกกวางตัวน้อย", "แกะพลัดฝูง", "กระรอกน้อยที่เจ็บตัว", "แม่ห่านป่า", "ลูกแมวสุดน่ารัก", "ลูกวัวหลงฝูง", "กระต่ายน้อย", "พี่เต่าแสนดี"];
    
    const idx = (level * 11) % animalsEN.length;
    const animal = (lang === 'th') ? animalsTH[idx] : animalsEN[idx];
    
    return {
      type: 'obstacle',
      title: (lang === 'th') ? `มิตรภาพแสนดี: เลเวล ${level}` : `Helpful Friend: Level ${level}`,
      desc: (lang === 'th') 
        ? `ขณะกำลังวิ่งผ่าน${loc} ${char1} สังเกตเห็น ${animal} กำลังตัวสั่นอยู่ข้างรางรถไฟท่ามกลางสายฝนที่ตกหนัก เขาควรทำอย่างไรดี?`
        : `While passing ${loc}, ${char1} spots a ${animal} shivering next to the tracks under the heavy rain. What should he do?`,
      correct: (lang === 'th') ? `หยุดรถและพาน้อง ${animal} เข้ามาหลบฝนในห้องคนขับ` : `Stop safely and bring the ${animal} into the cab`,
      options: [
        { text: (lang === 'th') ? `หยุดรถและพาน้อง ${animal} เข้ามาหลบฝนในห้องคนขับ` : `Stop safely and bring the ${animal} into the cab`, correct: true },
        { 
          text: (lang === 'th') ? `เปิดหวีดเสียงดังสนั่นไล่น้อง ${animal}` : `Blow loud whistle to scare the ${animal}`, 
          correct: false, 
          failReason: (lang === 'th') 
            ? `แย่จัง! เสียงหวีดรถไฟที่ดังเกินไปทำให้น้อง ${animal} ตกใจเตลิดเข้าไปในจุดเสี่ยงอันตราย!` 
            : `Oh no! The loud whistle terrified the ${animal} and it ran into danger!` 
        },
        { 
          text: (lang === 'th') ? `วิ่งผ่านไปด้วยความเร็วสูงและเมินน้อง ${animal}` : `Maintain full speed and ignore the ${animal}`, 
          correct: false, 
          failReason: (lang === 'th') 
            ? `ไม่ดีเลยครับ! หัวรถจักรแสนดีของโซดอร์ต้องช่วยเหลือเพื่อนสัตว์และสิ่งมีชีวิตเสมอเวลาลำบาก` 
            : `Not kind! Helpful engines always look out for creatures in Sodor!` 
        }
      ]
    };
  }
  
  if (typeIdx === 3) {
    // SAFETY & TRAFFIC RULES
    const safetyType = level % 3;
    if (safetyType === 0) {
      // Red Signal
      return {
        type: 'track',
        title: (lang === 'th') ? `กฎจราจร: เลเวล ${level}` : `Railway Rule: Level ${level}`,
        desc: (lang === 'th') 
          ? `${char1} สังเกตเห็นไฟสัญญาณจราจรสีแดงสว่างวาบขึ้นตรงทางแยกรางใกล้กับ${loc}`
          : `${char1} sees a bright red signal light glowing at the track junction near ${loc}.`,
        correct: (lang === 'th') ? `หยุดจอดและรอจนกว่าไฟสัญญาณจะเปลี่ยนเป็นสีเขียว` : 'Stop and wait for the green light',
        options: [
          { text: (lang === 'th') ? `หยุดจอดและรอจนกว่าไฟสัญญาณจะเปลี่ยนเป็นสีเขียว` : 'Stop and wait for the green light', correct: true },
          { 
            text: (lang === 'th') ? `เปิดเสียงหวีดรถไฟเตือนแล้ววิ่งต่อไป` : 'Blow whistle and drive past it', 
            correct: false, 
            failReason: (lang === 'th') 
              ? `การวิ่งฝ่าสัญญาณไฟแดงเป็นเรื่องอันตรายมากและทำให้เกิดอุบัติเหตุรถชนกันได้!` 
              : 'Running a red signal is extremely dangerous and causes train crashes!' 
          },
          { 
            text: (lang === 'th') ? `เร่งเครื่องความเร็วเต็มพิกัดเพื่อวิ่งข้ามแยกไปไวๆ` : 'Speed up to cross the junction quickly', 
            correct: false, 
            failReason: (lang === 'th') 
              ? `ไฟแดงแปลว่าหยุด! การเร่งฝ่าไฟแดงจะส่งผลเสียและชนกับตู้อื่นแน่นอน!` 
              : 'Red means STOP! Speeding up through a red light is unsafe!' 
          }
        ]
      };
    } else if (safetyType === 1) {
      // Slow Speed limit Zone
      const speed = (level * 5) % 3 * 10 + 10; // 10, 20, 30
      return {
        type: 'track',
        title: (lang === 'th') ? `ป้ายความเร็ว: เลเวล ${level}` : `Speed Zone: Level ${level}`,
        desc: (lang === 'th') 
          ? `มีป้ายแจ้งเตือนระบุ "ลดความเร็วลงเหลือไม่เกิน ${speed} ไมล์ต่อชั่วโมง" บริเวณใกล้กับ${loc} แต่ตอนนี้ ${char1} กำลังวิ่งเร็วถึง 50 ไมล์ต่อชั่วโมง!`
          : `The warning board says "Slow Zone ahead: ${speed} mph limit" near ${loc}. ${char1} is currently cruising at 50 mph!`,
        correct: (lang === 'th') ? `ค่อยๆ ชะลอความเร็วของรถไฟลงมาที่ ${speed} ไมล์ต่อชั่วโมงอย่างระมัดระวัง` : `Slow down to ${speed} mph carefully`,
        options: [
          { text: (lang === 'th') ? `ค่อยๆ ชะลอความเร็วของรถไฟลงมาที่ ${speed} ไมล์ต่อชั่วโมงอย่างระมัดระวัง` : `Slow down to ${speed} mph carefully`, correct: true },
          { 
            text: (lang === 'th') ? `เร่งความเร็วเพิ่มขึ้นเพื่อจะได้ผ่านจุดซ่อมทางไปไวๆ` : `Speed up to get past the zone quickly`, 
            correct: false, 
            failReason: (lang === 'th') 
              ? `การละเลยป้ายเตือนความเร็วทำให้ขบวนรถตกรางได้ในเขตทางโค้งหรือทางซ่อมบำรุง!` 
              : 'Ignoring speed limit boards causes derailment in repair zones!' 
          },
          { 
            text: (lang === 'th') ? `วิ่งด้วยความเร็ว 50 ไมล์ต่อชั่วโมงตามเดิมเพื่อรักษากำหนดเวลา` : `Keep going at 50 mph to stay on schedule`, 
            correct: false, 
            failReason: (lang === 'th') 
              ? `ป้ายจำกัดความเร็วติดเพื่อความปลอดภัย! หากวิ่งเร็วเกินไปตัวรางอาจรับแรงสั่นสะเทือนไม่ไหวและพังได้!` 
              : 'Speed limits are for safety! Driving too fast can break the rails!' 
          }
        ]
      };
    } else {
      // Stranger Danger
      return {
        type: 'social',
        title: (lang === 'th') ? `คนแปลกหน้า: เลเวล ${level}` : `Stranger Danger: Level ${level}`,
        desc: (lang === 'th') 
          ? `ขณะกำลังจอดรออยู่ที่ชานชาลาอันมืดสลัวของ${loc} มีคนแปลกหน้ายื่นอมยิ้มแสนอร่อยให้ และบอกให้ ${char1} ขับตามเขาไปในโรงเก็บของลับตาคน`
          : `While waiting at the dark platform of ${loc}, a stranger walks up and offers ${char1} sweet candy if he follows him down a siding.`,
        correct: (lang === 'th') ? `ปฏิเสธอย่างสุภาพและจอดรออยู่บนชานชาลาที่สว่างไสวที่มีคนเยอะๆ` : 'Politely say no and stay at the platform',
        options: [
          { text: (lang === 'th') ? `ปฏิเสธอย่างสุภาพ and stay at the platform` : 'Politely say no and stay at the platform', correct: true },
          { 
            text: (lang === 'th') ? `ยอมรับขนมและขับรถตามเขาเข้าไปในโรงเก็บของมืด` : 'Follow the stranger down the dark siding', 
            correct: false, 
            failReason: (lang === 'th') 
              ? `ระวังคนแปลกหน้า! ห้ามเดินตามหรือไปในสถานที่เปลี่ยวกับคนที่ไม่รู้จักโดยเด็ดขาด!` 
              : 'Never go anywhere with a stranger! Always stay in safe, bright public areas!' 
          },
          { 
            text: (lang === 'th') ? `พ่นลมไอน้ำเสียงดังแล้วขับไล่ชนเขา` : 'Blow steam whistle and run over him', 
            correct: false, 
            failReason: (lang === 'th') 
              ? `ห้ามใช้กำลังหรือรุนแรง! แค่พูดปฏิเสธแล้วจอดอยู่ในที่สว่างปลอดภัย จากนั้นรายงานเจ้าหน้าที่สถานีทันที` 
              : 'Do not attack! Simply say no, stay at the platform, and tell an adult.' 
          }
        ]
      };
    }
  }
  
  if (typeIdx === 4) {
    // SCIENCE & PHYSICS
    const scienceType = level % 3;
    if (scienceType === 0) {
      // Slippery Hill (Friction)
      const slicksEN = ["slippery wet leaves", "frosty winter ice", "thick slippery mud"];
      const slicksTH = ["เศษใบไม้เปียกชื้นที่ลื่นไถล", "คราบเกล็ดน้ำแข็งฤดูหนาวที่แสนลื่น", "ชั้นดินโคลนแฉะที่ลื่นเหนอะหนะ"];
      const sIdx = (level * 4) % slicksEN.length;
      const slick = (lang === 'th') ? slicksTH[sIdx] : slicksEN[sIdx];
      
      return {
        type: 'mechanical',
        title: (lang === 'th') ? `ทดสอบแรงเสียดทาน: เลเวล ${level}` : `Friction Test: Level ${level}`,
        desc: (lang === 'th') 
          ? `สภาพอากาศแปรปรวนทำให้เกิด${slick}ปกคลุมหนาตรงทางลาดขึ้นเขา ล้อเหล็กของ ${char1} เริ่มลื่นปั่นฟรีอยู่กับที่และไถลถอยหลัง!`
          : `Heavy weather left ${slick} on the climb to Sodor Hill. ${char1}'s steel wheels are spinning and sliding!`,
        correct: (lang === 'th') ? `โรยผงทรายลงบนรางข้างหน้าเพื่อช่วยเพิ่มแรงยึดเกาะของล้อ` : 'Drop sand on the tracks for extra grip',
        options: [
          { text: (lang === 'th') ? `โรยผงทรายลงบนรางข้างหน้าเพื่อช่วยเพิ่มแรงยึดเกาะของล้อ` : 'Drop sand on the tracks for extra grip', correct: true },
          { 
            text: (lang === 'th') ? `ดึงห้ามล้อฉุกเฉินล็อกล้อไว้ในขณะที่อยู่กลางเนินลาด` : 'Apply emergency brakes on the hill', 
            correct: false, 
            failReason: (lang === 'th') 
              ? `การล็อกเบรกกะทันหันกลางเนินเขาชันทำให้ล้อปัดและแรงโน้มถ่วงฉุดลากขบวนหล่นลงไปข้างล่าง!` 
              : 'Braking made the wheels lock! Thomas slid backward down the hill!' 
          },
          { 
            text: (lang === 'th') ? `เร่งเครื่องยนต์ความร้อนสูงสุดเพื่อให้ล้อปั่นหมุนเร็วขึ้นไปอีก` : 'Speed up to spin wheels faster', 
            correct: false, 
            failReason: (lang === 'th') 
              ? `การเร่งล้อปั่นบนคราบลื่นยิ่งทำให้เกิดความร้อนจากการเสียดสีแต่ไม่ช่วยยึดเกาะ ทำให้หน้ายางล้อชำรุดเสียหาย!` 
              : 'Spinning wheels faster on slick tracks causes friction heat and wheel wear!' 
          }
        ]
      };
    } else if (scienceType === 1) {
      // Magnetic Crane Rocky
      const objectsEN = [
        { name: "heavy iron rails box", magnetic: true },
        { name: "light wooden pallets crate", magnetic: false, material: "wood" },
        { name: "clean plastic barrels pack", magnetic: false, material: "plastic" }
      ];
      const objectsTH = [
        { name: "กล่องเหล็กใส่อุปกรณ์รางรถไฟ", magnetic: true },
        { name: "ลังไม้ระแนงน้ำหนักเบา", magnetic: false, material: "ไม้" },
        { name: "ถังพลาสติกเคลือบสารใส่น้ำยา", magnetic: false, material: "พลาสติก" }
      ];
      
      const objects = (lang === 'th') ? objectsTH : objectsEN;
      
      const shuf = [...objects].sort((x, y) => ((level * 3) % 5 === 2) ? 1 : -1);
      const ironObj = shuf.find(o => o.magnetic);
      const non1 = shuf.find(o => !o.magnetic);
      const non2 = shuf.filter(o => !o.magnetic)[1];
      
      return {
        type: 'mechanical',
        title: (lang === 'th') ? `วิทยาศาสตร์แม่เหล็ก: เลเวล ${level}` : `Magnet Science: Level ${level}`,
        desc: (lang === 'th') 
          ? `ร็อคกี้ ปั้นจั่นมีพลังงานแม่เหล็กไฟฟ้าขนาดใหญ่สำหรับใช้ช่วยยกของที่${loc} กล่องสินค้าใดที่จะสามารถดูดติดแม่เหล็กขึ้นมาได้?`
          : `Rocky the crane has a powerful electromagnet to lift cargo at ${loc}. Which box will stick to his magnet?`,
        correct: ironObj.name, 
        options: [
          { text: ironObj.name, correct: true },
          { 
            text: non1.name, 
            correct: false, 
            failReason: (lang === 'th') 
              ? `วัสดุ ${non1.material} ไม่มีคุณสมบัติเหนี่ยวนำทางแม่เหล็ก! ปั้นจั่นแม่เหล็กจะไม่สามารถดูดมันขึ้นมาได้ครับ!` 
              : `${non1.material.toUpperCase()} is not magnetic! The electromagnet cannot attract it!` 
          },
          { 
            text: non2.name, 
            correct: false, 
            failReason: (lang === 'th') 
              ? `วัสดุ ${non2.material} ไม่มีคุณสมบัติเหนี่ยวนำทางแม่เหล็ก! ปั้นจั่นแม่เหล็กจะไม่สามารถดูดมันขึ้นมาได้ครับ!` 
              : `${non2.material.toUpperCase()} is not magnetic! The electromagnet cannot attract it!` 
          }
        ]
      };
    } else {
      // Bridge weight logic
      const limit = (level * 2) % 4 + 7; // 7, 9, 11, 13 tons limit
      const engineWeight = 6;
      const truckWeight = limit - 4; 
      const totalWeight = engineWeight + truckWeight; 
      
      return {
        type: 'logic',
        title: (lang === 'th') ? `พิกัดน้ำหนักสะพาน: เลเวล ${level}` : `Weight Limit: Level ${level}`,
        desc: (lang === 'th') 
          ? `สะพานแขวนเก่าแก่ใกล้กับ${loc} มีป้ายจำกัดน้ำหนักสูงสุดระบุไว้ "${limit} ตัน" ถ้ารถของ ${char1} หนัก ${engineWeight} ตัน และพ่วงตู้สินค้าหนัก ${truckWeight} ตัน เขาจะขับข้ามไปได้หรือไม่?`
          : `The old suspension bridge near ${loc} has a sign: "Max limit: ${limit} tons". ${char1} weighs ${engineWeight} tons and his truck is ${truckWeight} tons. Can he cross?`,
        correct: (lang === 'th') ? `ไม่ควรข้ามเด็ดขาด เนื่องจากน้ำหนักรวมคือ ${totalWeight} ตันซึ่งเกินกำหนด` : `Do not cross, total weight is ${totalWeight} tons`,
        options: [
          { text: (lang === 'th') ? `ไม่ควรข้ามเด็ดขาด เนื่องจากน้ำหนักรวมคือ ${totalWeight} ตันซึ่งเกินกำหนด` : `Do not cross, total weight is ${totalWeight} tons`, correct: true },
          { 
            text: (lang === 'th') ? `เร่งความเร็วเต็มสปีดขับเหยียบเพื่อข้ามไปอย่างรวดเร็ว` : `Speed across the bridge to cross quickly`, 
            correct: false, 
            failReason: (lang === 'th') 
              ? `น้ำหนักบรรทุกรวม (${totalWeight} ตัน) เกินกว่าพิกัดที่สะพานรับไหว (${limit} ตัน) สะพานไม้หักโค่นและตกร่องน้ำทันที!` 
              : `The total weight (${totalWeight} tons) exceeds the limit of ${limit} tons! The bridge collapsed!` 
          },
          { 
            text: (lang === 'th') ? `ขับเคลื่อนผ่านช้าๆ ทีละล้อเพื่อผ่อนน้ำหนักลง` : `Cross slowly one wheel at a time`, 
            correct: false, 
            failReason: (lang === 'th') 
              ? `ไม่ว่าจะเร็วหรือช้า น้ำหนักรวมสะสมของทั้งขบวนยังคงเป็น ${totalWeight} ตัน สะพานจะพังเหมือนกัน!` 
              : `Regardless of speed, the bridge cannot support the total load of ${totalWeight} tons!` 
          }
        ]
      };
    }
  }
  
  // typeIdx === 0 (WEATHER & ENVIRONMENT)
  const weatherType = level % 4;
  if (weatherType === 0) {
    // Fog
    return {
      type: 'weather',
      title: (lang === 'th') ? `ทางวิ่งในหมอก: เลเวล ${level}` : `Foggy Sight: Level ${level}`,
      desc: (lang === 'th') 
        ? `มีหมอกสีขาวหนาทึบและหนาวจัดลอยตัวปกคลุมรางรถไฟใกล้กับ${loc} ทำให้ ${char1} แทบมองไม่เห็นทางด้านหน้า`
        : `A freezing thick white fog rolls over the valleys near ${loc}. ${char1} cannot see the rails ahead.`,
      correct: (lang === 'th') ? `ลดความเร็วของรถไฟลงและเปิดไฟหน้าตัวถังเพื่อช่วยส่องนำทาง` : 'Slow down and turn on bright headlights',
      options: [
        { text: (lang === 'th') ? `ลดความเร็วของรถไฟลงและเปิดไฟหน้าตัวถังเพื่อช่วยส่องนำทาง` : 'Slow down and turn on bright headlights', correct: true },
        { 
          text: (lang === 'th') ? `เร่งความเร็วขึ้นเท่าเดิมเพื่อให้พ้นจากหมอกเร็วขึ้น` : 'Speed up to get home sooner', 
          correct: false, 
          failReason: (lang === 'th') 
            ? `การขับรถเร็วในหมอกหนามองไม่เห็นส่งผลให้ชนเข้ากับรถขนตู้สินค้าที่จอดนิ่งรอทางอยู่ในหมอกอย่างรุนแรง!` 
            : 'Blind speed! Thomas crashed into a flatbed parked on the mainline!' 
        },
        { 
          text: (lang === 'th') ? `เปิดหวีดเสียงเตือนตลอดทางโดยไม่ชะลอความเร็ว` : 'Blow whistle constantly at full speed', 
          correct: false, 
          failReason: (lang === 'th') 
            ? `เสียงหวีดช่วยให้คนอื่นได้ยิน แต่ไม่ได้ทำให้ตารถไฟมองเห็นขอบสับราง! โธมัสหลุดรางโค้งทันที!` 
            : 'Blow whistle constantly at full speed' 
        }
      ]
    };
  } else if (weatherType === 1) {
    // Flood
    return {
      type: 'weather',
      title: (lang === 'th') ? `ระดับน้ำเอ่อล้น: เลเวล ${level}` : `High Water: Level ${level}`,
      desc: (lang === 'th') 
        ? `ฝนตกหนักทำให้น้ำท่วมระดับรางรถไฟเป็นแอ่งตื้นใกล้กับ${loc} และมีกิ่งไม้แห้งลอยเกลื่อน`
        : `Heavy rains have flooded the tracks near ${loc} with shallow water. Some branches are floating.`,
      correct: (lang === 'th') ? `ขับเคลื่อนผ่านไปช้าๆ และสม่ำเสมอเพื่อไม่ให้น้ำสาด` : 'Drive slowly and steadily through water',
      options: [
        { text: (lang === 'th') ? `ขับเคลื่อนผ่านไปช้าๆ และสม่ำเสมอเพื่อไม่ให้น้ำสาด` : 'Drive slowly and steadily through water', correct: true },
        { 
          text: (lang === 'th') ? `เร่งความเร็วพิกัดเต็มที่เพื่อให้น้ำสาดแฉะพ้นไป` : 'Speed past to splash all the water away', 
          correct: false, 
          failReason: (lang === 'th') 
            ? `ความเร็วของน้ำที่กระเซ็นรุนแรงย้อนเข้าไปทางใต้ฝาเตาไอน้ำ และดับไฟในห้องเครื่องยนต์รถดับทันที!` 
            : 'Splashing water got inside the firebox, extinguishing the steam fire!' 
        },
        { 
          text: (lang === 'th') ? `หยุดขบวนรถและจอดรอจนกว่าพายุฝนจะพ้นไป` : 'Stop on the tracks and wait for rain to end', 
          correct: false, 
          failReason: (lang === 'th') 
            ? `น้ำป่ารอบข้างกำลังหลากล้นสูงขึ้นเรื่อยๆ การจอดแช่อยู่นิ่งส่งผลให้กระแสน้ำท่วมเข้าท่วมสายไฟเครื่องพังเสียหาย!` 
            : 'The water levels are rising! Stopping there flooded the engine\'s engine cabin!' 
        }
      ]
    };
  } else if (weatherType === 2) {
    // Thunderstorm shelter
    return {
      type: 'weather',
      title: (lang === 'th') ? `พายุสายฟ้า: เลเวล ${level}` : `Storm Alert: Level ${level}`,
      desc: (lang === 'th') 
        ? `พายุฝนฟ้าคะนองมีฟ้าผ่ารุนแรงกระจัดกระจายและลมกระโชกแรงจัด ${char1} จอดอยู่กลางทุ่งกว้างโล่งใกล้กับ${loc}`
        : `A massive storm with heavy winds and lightning strikes Sodor. ${char1} is in the open field near ${loc}.`,
      correct: (lang === 'th') ? `ขับวิ่งเข้าไปหลบภัยใต้โครงสร้างอุโมงค์หินของสถานี` : 'Seek shelter inside the stone tunnel',
      options: [
        { text: (lang === 'th') ? `ขับวิ่งเข้าไปหลบภัยใต้โครงสร้างอุโมงค์หินของสถานี` : 'Seek shelter inside the stone tunnel', correct: true },
        { 
          text: (lang === 'th') ? `วิ่งไปจอดอยู่ใต้ร่มเงาต้นไม้สูงตระหง่าน` : 'Park under a tall tall oak tree', 
          correct: false, 
          failReason: (lang === 'th') 
            ? `ภัยฟ้าผ่า! ประจุไฟฟ้ากระแสแรงมักผ่าลงสู่จุดสูงสุดอย่างยอดไม้ใหญ่ ทำให้กิ่งไม้ล้มกระแทกตัวขบวนแตกกระจาย!` 
            : 'Danger! Lightning hits tall trees. The tree split and fell on Thomas!' 
        },
        { 
          text: (lang === 'th') ? `เร่งความเร็ววิ่งลุยฝ่าลมกระโชกกลางทุ่งโล่ง` : 'Accelerate to run in the open fields', 
          correct: false, 
          failReason: (lang === 'th') 
            ? `ความแรงลมพายุพัดยกตู้บรรทุกแผ่นเรียบที่มีน้ำหนักเบาและว่างเปล่าตกปลิวกระเด็นออกนอกรางตกใจ!` 
            : 'Strong gale-force winds blew the light trucks off Sodor tracks!' 
        }
      ]
    };
  } else {
    // Environment cleanup
    return {
      type: 'weather',
      title: (lang === 'th') ? `ดูแลความสะอาดลำคลอง: เลเวล ${level}` : `Clean Canal: Level ${level}`,
      desc: (lang === 'th') 
        ? `${char1} สังเกตเห็นขวดน้ำและพลาสติกขยะลอยกีดขวางพืชน้ำในแม่น้ำสายเล็กใกล้กับ${loc} ทำให้ฝูงเป็ดข้ามลำบาก`
        : `${char1} spots plastic bottles and empty tin cans floating in Sodor River near ${loc}, blocking the ducks.`,
      correct: (lang === 'th') ? `รายงานแจ้งหน่วยทำความสะอาดเรือเก็บขยะของสถานีให้จัดเก็บ` : 'Tell the canal cleaning crew to scoop it up',
      options: [
        { text: (lang === 'th') ? `รายงานแจ้งหน่วยทำความสะอาดเรือเก็บขยะของสถานีให้จัดเก็บ` : 'Tell the canal cleaning crew to scoop it up', correct: true },
        { 
          text: (lang === 'th') ? `เป่าลมอัดกดขยะพลาสติกให้จมก้นแม่น้ำ` : 'Blow whistle and push trash under water', 
          correct: false, 
          failReason: (lang === 'th') 
            ? `ขยะจมน้ำไม่ได้สลายไปไหน! มันกลายเป็นพิษปนเปื้อนแหล่งน้ำและทำร้ายสิ่งมีชีวิตปลาเป็ดใต้สายน้ำ!` 
            : 'Trash doesn\'t vanish! Under-water trash poisons water and hurts fish!' 
        },
        { 
          text: (lang === 'th') ? `เมินเฉย ปล่อยให้ระบบนิเวศไหลพัดมันไปเอง` : 'Ignore it, the rain will clean it up', 
          correct: false, 
          failReason: (lang === 'th') 
            ? `พลาสติกใช้เวลาสลายหลายร้อยปี! คนสร้างขยะก็ต้องคอยช่วยกันดูแลเก็บกวาดให้เรียบร้อยอย่างมีจิตสำนึกดีครับ!` 
            : 'Plastic trash lasts for years! Humans must pick up plastic waste safely!' 
        }
      ]
    };
  }
}

// STATE MANAGEMENT
let gameState = {
  currentScreen: 'menu',
  coins: 0,
  currentLevel: 1,
  selectedTrain: 'thomas',
  unlockedTrains: ['thomas'],
  storeFreeMode: false,
  settings: {
    difficulty: 'normal',
    sound: true,
    vibrate: true,
    theme: 'dark',
    lang: 'en'
  },
  customColors: {
    thomas: '#3b82f6',
    percy: '#10b981',
    james: '#ef4444',
    emily: '#064e3b',
    rebecca: '#f59e0b',
    gordon: '#1d4ed8',
    henry: '#059669',
    barry: '#881337',
    edie: '#7c3aed'
  },
  
  // Active game run cache
  levelActive: 0,
  timerRemaining: 0,
  timerInterval: null,
  activeOptions: [],
  activeObstacle: null,
  activeRegion: 1,
  activeStoreTrain: 'thomas'
};

// INITIALIZATION
window.addEventListener('DOMContentLoaded', () => {
  loadGameData();
  setupUI();
  navigateTo('menu');
});

// LOAD / SAVE DATA
function loadGameData() {
  const data = localStorage.getItem('thomas_cant_stop_save');
  if (data) {
    try {
      const parsed = JSON.parse(data);
      gameState.coins = parseInt(parsed.coins) || 0;
      gameState.currentLevel = parseInt(parsed.currentLevel) || 1;
      gameState.selectedTrain = parsed.selectedTrain || 'thomas';
      gameState.unlockedTrains = parsed.unlockedTrains || ['thomas'];
      gameState.storeFreeMode = parsed.storeFreeMode || false;
      gameState.settings = { ...gameState.settings, ...parsed.settings };
      
      // Normalize legacy themes
      if (gameState.settings.theme === 'soft-kids' || gameState.settings.theme === 'classic') {
        gameState.settings.theme = 'dark';
      } else if (gameState.settings.theme === 'warm-daylight') {
        gameState.settings.theme = 'bright';
      }
      
      if (parsed.customColors) {
        gameState.customColors = { ...gameState.customColors, ...parsed.customColors };
      }
    } catch(e) {
      console.error("Save corrupted, reset default state");
    }
  }
}

function saveGameData() {
  try {
    localStorage.setItem('thomas_cant_stop_save', JSON.stringify({
      coins: gameState.coins,
      currentLevel: gameState.currentLevel,
      selectedTrain: gameState.selectedTrain,
      unlockedTrains: gameState.unlockedTrains,
      storeFreeMode: gameState.storeFreeMode,
      settings: gameState.settings,
      customColors: gameState.customColors
    }));
  } catch(e) {
    console.warn("localStorage write blocked or full. Running in-memory.", e);
  }
}

function setDifficultySegment(value) {
  gameState.settings.difficulty = value;
  document.querySelectorAll('#difficulty-segments .segment-btn').forEach(btn => {
    if (btn.getAttribute('data-value') === value) btn.classList.add('active');
    else btn.classList.remove('active');
  });
  saveGameData();
}

function setThemeSegment(value) {
  gameState.settings.theme = value;
  document.querySelectorAll('#theme-segments .segment-btn').forEach(btn => {
    if (btn.getAttribute('data-value') === value) btn.classList.add('active');
    else btn.classList.remove('active');
  });
  saveGameData();
  applyVisualTheme(value);
}

// SETUP UI & CLICK LISTENERS
function setupUI() {
  updateCoinDisplay();
  
  setDifficultySegment(gameState.settings.difficulty);
  setThemeSegment(gameState.settings.theme || 'dark');
  setLangSegment(gameState.settings.lang || 'en');
  
  document.getElementById('settings-sound').checked = gameState.settings.sound;
  document.getElementById('settings-vibrate').checked = gameState.settings.vibrate;
  document.getElementById('store-free-toggle').checked = gameState.storeFreeMode;
  
  // Render active train preview on Main Menu using composite renderer
  document.getElementById('active-train-preview').innerHTML = getTrainHTML(gameState.selectedTrain, true);
  
  // Setup standard mobile resize window height fix
  window.addEventListener('resize', () => {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  });
}

function applyVisualTheme(themeId) {
  document.body.className = '';
  document.body.classList.add(`theme-${themeId}`);
}

function updateCoinDisplay() {
  document.getElementById('coin-val').innerText = gameState.coins;
}

// NAVIGATION (VIEW TRANSITIONS SUPPORTED)
let navHistory = [];

function navigateTo(screenId, isBack = false) {
  const current = gameState.currentScreen;
  
  // Handle back and home button visibility
  const backBtn = document.getElementById('header-back-btn');
  const homeBtn = document.getElementById('header-home-btn');
  
  if (screenId === 'menu') {
    if (backBtn) backBtn.classList.add('hidden');
    if (homeBtn) homeBtn.classList.add('hidden');
    navHistory = [];
  } else {
    if (backBtn) backBtn.classList.remove('hidden');
    if (homeBtn) homeBtn.classList.remove('hidden');
    // If navigating forward, save history
    if (!isBack && current && current !== screenId) {
      if (navHistory[navHistory.length - 1] !== current) {
        navHistory.push(current);
      }
    }
  }

  // Safety: Stop active gameplay timer if leaving game screen
  if (current === 'game' && screenId !== 'game') {
    stopLevelTimer();
  }

  // Define DOM manipulation callback
  const updateDOM = () => {
    document.querySelectorAll('.game-screen').forEach(scr => scr.classList.remove('active'));
    const target = document.getElementById(`screen-${screenId}`);
    target.classList.add('active');
    gameState.currentScreen = screenId;
    
    // Custom setup routines for specific screens
    if (screenId === 'menu') {
      document.getElementById('active-train-preview').innerHTML = getTrainHTML(gameState.selectedTrain, true);
    } else if (screenId === 'map') {
      renderMapScreen();
    } else if (screenId === 'store') {
      renderStoreScreen();
    }
    
    // Accessiblity Routing: focus header or title container
    document.getElementById('app-title').focus();
  };

  // Run transition
  if (!document.startViewTransition) {
    updateDOM();
  } else {
    document.startViewTransition(updateDOM);
  }
}

function goBack() {
  if (navHistory.length > 0) {
    const prev = navHistory.pop();
    navigateTo(prev, true);
  } else {
    navigateTo('menu', true);
  }
}

// SCREEN 2: LEVEL MAP BUILDER
function renderMapScreen() {
  const container = document.getElementById('level-grid-container');
  container.innerHTML = '';
  
  // Determine region based on active level (100 levels per region page)
  const regionIndex = Math.ceil(gameState.currentLevel / 100);
  if (!gameState.activeRegion) {
    gameState.activeRegion = Math.min(regionIndex, 5);
  }
  
  const activeRegion = gameState.activeRegion;
  const startLvl = (activeRegion - 1) * 100 + 1;
  const endLvl = activeRegion * 100;
  
  // Display name & pagination
  const regions = (gameState.settings.lang === 'th')
    ? ["หุบเขาโซดอร์", "เหมืองถ่านหิน", "เกาะสายหมอก", "ทางด่วนพิเศษ", "ทางรถไฟสายใหญ่"]
    : ["Sodor Valley", "Coal Mines", "Misty Island", "Express Line", "Great Railway"];
  document.getElementById('map-region-name').innerText = regions[activeRegion - 1];
  document.getElementById('region-pagination').innerText = `${activeRegion} / 5`;
  
  // Calculate which levels should be shown. Display a subset of levels for performance.
  // We'll show the closest 40 levels in this region block, centered around the user's progress if active, or just 1-40.
  let showStart = startLvl;
  let showEnd = Math.min(startLvl + 39, 500);
  
  if (gameState.currentLevel >= startLvl && gameState.currentLevel <= endLvl) {
    // Center around player's current level
    const offset = Math.floor(gameState.currentLevel / 4) * 4;
    showStart = Math.max(startLvl, offset - 16);
    showEnd = Math.min(endLvl, showStart + 39);
    // Adjust boundaries
    if (showEnd - showStart < 39) {
      showStart = Math.max(startLvl, showEnd - 39);
    }
  }

  for (let i = showStart; i <= showEnd; i++) {
    const node = document.createElement('button');
    node.className = 'level-node';
    
    if (i < gameState.currentLevel) {
      node.classList.add('completed');
      node.innerText = i;
      node.onclick = () => startLevel(i);
    } else if (i === gameState.currentLevel) {
      node.classList.add('active');
      node.innerText = i;
      node.onclick = () => startLevel(i);
    } else {
      node.classList.add('locked');
      node.disabled = true;
      node.innerHTML = `${i} <svg viewBox="0 0 24 24"><path fill="currentColor" d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>`;
    }
    container.appendChild(node);
  }
}

function changeRegion(dir) {
  let newRegion = gameState.activeRegion + dir;
  if (newRegion >= 1 && newRegion <= 5) {
    gameState.activeRegion = newRegion;
    renderMapScreen();
  }
}

// SCREEN 3: GAMEPLAY ENGINE
function startLevel(lvlNumber) {
  gameState.levelActive = lvlNumber;
  navigateTo('game');
  
  // Set HUD
  document.getElementById('hud-level-number').innerText = lvlNumber;
  const activeChar = CHARACTERS.find(c => c.id === gameState.selectedTrain) || CHARACTERS[0];
  document.getElementById('hud-char-name').innerText = activeChar.name;
  
  // Load character hint logic
  const hintBtn = document.getElementById('game-hint-btn');
  if (activeChar.perk.hint) {
    hintBtn.classList.remove('hidden');
    hintBtn.disabled = false;
  } else {
    hintBtn.classList.add('hidden');
  }

  // Inject train rendering inside track
  const trainContainer = document.getElementById('game-train-container');
  if (trainContainer) {
    trainContainer.className = '';
    trainContainer.innerHTML = getTrainHTML(gameState.selectedTrain, true) + `<div id="game-steam-particles"></div>`;
  }
  
  // Generate procedural scenario based on level number
  generateScenario(lvlNumber);
  
  // Start chug sound looping
  playSynthSound('whistle');
  startPuffingSteam();
  
  // Start timer countdown
  initLevelTimer(activeChar);
}

function generateScenario(level) {
  const source = getProceduralScenario(level);
  
  gameState.activeObstacle = { ...source };
  
  // Format scenario text
  document.getElementById('scenario-text').innerText = source.desc;
  
  // Randomize choices
  const shuffledOptions = [...source.options].sort(() => Math.random() - 0.5);
  gameState.activeOptions = shuffledOptions;
  
  const choicesGrid = document.getElementById('choices-grid');
  choicesGrid.innerHTML = '';
  
  shuffledOptions.forEach((opt, idx) => {
    const card = document.createElement('button');
    card.className = 'choice-card';
    card.id = `choice-${idx}`;
    
    // Choose index icon
    let iconSvg = '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm0-4h-2V9h2v6z"/></svg>';
    if (idx === 0) iconSvg = '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>';
    else if (idx === 1) iconSvg = '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11H7v-2h10v2z"/></svg>';
    
    card.innerHTML = `
      <div class="choice-icon">${iconSvg}</div>
      <span>${opt.text}</span>
    `;
    
    card.onclick = () => selectChoice(opt, card);
    choicesGrid.appendChild(card);
  });
  
  // Show obstacle visual clue (SVG)
  const obstacleVisual = document.getElementById('scene-obstacle-container');
  obstacleVisual.classList.remove('hidden', 'slide-in');
  void obstacleVisual.offsetWidth; // Trigger reflow
  obstacleVisual.classList.add('slide-in');
  
  let obstacleSvg = '';
  if (source.type === 'obstacle') {
    obstacleSvg = `<svg viewBox="0 0 60 60" width="50" height="50"><circle cx="30" cy="40" r="16" fill="#64748b"/><circle cx="20" cy="46" r="12" fill="#475569"/><circle cx="42" cy="44" r="10" fill="#334155"/></svg>`;
  } else if (source.type === 'track') {
    obstacleSvg = `<svg viewBox="0 0 60 60" width="50" height="50"><rect x="10" y="38" width="40" height="8" rx="2" fill="#78350f"/><line x1="5" y1="42" x2="55" y2="42" stroke="#ef4444" stroke-width="4" stroke-dasharray="4,4"/></svg>`;
  } else if (source.type === 'mechanical') {
    obstacleSvg = `<svg viewBox="0 0 60 60" width="50" height="50"><circle cx="30" cy="30" r="14" fill="#64748b" stroke="#fff" stroke-dasharray="4,4"/><path d="M30,8 L30,20 M30,40 L30,52 M8,30 L20,30 M40,30 L52,30" stroke="#fca5a5" stroke-width="4"/></svg>`;
  } else {
    obstacleSvg = `<svg viewBox="0 0 60 60" width="50" height="50"><ellipse cx="30" cy="35" rx="24" ry="12" fill="#fff" opacity="0.6" filter="blur(4px)"/></svg>`;
  }
  obstacleVisual.innerHTML = obstacleSvg;
}

// PUFFING STEAM GENERATOR
let steamTimer = null;
function startPuffingSteam() {
  if (steamTimer) clearInterval(steamTimer);
  const container = document.getElementById('game-steam-particles');
  
  steamTimer = setInterval(() => {
    if (gameState.currentScreen !== 'game') {
      clearInterval(steamTimer);
      return;
    }
    const particle = document.createElement('div');
    particle.className = 'steam-cloud';
    
    // Random sizes
    const size = Math.random() * 12 + 6;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.top = `${Math.random() * 8}px`;
    particle.style.left = `0px`;
    
    container.appendChild(particle);
    setTimeout(() => {
      particle.remove();
    }, 800);
  }, 180);
}

function stopLevelTimer() {
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
    gameState.timerInterval = null;
  }
}

// TIMER COUNTDOWN LOGIC
function initLevelTimer(char) {
  if (gameState.timerInterval) clearInterval(gameState.timerInterval);
  
  const timerBar = document.getElementById('game-timer-bar');
  timerBar.classList.remove('urgent');
  timerBar.style.width = '100%';
  timerBar.style.backgroundColor = 'var(--color-success)';

  if (gameState.settings.difficulty === 'chill') {
    // Disable timer display
    document.getElementById('game-timer-container').style.opacity = '0';
    return;
  }
  document.getElementById('game-timer-container').style.opacity = '1';

  // Base timer calculation
  let baseSeconds = 25;
  if (gameState.settings.difficulty === 'expert') {
    baseSeconds = 12;
  }
  
  // Decrease timer based on active level (scales down to 50% max difficulty at level 800)
  const diffScaling = Math.min(gameState.levelActive / 800, 1.0);
  const scaleReduction = gameState.settings.difficulty === 'expert' ? 6 * diffScaling : 13 * diffScaling;
  let finalSeconds = baseSeconds - scaleReduction;
  
  // Character Perks adjustment
  finalSeconds += char.timeLimitMod;
  
  // Floor limit
  gameState.timerRemaining = Math.max(finalSeconds, 5.0);
  const totalDuration = gameState.timerRemaining;

  gameState.timerInterval = setInterval(() => {
    gameState.timerRemaining -= 0.1;
    const percentage = Math.max((gameState.timerRemaining / totalDuration) * 100, 0);
    timerBar.style.width = `${percentage}%`;
    
    // Update colors
    if (percentage < 30) {
      timerBar.style.backgroundColor = 'var(--color-danger)';
      timerBar.classList.add('urgent');
    } else if (percentage < 60) {
      timerBar.style.backgroundColor = 'var(--color-warning)';
    }
    
    if (gameState.timerRemaining <= 0) {
      clearInterval(gameState.timerInterval);
      triggerCrash("Timeout! You took too long to decide and crashed!");
    }
  }, 100);
}

// PLAY DECISION HANDLING
function selectChoice(option, cardElement) {
  // Freeze timer
  clearInterval(gameState.timerInterval);
  
  // Prevent duplicate clicks or race condition state locks
  document.querySelectorAll('.choice-card').forEach(btn => {
    btn.disabled = true;
    btn.style.pointerEvents = 'none';
  });
  
  if (option.correct) {
    cardElement.style.borderColor = 'var(--color-success)';
    cardElement.style.background = 'rgba(16, 185, 129, 0.15)';
    triggerSuccess();
  } else {
    // Check Rebecca's Shield
    const activeChar = CHARACTERS.find(c => c.id === gameState.selectedTrain) || CHARACTERS[0];
    if (activeChar.perk.shield) {
      // Consume shield for this level run
      playSynthSound('bell');
      activeChar.perk.shield = false; // Disable temporarily for this level
      
      cardElement.style.borderColor = 'var(--color-warning)';
      cardElement.style.background = 'rgba(245, 158, 11, 0.15)';
      
      // Flash card and restore timer to try again
      setTimeout(() => {
        cardElement.style.opacity = '0.4';
        cardElement.disabled = true;
        // Resume brief timer
        gameState.timerRemaining = Math.max(gameState.timerRemaining, 4.0);
        initLevelTimer(activeChar);
      }, 500);
      return;
    }

    // Check Henry's immune to mechanical failures
    if (activeChar.perk.immuneMechanical && gameState.activeObstacle.type === 'mechanical') {
      playSynthSound('bell');
      cardElement.style.borderColor = 'var(--color-success)';
      cardElement.style.background = 'rgba(16, 185, 129, 0.15)';
      triggerSuccess("Henry's heavy engine smashed through the mechanical malfunction safely!");
      return;
    }
    
    cardElement.style.borderColor = 'var(--color-danger)';
    cardElement.style.background = 'rgba(239, 68, 68, 0.15)';
    triggerCrash(option.failReason || "Thomas derailed due to a wrong decision.");
  }
}

function useHint() {
  const activeChar = CHARACTERS.find(c => c.id === gameState.selectedTrain) || CHARACTERS[0];
  if (!activeChar.perk.hint) return;
  
  // Disable button
  const hintBtn = document.getElementById('game-hint-btn');
  hintBtn.disabled = true;
  hintBtn.classList.add('hidden');
  
  // Find one wrong choice and hide it
  const wrongIndex = gameState.activeOptions.findIndex(opt => !opt.correct);
  if (wrongIndex !== -1) {
    const wrongCard = document.getElementById(`choice-${wrongIndex}`);
    if (wrongCard) {
      wrongCard.style.opacity = '0.2';
      wrongCard.style.pointerEvents = 'none';
    }
  }
}

// WIN / CRASH MODALS
function triggerSuccess(customMsg) {
  playSynthSound('success');
  
  // Only award coins if this is the first time completing this level!
  const isFirstTime = gameState.levelActive === gameState.currentLevel;
  
  if (isFirstTime) {
    const activeChar = CHARACTERS.find(c => c.id === gameState.selectedTrain) || CHARACTERS[0];
    let baseCoins = 5;
    if (gameState.settings.difficulty === 'expert') baseCoins = 10;
    
    const earned = Math.round(baseCoins * activeChar.coinMod);
    gameState.coins += earned;
    saveGameData();
    updateCoinDisplay();
    
    document.getElementById('win-coin-amount').innerText = (gameState.settings.lang === 'th') ? `+${earned} เหรียญ` : `+${earned} Coins`;
  } else {
    document.getElementById('win-coin-amount').innerText = (gameState.settings.lang === 'th') ? `โหมดเล่นซ้ำ (+0 เหรียญ)` : `Replay Mode (+0 Coins)`;
  }
  
  document.querySelector('#dialog-win .modal-msg').innerText = customMsg || ((gameState.settings.lang === 'th') ? `โธมัสวิ่งผ่านจุดเสี่ยงอันตรายได้อย่างปลอดภัย!` : `Thomas successfully navigated past the hazard!`);
  
  setTimeout(() => {
    document.getElementById('dialog-win').classList.remove('hidden');
  }, 400);
}

function triggerCrash(reason) {
  playSynthSound('crash');
  
  // Vibrate mobile
  if (gameState.settings.vibrate && navigator.vibrate) {
    navigator.vibrate([300, 150, 300]);
  }

  // 1. Add derailment class to train
  const trainContainer = document.getElementById('game-train-container');
  if (trainContainer) {
    trainContainer.classList.add('train-derailed');
  }

  // 2. Play screen flash
  const appContainer = document.getElementById('app-container');
  const flash = document.createElement('div');
  flash.className = 'screen-flash-red';
  appContainer.appendChild(flash);
  setTimeout(() => flash.remove(), 600);

  // 3. Shake screen
  appContainer.classList.add('screen-shake');
  setTimeout(() => appContainer.classList.remove('screen-shake'), 600);

  // 4. Generate explosion particles at train coordinates
  if (trainContainer) {
    const rect = trainContainer.getBoundingClientRect();
    const parentRect = trainContainer.parentElement.getBoundingClientRect();
    
    // Calculate relative coordinates of the train center
    const trainX = rect.left - parentRect.left + rect.width / 2;
    const trainY = rect.top - parentRect.top + rect.height / 2;

    // Create 15 glowing explosion particles
    for (let i = 0; i < 15; i++) {
      const p = document.createElement('div');
      p.className = 'explosion-particle';
      
      const angle = Math.random() * Math.PI * 2;
      const distance = 40 + Math.random() * 80;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - 20; // launch slightly upwards

      p.style.setProperty('--tx', `${tx}px`);
      p.style.setProperty('--ty', `${ty}px`);
      p.style.left = `${trainX}px`;
      p.style.top = `${trainY}px`;

      const size = 10 + Math.random() * 14;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;

      trainContainer.parentElement.appendChild(p);
      setTimeout(() => p.remove(), 800);
    }
  }
  
  document.getElementById('crash-reason').innerText = reason;
  
  // Show crash modal after animation completes
  setTimeout(() => {
    document.getElementById('dialog-crash').classList.remove('hidden');
  }, 1400); // Wait 1.4 seconds for immersive effect!
}

function nextLevelFromWin() {
  try {
    const dialog = document.getElementById('dialog-win');
    if (dialog) dialog.classList.add('hidden');
    
    // Restore Rebecca's shield if they had one
    const activeChar = CHARACTERS.find(c => c.id === gameState.selectedTrain) || CHARACTERS[0];
    if (gameState.selectedTrain === 'rebecca') {
      activeChar.perk.shield = true;
    }
    
    const nextLvl = (gameState.levelActive || 1) + 1;
    
    // Check if they cleared level 500 (Secret characters unlocked!)
    if (gameState.levelActive === 500 && !gameState.unlockedTrains.includes('barry')) {
      gameState.unlockedTrains.push('barry', 'edie');
      saveGameData();
      
      const bEl = document.getElementById('secret-reveal-barry');
      const eEl = document.getElementById('secret-reveal-edie');
      if (bEl) bEl.innerHTML = renderTrainSVG('barry');
      if (eEl) eEl.innerHTML = renderTrainSVG('edie');
      
      const sDlg = document.getElementById('dialog-secret');
      if (sDlg) sDlg.classList.remove('hidden');
      return;
    }

    if (nextLvl > gameState.currentLevel && gameState.currentLevel < 500) {
      gameState.currentLevel = Math.min(nextLvl, 500);
      saveGameData();
    }
    
    navigateTo('map');
  } catch(e) {
    console.error("Error in nextLevelFromWin:", e);
  }
}

function retryLevel() {
  document.getElementById('dialog-crash').classList.add('hidden');
  // Restore shield
  if (gameState.selectedTrain === 'rebecca') {
    const char = CHARACTERS.find(c => c.id === 'rebecca');
    char.perk.shield = true;
  }
  startLevel(gameState.levelActive);
}

function closeSecretModal() {
  document.getElementById('dialog-secret').classList.add('hidden');
  navigateTo('store');
}

// SCREEN 4: STORE / DEPOT BUILDER
function renderStoreScreen() {
  const grid = document.getElementById('store-grid');
  grid.innerHTML = '';
  
  CHARACTERS.forEach(char => {
    const isUnlocked = gameState.storeFreeMode || gameState.unlockedTrains.includes(char.id);
    const isActive = gameState.selectedTrain === char.id;
    
    const card = document.createElement('div');
    card.className = `train-selection-card ${isActive ? 'selected' : ''} ${!isUnlocked ? 'locked' : ''}`;
    
    let lockLabel = '';
    if (!isUnlocked) {
      lockLabel = `<span class="card-lock-badge"><svg viewBox="0 0 24 24" width="10" height="10"><path fill="currentColor" d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>${char.cost}</span>`;
    }
    
    let name = char.name;
    if (gameState.settings.lang === 'th') {
      const names = {
        thomas: "โธมัส", percy: "เพอร์ซี่", james: "เจมส์", emily: "เอมิลี่",
        rebecca: "รีเบคก้า", gordon: "กอร์ดอน", henry: "เฮนรี่", barry: "แบร์รี่", edie: "ซูเปอร์ เอ็ด"
      };
      name = names[char.id] || char.name;
    }
    
    card.innerHTML = `
      <div class="mini-avatar">${renderTrainSVG(char.id, null, false)}</div>
      <h4>${name}</h4>
      ${lockLabel}
    `;
    
    card.onclick = () => selectStoreTrain(char.id);
    grid.appendChild(card);
  });
  
  // Highlight active store train
  selectStoreTrain(gameState.activeStoreTrain || gameState.selectedTrain);
}

function selectStoreTrain(id) {
  gameState.activeStoreTrain = id;
  const char = CHARACTERS.find(c => c.id === id) || CHARACTERS[0];
  
  // Remove highlighted class from grid card
  document.querySelectorAll('.train-selection-card').forEach((el, index) => {
    const c = CHARACTERS[index];
    if (c.id === id) el.classList.add('selected');
    else el.classList.remove('selected');
  });

  document.getElementById('store-train-display').innerHTML = getTrainHTML(id, true);
  
  // Dynamic translations
  let name = char.name;
  let perkTitle = char.perkTitle;
  let perkDesc = char.perkDesc;
  
  if (gameState.settings.lang === 'th') {
    const charTrans = {
      thomas: { name: "โธมัส", perk: "เครื่องสมดุล", desc: "โธมัสเป็นหัวรถจักรที่สมดุลและพึ่งพาได้ เหมาะสำหรับเรียนรู้เส้นทางโซดอร์!" },
      percy: { name: "เพอร์ซี่", perk: "ช้าแต่ชัวร์", desc: "เพอร์ซี่จะได้เวลารอการตัดสินใจบวกเพิ่มขึ้นอีก 5 วินาทีในทุกด่าน" },
      james: { name: "เจมส์", perk: "เบิ้ลเหรียญสุดหรู", desc: "เจมส์รักความโดดเด่น! ได้เหรียญรางวัลเป็น 2 เท่า (2.0x) เมื่อตอบถูก" },
      emily: { name: "เอมิลี่", perk: "ตะเกียงนำทาง", desc: "ตะเกียงแก้ววิเศษของเอมิลี่จะช่วยส่องสว่างซ่อนคำตอบที่ผิดออกไปให้ 1 ข้อ" },
      rebecca: { name: "รีเบคก้า", perk: "เกราะโชคดี", desc: "รีเบคก้าเป็นมิตรและโชคดี เธอสามารถชน/ตกรางได้ฟรี 1 ครั้งต่อด่าน!" },
      gordon: { name: "กอร์ดอน", perk: "วิ่งด่วนพิเศษ", desc: "กอร์ดอนวิ่งด่วนพิเศษ! เวลาตอบจะสั้นลง แต่แลกมากับเหรียญเยอะถึง 3 เท่า (3.0x)" },
      henry: { name: "เฮนรี่", perk: "พลังเครื่องแกร่ง", desc: "เฮนรี่แข็งแกร่งมาก เขาจะไม่มีวันตกรางจากอุปสรรคระบบเครื่องกลขัดข้องเลย" },
      barry: { name: "แบร์รี่", perk: "ตำนานแห่งโซดอร์", desc: "แบร์รี่คือหัวรถจักรระดับตำนาน! ได้เหรียญ 2 เท่า, เวลาเพิ่ม 3 วินาที และภูมิคุ้มกันเครื่องกลขัดข้อง" },
      edie: { name: "ซูเปอร์ เอ็ด", perk: "บูสเตอร์อนาคต", desc: "ซูเปอร์ เอ็ด มาพร้อมท่อบูสเตอร์นีออน! ได้เหรียญ 4 เท่า และใช้พลังตะเกียงของเอมิลี่ได้ด้วย" }
    };
    if (charTrans[char.id]) {
      name = charTrans[char.id].name;
      perkTitle = charTrans[char.id].perk;
      perkDesc = charTrans[char.id].desc;
    }
  }

  document.getElementById('store-train-name').innerText = name;
  document.getElementById('store-train-perk-title').innerText = perkTitle;
  document.getElementById('store-train-perk-desc').innerText = perkDesc;
  
  // Modify stats display
  let baseTimer = gameState.settings.difficulty === 'expert' ? 12 : 25;
  const timerText = `${baseTimer + char.timeLimitMod}s`;
  const multText = `${char.coinMod.toFixed(1)}x`;
  
  document.getElementById('stat-time-val').innerText = timerText;
  document.getElementById('stat-coin-val').innerText = multText;
  
  // Toggle Paint Shop visibility depending on unlock status
  const isUnlocked = gameState.storeFreeMode || gameState.unlockedTrains.includes(id);
  const paintShop = document.getElementById('store-paint-shop');
  if (isUnlocked) {
    paintShop.classList.remove('hidden');
    renderPaintSwatches(id);
  } else {
    paintShop.classList.add('hidden');
  }

  // Action Button
  const btn = document.getElementById('store-action-btn');
  const isActive = gameState.selectedTrain === id;
  
  btn.classList.remove('gold-glow-btn');
  if (isActive) {
    btn.innerText = (gameState.settings.lang === 'th') ? 'กำลังใช้งานอยู่' : 'ACTIVE';
    btn.disabled = true;
  } else if (isUnlocked) {
    btn.innerText = (gameState.settings.lang === 'th') ? 'เลือกรถไฟขบวนนี้' : 'SELECT';
    btn.disabled = false;
  } else {
    btn.innerText = (gameState.settings.lang === 'th') ? `ปลดล็อก (${char.cost} เหรียญ)` : `UNLOCK (${char.cost} COINS)`;
    btn.disabled = gameState.coins < char.cost;
    btn.classList.add('gold-glow-btn');
  }
}

function renderPaintSwatches(id) {
  const container = document.getElementById('paint-swatches-grid');
  container.innerHTML = '';
  
  const colors = [
    { value: '#3b82f6', name: 'Blue' },
    { value: '#10b981', name: 'Green' },
    { value: '#ef4444', name: 'Red' },
    { value: '#f59e0b', name: 'Yellow' },
    { value: '#7c3aed', name: 'Purple' },
    { value: '#d97706', name: 'Gold' }
  ];
  
  const activeColor = gameState.customColors ? (gameState.customColors[id] || CHARACTERS.find(c => c.id === id).color) : CHARACTERS.find(c => c.id === id).color;
  
  colors.forEach(col => {
    const swatch = document.createElement('button');
    swatch.className = `swatch ${activeColor === col.value ? 'selected' : ''}`;
    swatch.style.backgroundColor = col.value;
    swatch.style.color = col.value;
    swatch.setAttribute('aria-label', `Paint train ${col.name}`);
    swatch.onclick = () => {
      changeTrainColor(id, col.value);
    };
    container.appendChild(swatch);
  });
}

function changeTrainColor(id, colorValue) {
  if (!gameState.customColors) {
    gameState.customColors = {};
  }
  gameState.customColors[id] = colorValue;
  saveGameData();
  
  // Re-render display and swatches
  document.getElementById('store-train-display').innerHTML = getTrainHTML(id, true);
  renderPaintSwatches(id);
  
  // If active, update main menu preview
  if (gameState.selectedTrain === id) {
    const menuPreview = document.getElementById('active-train-preview');
    if (menuPreview) {
      menuPreview.innerHTML = getTrainHTML(id, true);
    }
  }
}

function buyOrSelectActiveTrain() {
  const id = gameState.activeStoreTrain;
  const char = CHARACTERS.find(c => c.id === id) || CHARACTERS[0];
  const isUnlocked = gameState.storeFreeMode || gameState.unlockedTrains.includes(id);
  
  if (isUnlocked) {
    gameState.selectedTrain = id;
    saveGameData();
    renderStoreScreen();
    playSynthSound('bell');
  } else if (gameState.coins >= char.cost) {
    gameState.coins -= char.cost;
    gameState.unlockedTrains.push(id);
    gameState.selectedTrain = id;
    saveGameData();
    updateCoinDisplay();
    renderStoreScreen();
    playSynthSound('success');
  }
}

function toggleStoreMode() {
  gameState.storeFreeMode = document.getElementById('store-free-toggle').checked;
  saveGameData();
  renderStoreScreen();
}

// SCREEN 5: SETTINGS ENGINE
function saveSettings() {
  gameState.settings.sound = document.getElementById('settings-sound').checked;
  gameState.settings.vibrate = document.getElementById('settings-vibrate').checked;
  saveGameData();
}

function confirmResetProgress() {
  if (confirm("Are you sure you want to reset all your progress, coins, and unlocked characters?")) {
    gameState.coins = 0;
    gameState.currentLevel = 1;
    gameState.selectedTrain = 'thomas';
    gameState.unlockedTrains = ['thomas'];
    gameState.storeFreeMode = false;
    gameState.settings = { difficulty: 'normal', theme: 'dark', sound: true, vibrate: true, lang: 'en' };
    gameState.customColors = {
      thomas: '#3b82f6',
      percy: '#10b981',
      james: '#ef4444',
      emily: '#064e3b',
      rebecca: '#f59e0b',
      gordon: '#1d4ed8',
      henry: '#059669',
      barry: '#881337',
      edie: '#7c3aed'
    };
    saveGameData();
    
    // Sync inputs & segments
    setDifficultySegment('normal');
    setThemeSegment('dark');
    setLangSegment('en');
    document.getElementById('settings-sound').checked = true;
    document.getElementById('settings-vibrate').checked = true;
    document.getElementById('store-free-toggle').checked = false;
    
    updateCoinDisplay();
    navigateTo('menu');
  }
}

function closeWinModalAndGoHome() {
  document.getElementById('dialog-win').classList.add('hidden');
  navigateTo('store');
}

function closeCrashModalAndGoHome() {
  document.getElementById('dialog-crash').classList.add('hidden');
  navigateTo('store');
}

function closeCrashModalAndGoMap() {
  document.getElementById('dialog-crash').classList.add('hidden');
  navigateTo('map');
}

// MULTILINGUAL (i18n) DICTIONARY & COMPONENT ENGINE
const TRANSLATIONS = {
  en: {
    app_title: "Thomas Can't Stop!",
    play_btn: "PLAY ADVENTURE",
    play_sub: "Level 1 - 500",
    depot_btn: "Train Depot",
    settings_btn: "Game Options",
    pref_title: "Game Preferences",
    diff_rules: "Difficulty Rules",
    timer_diff: "Timer Difficulty",
    chill: "CHILL",
    normal: "NORMAL",
    expert: "EXPERT",
    themes_title: "Themes & Eye Safety",
    vis_theme: "Visual Theme",
    dark_mode: "DARK MODE",
    bright_mode: "BRIGHT MODE",
    sound_effects: "Sound Effects & Whistles",
    vibration: "Vibration (Mobile Crashes)",
    save_mgmt: "Save Management",
    reset_prog: "Reset Progress",
    depot_title: "Tidmouth Train Depot",
    free_play: "Free Play Mode (Unlock All)",
    paint_job: "Custom Paint Job",
    victory: "VICTORY!",
    level_completed: "LEVEL COMPLETED!",
    continue_btn: "CONTINUE",
    return_depot: "RETURN TO DEPOT",
    return_map: "RETURN TO MAP",
    oh_no: "OH NO, CRASH!",
    retry_lvl: "RETRY LEVEL",
    legend_unlocked: "LEGEND UNLOCKED!",
    visit_depot: "VISIT DEPOT",
    lang_label: "Language / ภาษา",
    lang_th: "ไทย",
    lang_en: "English"
  },
  th: {
    app_title: "โธมัส หยุดไม่ได้แล้ว!",
    play_btn: "เริ่มผจญภัย",
    play_sub: "เลเวล 1 - 500",
    depot_btn: "คลังรถไฟ",
    settings_btn: "ตั้งค่าเกม",
    pref_title: "ตั้งค่าความชอบ",
    diff_rules: "ระดับความยาก",
    timer_diff: "ตัวจับเวลาความยาก",
    chill: "ชิลล์ (ไม่มีเวลาหมด)",
    normal: "ปกติ",
    expert: "เซียน",
    themes_title: "ธีมและถนอมสายตา",
    vis_theme: "ธีมการแสดงผล",
    dark_mode: "โหมดมืด",
    bright_mode: "โหมดสว่าง",
    sound_effects: "เปิดเสียงและหวีดรถไฟ",
    vibration: "ระบบสั่นเมื่อชน (มือถือ)",
    save_mgmt: "ประวัติการเล่น",
    reset_prog: "รีเซ็ตเริ่มใหม่ทั้งหมด",
    depot_title: "คลังรถไฟเมืองทิดเมาธ์",
    free_play: "โหมดเล่นฟรี (ปลดรถทุกคัน)",
    paint_job: "พ่นสีตัวถังรถไฟใหม่",
    victory: "ชนะแล้ว!",
    level_completed: "ผ่านด่านสำเร็จ!",
    continue_btn: "เล่นด่านต่อไป",
    return_depot: "กลับคลังรถไฟ",
    return_map: "กลับไปแผนที่",
    oh_no: "อุ๊ย! รถไฟตกราง!",
    retry_lvl: "ลองอีกครั้ง",
    legend_unlocked: "ปลดล็อกตำนานแล้ว!",
    visit_depot: "เข้าคลังรถไฟ",
    lang_label: "ภาษาของเกม / Language",
    lang_th: "ไทย",
    lang_en: "English"
  }
};

function setLangSegment(langValue) {
  gameState.settings.lang = langValue;
  saveGameData();
  
  if (langValue === 'th') {
    document.body.classList.add('lang-th');
  } else {
    document.body.classList.remove('lang-th');
  }
  
  document.querySelectorAll('#lang-segments .segment-btn').forEach(btn => {
    if (btn.getAttribute('data-value') === langValue) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  
  applyLanguage();
}

function applyLanguage() {
  const lang = gameState.settings.lang || 'en';
  const dict = TRANSLATIONS[lang];
  if (!dict) return;
  
  // App Title
  const titleEl = document.getElementById('app-title');
  if (titleEl) titleEl.innerText = dict.app_title;
  
  // Menu Screen
  const playBtnText = document.querySelector('#menu-play-btn .btn-text');
  const playBtnSub = document.querySelector('#menu-play-btn .btn-subtext');
  if (playBtnText) playBtnText.innerText = dict.play_btn;
  if (playBtnSub) playBtnSub.innerText = dict.play_sub;
  
  const storeBtnSpan = document.querySelector('#menu-store-btn span');
  if (storeBtnSpan) storeBtnSpan.innerText = dict.depot_btn;
  
  const settingsBtnSpan = document.querySelector('#menu-settings-btn span');
  if (settingsBtnSpan) settingsBtnSpan.innerText = dict.settings_btn;
  
  // Settings Screen
  const settingsTitle = document.querySelector('#screen-settings h2');
  if (settingsTitle) settingsTitle.innerText = dict.pref_title;
  
  const groupHeaders = document.querySelectorAll('#screen-settings h3');
  if (groupHeaders.length >= 5) {
    groupHeaders[0].innerText = dict.diff_rules;
    groupHeaders[1].innerText = dict.lang_label;
    groupHeaders[2].innerText = dict.themes_title;
    groupHeaders[3].innerText = dict.sound_effects;
    groupHeaders[4].innerText = dict.save_mgmt;
  }
  
  const optionLabels = document.querySelectorAll('#screen-settings label');
  optionLabels.forEach(lbl => {
    const text = lbl.innerText.trim();
    if (text.includes("Timer Difficulty") || text.includes("ตัวจับเวลา")) {
      lbl.innerText = dict.timer_diff;
    } else if (text.includes("Visual Theme") || text.includes("ธีมการแสดงผล")) {
      lbl.innerText = dict.vis_theme;
    } else if (lbl.getAttribute('for') === 'settings-sound') {
      lbl.innerText = dict.sound_effects;
    } else if (lbl.getAttribute('for') === 'settings-vibrate') {
      lbl.innerText = dict.vibration;
    } else if (text.includes("Select Language") || text.includes("เลือกภาษา")) {
      lbl.innerText = dict.lang_label;
    }
  });

  const resetBtn = document.querySelector('.danger-btn');
  if (resetBtn) resetBtn.innerText = dict.reset_prog;
  
  // Settings segmented control text
  const diffBtns = document.querySelectorAll('#difficulty-segments button');
  if (diffBtns.length >= 3) {
    diffBtns[0].innerText = dict.chill;
    diffBtns[1].innerText = dict.normal;
    diffBtns[2].innerText = dict.expert;
  }
  
  const themeBtns = document.querySelectorAll('#theme-segments button');
  if (themeBtns.length >= 2) {
    themeBtns[0].innerText = dict.dark_mode;
    themeBtns[1].innerText = dict.bright_mode;
  }
  
  const langBtns = document.querySelectorAll('#lang-segments button');
  if (langBtns.length >= 2) {
    langBtns[0].innerText = dict.lang_en;
    langBtns[1].innerText = dict.lang_th;
  }

  // Depot / Store Screen
  const storeTitle = document.querySelector('#screen-store h2');
  if (storeTitle) storeTitle.innerText = dict.depot_title;
  
  const freeToggleLabel = document.querySelector('.store-header label');
  if (freeToggleLabel) {
    const textNode = freeToggleLabel.querySelector('span') || freeToggleLabel;
    if (textNode) textNode.innerText = dict.free_play;
  }
  
  const paintTitle = document.querySelector('.paint-selection h3');
  if (paintTitle) paintTitle.innerText = dict.paint_job;
  
  // Dialog / Modals
  const winTitle = document.querySelector('#dialog-win h2');
  if (winTitle) winTitle.innerText = dict.victory;
  
  const winContinue = document.querySelector('#dialog-win .primary-btn');
  if (winContinue) winContinue.innerText = dict.continue_btn;
  
  const winHome = document.querySelector('#dialog-win .secondary-btn');
  if (winHome) winHome.innerText = dict.return_depot;
  
  const crashTitle = document.querySelector('#dialog-crash h2');
  if (crashTitle) crashTitle.innerText = dict.oh_no;
  
  const crashBtns = document.querySelectorAll('#dialog-crash button');
  if (crashBtns.length >= 3) {
    crashBtns[0].innerText = dict.retry_lvl;
    crashBtns[1].innerText = dict.return_depot;
    crashBtns[2].innerText = dict.return_map;
  }
  
  const secretTitle = document.querySelector('#dialog-secret h2');
  if (secretTitle) secretTitle.innerText = dict.legend_unlocked;
  
  const secretMsg = document.querySelector('#dialog-secret .modal-msg');
  if (secretMsg) {
    secretMsg.innerText = (lang === 'th') 
      ? "สุดยอดมาก! คุณเก่งที่สุดที่ผ่านครบทั้ง 500 เลเวล! ปลดล็อกสองหัวรถจักรลับในตำนานให้ใช้งานได้ฟรีแล้ว:"
      : "Incredible job! You have cleared all 500 levels! You unlocked the secret engines:";
  }
  
  const secretVisit = document.querySelector('#dialog-secret .primary-btn');
  if (secretVisit) secretVisit.innerText = dict.visit_depot;
  
  // Translate labels in details panel of Depot
  const statLabels = document.querySelectorAll('.train-details-panel .stat-row span:first-child');
  if (statLabels.length >= 2) {
    statLabels[0].innerText = (lang === 'th') ? "จำกัดเวลา:" : "Time Limit:";
    statLabels[1].innerText = (lang === 'th') ? "โบนัสเหรียญ:" : "Coin Multiplier:";
  }
  const paintLabel = document.querySelector('.paint-label');
  if (paintLabel) {
    paintLabel.innerText = (lang === 'th') ? "ทำสีตัวถังรถไฟใหม่:" : "Repaint Engine:";
  }
  
  // Sync map title/details if visible
  if (gameState.currentScreen === 'map') {
    renderMapScreen();
  }
  // Sync active depot screen if visible
  if (gameState.currentScreen === 'store') {
    renderStoreScreen();
  }
}
