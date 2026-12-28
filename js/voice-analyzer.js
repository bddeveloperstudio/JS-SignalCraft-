import { bindToolGate, trackPageVisit } from "./main.js";

trackPageVisit("voice-analyzer", "Voice Analyzer", location.href);

let audioCtx, analyser, rafId, mediaStream, recognition;

function drawLoop() {
  const canvas = document.getElementById("wave-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = canvas.clientWidth || 700;
  const len = analyser.frequencyBinCount;
  const wave = new Uint8Array(len);
  const freq = new Uint8Array(len);

  const render = () => {
    rafId = requestAnimationFrame(render);
    analyser.getByteTimeDomainData(wave);
    analyser.getByteFrequencyData(freq);

    ctx.fillStyle = "#060b16";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let sumSq = 0;
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#00e5ff";
    ctx.beginPath();
    for (let i = 0; i < len; i++) {
      const v = (wave[i] - 128) / 128;
      sumSq += v * v;
      const x = (i / len) * canvas.width;
      const y = canvas.height * 0.5 + v * canvas.height * 0.42;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();

    let maxBin = 0;
    for (let i = 1; i < len; i++) if (freq[i] > freq[maxBin]) maxBin = i;
    const hz = Math.round((maxBin * (audioCtx.sampleRate / 2)) / len);
    const rms = Math.sqrt(sumSq / len).toFixed(3);
    document.getElementById("audio-metrics").textContent = `RMS: ${rms} | Dominant Freq: ${hz} Hz`;
  };
  render();
}

function startSpeech() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;
  recognition = new SR();
  recognition.lang = document.getElementById("speech-lang").value;
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.onresult = (e) => {
    let text = "";
    for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript + " ";
    document.getElementById("transcript-box").value = text.trim();
  };
  recognition.start();
}

function stopAll() {
  cancelAnimationFrame(rafId);
  recognition?.stop();
  mediaStream?.getTracks().forEach((t) => t.stop());
  audioCtx?.close();
}

bindToolGate("voiceAnalyzer", (tool) => {
  document.getElementById("tool-heading").textContent = tool.title;

  document.getElementById("mic-start-btn").onclick = async () => {
    stopAll();
    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const src = audioCtx.createMediaStreamSource(mediaStream);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 1024;
    src.connect(analyser);
    startSpeech();
    drawLoop();
  };

  document.getElementById("mic-stop-btn").onclick = stopAll;

  document.getElementById("audio-file-input").onchange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopAll();
    const audio = new Audio(URL.createObjectURL(file));
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const src = audioCtx.createMediaElementSource(audio);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 1024;
    src.connect(analyser);
    analyser.connect(audioCtx.destination);
    await audio.play();
    drawLoop();
  };
});