/**
 * FlowFoundry AI - Client-side Interactive Engine
 * Controls: Neural canvas, WhatsApp newsletter flow, ROI calculator, 
 * live workflow simulator, audio visualizer, and dynamic contact flows.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Official FlowFoundry contact details
  const FLOWFOUNDRY_PHONE = "917330937354";
  const FLOWFOUNDRY_EMAIL = "flowfoundry.aisolutions@gmail.com";

  /* ==========================================================================
     1. NEURAL PARTICLE CANVAS BACKGROUND
     ========================================================================== */
  const canvas = document.getElementById("neuralCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width, height;
    let particles = [];
    let mouse = { x: null, y: null, maxDist: 120 };

    const resizeCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.radius = Math.random() * 2 + 1;
        this.color = Math.random() > 0.4 ? "#00e5ff" : "#8b5cf6";
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse interaction
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.maxDist) {
            const force = (mouse.maxDist - dist) / mouse.maxDist;
            this.x -= (dx / dist) * force * 1.5;
            this.y -= (dy / dist) * force * 1.5;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const particleCount = Math.min(Math.floor((width * height) / 18000), 55);
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const animateParticles = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw particle links
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const alpha = (1 - dist / 130) * 0.22;
            ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.shadowBlur = 0;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animateParticles);
    };

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener("mouseleave", () => {
      mouse.x = null;
      mouse.y = null;
    });

    resizeCanvas();
    animateParticles();
  }

  /* ==========================================================================
     2. NAVBAR SCROLL & ACTIVE STATES
     ========================================================================== */
  const navbar = document.getElementById("mainNavbar");
  const navbarCollapse = document.getElementById("navbarContent");
  const navLinks = document.querySelectorAll("#navbarContent a:not(.dropdown-toggle)");

  const handleScroll = () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 25);
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992 && navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });

  /* ==========================================================================
     3. REVEAL ANIMATIONS ON SCROLL
     ========================================================================== */
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  /* ==========================================================================
     4. WHATSAPP & EMAIL NEWSLETTER FLOW
     ========================================================================== */
  const topicChips = document.querySelectorAll("#topicChips .topic-chip");
  const whatsappSubscribeBtn = document.getElementById("whatsappSubscribeBtn");
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterStatus = document.getElementById("newsletterStatus");
  const newsNameInput = document.getElementById("newsName");
  const newsEmailInput = document.getElementById("newsEmail");
  const newsWhatsAppInput = document.getElementById("newsWhatsApp");

  // Topic chip multi-select toggle
  topicChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("active");
    });
  });

  const getSelectedTopics = () => {
    const activeChips = document.querySelectorAll("#topicChips .topic-chip.active");
    if (activeChips.length === 0) return "All AI Automation Tracks";
    return Array.from(activeChips)
      .map((c) => c.getAttribute("data-topic"))
      .join(", ");
  };

  const showToast = (message, isError = false) => {
    const toastEl = document.getElementById("liveToast");
    const toastMsg = document.getElementById("toastMessage");
    if (toastEl && toastMsg) {
      toastMsg.innerHTML = isError
        ? `<i class="fa-solid fa-triangle-exclamation text-danger"></i> ${message}`
        : `<i class="fa-solid fa-circle-check text-cyan"></i> ${message}`;
      const toast = new bootstrap.Toast(toastEl, { delay: 4500 });
      toast.show();
    }
  };

  // WhatsApp VIP Subscription Action
  if (whatsappSubscribeBtn) {
    whatsappSubscribeBtn.addEventListener("click", () => {
      const email = newsEmailInput ? newsEmailInput.value.trim() : "";
      const name = newsNameInput ? newsNameInput.value.trim() : "";
      const userPhone = newsWhatsAppInput ? newsWhatsAppInput.value.trim() : "";
      const topics = getSelectedTopics();

      // If email is provided, validate it
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (newsletterStatus) {
          newsletterStatus.className = "mt-3 p-3 rounded-3 bg-danger-subtle text-danger font-sm";
          newsletterStatus.textContent = "Please enter a valid email address.";
          newsletterStatus.classList.remove("d-none");
        }
        newsEmailInput.focus();
        return;
      }

      // Format custom WhatsApp pre-filled message
      let message = `Hi FlowFoundry AI! 🚀\n\nI would like to subscribe to the VIP AI Newsletter & Workflow Briefing.\n\n`;
      if (email) message += `📧 Email: ${email}\n`;
      if (name) message += `👤 Name: ${name}\n`;
      if (userPhone) message += `📱 Phone: ${userPhone}\n`;
      message += `🎯 Selected Topics: ${topics}\n\n`;
      message += `Please send me the weekly AI blueprints and the free automation starter kit!`;

      const encodedMsg = encodeURIComponent(message);
      const waUrl = `https://wa.me/${FLOWFOUNDRY_PHONE}?text=${encodedMsg}`;

      if (newsletterStatus) {
        newsletterStatus.className = "mt-3 p-3 rounded-3 bg-green-subtle text-green font-sm";
        newsletterStatus.innerHTML = `<i class="fa-brands fa-whatsapp me-1"></i> Opening WhatsApp with your VIP subscription details... Welcome aboard!`;
        newsletterStatus.classList.remove("d-none");
      }

      showToast("Redirecting to FlowFoundry WhatsApp Hub (+91 7330937354)...");
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  // Email Subscription Action (Form Submit)
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = newsEmailInput ? newsEmailInput.value.trim() : "";
      const name = newsNameInput ? newsNameInput.value.trim() : "Subscriber";
      const userPhone = newsWhatsAppInput ? newsWhatsAppInput.value.trim() : "Not provided";
      const topics = getSelectedTopics();

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (newsletterStatus) {
          newsletterStatus.className = "mt-3 p-3 rounded-3 bg-danger-subtle text-danger font-sm";
          newsletterStatus.textContent = "Please provide a valid email address to subscribe.";
          newsletterStatus.classList.remove("d-none");
        }
        if (newsEmailInput) newsEmailInput.focus();
        return;
      }

      const subject = encodeURIComponent(`Newsletter Subscription: ${name}`);
      const body = encodeURIComponent(
        `Hi FlowFoundry AI Team,\n\nPlease add me to your VIP AI newsletter and updates.\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `WhatsApp Number: ${userPhone}\n` +
        `Interests: ${topics}\n\n` +
        `Sent via FlowFoundry AI Web Platform.`
      );

      if (newsletterStatus) {
        newsletterStatus.className = "mt-3 p-3 rounded-3 bg-cyan-subtle text-cyan font-sm";
        newsletterStatus.innerHTML = `<i class="fa-solid fa-envelope-circle-check me-1"></i> Opening email client to finalize your subscription to FlowFoundry AI.`;
        newsletterStatus.classList.remove("d-none");
      }

      showToast("Preparing your subscription email to flowfoundry.aisolutions@gmail.com...");
      window.location.href = `mailto:${FLOWFOUNDRY_EMAIL}?subject=${subject}&body=${body}`;
    });
  }

  /* ==========================================================================
     5. INTERACTIVE ROI CALCULATOR
     ========================================================================== */
  const teamSizeSlider = document.getElementById("teamSizeSlider");
  const hoursSlider = document.getElementById("hoursSlider");
  const rateSlider = document.getElementById("rateSlider");

  const teamSizeVal = document.getElementById("teamSizeVal");
  const hoursVal = document.getElementById("hoursVal");
  const rateVal = document.getElementById("rateVal");

  const annualSavingsVal = document.getElementById("annualSavingsVal");
  const hoursSavedVal = document.getElementById("hoursSavedVal");
  const roiMultiplierVal = document.getElementById("roiMultiplierVal");
  const roiWhatsAppBtn = document.getElementById("roiWhatsAppBtn");

  const calculateROI = () => {
    if (!teamSizeSlider || !hoursSlider || !rateSlider) return;

    const team = parseInt(teamSizeSlider.value, 10);
    const weeklyHours = parseInt(hoursSlider.value, 10);
    const rate = parseInt(rateSlider.value, 10);

    // Update slider badges
    if (teamSizeVal) teamSizeVal.textContent = `${team} ${team === 1 ? "member" : "members"}`;
    if (hoursVal) hoursVal.textContent = `${weeklyHours} hrs/week`;
    if (rateVal) rateVal.textContent = `$${rate} / hr`;

    // Calculations:
    // Total manual repetitive hours per year = team * weeklyHours * 52
    // FlowFoundry typically automates ~80% of repetitive workflows
    const totalYearHours = team * weeklyHours * 52;
    const hoursSaved = Math.round(totalYearHours * 0.80);
    const annualSavings = Math.round(hoursSaved * rate);

    // Dynamic ROI multiplier based on scale
    const multiplier = Math.min((4.5 + (team * 0.8) + (weeklyHours * 0.12)), 16.5).toFixed(1);

    if (annualSavingsVal) annualSavingsVal.textContent = annualSavings.toLocaleString("en-US");
    if (hoursSavedVal) hoursSavedVal.textContent = `${hoursSaved.toLocaleString("en-US")} hrs`;
    if (roiMultiplierVal) roiMultiplierVal.textContent = `${multiplier}x`;

    // Update WhatsApp pre-filled link with these calculated figures
    if (roiWhatsAppBtn) {
      const msg = encodeURIComponent(
        `Hi FlowFoundry AI! 📊\n\nI used your ROI calculator on the website.\n` +
        `• Team Size: ${team} members\n` +
        `• Repetitive Hours: ${weeklyHours} hrs/week\n` +
        `• Average Hourly Rate: $${rate}/hr\n` +
        `• Projected Annual Savings: $${annualSavings.toLocaleString("en-US")}\n\n` +
        `I would like to schedule a free automation audit to claim these savings.`
      );
      roiWhatsAppBtn.href = `https://wa.me/${FLOWFOUNDRY_PHONE}?text=${msg}`;
    }
  };

  if (teamSizeSlider && hoursSlider && rateSlider) {
    teamSizeSlider.addEventListener("input", calculateROI);
    hoursSlider.addEventListener("input", calculateROI);
    rateSlider.addEventListener("input", calculateROI);
    calculateROI();
  }
 
  const runSimBtn = document.getElementById("runSimBtn");
  const resetSimBtn = document.getElementById("resetSimBtn");
  const simBtnIcon = document.getElementById("simBtnIcon");
  const simBtnText = document.getElementById("simBtnText");
  const simTerminalBody = document.getElementById("simTerminalBody");
  const simExecutionTimer = document.getElementById("simExecutionTimer");

  const simStep1 = document.getElementById("simStep1");
  const simStep2 = document.getElementById("simStep2");
  const simStep3 = document.getElementById("simStep3");
  const simArrow1 = document.getElementById("simArrow1");
  const simArrow2 = document.getElementById("simArrow2");

  let isSimulating = false;
  let simTimerInterval = null;

  const appendTerminalLog = (text, type = "info") => {
    if (!simTerminalBody) return;
    const line = document.createElement("div");
    line.className = "term-line";

    const timestamp = new Date().toLocaleTimeString();
    let prefix = `<span class="text-muted">[${timestamp}]</span> `;

    if (type === "trigger") {
      prefix += `<span class="text-green">[TRIGGER]</span> `;
    } else if (type === "ai") {
      prefix += `<span class="text-purple">[REASONING]</span> `;
    } else if (type === "rag") {
      prefix += `<span class="text-cyan">[VECTOR-RAG]</span> `;
    } else if (type === "action") {
      prefix += `<span class="text-mint">[DISPATCH]</span> `;
    } else if (type === "done") {
      prefix += `<span class="text-warning">[SUCCESS]</span> `;
    }

    line.innerHTML = `${prefix}${text}`;
    simTerminalBody.appendChild(line);
    simTerminalBody.scrollTop = simTerminalBody.scrollHeight;
  };

  const resetSimulator = () => {
    isSimulating = false;
    clearInterval(simTimerInterval);
    if (simExecutionTimer) simExecutionTimer.textContent = "0.00s";
    if (simBtnIcon) simBtnIcon.className = "fa-solid fa-play";
    if (simBtnText) simBtnText.textContent = "Run Live Simulation";
    if (runSimBtn) runSimBtn.disabled = false;

    [simStep1, simStep2, simStep3].forEach((node) => {
      if (node) {
        node.className = "sim-node";
        const status = node.querySelector(".sim-node-status");
        if (status) status.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Idle`;
      }
    });

    if (simArrow1) simArrow1.classList.remove("active");
    if (simArrow2) simArrow2.classList.remove("active");

    if (simTerminalBody) {
      simTerminalBody.innerHTML = `
        <div class="term-line text-muted">[SYSTEM] FlowFoundry Autonomous Engine v2.4 initialized. Ready to execute pipeline.</div>
        <div class="term-line text-cyan">[IDLE] Press "Run Live Simulation" to test.</div>
      `;
    }
  };

  if (resetSimBtn) {
    resetSimBtn.addEventListener("click", resetSimulator);
  }

  if (runSimBtn) {
    runSimBtn.addEventListener("click", () => {
      if (isSimulating) return;
      isSimulating = true;
      runSimBtn.disabled = true;
      if (simBtnIcon) simBtnIcon.className = "fa-solid fa-circle-notch fa-spin";
      if (simBtnText) simBtnText.textContent = "Simulating Flow...";

      if (simTerminalBody) simTerminalBody.innerHTML = "";
      let startTime = Date.now();
      simTimerInterval = setInterval(() => {
        const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
        if (simExecutionTimer) simExecutionTimer.textContent = `${elapsed}s`;
      }, 50);

      // Sequence 1: Inbound Lead
      appendTerminalLog("Webhook listener caught incoming lead from WhatsApp (+1 415-***-9024)", "trigger");
      if (simStep1) {
        simStep1.classList.add("active");
        simStep1.querySelector(".sim-node-status").innerHTML = `<i class="fa-solid fa-bolt text-cyan"></i> Ingesting payload...`;
      }

      setTimeout(() => {
        if (simStep1) {
          simStep1.classList.remove("active");
          simStep1.classList.add("completed");
          simStep1.querySelector(".sim-node-status").innerHTML = `<i class="fa-solid fa-check text-green"></i> Captured (18ms)`;
        }
        if (simArrow1) simArrow1.classList.add("active");

        // Sequence 2: AI Reasoning & RAG
        appendTerminalLog("Routing payload to FlowFoundry AI Agent reasoning pipeline...", "ai");
        if (simStep2) {
          simStep2.classList.add("active");
          simStep2.querySelector(".sim-node-status").innerHTML = `<i class="fa-solid fa-brain text-purple"></i> Analyzing intent...`;
        }

        setTimeout(() => {
          appendTerminalLog("Extracted entities: { intent: 'Schedule Demo', vertical: 'FinTech', urgency: 'High' }", "ai");
          appendTerminalLog("Queried Vector Knowledge Base (pgvector) in 42ms with similarity score 0.94", "rag");

          if (simStep2) {
            simStep2.classList.remove("active");
            simStep2.classList.add("completed");
            simStep2.querySelector(".sim-node-status").innerHTML = `<i class="fa-solid fa-check text-green"></i> Processed (76ms)`;
          }
          if (simArrow2) simArrow2.classList.add("active");

          // Sequence 3: Execution & Voice Calling
          appendTerminalLog("Dispatched autonomous outbound AI Voice Agent call to prospect", "action");
          appendTerminalLog("Created deal card in HubSpot CRM & notified founder Slack channel #vip-leads", "action");

          if (simStep3) {
            simStep3.classList.add("active");
            simStep3.querySelector(".sim-node-status").innerHTML = `<i class="fa-solid fa-phone text-cyan"></i> Executing actions...`;
          }

          setTimeout(() => {
            if (simStep3) {
              simStep3.classList.remove("active");
              simStep3.classList.add("completed");
              simStep3.querySelector(".sim-node-status").innerHTML = `<i class="fa-solid fa-check text-green"></i> 100% Completed`;
            }

            appendTerminalLog("Simulation finished with 0 errors. Total latency: 312ms. ROI value created.", "done");
            clearInterval(simTimerInterval);
            isSimulating = false;
            runSimBtn.disabled = false;
            if (simBtnIcon) simBtnIcon.className = "fa-solid fa-play";
            if (simBtnText) simBtnText.textContent = "Run Simulation Again";
            showToast("Workflow simulation completed in 312ms!");
          }, 1100);

        }, 1200);

      }, 900);
    });
  }

  /* ==========================================================================
     7. SAMPLE VOICE AGENT AUDIO SIMULATOR
     ========================================================================== */
  const voicePlayBtn = document.getElementById("voicePlayBtn");
  const voicePlayIcon = document.getElementById("voicePlayIcon");
  const waveformBars = document.getElementById("waveformBars");
  const voiceStatus = document.getElementById("voiceStatus");
  const voiceTimer = document.getElementById("voiceTimer");

  let isPlayingVoice = false;
  let voiceInterval = null;
  let voiceSeconds = 0;
  let audioCtx = null;

  // Synthesize futuristic gentle chime using Web Audio API
  const playChime = () => {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880.00, audioCtx.currentTime + 0.25); // A5

      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.36);
    } catch (e) {
      // AudioContext unavailable or blocked by browser
    }
  };

  if (voicePlayBtn) {
    voicePlayBtn.addEventListener("click", () => {
      if (isPlayingVoice) {
        // Stop
        isPlayingVoice = false;
        clearInterval(voiceInterval);
        if (voicePlayIcon) voicePlayIcon.className = "fa-solid fa-play";
        if (waveformBars) waveformBars.classList.remove("playing");
        if (voiceStatus) voiceStatus.textContent = "Paused";
      } else {
        // Play
        isPlayingVoice = true;
        playChime();
        if (voicePlayIcon) voicePlayIcon.className = "fa-solid fa-pause";
        if (waveformBars) waveformBars.classList.add("playing");
        if (voiceStatus) voiceStatus.textContent = "Speaking...";

        voiceInterval = setInterval(() => {
          voiceSeconds++;
          const formatted = `0:${voiceSeconds < 10 ? "0" + voiceSeconds : voiceSeconds}`;
          if (voiceTimer) voiceTimer.textContent = `${formatted} / 0:15`;

          if (voiceSeconds >= 15) {
            clearInterval(voiceInterval);
            isPlayingVoice = false;
            voiceSeconds = 0;
            if (voicePlayIcon) voicePlayIcon.className = "fa-solid fa-play";
            if (waveformBars) waveformBars.classList.remove("playing");
            if (voiceStatus) voiceStatus.textContent = "Completed";
            if (voiceTimer) voiceTimer.textContent = `0:00 / 0:15`;
          }
        }, 1000);
      }
    });
  }

  /* ==========================================================================
     8. FLOATING WHATSAPP CHAT POPUP
     ========================================================================== */
  const floatingWhatsAppBtn = document.getElementById("floatingWhatsAppBtn");
  const whatsappPopup = document.getElementById("whatsappPopup");
  const closeWhatsAppPopup = document.getElementById("closeWhatsAppPopup");
  const quickPromptChips = document.querySelectorAll(".quick-chip-btn");
  const quickWhatsAppInput = document.getElementById("quickWhatsAppInput");
  const sendQuickWhatsAppBtn = document.getElementById("sendQuickWhatsAppBtn");

  if (floatingWhatsAppBtn && whatsappPopup) {
    floatingWhatsAppBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      whatsappPopup.classList.toggle("d-none");
      if (!whatsappPopup.classList.contains("d-none") && quickWhatsAppInput) {
        quickWhatsAppInput.focus();
      }
    });
  }

  if (closeWhatsAppPopup && whatsappPopup) {
    closeWhatsAppPopup.addEventListener("click", () => {
      whatsappPopup.classList.add("d-none");
    });
  }

  // Close popup if clicking outside
  document.addEventListener("click", (e) => {
    if (whatsappPopup && !whatsappPopup.contains(e.target) && e.target !== floatingWhatsAppBtn) {
      whatsappPopup.classList.add("d-none");
    }
  });

  const sendWhatsAppMessage = (text) => {
    if (!text) return;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${FLOWFOUNDRY_PHONE}?text=${encoded}`, "_blank", "noopener,noreferrer");
    if (whatsappPopup) whatsappPopup.classList.add("d-none");
  };

  quickPromptChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const promptText = chip.getAttribute("data-text");
      sendWhatsAppMessage(promptText);
    });
  });

  if (sendQuickWhatsAppBtn && quickWhatsAppInput) {
    sendQuickWhatsAppBtn.addEventListener("click", () => {
      const val = quickWhatsAppInput.value.trim();
      if (val) {
        sendWhatsAppMessage(val);
        quickWhatsAppInput.value = "";
      }
    });

    quickWhatsAppInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const val = quickWhatsAppInput.value.trim();
        if (val) {
          sendWhatsAppMessage(val);
          quickWhatsAppInput.value = "";
        }
      }
    });
  }

  /* ==========================================================================
     9. CONTACT FORM SUBMISSION
     ========================================================================== */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      e.stopPropagation();

      const hp = document.getElementById("website_hp");
      if (hp && hp.value) return; // Honeypot catch

      const nameEl = document.getElementById("name");
      const emailEl = document.getElementById("email");
      const serviceEl = document.getElementById("serviceSelect");
      const messageEl = document.getElementById("message");

      const name = nameEl ? nameEl.value.trim() : "";
      const email = emailEl ? emailEl.value.trim() : "";
      const service = serviceEl ? serviceEl.value : "AI Solutions";
      const message = messageEl ? messageEl.value.trim() : "";

      if (!name || !email || !message) {
        contactForm.classList.add("was-validated");
        if (formStatus) {
          formStatus.textContent = "Please fill in all required fields.";
          formStatus.style.color = "#ff6b81";
        }
        return;
      }

      const subject = encodeURIComponent(`Project Inquiry from ${name} - ${service}`);
      const body = encodeURIComponent(
        `Name: ${name}\n` +
        `Work Email: ${email}\n` +
        `Primary Solution: ${service}\n\n` +
        `Project Goals & Details:\n${message}\n\n` +
        `Sent from FlowFoundry AI Web Platform.`
      );

      if (formStatus) {
        formStatus.textContent = "Opening your email app with the message prepared...";
        formStatus.style.color = "#5ff0ce";
      }

      showToast("Opening email to flowfoundry.aisolutions@gmail.com...");
      window.location.href = `mailto:${FLOWFOUNDRY_EMAIL}?subject=${subject}&body=${body}`;
    });
  }
});
