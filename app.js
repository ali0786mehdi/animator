// THREE.JS 3D INDUSTRIAL EQUIPMENT ENGINE + MAIN CONTROLLER
window.ThreeEngine = {
  renderer: null,
  scene: null,
  camera: null,
  group: null,
  active3D: false,
  isDragging: false,
  prevX: 0,
  prevY: 0,
  rotX: 0.35,
  rotY: -0.45,

  init() {
    const canvas3d = document.getElementById('sim-canvas-3d');
    if (!canvas3d || typeof THREE === 'undefined') return;
    try {
      this.renderer = new THREE.WebGLRenderer({ canvas: canvas3d, alpha: true, antialias: true });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 1000);
      this.camera.position.set(0, 3.5, 11.5);
      this.camera.lookAt(0, 0, 0);

      const amb = new THREE.AmbientLight(0xffffff, 0.75);
      this.scene.add(amb);

      const dir1 = new THREE.DirectionalLight(0x38bdf8, 1.15);
      dir1.position.set(8, 12, 10);
      this.scene.add(dir1);

      const dir2 = new THREE.PointLight(0xf59e0b, 1.1, 30);
      dir2.position.set(-6, -4, 6);
      this.scene.add(dir2);

      this.group = new THREE.Group();
      this.scene.add(this.group);

      // Orbit drag controls on 3D canvas
      canvas3d.addEventListener('pointerdown', (e) => {
        this.isDragging = true;
        this.prevX = e.clientX;
        this.prevY = e.clientY;
      });
      window.addEventListener('pointermove', (e) => {
        if (!this.isDragging) return;
        const dx = e.clientX - this.prevX;
        const dy = e.clientY - this.prevY;
        this.rotY += dx * 0.008;
        this.rotX = Math.max(-0.8, Math.min(1.1, this.rotX + dy * 0.008));
        this.prevX = e.clientX;
        this.prevY = e.clientY;
      });
      window.addEventListener('pointerup', () => {
        this.isDragging = false;
      });
    } catch (err) {
      this.renderer = null;
    }
  },

  resize(w, h) {
    if (!this.renderer || !this.camera) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = Math.max(0.1, w / Math.max(1, h));
    this.camera.updateProjectionMatrix();
  },

  buildModuleScene(modId) {
    if (!this.group || typeof THREE === 'undefined') return;
    while (this.group.children.length > 0) {
      this.group.remove(this.group.children[0]);
    }
    this.rotX = 0.28;
    this.rotY = -0.35;

    const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.75, roughness: 0.3 });
    const carbonMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.3, roughness: 0.7 });
    const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8, roughness: 0.25 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22, roughness: 0.1 });
    const moltenAlMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15, emissive: 0x1e293b });
    const bathMat = new THREE.MeshStandardMaterial({ color: 0xf97316, transparent: true, opacity: 0.45, emissive: 0x7c2d12 });

    if (modId === 'mod13') {
      // Flagship 3D Hall-Heroult Electrolytic Cell
      const base = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.35, 3.6), steelMat);
      base.position.set(0, -1.6, 0);
      this.group.add(base);

      const backWall = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.8, 0.3), carbonMat);
      backWall.position.set(0, -0.1, -1.65);
      this.group.add(backWall);

      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.8, 3.6), carbonMat);
      leftWall.position.set(-3.05, -0.1, 0);
      this.group.add(leftWall);

      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.8, 3.6), carbonMat);
      rightWall.position.set(3.05, -0.1, 0);
      this.group.add(rightWall);

      const alPool = new THREE.Mesh(new THREE.BoxGeometry(5.7, 0.45, 3.0), moltenAlMat);
      alPool.position.set(0, -1.18, 0);
      this.group.add(alPool);

      const cryoliteBath = new THREE.Mesh(new THREE.BoxGeometry(5.7, 1.55, 3.0), bathMat);
      cryoliteBath.position.set(0, -0.15, 0);
      this.group.add(cryoliteBath);

      const busbar = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.22, 0.4), copperMat);
      busbar.position.set(0, 1.75, 0);
      this.group.add(busbar);

      [-1.7, 0, 1.7].forEach((xPos) => {
        const anode = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.85, 24), carbonMat);
        anode.position.set(xPos, 0.75, 0);
        anode.userData.isAnode = true;
        this.group.add(anode);
      });
    } else {
      // Subtle 3D industrial pedestal ring & rotating molecular/crystal emblem in background
      const ring = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.06, 16, 64), glassMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -2.1;
      this.group.add(ring);
    }
  },

  render(state) {
    if (!this.renderer || !this.scene || !this.camera || !this.group) return;
    this.camera.position.z = 11.5 / Math.max(0.5, state.zoom);
    if (state.playing && !this.isDragging && state.currentModuleId === 'mod13') {
      this.group.rotation.y = Math.sin(state.time * 0.35) * 0.22;
      this.group.rotation.x = 0.22;
    } else {
      this.group.rotation.y = this.rotY;
      this.group.rotation.x = this.rotX;
    }
    this.renderer.render(this.scene, this.camera);
  }
};

// APPLICATION UI & INTERACTION CONTROLLER
window.AppController = {
  canvas2d: null,
  ctx2d: null,
  lastTime: performance.now(),

  init() {
    this.canvas2d = document.getElementById('sim-canvas-2d');
    this.ctx2d = this.canvas2d.getContext('2d');
    window.ThreeEngine.init();

    this.renderDashboardCards();
    this.bindGlobalControls();
    this.handleResize();
    window.addEventListener('resize', () => this.handleResize());

    requestAnimationFrame((ts) => this.loop(ts));
  },

  renderDashboardCards() {
    const grid = document.getElementById('modules-grid');
    if (!grid) return;
    const keys = Object.keys(window.ModulesRegistry);
    grid.innerHTML = keys.map((key) => {
      const m = window.ModulesRegistry[key];
      const isFlagship = !!m.flagship;
      return `
        <div class="module-card p-5 flex flex-col justify-between ${isFlagship ? 'flagship' : ''}" data-mod-id="${m.id}">
          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="px-2.5 py-1 rounded-md text-xs font-mono font-bold ${isFlagship ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40' : 'bg-sky-500/15 text-sky-300 border border-sky-400/30'}">
                MODULE ${m.number} ${isFlagship ? '★ MOST IMPORTANT' : ''}
              </span>
              <span class="text-xs text-slate-400 font-medium">${m.category}</span>
            </div>
            <h3 class="text-lg font-bold text-white mb-1.5 leading-snug">${m.title}</h3>
            <p class="text-xs text-slate-300 leading-relaxed mb-4">${m.subtitle}</p>
          </div>
          <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between">
            <span class="text-xs font-mono text-sky-400">${m.steps.length} Interactive Stages</span>
            <span class="text-xs font-semibold text-white bg-sky-600/80 hover:bg-sky-500 px-3 py-1.5 rounded-lg transition">
              Launch Lab →
            </span>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.module-card').forEach((card) => {
      card.addEventListener('click', () => {
        const modId = card.getAttribute('data-mod-id');
        this.openModule(modId);
      });
    });
  },

  openModule(modId) {
    const mod = window.ModulesRegistry[modId];
    if (!mod) return;

    const S = window.LabState;
    S.currentModuleId = modId;
    S.playing = true;
    S.stepIndex = 0;
    S.maxSteps = mod.steps.length;
    S.zoom = 1.0;
    S.selectedComponent = mod.components && mod.components[0] ? mod.components[0].id : null;
    S.customOption = 'default';
    S.subMode = 'normal';
    S.ionFilter = 'all';
    S.reactantIso = 'all';

    document.getElementById('dashboard-view').style.display = 'none';
    const labView = document.getElementById('lab-view');
    labView.classList.add('active');

    document.getElementById('active-mod-badge').textContent = `MODULE ${mod.number}`;
    document.getElementById('active-mod-title').textContent = mod.title;
    document.getElementById('active-mod-eq').textContent = mod.equation;

    window.ThreeEngine.buildModuleScene(modId);
    this.handleResize();
    this.syncUI();
  },

  returnToDashboard() {
    window.LabState.currentModuleId = null;
    document.getElementById('lab-view').classList.remove('active');
    document.getElementById('dashboard-view').style.display = 'block';
  },

  syncUI() {
    const S = window.LabState;
    const mod = window.ModulesRegistry[S.currentModuleId];
    if (!mod) return;

    // Play / Pause button state
    const playBtn = document.getElementById('btn-play');
    const pauseBtn = document.getElementById('btn-pause');
    if (playBtn && pauseBtn) {
      playBtn.classList.toggle('active', S.playing);
      pauseBtn.classList.toggle('active', !S.playing);
    }

    // Toggle buttons state
    document.getElementById('btn-labels').classList.toggle('active', S.showLabels);
    document.getElementById('btn-particle').classList.toggle('active', S.particleView);
    document.getElementById('btn-cross').classList.toggle('active', S.crossSectionView);
    document.getElementById('btn-teacher').classList.toggle('amber-active', S.teacherMode);
    document.body.classList.toggle('teacher-mode', S.teacherMode);

    // Speed display
    document.getElementById('speed-val').textContent = `${S.speed.toFixed(1)}x`;
    document.getElementById('slider-speed').value = S.speed;

    // Step pills bar
    const stepBar = document.getElementById('step-pills-container');
    stepBar.innerHTML = mod.steps.map((st, idx) => `
      <button type="button" class="step-pill ${idx === S.stepIndex ? 'current' : ''}" data-step-idx="${idx}">
        ${st.title}
      </button>
    `).join('');
    stepBar.querySelectorAll('.step-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        S.stepIndex = parseInt(btn.getAttribute('data-step-idx'), 10);
        this.syncUI();
      });
    });

    // Current stage explanation
    const curStep = mod.steps[S.stepIndex] || mod.steps[0];
    document.getElementById('stage-title').textContent = curStep.title;
    document.getElementById('stage-desc').textContent = curStep.desc;

    // Component selector list in right inspector
    const compList = document.getElementById('component-list');
    compList.innerHTML = (mod.components || []).map((c) => {
      const sel = S.selectedComponent === c.id;
      return `
        <div class="p-2.5 rounded-lg border cursor-pointer transition ${sel ? 'bg-sky-900/50 border-amber-400 text-white' : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-sky-500/50'}" data-comp-id="${c.id}">
          <div class="text-xs font-bold ${sel ? 'text-amber-300' : 'text-sky-300'}">${c.name}</div>
          <div class="text-[11px] text-slate-300 mt-1 leading-snug">${c.info}</div>
        </div>
      `;
    }).join('');
    compList.querySelectorAll('[data-comp-id]').forEach((el) => {
      el.addEventListener('click', () => {
        S.selectedComponent = el.getAttribute('data-comp-id');
        this.syncUI();
      });
    });

    // Render Module-Specific Custom Controls (sliders, toggles, mode selectors)
    const customBox = document.getElementById('module-custom-controls');
    if (!mod.customControls || mod.customControls.length === 0) {
      customBox.innerHTML = '';
    } else {
      customBox.innerHTML = mod.customControls.map((ctrl) => {
        if (ctrl.type === 'toggleGroup') {
          return `
            <div class="flex flex-wrap items-center gap-1.5 bg-slate-900/90 px-2.5 py-1.5 rounded-lg border border-slate-800">
              <span class="text-[11px] font-semibold text-slate-400 mr-1">${ctrl.label}:</span>
              ${ctrl.options.map((opt) => `
                <button type="button" class="px-2.5 py-1 rounded text-xs font-semibold transition ${S[ctrl.key] === opt.value ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}" data-ctrl-key="${ctrl.key}" data-ctrl-val="${opt.value}">
                  ${opt.label}
                </button>
              `).join('')}
            </div>
          `;
        } else if (ctrl.type === 'slider') {
          return `
            <div class="flex items-center gap-2 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
              <span class="text-xs font-semibold text-slate-300">${ctrl.label}:</span>
              <input type="range" min="${ctrl.min}" max="${ctrl.max}" step="${ctrl.step}" value="${S[ctrl.key]}" data-slider-key="${ctrl.key}" class="w-24">
              <span class="text-xs font-mono text-sky-400">${Number(S[ctrl.key]).toFixed(1)}x</span>
            </div>
          `;
        } else if (ctrl.type === 'toggle') {
          return `
            <button type="button" class="ctrl-btn ${S[ctrl.key] ? 'active' : ''}" data-bool-key="${ctrl.key}">
              ${ctrl.label}: ${S[ctrl.key] ? 'ON' : 'OFF'}
            </button>
          `;
        }
        return '';
      }).join('');

      customBox.querySelectorAll('[data-ctrl-key]').forEach((b) => {
        b.addEventListener('click', () => {
          S[b.getAttribute('data-ctrl-key')] = b.getAttribute('data-ctrl-val');
          this.syncUI();
        });
      });
      customBox.querySelectorAll('[data-slider-key]').forEach((inp) => {
        inp.addEventListener('input', () => {
          S[inp.getAttribute('data-slider-key')] = parseFloat(inp.value);
          this.syncUI();
        });
      });
      customBox.querySelectorAll('[data-bool-key]').forEach((b) => {
        b.addEventListener('click', () => {
          const k = b.getAttribute('data-bool-key');
          S[k] = !S[k];
          this.syncUI();
        });
      });
    }
  },

  bindGlobalControls() {
    const S = window.LabState;

    document.getElementById('btn-back-dashboard').addEventListener('click', () => this.returnToDashboard());
    document.getElementById('btn-quick-mod13').addEventListener('click', () => this.openModule('mod13'));

    document.getElementById('btn-play').addEventListener('click', () => {
      S.playing = true;
      this.syncUI();
    });
    document.getElementById('btn-pause').addEventListener('click', () => {
      S.playing = false;
      this.syncUI();
    });
    document.getElementById('btn-reset').addEventListener('click', () => {
      S.time = 0;
      S.stepIndex = 0;
      S.zoom = 1.0;
      S.playing = true;
      this.syncUI();
    });
    document.getElementById('btn-prev-step').addEventListener('click', () => {
      S.stepIndex = (S.stepIndex - 1 + S.maxSteps) % S.maxSteps;
      this.syncUI();
    });
    document.getElementById('btn-next-step').addEventListener('click', () => {
      S.stepIndex = (S.stepIndex + 1) % S.maxSteps;
      this.syncUI();
    });
    document.getElementById('btn-repeat-step').addEventListener('click', () => {
      S.time = 0;
      S.playing = true;
      this.syncUI();
    });

    document.getElementById('slider-speed').addEventListener('input', (e) => {
      S.speed = parseFloat(e.target.value);
      document.getElementById('speed-val').textContent = `${S.speed.toFixed(1)}x`;
    });

    document.getElementById('btn-zoom-in').addEventListener('click', () => {
      S.zoom = Math.min(2.2, +(S.zoom + 0.15).toFixed(2));
    });
    document.getElementById('btn-zoom-out').addEventListener('click', () => {
      S.zoom = Math.max(0.65, +(S.zoom - 0.15).toFixed(2));
    });

    document.getElementById('btn-labels').addEventListener('click', () => {
      S.showLabels = !S.showLabels;
      this.syncUI();
    });
    document.getElementById('btn-particle').addEventListener('click', () => {
      S.particleView = !S.particleView;
      this.syncUI();
    });
    document.getElementById('btn-cross').addEventListener('click', () => {
      S.crossSectionView = !S.crossSectionView;
      this.syncUI();
    });
    document.getElementById('btn-highlight-next').addEventListener('click', () => {
      const mod = window.ModulesRegistry[S.currentModuleId];
      if (!mod || !mod.components || mod.components.length === 0) return;
      const curIdx = mod.components.findIndex((c) => c.id === S.selectedComponent);
      const nextIdx = (curIdx + 1) % mod.components.length;
      S.selectedComponent = mod.components[nextIdx].id;
      this.syncUI();
    });
    document.getElementById('btn-teacher').addEventListener('click', () => {
      S.teacherMode = !S.teacherMode;
      this.syncUI();
      this.handleResize();
    });
    document.getElementById('btn-fullscreen').addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });

    // Click detection on 2D canvas for interactive labels & equipment nodes
    this.canvas2d.addEventListener('click', (e) => {
      const rect = this.canvas2d.getBoundingClientRect();
      const rawX = e.clientX - rect.left;
      const rawY = e.clientY - rect.top;
      const w = this.canvas2d.width;
      const h = this.canvas2d.height;
      // Convert screen click through inverse zoom transform
      const cx = (rawX - w / 2) / S.zoom + w / 2;
      const cy = (rawY - h / 2) / S.zoom + h / 2;

      const boxes = window.CurrentHitBoxes || [];
      for (let i = 0; i < boxes.length; i++) {
        const b = boxes[i];
        if (cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h) {
          if (b.id) S.selectedComponent = b.id;
          if (b.stepIdx !== undefined) S.stepIndex = b.stepIdx;
          this.syncUI();
          break;
        }
      }
    });
  },

  handleResize() {
    const container = document.getElementById('canvas-container');
    if (!container || !this.canvas2d) return;
    const rect = container.getBoundingClientRect();
    const w = Math.max(320, Math.floor(rect.width));
    const h = Math.max(260, Math.floor(rect.height));
    this.canvas2d.width = w;
    this.canvas2d.height = h;
    window.ThreeEngine.resize(w, h);
  },

  loop(now) {
    const dt = Math.min(0.1, (now - this.lastTime) / 1000);
    this.lastTime = now;

    const S = window.LabState;
    if (S.currentModuleId) {
      if (S.playing) {
        S.time += dt * S.speed;
      }
      const mod = window.ModulesRegistry[S.currentModuleId];
      if (mod && mod.render) {
        mod.render(this.ctx2d, this.canvas2d.width, this.canvas2d.height, S);
      }
      window.ThreeEngine.render(S);
    }

    requestAnimationFrame((ts) => this.loop(ts));
  }
};

window.addEventListener('DOMContentLoaded', () => {
  window.AppController.init();
});
