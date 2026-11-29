/**
 * ANUSHKA.OS — PORTFOLIO INTERACTION ENGINE
 * Vanilla JavaScript implementation for futuristic interactive UI,
 * starfield canvas, custom cyber cursor, terminal easter egg, and smooth controls.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. DYNAMIC SYSTEM DATA & FOOTER YEAR
     ========================================================================== */
  const currentYearEl = document.getElementById('currentYear');
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // Session Uptime Timer for ANUSHKA.OS status widget
  const sessionUptimeEl = document.getElementById('sessionUptime');
  if (sessionUptimeEl) {
    const startTime = Date.now();
    setInterval(() => {
      const elapsedSec = Math.floor((Date.now() - startTime) / 1000);
      const hours = String(Math.floor(elapsedSec / 3600)).padStart(2, '0');
      const mins = String(Math.floor((elapsedSec % 3600) / 60)).padStart(2, '0');
      const secs = String(elapsedSec % 60).padStart(2, '0');
      sessionUptimeEl.textContent = `${hours}:${mins}:${secs}`;
    }, 1000);
  }

  /* ==========================================================================
     2. AMBIENT BACKGROUND CANVAS (STARFIELD & PARTICLES)
     ========================================================================== */
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const particleCount = window.innerWidth < 768 ? 40 : 85;
    let mouse = { x: null, y: null, targetX: 0, targetY: 0 };
    let animationFrameId = null;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.baseX = this.x;
        this.baseY = this.y;
        this.size = Math.random() * 1.8 + 0.4;
        this.speedX = (Math.random() - 0.5) * 0.35;
        this.speedY = (Math.random() - 0.5) * 0.35;
        this.color = Math.random() > 0.4 ? 'rgba(167, 139, 250, ' : 'rgba(103, 232, 249, ';
        this.alpha = Math.random() * 0.6 + 0.15;
        this.pulseSpeed = Math.random() * 0.02 + 0.005;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Subtle pulsing of particle brightness
        this.alpha += this.pulseSpeed;
        if (this.alpha > 0.8 || this.alpha < 0.15) {
          this.pulseSpeed = -this.pulseSpeed;
        }

        // Screen wrap
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        // Subtle interactive mouse repulsion
        if (mouse.x !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 90;
          if (dist < maxDist) {
            const force = (maxDist - dist) / maxDist;
            this.x -= (dx / dist) * force * 1.5;
            this.y -= (dy / dist) * force * 1.5;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.alpha + ')';
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color + '0.5)';
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const drawConnectingLines = () => {
      const maxConnectDist = 110;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxConnectDist) {
            const lineAlpha = (1 - dist / maxConnectDist) * 0.12;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(167, 139, 250, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
    };

    const animateParticles = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      drawConnectingLines();

      animationFrameId = requestAnimationFrame(animateParticles);
    };

    window.addEventListener('resize', () => {
      resizeCanvas();
      initParticles();
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    // Check prefers-reduced-motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!motionQuery.matches) {
      resizeCanvas();
      initParticles();
      animateParticles();
    }

    // Pause when tab is inactive to preserve CPU / battery
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
      } else if (!motionQuery.matches) {
        animateParticles();
      }
    });
  }

  /* ==========================================================================
     3. CUSTOM FUTURISTIC CURSOR (DESKTOP)
     ========================================================================== */
  const cursorDot = document.querySelector('.custom-cursor-dot');
  const cursorRing = document.querySelector('.custom-cursor-ring');

  if (cursorDot && cursorRing && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    const renderCursorRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(renderCursorRing);
    };
    requestAnimationFrame(renderCursorRing);

    // Interactive hover triggers
    const hoverTargets = document.querySelectorAll(
      'a, button, input, .glass-card, .project-card, .skill-node, .quest-card, .btn-terminal-trigger'
    );
    hoverTargets.forEach((target) => {
      target.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      target.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  /* ==========================================================================
     4. NAVBAR & ACTIVE NAVIGATION LINK HIGHLIGHTING
     ========================================================================== */
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link, .mobile-menu-links .nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Highlight active section link
    const scrollPos = window.scrollY + 160;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  /* ==========================================================================
     5. MOBILE MENU TOGGLE
     ========================================================================== */
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileMenu = document.querySelector('.mobile-menu-overlay');

  if (mobileToggle && mobileMenu) {
    const toggleMenu = () => {
      const isOpen = mobileToggle.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    mobileToggle.addEventListener('click', toggleMenu);

    // Close when clicking any nav link
    const mobileLinks = mobileMenu.querySelectorAll('.nav-link, .btn-terminal-trigger');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mobileMenu.classList.contains('open')) {
          toggleMenu();
        }
      });
    });
  }

  /* ==========================================================================
     6. SCROLL REVEAL ANIMATIONS
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver not available
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  /* ==========================================================================
     7. HERO 3D TILT EFFECT
     ========================================================================== */
  const heroWindow = document.querySelector('.student-pass-card, .cyber-window');
  const heroWrapper = document.querySelector('.cyber-window-wrapper');

  if (heroWindow && heroWrapper && window.matchMedia('(pointer: fine)').matches) {
    heroWrapper.addEventListener('mousemove', (e) => {
      const rect = heroWrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -9;
      const rotateY = ((x - centerX) / centerX) * 9;

      heroWindow.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    heroWrapper.addEventListener('mouseleave', () => {
      heroWindow.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  }

  /* ==========================================================================
     8. BACK TO TOP BUTTON
     ========================================================================== */
  const backToTopBtn = document.querySelector('.btn-back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================================================
     9. TERMINAL EASTER EGG (ANUSHKA.OS SHELL)
     ========================================================================== */
  const terminalBackdrop = document.querySelector('.terminal-modal-backdrop');
  const terminalTriggers = document.querySelectorAll('.open-terminal-btn');
  const terminalCloseBtn = document.querySelector('.term-btn.close');
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');
  const terminalBody = document.querySelector('.terminal-body');

  let commandHistory = [];
  let historyIndex = -1;

  const openTerminal = () => {
    if (terminalBackdrop) {
      terminalBackdrop.classList.add('open');
      if (terminalInput) {
        setTimeout(() => terminalInput.focus(), 150);
      }
    }
  };

  const closeTerminal = () => {
    if (terminalBackdrop) {
      terminalBackdrop.classList.remove('open');
    }
  };

  terminalTriggers.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openTerminal();
  }));

  if (terminalCloseBtn) {
    terminalCloseBtn.addEventListener('click', closeTerminal);
  }

  if (terminalBackdrop) {
    terminalBackdrop.addEventListener('click', (e) => {
      if (e.target === terminalBackdrop) {
        closeTerminal();
      }
    });
  }

  // Keyboard shortcut: Backtick (`) or ~ to open/close terminal
  window.addEventListener('keydown', (e) => {
    if (e.key === '`' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      if (terminalBackdrop && terminalBackdrop.classList.contains('open')) {
        closeTerminal();
      } else {
        openTerminal();
      }
    } else if (e.key === 'Escape' && terminalBackdrop && terminalBackdrop.classList.contains('open')) {
      closeTerminal();
    }
  });

  // Terminal Command Execution Logic
  const appendTerminalLine = (text, className = '') => {
    if (!terminalOutput) return;
    const line = document.createElement('div');
    line.className = `term-line ${className}`;
    line.innerHTML = text;
    terminalOutput.appendChild(line);
    if (terminalBody) {
      terminalBody.scrollTop = terminalBody.scrollHeight;
    }
  };

  const handleCommand = (rawInput) => {
    const input = rawInput.trim();
    if (!input) return;

    // Record in history
    commandHistory.push(input);
    historyIndex = commandHistory.length;

    // Echo input
    appendTerminalLine(`<span class="term-prompt">visitor@anushka:~$</span> ${escapeHTML(input)}`);

    const parts = input.split(' ');
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1).join(' ');

    switch (cmd) {
      case 'help':
        appendTerminalLine('Available commands:', 'cyan');
        appendTerminalLine('  <span class="purple">about</span>      - Who is Anushka?');
        appendTerminalLine('  <span class="purple">journey</span>    - Jump to origin story & learning milestones');
        appendTerminalLine('  <span class="purple">skills</span>     - View the video-game skill tree');
        appendTerminalLine('  <span class="purple">projects</span>   - View 10 S&AI open-source engineering tasks & PRs');
        appendTerminalLine('  <span class="purple">explore</span>    - Hobbies, creative pursuits, video editing & life archives');
        appendTerminalLine('  <span class="purple">status</span>     - Print current ANUSHKA.OS diagnostic status');
        appendTerminalLine('  <span class="purple">contact</span>    - Transmission channels & links');
        appendTerminalLine('  <span class="purple">coffee</span>     - Brew virtual fuel for coding');
        appendTerminalLine('  <span class="purple">sudo</span>       - Request elevated permissions');
        appendTerminalLine('  <span class="purple">clear</span>      - Clear terminal window');
        appendTerminalLine('  <span class="purple">exit</span>       - Close this terminal modal');
        break;

      case 'about':
        appendTerminalLine('Hey! I\'m Anushka, a first-year college student starting out in tech.', 'green');
        appendTerminalLine('I\'m building my foundation one concept, experiment, and bug at a time.');
        appendTerminalLine('Navigating to About section...', 'muted');
        setTimeout(() => {
          closeTerminal();
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }, 800);
        break;

      case 'journey':
        appendTerminalLine('Every expert was once a beginner.', 'green');
        appendTerminalLine('Stage 01: The Beginning  |  Stage 02: Learning the Basics');
        appendTerminalLine('Stage 03: Experimentation | Stage 04: What\'s Next?');
        appendTerminalLine('Navigating to Origin Story...', 'muted');
        setTimeout(() => {
          closeTerminal();
          document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' });
        }, 800);
        break;

      case 'skills':
        appendTerminalLine('Current Skill Tree Diagnostic:', 'cyan');
        appendTerminalLine('  [LEARNING] Python Fundamentals, Core Concepts (Variables, Loops, Functions)');
        appendTerminalLine('  [LEARNING] HTML & CSS, VS Code');
        appendTerminalLine('  [EXPLORING NEXT] Git & GitHub, JavaScript Basics');
        appendTerminalLine('  [LOCKED] Advanced Data Structures, Backend APIs');
        appendTerminalLine('Navigating to Skill Tree...', 'muted');
        setTimeout(() => {
          closeTerminal();
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        }, 800);
        break;

      case 'projects':
      case 'sai':
        appendTerminalLine('S&AI Open-Source Engineering Projects:', 'cyan');
        appendTerminalLine('  10 Production-Grade Tasks in 30-Days-Of-JavaScript (S-AI-Projects):', 'purple');
        appendTerminalLine('  ✓ Task 01 [R54-T031]: Day 28 Local Chart Dashboard (PR #65)');
        appendTerminalLine('  ✓ Task 02 [R54-T032]: Day 19 Closure Isolation (PR #63)');
        appendTerminalLine('  ✓ Task 03 [R54-T033]: Day 29 Search & Sort Composition (PR #64)');
        appendTerminalLine('  ✓ Task 04 [R54-T034]: Day 14 Exception Boundary (PR #61)');
        appendTerminalLine('  ✓ Task 05 [R54-T035]: Day 23 Event Lifecycle (PR #66)');
        appendTerminalLine('  ✓ Task 06 [R54-T036]: Day 07 Function Defaults (PR #60)');
        appendTerminalLine('  ✓ Task 07 [R54-T037]: Day 06 Iteration Summary (PR #59)');
        appendTerminalLine('  ✓ Task 08 [R54-T038]: Day 04 Score Classification (PR #58)');
        appendTerminalLine('  ✓ Task 09 [R54-T039]: Day 30 Capstone State Restoration (PR #67)');
        appendTerminalLine('  ✓ Task 10 [R54-T040]: Day 13 Diagnostic Separation (PR #62)');
        appendTerminalLine('Navigating to Projects section...', 'muted');
        setTimeout(() => {
          closeTerminal();
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }, 800);
        break;

      case 'explore':
      case 'hobbies':
      case 'creative':
      case 'editing':
      case 'design':
      case 'quests':
        appendTerminalLine('Opening Anushka\'s Creative Explorations & Hobbies...', 'cyan');
        appendTerminalLine('  ✨ Capturing & Documenting Life (Photo & Mini-vlogs)');
        appendTerminalLine('  🎨 Graphic Designing & Visual Aesthetics');
        appendTerminalLine('  🎬 Video Editing & Motion Storytelling');
        appendTerminalLine('  💻 Creative Coding & Interactive Web');
        appendTerminalLine('Navigating to Things I Want to Explore...', 'muted');
        setTimeout(() => {
          closeTerminal();
          document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' });
        }, 800);
        break;

      case 'status':
        appendTerminalLine('--- ANUSHKA.OS DIAGNOSTIC REPORT ---', 'cyan');
        appendTerminalLine('  SYSTEM: ANUSHKA.OS v1.0.0');
        appendTerminalLine('  MODE: First-Year Student');
        appendTerminalLine('  EXPERIENCE: Beginner');
        appendTerminalLine('  MISSION: Understand the code & build cool things');
        appendTerminalLine('  STATUS: Online (Curiosity at 100%)', 'green');
        appendTerminalLine('  DEVELOPER ARC: Loading...');
        break;

      case 'contact':
        appendTerminalLine('Let\'s connect! Always happy to talk with other students and curious minds.', 'green');
        appendTerminalLine('Navigating to transmission channels...', 'muted');
        setTimeout(() => {
          closeTerminal();
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }, 800);
        break;

      case 'coffee':
        appendTerminalLine('☕ Brewing a fresh virtual cup of coffee...', 'amber');
        appendTerminalLine('Status: Warm, energized, and ready to debug things!');
        break;

      case 'sudo':
        appendTerminalLine('Permission denied: Beginner mode active.', 'amber');
        appendTerminalLine('Sudo privileges are locked until college graduation. Keep coding! 😉');
        break;

      case 'clear':
        if (terminalOutput) terminalOutput.innerHTML = '';
        break;

      case 'exit':
      case 'quit':
      case 'close':
        closeTerminal();
        break;

      case 'date':
      case 'time':
        appendTerminalLine(`Current System Time: ${new Date().toLocaleString()}`, 'cyan');
        break;

      case 'echo':
        appendTerminalLine(escapeHTML(args) || 'echo: missing arguments');
        break;

      default:
        appendTerminalLine(`Command not found: '<span class="purple">${escapeHTML(cmd)}</span>'. Type '<span class="cyan">help</span>' for available commands.`, 'muted');
        break;
    }
  };

  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const value = terminalInput.value;
        terminalInput.value = '';
        handleCommand(value);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (commandHistory.length > 0 && historyIndex > 0) {
          historyIndex--;
          terminalInput.value = commandHistory[historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
          historyIndex++;
          terminalInput.value = commandHistory[historyIndex];
        } else {
          historyIndex = commandHistory.length;
          terminalInput.value = '';
        }
      }
    });
  }

  // Utility to prevent HTML injection in terminal
  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  /* ==========================================================================
     10. COPY EMAIL TO CLIPBOARD HELPER
     ========================================================================== */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = copyEmailBtn.getAttribute('data-email') || 'awwnushkaa@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        const originalText = copyEmailBtn.innerHTML;
        copyEmailBtn.innerHTML = '<span>Copied to Clipboard! ✓</span>';
        setTimeout(() => {
          copyEmailBtn.innerHTML = originalText;
        }, 2200);
      }).catch(() => {
        // Fallback: trigger standard mailto link
        window.location.href = `mailto:${email}`;
      });
    });
  }

  /* ==========================================================================
     11. MACOS MINI-SCREEN INTERACTIVE TABS (ABOUT SECTION)
     ========================================================================== */
  const macosTabs = document.querySelectorAll('.macos-tab');
  macosTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.getAttribute('data-tab');
      // Update tab active state
      macosTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update panes
      const allPanes = document.querySelectorAll('.macos-tab-pane');
      allPanes.forEach(pane => {
        pane.classList.remove('active');
        pane.style.display = 'none';
      });

      const activePane = document.getElementById(`pane-${targetTab}`);
      if (activePane) {
        activePane.classList.add('active');
        activePane.style.display = 'flex';
      }
    });
  });

});
