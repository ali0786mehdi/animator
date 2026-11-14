// MODULE 12: EXTRACTION OF ALUMINIUM – BAEYER'S PROCESS
window.registerModule('mod12', {
  id: 'mod12',
  number: '12',
  title: "Extraction of Aluminium – Baeyer's Process",
  subtitle: '4-Stage Chemical Purification of Impure Bauxite (Al₂O₃·2H₂O) into Pure Anhydrous Alumina (Al₂O₃)',
  category: 'Aluminium Metallurgy',
  equation: 'Stage 1: Al₂O₃·2H₂O + 2NaOH → 2NaAlO₂ + 3H₂O  |  Stage 3: NaAlO₂ + 2H₂O → Al(OH)₃↓ + NaOH  |  Stage 4: 2Al(OH)₃ → Al₂O₃ + 3H₂O↑',
  steps: [
    { title: "Stage 1: Digestion with Hot Conc. NaOH (140°C–150°C)", desc: "Al₂O₃·2H₂O (amphoteric bauxite) reacts with hot conc. NaOH under pressure to form soluble Sodium Meta-Aluminate: Al₂O₃·2H₂O + 2NaOH → 2NaAlO₂ + 3H₂O." },
    { title: "Stage 2: Filtration of Red Mud (Fe₂O₃, SiO₂)", desc: "Basic Iron(III) oxide (Fe₂O₃) and sand do not dissolve in NaOH and are filtered off as insoluble Red Mud; clear NaAlO₂ filtrate passes through." },
    { title: "Stage 3: Hydrolysis & Precipitation of Al(OH)₃", desc: "Diluting the filtrate with water and seeding with fresh Al(OH)₃ crystals at 50°C precipitates white Aluminium Hydroxide: NaAlO₂ + 2H₂O → Al(OH)₃↓ + NaOH." },
    { title: "Stage 4: Calcination at 1000°C to Pure Alumina", desc: "Filtered Al(OH)₃ precipitate is strongly heated at 1000°C (1273 K) in a rotary kiln to yield 99.5% pure white Alumina: 2Al(OH)₃ → Al₂O₃ + 3H₂O↑." }
  ],
  customControls: [
    { type: 'toggleGroup', label: 'Inspect Stage Independently', key: 'subMode', options: [
      { value: 'normal', label: 'Complete 4-Unit Plant' },
      { value: 'stage1', label: 'Stage 1: NaOH Digester' },
      { value: 'stage2', label: 'Stage 2: Red Mud Filter' },
      { value: 'stage3', label: 'Stage 3: Al(OH)₃ Precipitator' },
      { value: 'stage4', label: 'Stage 4: 1000°C Rotary Kiln' }
    ]}
  ],
  components: [
    { id: 'digester', name: 'Stage 1: Autoclave Digester (140°C–150°C)', info: 'Al₂O₃·2H₂O + 2NaOH (conc.) → 2NaAlO₂ (soluble) + 3H₂O. Amphoteric nature of Bauxite allows dissolution.' },
    { id: 'filter_unit', name: 'Stage 2: Rotary Pressure Filtration Unit', info: 'Separates insoluble Red Mud (Fe₂O₃, TiO₂, sand) from clear aqueous NaAlO₂ filtrate.' },
    { id: 'precipitator', name: 'Stage 3: Hydrolysis / Precipitation Tank (50°C)', info: 'NaAlO₂ + 2H₂O → Al(OH)₃↓ (White Precipitate) + NaOH (regenerated).' },
    { id: 'calciner_kiln', name: 'Stage 4: Calcination Kiln (1000°C)', info: '2Al(OH)₃ ──[1000°C]──► Al₂O₃ (Pure White Anhydrous Alumina) + 3H₂O↑ (Steam).' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.time;
    const mode = state.subMode || 'normal';
    const activeStage = mode === 'stage1' ? 0 : (mode === 'stage2' ? 1 : (mode === 'stage3' ? 2 : (mode === 'stage4' ? 3 : state.stepIndex)));

    const units = [
      { id: 'digester', x: w * 0.16, y: h * 0.50, title: 'STAGE 1: DIGESTER', eq: 'Al₂O₃·2H₂O + 2NaOH → 2NaAlO₂ + 3H₂O', temp: '140°C–150°C', col: '#d97706' },
      { id: 'filter_unit', x: w * 0.39, y: h * 0.50, title: 'STAGE 2: FILTRATION', eq: 'Removes Red Mud (Fe₂O₃)', temp: 'Filter Press', col: '#dc2626' },
      { id: 'precipitator', x: w * 0.62, y: h * 0.50, title: 'STAGE 3: PRECIPITATION', eq: 'NaAlO₂ + 2H₂O → Al(OH)₃↓ + NaOH', temp: '50°C + Seeding', col: '#0284c7' },
      { id: 'calciner_kiln', x: w * 0.85, y: h * 0.50, title: 'STAGE 4: CALCINATION', eq: '2Al(OH)₃ → Al₂O₃ + 3H₂O↑', temp: '1000°C Kiln', col: '#10b981' }
    ];

    window.CurrentHitBoxes = [];

    // Connecting pipes between the 4 vessels
    for (let i = 0; i < 3; i++) {
      const u1 = units[i];
      const u2 = units[i + 1];
      ctx.strokeStyle = i <= activeStage ? '#38bdf8' : '#334155';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(u1.x + 65, u1.y);
      ctx.lineTo(u2.x - 65, u2.y);
      ctx.stroke();

      for (let p = 0; p < 3; p++) {
        const f = ((t * 0.5 + p / 3) % 1);
        const px = (u1.x + 65) + f * (u2.x - u1.x - 130);
        D.drawParticle(ctx, px, u1.y, 5, i === 2 ? '#f8fafc' : '#38bdf8', '', true);
      }
    }

    units.forEach((u, idx) => {
      const isFocused = idx === activeStage || state.selectedComponent === u.id;
      const uw = 145;
      const uh = 195;
      const ux = u.x - uw / 2;
      const uy = u.y - uh / 2;

      D.drawMetallicRect(ctx, ux, uy, uw, uh, 12, idx === 3 ? 'furnace' : 'dark-carbon', isFocused);

      // Vessel internal liquid/precipitate animation
      ctx.fillStyle = idx === 0 ? 'rgba(217, 119, 6, 0.35)' : (idx === 1 ? 'rgba(220, 38, 38, 0.28)' : (idx === 2 ? 'rgba(56, 189, 248, 0.32)' : 'rgba(16, 185, 129, 0.25)'));
      ctx.fillRect(ux + 10, uy + 48, uw - 20, uh - 65);

      // Internal animated particles per stage
      for (let k = 0; k < 8; k++) {
        const kx = ux + 28 + (k % 4) * 28;
        const ky = uy + 75 + Math.floor(k / 4) * 45 + Math.sin(t * 4 + k) * 6;
        if (idx === 0) {
          D.drawParticle(ctx, kx, ky, 9, '#f59e0b', state.particleView ? 'NaAlO₂' : 'Bauxite', true);
        } else if (idx === 1) {
          // Red mud trapped on filter mesh at bottom
          D.drawParticle(ctx, kx, uy + uh - 32, 8, '#dc2626', 'Fe₂O₃', false);
          D.drawParticle(ctx, kx, uy + 78, 8, '#38bdf8', 'NaAlO₂', true);
        } else if (idx === 2) {
          // White Al(OH)3 precipitate settling
          D.drawParticle(ctx, kx, ky + 15, 9, '#f8fafc', 'Al(OH)₃', true);
        } else {
          // Pure white Al2O3 crystals + heat flames
          D.drawParticle(ctx, kx, uy + uh - 42, 10, '#ffffff', 'Al₂O₃', true);
        }
      }

      if (idx === 3) {
        D.drawFlame(ctx, ux + 20, uy + uh - 8, uw - 40, 26, t);
      }

      // Header & Equation tags
      ctx.fillStyle = isFocused ? '#fde047' : '#f8fafc';
      ctx.font = 'bold 11.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(u.title, u.x, uy + 22);

      ctx.fillStyle = '#38bdf8';
      ctx.font = '10.5px JetBrains Mono, monospace';
      ctx.fillText(u.temp, u.x, uy + 38);

      if (state.showLabels) {
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 10.5px JetBrains Mono, monospace';
        ctx.fillText(u.eq, u.x, uy + uh + 22);
      }

      window.CurrentHitBoxes.push({ x: ux, y: uy, w: uw, h: uh, id: u.id, stepIdx: idx });
    });

    D.restoreTransform(ctx);
  }
});

// MODULE 13: EXTRACTION OF ALUMINIUM – HALL-HÉROULT'S PROCESS (FLAGSHIP MODULE)
window.registerModule('mod13', {
  id: 'mod13',
  number: '13',
  title: "Extraction of Aluminium – Hall-Héroult's Process",
  subtitle: 'FLAGSHIP 3D Cross-Sectional & Molecular Electrolytic Cell (Al₂O₃ + Na₃AlF₆ + CaF₂ at 950°C)',
  category: 'Aluminium Metallurgy (Flagship)',
  flagship: true,
  equation: 'Cathode: Al³⁺ + 3e⁻ → Al  |  Anode: 2O²⁻ → O₂ + 4e⁻ & C + O₂ → CO₂↑  |  Overall: 2Al₂O₃ + 3C → 4Al + 3CO₂↑',
  steps: [
    { title: "1. Alumina Dissolves in Molten Cryolite & Fluorspar", desc: "Pure Al₂O₃ (1 part) dissolves in fused Cryolite Na₃AlF₆ (3 parts) + Fluorspar CaF₂ (1 part), lowering fusion temperature from 2050°C to 950°C and increasing conductivity." },
    { title: "2. Al³⁺ and O²⁻ Ions Become Mobile", desc: "Electrolyte dissociates: Al₂O₃ ⇌ 2Al³⁺ + 3O²⁻ inside the molten bath protected by a top layer of powdered coke." },
    { title: "3. Al³⁺ Ions Migrate Towards Carbon-Lined Cathode", desc: "Positively charged Aluminium cations (Al³⁺) are attracted downward to the sloping inner carbon lining cathode (-)." },
    { title: "4. O²⁻ Ions Migrate Towards Graphite Anode Rods", desc: "Negatively charged Oxide anions (O²⁻) travel upward toward the suspended thick graphite anode rods (+)." },
    { title: "5. Cathodic Reduction: Al³⁺ Gains Electrons", desc: "At the carbon-lined cathode (-): 4Al³⁺ + 12e⁻ → 4Al (or Al³⁺ + 3e⁻ → Al)." },
    { title: "6. Molten Aluminium Collects at Tank Bottom", desc: "Molten Aluminium is denser than the cryolite electrolyte and sinks to the bottom floor of the steel tank." },
    { title: "7. Anodic Oxidation: O²⁻ Loses Electrons", desc: "At the graphite anodes (+): 6O²⁻ - 12e⁻ → 3O₂ (or 2O²⁻ → O₂ + 4e⁻), liberating nascent oxygen." },
    { title: "8. Nascent Oxygen Reacts with Hot Carbon Anodes", desc: "At 950°C, evolved oxygen immediately attacks the hot graphite anodes: 2C + O₂ → 2CO and C + O₂ → CO₂↑." },
    { title: "9. Carbon Dioxide (CO₂↑) Escapes Gas Outlet", desc: "Bubbles of CO₂ gas escape through the top hood outlet." },
    { title: "10. Gradual Consumption of Carbon Anodes", desc: "Graphite anode rods gradually burn away and must be periodically lowered and replaced during industrial operation." },
    { title: "11. Tapping Out 99.9% Pure Molten Aluminium", desc: "Pure molten Aluminium is periodically siphoned off through the bottom tapping hole." }
  ],
  customControls: [
    { type: 'toggleGroup', label: 'Operating View Mode', key: 'subMode', options: [
      { value: 'normal', label: 'Complete 3D Cross-Section Cell' },
      { value: 'electrode', label: 'Electrode Reaction Mode' },
      { value: 'molecular', label: 'Molecular Ion Lattice View' }
    ]},
    { type: 'toggleGroup', label: 'Dedicated Ion Movement Filter', key: 'ionFilter', options: [
      { value: 'all', label: 'All Species' },
      { value: 'Al3+', label: 'Al³⁺ Ions Only' },
      { value: 'O2-', label: 'O²⁻ Ions Only' },
      { value: 'e-', label: 'Electron (e⁻) Flow' },
      { value: 'O2', label: 'O₂ Formation' },
      { value: 'CO2', label: 'CO₂ Formation' }
    ]}
  ],
  components: [
    { id: 'steel_tank', name: 'Rectangular Steel Tank', info: 'Heavy-duty outer structural shell housing the electrolytic cell.' },
    { id: 'carbon_cathode', name: 'Sloping Carbon Lining (Cathode -)', info: 'Acts as the negative electrode where Al³⁺ + 3e⁻ → Al occurs.' },
    { id: 'graphite_anodes', name: 'Suspended Graphite Anode Rods (+)', info: 'Oxidised by evolved O₂ (C + O₂ → CO₂↑) and consumed over time.' },
    { id: 'cryolite_bath', name: 'Molten Alumina + Cryolite (Na₃AlF₆) + Fluorspar (CaF₂)', info: 'Lowers fusion point from 2050°C to 950°C, acts as solvent, and increases electrical conductivity.' },
    { id: 'coke_layer', name: 'Powdered Coke Sprinkle Layer', info: 'Prevents radiative heat loss and stops burning of exposed carbon anodes in air.' },
    { id: 'molten_al', name: 'Molten Aluminium Pool (Bottom)', info: 'Collects below electrolyte due to higher density and exits via tap-hole.' },
    { id: 'gas_outlet', name: 'CO₂ Gas Exhaust Hood & Tap Hole', info: 'Vents CO₂ gas at top and taps molten Al at bottom.' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.time;
    const step = state.stepIndex;
    const filter = state.ionFilter || 'all';
    const viewMode = state.subMode || 'normal';
    const cx = w * 0.48;
    const cy = h * 0.54;

    // Outer Rectangular Steel Tank (3D isometric cross-section)
    const tw = 450;
    const th = 250;
    const tx = cx - tw / 2;
    const ty = cy - th / 2;

    D.drawMetallicRect(ctx, tx - 16, ty - 10, tw + 32, th + 26, 8, 'steel', state.selectedComponent === 'steel_tank');

    // Inner Sloping Carbon Lining (Cathode -)
    D.drawMetallicRect(ctx, tx, ty, tw, th, 4, 'dark-carbon', state.selectedComponent === 'carbon_cathode');

    // Molten Cryolite + Alumina + Fluorspar Electrolyte Bath (950°C)
    const bathGrad = ctx.createLinearGradient(tx + 24, ty + 28, tx + 24, ty + th - 55);
    bathGrad.addColorStop(0, 'rgba(245, 158, 11, 0.42)');
    bathGrad.addColorStop(1, 'rgba(234, 88, 12, 0.58)');
    ctx.fillStyle = bathGrad;
    ctx.fillRect(tx + 24, ty + 28, tw - 48, th - 82);

    // Top Powdered Coke Insulating Layer
    ctx.fillStyle = state.selectedComponent === 'coke_layer' ? '#fde047' : '#1e293b';
    ctx.fillRect(tx + 24, ty + 18, tw - 48, 12);

    // Bottom Molten Silvery Aluminium Pool (Cathode product)
    const alHeight = step >= 5 ? 36 : 24;
    const alGrad = ctx.createLinearGradient(tx + 24, ty + th - 24 - alHeight, tx + 24, ty + th - 24);
    alGrad.addColorStop(0, '#f8fafc');
    alGrad.addColorStop(0.5, '#cbd5e1');
    alGrad.addColorStop(1, '#64748b');
    ctx.fillStyle = alGrad;
    ctx.fillRect(tx + 24, ty + th - 24 - alHeight, tw - 48, alHeight);

    // Right-side Tapping Spout with flowing molten Aluminium (Step 10)
    D.drawMetallicRect(ctx, tx + tw - 8, ty + th - 48, 65, 22, 3, 'aluminium', state.selectedComponent === 'molten_al');
    if (step === 10 || state.playing) {
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(tx + tw + 48, ty + th - 32, 12, 48);
    }

    // Overhead Copper Busbar (+) & 3 Suspended Graphite Anode Rods (eroding at step 9)
    const erode = step >= 9 ? (Math.sin(t * 2) * 5 + 8) : 0;
    D.drawMetallicRect(ctx, tx + 40, ty - 62, tw - 80, 14, 4, 'copper');
    const anodeXs = [cx - 115, cx, cx + 115];
    anodeXs.forEach((ax) => {
      D.drawMetallicRect(ctx, ax - 24, ty - 48, 48, 138 - erode, 4, 'dark-carbon', state.selectedComponent === 'graphite_anodes');
    });

    // External Electron Flow (e-) from Anodes (+) to Carbon Lining Cathode (-)
    if (filter === 'all' || filter === 'e-') {
      for (let e = 0; e < 8; e++) {
        const p = ((t * 0.55 + e / 8) % 1);
        const ex = (tx + tw - 40) - p * (tw - 40);
        D.drawParticle(ctx, ex, ty - 55, 6.5, '#fde047', 'e⁻', true);
      }
    }

    // Al3+ Ions migrating downward to Carbon Cathode lining
    if (filter === 'all' || filter === 'Al3+') {
      for (let i = 0; i < 10; i++) {
        const p = ((t * 0.38 + i / 10) % 1);
        const ix = tx + 55 + (i * 36);
        const iy = (ty + 65) + p * (th - 125);
        D.drawParticle(ctx, ix, iy, 12, '#38bdf8', 'Al³⁺', true);
      }
    }

    // O2- Ions migrating upward to Graphite Anode Rods
    if (filter === 'all' || filter === 'O2-') {
      for (let i = 0; i < 9; i++) {
        const p = ((t * 0.4 + i / 9) % 1);
        const ax = anodeXs[i % 3] + ((i % 2 === 0) ? -16 : 16);
        const iy = (ty + th - 70) - p * 95;
        D.drawParticle(ctx, ax, iy, 11, '#ef4444', 'O²⁻', true);
      }
    }

    // O2 Formation at Anode surface & CO2 Bubbles Escaping
    if (filter === 'all' || filter === 'O2' || filter === 'CO2') {
      for (let g = 0; g < 9; g++) {
        const p = ((t * 0.48 + g / 9) % 1);
        const ax = anodeXs[g % 3] + Math.sin(t * 5 + g) * 26;
        const gy = (ty + 80) - p * 110;
        const isCO2 = p > 0.35 && filter !== 'O2';
        if (filter === 'CO2' && !isCO2) continue;
        D.drawParticle(
          ctx, ax, gy, 10,
          isCO2 ? '#a855f7' : '#f97316',
          isCO2 ? 'CO₂↑' : 'O₂',
          true
        );
      }
    }

    // Electrode Reaction Mode overlay panel
    if (viewMode === 'electrode') {
      ctx.fillStyle = 'rgba(9, 16, 36, 0.94)';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.fillRect(tx + 35, ty + 35, tw - 70, 130);
      ctx.strokeRect(tx + 35, ty + 35, tw - 70, 130);

      ctx.font = 'bold 12.5px JetBrains Mono, monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('1. Dissociation: Al₂O₃ ⇌ 2Al³⁺ + 3O²⁻ (in Molten Na₃AlF₆ + CaF₂ at 950°C)', tx + 50, ty + 62);
      ctx.fillStyle = '#10b981';
      ctx.fillText('2. At Carbon Cathode (-): 4Al³⁺ + 12e⁻ → 4Al (l) [Reduction]', tx + 50, ty + 88);
      ctx.fillStyle = '#f97316';
      ctx.fillText('3. At Graphite Anodes (+): 6O²⁻ - 12e⁻ → 3O₂ (g) [Oxidation]', tx + 50, ty + 114);
      ctx.fillStyle = '#fde047';
      ctx.fillText('4. Anode Consumption: 3C + 3O₂ → 3CO₂↑ (Anodes must be replaced)', tx + 50, ty + 140);
    }

    window.CurrentHitBoxes = [];
    const c1 = D.drawCallout(ctx, tx - 85, ty + 45, 'Outer Steel Tank', tx - 10, ty + 45, state.selectedComponent === 'steel_tank');
    const c2 = D.drawCallout(ctx, tx - 90, ty + 135, 'Carbon Lining Cathode (-)', tx + 12, ty + 135, state.selectedComponent === 'carbon_cathode');
    const c3 = D.drawCallout(ctx, cx, ty - 88, 'Graphite Anodes (+): C + O₂ → CO₂↑', cx, ty - 48, state.selectedComponent === 'graphite_anodes');
    const c4 = D.drawCallout(ctx, tx + tw + 110, ty + 22, 'Powdered Coke Layer', tx + tw - 30, ty + 22, state.selectedComponent === 'coke_layer');
    const c5 = D.drawCallout(ctx, tx + tw + 115, ty + 95, 'Molten Al₂O₃ + Na₃AlF₆ + CaF₂', tx + tw - 35, ty + 95, state.selectedComponent === 'cryolite_bath');
    const c6 = D.drawCallout(ctx, tx + tw + 115, ty + th - 35, 'Molten Aluminium Tap-Out', tx + tw + 35, ty + th - 35, state.selectedComponent === 'molten_al');
    [c1, c2, c3, c4, c5, c6].forEach((c, idx) => {
      if (c) window.CurrentHitBoxes.push({ ...c, id: ['steel_tank', 'carbon_cathode', 'graphite_anodes', 'coke_layer', 'cryolite_bath', 'molten_al'][idx] });
    });

    D.restoreTransform(ctx);
  }
});

// MODULE 14: ALLOYS AND AMALGAMS (ATOMIC LATTICE DISTORTION)
window.registerModule('mod14', {
  id: 'mod14',
  number: '14',
  title: 'Alloys and Amalgams',
  subtitle: 'Atomic Lattice Slip in Pure Metals vs. Lattice Distortion in Alloys & Liquid Mercury Amalgams',
  category: 'Alloys & Engineering',
  equation: 'Pure Metal (Uniform Atomic Layers Slide Easily)  vs.  Alloy (Foreign Atoms Lock Layers → Higher Hardness)',
  steps: [
    { title: "1. Pure Metal Lattice Under Shear Force", desc: "Identical metal atoms are arranged in regular, uniform rows. Applying horizontal shear force causes layers to slip easily over one another (malleable/soft)." },
    { title: "2. Introducing Different-Sized Alloying Atoms", desc: "Larger or smaller foreign atoms (e.g., Zn in Cu for Brass, or C/Cr in Fe for Steel) enter the metallic crystal lattice." },
    { title: "3. Lattice Distortion Blocks Layer Slippage", desc: "Irregularly sized alloying atoms distort the regular rows and wedge the atomic planes, greatly increasing tensile strength and hardness." },
    { title: "4. Amalgam Formation (Metal + Liquid Mercury Hg)", desc: "Demonstrate amalgam synthesis: liquid Mercury (Hg) diffuses into Sodium or Zinc (Na-Hg / Dental Amalgam); note that Fe, Pt, Co, W do NOT form amalgams." }
  ],
  customControls: [
    { type: 'toggleGroup', label: 'Atomic Demonstration Mode', key: 'subMode', options: [
      { value: 'normal', label: 'Pure Metal vs. Alloy Lattice Slip' },
      { value: 'amalgam', label: 'Mercury (Hg) Amalgam Formation' }
    ]}
  ],
  components: [
    { id: 'pure_lattice', name: 'Pure Metal Regular Atomic Layers', info: 'Identical atomic radii allow smooth slip planes under mechanical force.' },
    { id: 'alloy_lattice', name: 'Distorted Alloy Lattice (Substitution / Interstitial)', info: 'Foreign atoms of different radii lock slip planes, increasing hardness and strength.' },
    { id: 'hg_amalgam', name: 'Liquid Mercury (Hg) Amalgam Matrix', info: 'Alloy where one constituent is Mercury (e.g., Sodium Amalgam, Zinc Amalgam). Iron does NOT form amalgam.' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.time;
    const cx = w * 0.5;
    const cy = h * 0.52;

    if (state.subMode === 'amalgam' || state.stepIndex === 3) {
      // Amalgam demonstration (Hg + Zn/Na vs Iron container)
      D.drawMetallicRect(ctx, cx - 220, cy - 120, 440, 240, 14, 'steel', state.selectedComponent === 'hg_amalgam');
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 15px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('AMALGAM FORMATION: Metal + Mercury (Hg) — Stored safely in Iron Vessel (Fe does NOT amalgamate)', cx, cy - 140);

      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 7; c++) {
          const isHg = (r + c) % 2 === 0;
          const ax = cx - 150 + c * 50 + Math.sin(t * 3 + r + c) * (isHg ? 7 : 2);
          const ay = cy - 65 + r * 45 + Math.cos(t * 3 + c) * (isHg ? 7 : 2);
          D.drawParticle(
            ctx, ax, ay,
            isHg ? 18 : 16,
            isHg ? '#cbd5e1' : '#f59e0b',
            isHg ? 'Hg (l)' : 'Zn/Na',
            isHg
          );
        }
      }
      D.restoreTransform(ctx);
      return;
    }

    // Left: Pure Metal Lattice (Layers sliding freely) | Right: Alloy Lattice (Locked by large/small foreign atoms)
    const shear = Math.max(0, Math.sin(t * 3)) * 34;

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 14px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PURE METAL (Regular Layers Slide Easily)', cx - 185, cy - 135);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('ALLOY (Different-Sized Atoms Lock Layers)', cx + 185, cy - 135);

    // Applied shear force arrows
    D.drawArrow(ctx, cx - 335, cy - 65, cx - 290, cy - 65, '#ef4444', 3);
    D.drawArrow(ctx, cx + 35, cy - 65, cx + 80, cy - 65, '#ef4444', 3);

    // Draw Left Pure Metal Lattice (4 rows x 5 cols)
    for (let r = 0; r < 4; r++) {
      const rowShift = r < 2 ? shear : 0;
      for (let c = 0; c < 5; c++) {
        const ax = (cx - 275) + c * 42 + rowShift;
        const ay = (cy - 75) + r * 42;
        D.drawParticle(ctx, ax, ay, 18, '#38bdf8', 'M', false);
      }
    }

    // Draw Right Alloy Lattice (distorted by larger substituent atoms & interstitial atoms)
    const alloyShift = shear * 0.12; // Locked! Almost zero slip
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 5; c++) {
        const isForeign = (r === 1 && c === 2) || (r === 2 && c === 3);
        const ax = (cx + 100) + c * 44 + (r < 2 ? alloyShift : 0);
        const ay = (cy - 75) + r * 44 + (isForeign ? -4 : 0);
        D.drawParticle(
          ctx, ax, ay,
          isForeign ? 25 : 17,
          isForeign ? '#f59e0b' : '#38bdf8',
          isForeign ? 'Cr/Zn' : 'M',
          isForeign
        );
      }
    }

    window.CurrentHitBoxes = [];
    const c1 = D.drawCallout(ctx, cx - 185, cy + 125, 'Pure Metal: Easy Slip Planes', cx - 185, cy + 60, state.selectedComponent === 'pure_lattice');
    const c2 = D.drawCallout(ctx, cx + 185, cy + 125, 'Alloy: Lattice Distortion Prevents Slip', cx + 188, cy + 10, state.selectedComponent === 'alloy_lattice');
    if (c1) window.CurrentHitBoxes.push({ ...c1, id: 'pure_lattice' });
    if (c2) window.CurrentHitBoxes.push({ ...c2, id: 'alloy_lattice' });

    D.restoreTransform(ctx);
  }
});

// MODULE 15: ALLOY COMPOSITION AND APPLICATIONS (6 ICSE ALLOYS)
window.registerModule('mod15', {
  id: 'mod15',
  number: '15',
  title: 'Alloy Composition and Applications',
  subtitle: 'Interactive ICSE Syllabus Explorer for Stainless Steel, Duralumin, Magnalium, Brass, Bronze & Solder',
  category: 'Alloys & Engineering',
  equation: 'Select any of the 6 ICSE Alloys & Click Constituent Elements to Inspect Reason for Each Element & Applications',
  steps: [
    { title: "1. Ferrous Alloy: Stainless Steel (Fe + Cr + Ni + C)", desc: "Iron (~73–80%), Chromium (15–18%), Nickel (8–10%), Carbon (0.5–1%). Resists corrosion/rusting; used in surgical instruments, cutlery, and utensils." },
    { title: "2. Light Aluminium Alloys: Duralumin & Magnalium", desc: "Duralumin (Al 95%, Cu 4%, Mg 0.5%, Mn 0.5%) & Magnalium (Al 90–95%, Mg 5–10%) offer light weight and high strength for aircraft bodies and pressure cookers." },
    { title: "3. Copper Alloys: Brass (Cu + Zn) & Bronze (Cu + Sn)", desc: "Brass (Cu 60–80%, Zn 20–40%) is malleable/sonorous for electrical fittings & cartridges; Bronze (Cu 80%, Sn 18%, Zn 2%) is hard for statues, medals & coins." },
    { title: "4. Low-Melting Alloy: Solder / Fuse Metal (Pb + Sn)", desc: "Lead (50%) + Tin (50%) lowers melting point (~180°C–200°C, below pure Pb 327°C & Sn 232°C) for electrical fuse wires and circuit soldering." }
  ],
  customControls: [
    { type: 'toggleGroup', label: 'Select ICSE Alloy Model', key: 'subMode', options: [
      { value: 'normal', label: '1. Stainless Steel' },
      { value: 'magnalium', label: '2. Magnalium' },
      { value: 'duralumin', label: '3. Duralumin' },
      { value: 'brass', label: '4. Brass' },
      { value: 'bronze', label: '5. Bronze' },
      { value: 'solder', label: '6. Solder / Fuse Metal' }
    ]}
  ],
  components: [
    { id: 'elem_main', name: 'Base Metal Matrix (Principal Constituent)', info: 'Provides primary metallic structure (Fe in Steel, Al in Duralumin/Magnalium, Cu in Brass/Bronze, Pb/Sn in Solder).' },
    { id: 'elem_sec', name: 'Primary Alloying Element', info: 'Imparts targeted property: Cr/Ni adds corrosion resistance; Cu/Mg adds aircraft tensile strength; Sn lowers melting point in Solder.' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.time;
    const mode = state.subMode || 'normal';
    const cx = w * 0.5;
    const cy = h * 0.52;

    const ALLOYS = {
      normal: {
        name: 'STAINLESS STEEL',
        comp: [
          { el: 'Fe', pct: 74, col: '#64748b', role: 'Base metal providing structural strength & malleability' },
          { el: 'Cr', pct: 18, col: '#38bdf8', role: 'Forms passive oxide film for corrosion & stain resistance' },
          { el: 'Ni', pct: 7, col: '#10b981', role: 'Adds lustre, toughness & acid resistance' },
          { el: 'C', pct: 1, col: '#f59e0b', role: 'Controlled Carbon (0.5–1%) imparts hardness & tensile strength' }
        ],
        props: 'High lustre, hard, resistant to rusting, acids and alkalis.',
        uses: 'Surgical instruments, kitchen cutlery, utensils, ornamental architecture, automobile parts.'
      },
      magnalium: {
        name: 'MAGNALIUM',
        comp: [
          { el: 'Al', pct: 95, col: '#cbd5e1', role: 'Light-weight, corrosion-resistant base metal (90–95%)' },
          { el: 'Mg', pct: 5, col: '#f59e0b', role: 'Increases hardness, tensile strength & machinability (5–10%)' }
        ],
        props: 'Very light, strong, tough, resistant to corrosion, easy to cast.',
        uses: 'Aircraft airframes, scientific laboratory balances, household appliances, optical mirrors.'
      },
      duralumin: {
        name: 'DURALUMIN',
        comp: [
          { el: 'Al', pct: 95, col: '#cbd5e1', role: 'Lightness and corrosion resistance (95%)' },
          { el: 'Cu', pct: 4, col: '#ea580c', role: 'Imparts high mechanical strength & age-hardening (4%)' },
          { el: 'Mg', pct: 0.5, col: '#10b981', role: 'Enhances hardness and ductility (0.5%)' },
          { el: 'Mn', pct: 0.5, col: '#a855f7', role: 'Improves toughness & anti-corrosion (0.5%)' }
        ],
        props: 'Light as Aluminium yet nearly as strong as steel; ductile and corrosion-resistant.',
        uses: 'Aircraft bodies/fuselages, pressure cookers, light tools, speedboats, spacecraft frames.'
      },
      brass: {
        name: 'BRASS',
        comp: [
          { el: 'Cu', pct: 70, col: '#ea580c', role: 'Malleable, ductile base metal (60–80%)' },
          { el: 'Zn', pct: 30, col: '#38bdf8', role: 'Increases hardness, golden lustre & castability (20–40%)' }
        ],
        props: 'Golden-yellow, malleable, ductile, resists corrosion, easily machined.',
        uses: 'Electrical switches/fittings, ammunition cartridge cases, musical instruments, decorative hardware.'
      },
      bronze: {
        name: 'BRONZE',
        comp: [
          { el: 'Cu', pct: 80, col: '#b45309', role: 'Corrosion-resistant base matrix (80%)' },
          { el: 'Sn', pct: 18, col: '#94a3b8', role: 'Greatly increases hardness, wear resistance & sonority (18%)' },
          { el: 'Zn', pct: 2, col: '#38bdf8', role: 'Deoxidiser improving fluidity during casting (2%)' }
        ],
        props: 'Hard, brittle when high in tin, takes high polish, sonorous, resists sea-water corrosion.',
        uses: 'Statues, medals, coins, ship propellers, church/temple bells, heavy-duty bearings.'
      },
      solder: {
        name: 'SOLDER / FUSE METAL',
        comp: [
          { el: 'Pb', pct: 50, col: '#475569', role: 'Base constituent (50%); pure Pb melts at 327°C' },
          { el: 'Sn', pct: 50, col: '#38bdf8', role: 'Forms eutectic alloy lowering melting point to ~180°C (50%)' }
        ],
        props: 'Low melting point (lower than both pure Pb and Sn), high electrical resistance in fuse wire.',
        uses: 'Soldering electrical circuit joints, safety electrical fuse wires (melts on overload).'
      }
    };

    const data = ALLOYS[mode] || ALLOYS.normal;

    // Left 3D Atomic Alloy Cube Matrix
    D.drawMetallicRect(ctx, cx - 320, cy - 130, 260, 260, 12, 'dark-carbon', true);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 15px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${data.name} LATTICE`, cx - 190, cy - 100);

    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const idx = r * 5 + c;
        let chosen = data.comp[0];
        if (data.comp.length > 1 && idx % 4 === 1) chosen = data.comp[1];
        if (data.comp.length > 2 && idx % 7 === 2) chosen = data.comp[2];
        if (data.comp.length > 3 && idx === 12) chosen = data.comp[3];

        const ax = (cx - 270) + c * 40 + Math.sin(t * 2.5 + idx) * 1.5;
        const ay = (cy - 60) + r * 40 + Math.cos(t * 2.5 + idx) * 1.5;
        D.drawParticle(ctx, ax, ay, 15, chosen.col, chosen.el, chosen !== data.comp[0]);
      }
    }

    // Right Quantitative Composition Bars + Properties & Real-Life Applications Card
    D.drawMetallicRect(ctx, cx - 35, cy - 130, 365, 260, 12, 'dark-carbon', false);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 14px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('CONSTITUENT ELEMENTS & CONTRIBUTION:', cx - 15, cy - 102);

    data.comp.forEach((item, i) => {
      const by = cy - 78 + i * 38;
      // Element badge
      ctx.fillStyle = item.col;
      ctx.beginPath();
      ctx.roundRect(cx - 15, by - 11, 56, 22, 4);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${item.el} ${item.pct}%`, cx + 13, by + 1);

      // Role text
      ctx.fillStyle = '#f8fafc';
      ctx.font = '11.5px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(item.role, cx + 50, by + 1);
    });

    // Properties & Applications footer inside card
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 11.5px Inter, sans-serif';
    ctx.fillText(`PROPERTIES: ${data.props}`, cx - 15, cy + 82);
    ctx.fillStyle = '#10b981';
    ctx.fillText(`APPLICATIONS: ${data.uses}`, cx - 15, cy + 106);

    D.restoreTransform(ctx);
  }
});
