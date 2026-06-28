// Audio Controller using Web Audio API for custom sound design
class HackerAudio {
    constructor() {
        this.ctx = null;
        this.humNode = null;
        this.humGain = null;
    }

    init() {
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContextClass();
            this.startHum();
        } catch (e) {
            console.error("Web Audio API not supported", e);
        }
    }

    playBeep(freq, duration, type = 'sine', volume = 0.05) {
        if (!this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();
            osc.connect(gainNode);
            gainNode.connect(this.ctx.destination);
            
            osc.type = type;
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
            
            gainNode.gain.setValueAtTime(volume, this.ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
            
            osc.start();
            osc.stop(this.ctx.currentTime + duration);
        } catch (e) {
            console.error("Error playing beep", e);
        }
    }

    playKeytap() {
        if (!this.ctx) return;
        this.playBeep(800, 0.05, 'sine', 0.03);
    }

    playAlarm() {
        if (!this.ctx) return;
        this.playBeep(800, 0.15, 'sine', 0.05);
    }

    playSuccess() {
        if (!this.ctx) return;
        this.playBeep(800, 0.25, 'sine', 0.05);
    }

    playWipe() {
        if (!this.ctx) return;
        this.playBeep(800, 0.3, 'sine', 0.05);
    }

    startHum() {
        // Disabled background hum to keep audio strictly to clean beeps
    }

    stopHum() {
        // Hum is disabled
    }
}

const audio = new HackerAudio();

// Dom Elements
const clickPrompt = document.getElementById('clickPrompt');
const btnInit = document.getElementById('btnInit');
const consoleBody = document.getElementById('consoleBody');
const bootSequence = document.getElementById('bootSequence');
const dataStream = document.getElementById('dataStream');
const authOverlay = document.getElementById('authOverlay');
const decryptChar = document.getElementById('decryptChar');
const codeAttempt = document.getElementById('codeAttempt');
const grantStatus = document.getElementById('grantStatus');
const controlAccess = document.getElementById('controlAccess');
const progressFill = document.getElementById('progressFill');
const percentCount = document.getElementById('percentCount');
const fileList = document.getElementById('fileList');
const shutdownStage = document.getElementById('shutdownStage');
const countdownTimer = document.getElementById('countdownTimer');
const footerIP = document.getElementById('footerIP');
const footerClock = document.getElementById('footerClock');

// Config and constants
const IP_ADDRESSES = ['192.168.1.107', '10.0.12.83', '172.16.254.1', '192.168.0.45'];
const BOOT_LOGS = [
    { text: "INITIALIZING EXPLOIT DAEMON PROTOCOL v9.4.2...", type: "cyan" },
    { text: "SYSTEM DIAGNOSTICS: RUNNING...", type: "system" },
    { text: "CHECKING LOCAL INTERFACES...", type: "system" },
    { text: "CONNECTING TO SECURITY GATEWAY OVER PROXY...", type: "system" },
    { text: "GATEWAY IP DETECTED: [CONFIDENTIAL]", type: "warning" },
    { text: "SEARCHING FOR FIREWALL VULNERABILITIES...", type: "system" },
    { text: "VULNERABILITY FOUND: CVE-2024-3094 (Xz-utils Backdoor Payload)", type: "danger" },
    { text: "DEPLOYING EXPLOIT INJECTOR...", type: "cyan" },
    { text: "BYPASSING ASLR KERNEL COMPONENT...", type: "system" },
    { text: "ASLR BYPASSED. OFFSET LEAKED AT: 0xffffffff81e000d0", type: "success" },
    { text: "ESTABLISHING SSH BACKDOOR TUNNEL...", type: "system" },
    { text: "TUNNEL OPENED ON LOCAL PORT 4444.", type: "success" },
    { text: "DOWNLOADING STAGE-2 BINARY LOADERS...", type: "system" },
    { text: "STAGE-2 BINARIES COMPILED SUCCESSFULLY.", type: "success" },
    { text: "ELEVATING PRIVILEGES TO ROOT...", type: "cyan" },
    { text: "ROOT SHELL ACQUIRED. STARTING ENCRYPTION & DATA EXTRACTION...", type: "danger" }
];

const DATA_TEMPLATES = [
    "0x7fff5fbff610:  55 48 89 e5 48 83 ec 10 89 7d fc 48 89 75 f0 48",
    "0x7fff5fbff620:  8b 7d f0 e8 8f ff ff ff 48 8b 45 f0 48 8b 00 48",
    "Executing: sys_execve(\"/bin/sh\", [\"/bin/sh\", \"-i\"], NULL)",
    "Bypassing Stack Canary protection via Heap Spray...",
    "Poisoning kernel memory lookup tables...",
    "Retrieved Shadow file fragment: root:$6$Z9s7y...:19024:0:99999:7:::",
    "Scanning user profiles directory structure...",
    "Memory corruption: overwriting RIP register at 0x7fff5fbff628",
    "gdb-peda$ x/12x $esp => 0x0000000000000000 0x00007fff5fbff628",
    "WPA2 handshake captured. Attempting GPU-accelerated crunching...",
    "Bypassing system keyring storage locks...",
    "Injecting code injection payload into Chrome renderer process...",
    "Wiping security logging system: /var/log/secure, /var/log/audit",
    "Found active AWS access token: AKIAIOSFODNN7EXAMPLE",
    "Root filesystem mounted. Enumerating sensitive system resources...",
    "CRITICAL: System call hijacked. Rerouting network telemetry.",
    "Bypassing antivirus heuristic detection...",
    "Decrypting file headers: AES-256 key found at 0x00c4f800",
    "Hijacking local system socket... STAGE-3 payload compiled.",
    "Dumping SQLite browser database files: Cookies, History, Logins",
    "Injecting dynamic library (dylib) inject.so to bypass macOS gatekeeper..."
];

const FILES_TO_STEAL = [
    "~/.ssh/id_rsa",
    "~/.ssh/known_hosts",
    "~/Library/Application Support/Google/Chrome/Default/Login Data",
    "~/Documents/Financials/tax_return_2025.pdf",
    "~/Documents/Personal/passwords.txt",
    "~/Downloads/credentials.json",
    "/etc/shadow",
    "/etc/passwd",
    "~/Documents/Work/API_KEYS.env",
    "~/.bash_history",
    "~/.zsh_history",
    "~/Library/Keychains/login.keychain-db",
    "~/Desktop/backup_keys.key",
    "~/Pictures/Camera_Roll/ID_scan.jpg",
    "~/Library/Application Support/Firefox/Profiles/key4.db"
];

const HEX_CHARS = "0123456789ABCDEF";

// Initialize page
function initPage() {
    // Clock setup
    setInterval(updateClock, 1000);
    updateClock();

    // IP address setup
    const randIP = IP_ADDRESSES[Math.floor(Math.random() * IP_ADDRESSES.length)];
    footerIP.textContent = `IP: ${randIP}`;

    // Add button click listener to unlock Web Audio API
    btnInit.addEventListener('click', () => {
        clickPrompt.classList.remove('active');
        audio.init();
        audio.playSuccess();
        startStage1();
    });
}

function updateClock() {
    const now = new Date();
    const pad = (n) => n.toString().padStart(2, '0');
    footerClock.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

// STAGE 1: Boot/Initiating sequence
function startStage1() {
    let index = 0;
    bootSequence.classList.add('active');

    function printNextLog() {
        if (index < BOOT_LOGS.length) {
            const log = BOOT_LOGS[index];
            const p = document.createElement('div');
            p.className = `line ${log.type}`;
            p.innerHTML = `<span style="color: #66ff66;">[+]</span> ${log.text}`;
            bootSequence.appendChild(p);
            consoleBody.scrollTop = consoleBody.scrollHeight;
            
            // Beep sound based on severity
            if (log.type === 'danger') {
                audio.playAlarm();
            } else {
                audio.playKeytap();
            }
            
            index++;
            const delay = 150 + Math.random() * 250;
            setTimeout(printNextLog, delay);
        } else {
            // Stage 1 finished. Introduce Stage 2
            setTimeout(() => {
                const header = document.createElement('div');
                header.className = "line cyan cursor";
                header.innerHTML = "\n>>> INITIATING RAPID MEMORY SCANNER INTERACTION PROTOCOLS...";
                bootSequence.appendChild(header);
                consoleBody.scrollTop = consoleBody.scrollHeight;
                audio.playSuccess();
                
                setTimeout(() => {
                    bootSequence.classList.remove('active');
                    startStage2();
                }, 1500);
            }, 1000);
        }
    }

    setTimeout(printNextLog, 500);
}

// STAGE 2: Rapid code stream
function startStage2() {
    dataStream.classList.add('active');
    let lineCount = 0;
    const maxLines = 150;
    
    const streamInterval = setInterval(() => {
        // Render 2 lines per tick to make it extremely fast and chaotic
        for (let i = 0; i < 2; i++) {
            const template = DATA_TEMPLATES[Math.floor(Math.random() * DATA_TEMPLATES.length)];
            const randomAddon = `[MEM: 0x${(Math.random()*0xFFFFFFFF).toString(16).toUpperCase().substring(0,8)}]`;
            const p = document.createElement('div');
            p.className = `line ${Math.random() > 0.8 ? 'warning' : 'system'}`;
            p.textContent = `[${lineCount}] ${randomAddon} - ${template}`;
            dataStream.appendChild(p);
            lineCount++;
        }
        
        consoleBody.scrollTop = consoleBody.scrollHeight;
        audio.playKeytap();

        // Stop stream after ~10 seconds (roughly 100 ticks of 100ms)
        if (lineCount >= maxLines) {
            clearInterval(streamInterval);
            
            // Success indicator before overlay
            const finishLine = document.createElement('div');
            finishLine.className = "line danger";
            finishLine.textContent = "\n[CRITICAL ERROR] MEMORY MAP FULL. SECURITY PRIVILEGE VIOLATION DETECTED.";
            dataStream.appendChild(finishLine);
            consoleBody.scrollTop = consoleBody.scrollHeight;
            audio.playAlarm();

            setTimeout(() => {
                startStage3();
            }, 1200);
        }
    }, 90);
}

// STAGE 3: Authorization Bypass Popup
function startStage3() {
    authOverlay.classList.add('active');
    
    // Simulate decrypt spinner numbers changing
    let decryptTimer = 0;
    const decryptDuration = 4500; // 4.5 seconds
    const decryptTickRate = 70;
    
    const attempts = [
        "COMPILING PAYLOAD HEADERS...",
        "INJECTING OVERFLOW RET-ADDR...",
        "POISONING PRIVILEGE HANDLERS...",
        "EXPLOITING CORRUPTED PTR VECTOR...",
        "TEMPORARY KEY DECRYPTION...",
        "BYPASSING ADMIN CHALLENGE...",
        "INJECTING ACCESS TOKEN..."
    ];

    const decryptInterval = setInterval(() => {
        decryptTimer += decryptTickRate;
        
        // Change spinner letter
        decryptChar.textContent = HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)];
        
        // Random sound click for decoding
        audio.playBeep(800 + Math.random() * 400, 0.03, 'sine', 0.01);
        
        // Update console attempt string
        if (Math.random() > 0.7) {
            const currentAttempt = attempts[Math.floor(Math.random() * attempts.length)];
            codeAttempt.textContent = `[DECRYPT] ${currentAttempt} 0x${Math.floor(Math.random() * 9999).toString(16).toUpperCase()}`;
        }

        if (decryptTimer >= decryptDuration) {
            clearInterval(decryptInterval);
            
            // Access Granted sequence
            audio.playSuccess();
            grantStatus.textContent = "AUTHORIZATION GRANTED";
            grantStatus.style.color = "#00ff66";
            grantStatus.style.textShadow = "0 0 10px rgba(0, 255, 102, 0.8)";
            authOverlay.querySelector('.auth-modal').style.borderColor = "#00ff66";
            authOverlay.querySelector('.auth-modal').style.boxShadow = "0 0 30px rgba(0, 255, 102, 0.5)";
            
            setTimeout(() => {
                authOverlay.classList.remove('active');
                dataStream.classList.remove('active');
                startStage4();
            }, 1500);
        }
    }, decryptTickRate);
}

// STAGE 4: Control Access File copy
function startStage4() {
    controlAccess.classList.add('active');
    
    let progress = 0;
    let fileIndex = 0;
    const totalFiles = FILES_TO_STEAL.length;
    
    const progressInterval = setInterval(() => {
        progress += Math.floor(Math.random() * 3) + 1;
        if (progress > 100) progress = 100;
        
        // Update UI progress items
        progressFill.style.width = `${progress}%`;
        percentCount.textContent = `${progress}%`;
        
        // Feed files at intervals corresponding to progress
        const targetFileIndex = Math.floor((progress / 100) * totalFiles);
        while (fileIndex < targetFileIndex && fileIndex < totalFiles) {
            const fileName = FILES_TO_STEAL[fileIndex];
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item copied';
            fileItem.textContent = `EXFILTRATED: ${fileName}`;
            fileList.appendChild(fileItem);
            fileList.scrollTop = fileList.scrollHeight;
            
            audio.playBeep(1200 + fileIndex * 50, 0.05, 'triangle', 0.04);
            fileIndex++;
        }
        
        if (progress >= 100) {
            clearInterval(progressInterval);
            
            // Visual text alert update
            const p = document.createElement('div');
            p.className = 'line success';
            p.innerHTML = "\n>>> ALL USER SECURITY NODES RETRIEVED. CLOUD MIRROR SYNCED SUCCESSFULLY.";
            controlAccess.appendChild(p);
            consoleBody.scrollTop = consoleBody.scrollHeight;
            audio.playSuccess();
            
            setTimeout(() => {
                controlAccess.classList.remove('active');
                startStage5();
            }, 1800);
        }
    }, 120);
}

// STAGE 5: Self-Destruct and Close
function startStage5() {
    shutdownStage.classList.add('active');
    audio.playWipe();
    
    let timeRemaining = 5;
    countdownTimer.textContent = timeRemaining;
    
    const countdownInterval = setInterval(() => {
        timeRemaining--;
        if (timeRemaining >= 0) {
            countdownTimer.textContent = timeRemaining;
            audio.playAlarm();
        }
        
        if (timeRemaining < 0) {
            clearInterval(countdownInterval);
            triggerClose();
        }
    }, 1000);
}

function triggerClose() {
    // Stop backing audio hum
    audio.stopHum();
    
    // Play shutdown frequency sweep
    audio.playWipe();
    
    // Attempt automated tab closure
    const closed = window.close();
    
    // Fallback: browser security policy usually prevents window.close() unless opened via JS
    // In that case, glitch out screen to black with a terminal prompt showing connection closed.
    setTimeout(() => {
        // Render a clean glitch reset of the body
        document.body.innerHTML = `
            <div class="crt-overlay"></div>
            <div class="vignette"></div>
            <div class="scanlines"></div>
            <div style="
                background-color: #000; 
                color: #ff3333; 
                font-family: 'Fira Code', monospace; 
                height: 100vh; 
                width: 100vw; 
                padding: 40px; 
                display: flex; 
                flex-direction: column;
                justify-content: flex-start;
                box-sizing: border-box;
                text-shadow: 0 0 5px rgba(255, 51, 51, 0.7);
            ">
                <div style="font-weight: bold; margin-bottom: 20px; font-size: 1.2rem;">[SYS_FATAL] SHUTDOWN PROTOCOL TRIPPED</div>
                <div style="color: #888; margin-bottom: 10px;">[ 0.000000] Kernel panic - not syncing: VFS: Unable to mount root fs on unknown-block(0,0)</div>
                <div style="color: #888; margin-bottom: 10px;">[ 0.000104] CPU: 0 PID: 0 Comm: swapper/0 Not tainted 6.8.0-generic</div>
                <div style="color: #888; margin-bottom: 10px;">[ 0.000210] RIP: 0010:mount_block_root+0x1d/0x2cf</div>
                <div style="color: #ff3333; font-weight: bold; margin-bottom: 15px; font-size: 1.1rem; margin-top: 30px;">
                    CONNECTION CLOSED BY EXPLOIT TELEMETRY.
                </div>
                <div style="color: #33ff33; font-size: 1rem;" class="cursor">
                    YOU CAN NOW SAFELY CLOSE THIS BROWSER TAB.
                </div>
            </div>
        `;
        
        // Continuous minimal beeps to indicate dead terminal
        setInterval(() => {
            audio.playBeep(220, 0.05, 'sawtooth', 0.015);
        }, 3000);
    }, 500);
}

// Boot setup on loading
window.addEventListener('DOMContentLoaded', initPage);
