// MODULE 6: FROTH FLOTATION PROCESS
window.registerModule('mod6', {
  id: 'mod6',
  number: '06',
  title: 'Froth Flotation',
  subtitle: 'Preferential Wetting of Sulphide Ores (ZnS, PbS, CuFeS₂) by Pine Oil & Air Agitation',
  category: 'Concentration of Ores',
  equation: 'Sulphide Ore (Oil-Wetted, Hydrophobic) ↑ Froth   |   Earthy Gangue (Water-Wetted, Hydrophilic) ↓ Sinks',
  steps: [
    { title: "1. Addition of Powdered Sulphide Ore & Water", desc: "Finely pulverised sulphide ore (Zinc Blende ZnS or Galena PbS) is suspended in water inside a transparent flotation tank." },
    { title: "2. Addition of Pine Oil (Collector / Frother)", desc: "Pine oil (or eucalyptus oil) and sodium ethyl xanthate collector are added; oil selectively coats hydrophobic sulphide particles." },
    { title: "3. Compressed Air Injection", desc: "A strong current of compressed air is blown through the submerged perforated pipe agitator." },
    { title: "4. Formation of Rising Air Bubbles", desc: "Rapid agitation disperses pine oil and air into thousands of buoyant, stabilized bubbles." },
    { title: "5. Attachment of Sulphide Particles to Bubbles", desc: "Oil-wetted sulphide ore particles adhere to the air bubble interfaces (enable Particle View / Zoom to inspect a single bubble)." },
    { title: "6. Rising Sulphide-Rich Froth Layer", desc: "Buoyant bubbles carry the sulphide ore particles upward to form a thick, stable froth scum at the top surface." },
    { title: "7. Skimming & Collection of Concentrated Ore", desc: "Sulphide-laden froth overflows into the side collection Launder tank and is dried to recover concentrated ZnS / PbS." },
    { title: "8. Settling of Hydrophilic Gangue in Water", desc: "Water-wetted earthy gangue (silica/mud) remains at the bottom of the tank and is drained off as tailings." }
  ],
  components: [
    { id: 'air_pipe', name: 'Compressed Air Inlet & Rotary Agitator', info: 'Forces air jets into the slurry to generate rising pine-oil bubbles.' },
    { id: 'froth_layer', name: 'Sulphide-Bearing Pine Oil Froth', info: 'Light froth layer carrying hydrophobic ZnS / PbS particles at the surface.' },
    { id: 'slurry_zone', name: 'Water + Pine Oil + Ore Suspension', info: 'Differential wetting zone: oil wets sulphide ore, water wets gangue.' },
    { id: 'gangue_bed', name: 'Settled Hydrophilic Gangue (Tailings)', info: 'Water-wetted rocky impurities sinking to the tank floor.' },
    { id: 'skimmer_tank', name: 'Concentrated Sulphide Ore Collector', info: 'Receives skimmed froth which is filtered and dried.' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.time;
    const step = state.stepIndex;
    const cx = w * 0.45;
    const cy = h * 0.52;

    // Main transparent flotation tank
    const tw = 270;
    const th = 270;
    const tx = cx - tw / 2;
    const ty = cy - th / 2;

    // Water + Pine oil liquid fill
    ctx.fillStyle = step >= 1 ? 'rgba(14, 116, 144, 0.35)' : 'rgba(56, 189, 248, 0.25)';
    ctx.fillRect(tx + 4, ty + 45, tw - 8, th - 49);

    // Tank walls
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.strokeRect(tx, ty, tw, th);

    // Central compressed air pipe + bottom perforated distributor
    D.drawMetallicRect(ctx, cx - 10, ty - 35, 20, th - 15, 3, 'steel', state.selectedComponent === 'air_pipe');
    D.drawMetallicRect(ctx, cx - 85, ty + th - 36, 170, 16, 4, 'copper', state.selectedComponent === 'air_pipe');

    // Side overflow launder & collection tank (Steps 6-7)
    D.drawMetallicRect(ctx, tx + tw + 35, ty + 115, 135, 155, 8, 'copper', state.selectedComponent === 'skimmer_tank');
    ctx.fillStyle = 'rgba(245, 158, 11, 0.3)';
    ctx.fillRect(tx + tw + 40, ty + 165, 125, 100);

    // Settled hydrophilic gangue at bottom
    for (let g = 0; g < 22; g++) {
      const gx = tx + 22 + (g * 11) % (tw - 44);
      const gy = ty + th - 12 - (g % 3) * 6;
      D.drawParticle(ctx, gx, gy, 5, '#64748b', state.particleView ? 'SiO₂' : '');
    }

    // Rising bubbles carrying hydrophobic ZnS particles (Steps 2-7)
    if (step >= 2) {
      for (let b = 0; b < 20; b++) {
        const prog = ((t * 0.35 + b / 20) % 1);
        const bx = tx + 28 + ((b * 37) % (tw - 56)) + Math.sin(t * 4 + b) * 7;
        const by = (ty + th - 42) - prog * (th - 95);

        // Air bubble
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
        ctx.fillStyle = 'rgba(56, 189, 248, 0.18)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(bx, by, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Attached ZnS ore particles on bubble rim
        if (step >= 4) {
          D.drawParticle(ctx, bx - 8, by - 4, 4.5, '#f59e0b', state.particleView ? 'ZnS' : '', true);
          D.drawParticle(ctx, bx + 8, by + 3, 4.5, '#f59e0b', '', true);
        }
      }
    }

    // Top Froth Scum Layer (Steps 5-7)
    if (step >= 5) {
      for (let f = 0; f < 16; f++) {
        const fx = tx + 16 + f * 16;
        const fy = ty + 38 + Math.sin(t * 3 + f) * 3;
        ctx.fillStyle = 'rgba(254, 243, 199, 0.85)';
        ctx.beginPath();
        ctx.arc(fx, fy, 13, 0, Math.PI * 2);
        ctx.fill();
        D.drawParticle(ctx, fx, fy, 5, '#d97706', '');
      }
    }

    // Skimming overflow into right collector in Steps 6-7
    if (step >= 6) {
      for (let k = 0; k < 8; k++) {
        const p = ((t * 0.5 + k / 8) % 1);
        const sx = (tx + tw) + p * 95;
        const sy = (ty + 38) + p * p * 140;
        D.drawParticle(ctx, sx, sy, 6, '#f59e0b', 'ZnS', true);
      }
    }

    // Microscopic Magnified Bubble Inset when Particle View is enabled or Step 4
    if (state.particleView || step === 4) {
      const mx = tx + tw + 105;
      const my = ty + 45;
      ctx.fillStyle = 'rgba(9, 16, 36, 0.95)';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(mx, my, 54, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(mx, my, 26, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#e0f2fe';
      ctx.font = 'bold 10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Air Bubble', mx, my);

      for (let a = 0; a < 6; a++) {
        const ang = (a / 6) * Math.PI * 2 + t;
        D.drawParticle(ctx, mx + Math.cos(ang) * 29, my + Math.sin(ang) * 29, 7, '#f59e0b', 'ZnS', true);
      }
      ctx.fillStyle = '#fde047';
      ctx.fillText('MICRO-ZOOM: ZnS on Pine-Oil Film', mx, my + 68);
    }

    window.CurrentHitBoxes = [];
    const c1 = D.drawCallout(ctx, cx, ty - 55, 'Compressed Air Inlet Pipe', cx, ty - 20, state.selectedComponent === 'air_pipe');
    const c2 = D.drawCallout(ctx, tx - 105, ty + 40, 'Sulphide-Bearing Froth (ZnS + Pine Oil)', tx + 25, ty + 40, state.selectedComponent === 'froth_layer');
    const c3 = D.drawCallout(ctx, tx - 110, ty + 145, 'Slurry (Water + Pine Oil + Ore)', tx + 30, ty + 145, state.selectedComponent === 'slurry_zone');
    const c4 = D.drawCallout(ctx, tx - 105, ty + th - 15, 'Water-Wetted Gangue Sinks', tx + 40, ty + th - 15, state.selectedComponent === 'gangue_bed');
    const c5 = D.drawCallout(ctx, tx + tw + 102, ty + 290, 'Skimmed Concentrated ZnS Ore', tx + tw + 102, ty + 250, state.selectedComponent === 'skimmer_tank');
    [c1, c2, c3, c4, c5].forEach((c, idx) => {
      if (c) window.CurrentHitBoxes.push({ ...c, id: ['air_pipe', 'froth_layer', 'slurry_zone', 'gangue_bed', 'skimmer_tank'][idx] });
    });

    D.restoreTransform(ctx);
  }
});

// MODULE 7: ROASTING
window.registerModule('mod7', {
  id: 'mod7',
  number: '07',
  title: 'Roasting',
  subtitle: 'Heating Concentrated Sulphide Ore in Excess Air Below Fusion Temperature',
  category: 'Conversion into Oxide',
  equation: '2ZnS (Zinc Blende) + 3O₂ (Excess Air) ──[Δ, >800°C]──► 2ZnO (Zinc Oxide) + 2SO₂↑',
  steps: [
    { title: "1. Feeding Concentrated Zinc Sulphide (2ZnS)", desc: "Concentrated sulphide ore (Zinc Blende, ZnS) is placed on the hearth of a reverberatory roasting furnace." },
    { title: "2. Admitting Excess Air (3O₂)", desc: "Open air vents continuously supply abundant oxygen (O₂) across the heated ore bed." },
    { title: "3. High-Temperature Oxidation", desc: "Strong heating below the melting point oxidises ZnS; volatile impurities (S, As, Sb) also oxidise and escape." },
    { title: "4. Formation of Porous Zinc Oxide (2ZnO) & SO₂ Escape", desc: "Solid Zinc Oxide (2ZnO) remains on the hearth while pungent Sulphur Dioxide gas (2SO₂↑) exits via the flue chimney." }
  ],
  customControls: [
    { type: 'toggleGroup', label: 'Isolate Species', key: 'reactantIso', options: [
      { value: 'all', label: 'All Reactants & Products' },
      { value: 'reactants', label: 'Isolate Reactants (2ZnS + 3O₂)' },
      { value: 'products', label: 'Isolate Products (2ZnO + 2SO₂↑)' }
    ]}
  ],
  components: [
    { id: 'hearth', name: 'Reverberatory Furnace Hearth (2ZnS → 2ZnO)', info: 'Holds sulphide ore bed exposed to hot flames and excess oxygen.' },
    { id: 'air_vents', name: 'Open Tuyeres / Excess O₂ Air Vents', info: 'Provides continuous excess oxygen supply essential for roasting.' },
    { id: 'flue_stack', name: 'Gas Outlet Chimney (2SO₂↑ Escaping)', info: 'Vents sulphur dioxide gas and volatile oxides (SO₂, As₂O₃).' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.time;
    const iso = state.reactantIso || 'all';
    const cx = w * 0.5;
    const cy = h * 0.52;

    // Furnace outer shell & chimney
    D.drawMetallicRect(ctx, cx - 220, cy - 110, 440, 220, 14, 'furnace', state.selectedComponent === 'hearth');
    D.drawMetallicRect(ctx, cx + 110, cy - 200, 70, 95, 4, 'dark-carbon', state.selectedComponent === 'flue_stack');

    // Interior chamber
    ctx.fillStyle = '#1c0a04';
    ctx.fillRect(cx - 195, cy - 85, 390, 170);

    // Flames at bottom
    D.drawFlame(ctx, cx - 170, cy + 82, 340, 45, t);

    // Hearth tray
    D.drawMetallicRect(ctx, cx - 160, cy + 10, 320, 22, 4, 'steel');

    // Excess O2 air inlet arrows on left
    if (iso === 'all' || iso === 'reactants') {
      D.drawArrow(ctx, cx - 280, cy - 20, cx - 180, cy - 20, '#38bdf8', 3);
      for (let o = 0; o < 8; o++) {
        const p = ((t * 0.5 + o / 8) % 1);
        const ox = (cx - 210) + p * 220;
        const oy = (cy - 30) + Math.sin(t * 5 + o) * 12;
        D.drawParticle(ctx, ox, oy, 9, '#38bdf8', 'O₂', true);
      }
    }

    // Ore bed particles (ZnS transforming to ZnO)
    for (let i = 0; i < 14; i++) {
      const bx = cx - 140 + i * 21;
      const by = cy - 2;
      const isProduct = (state.stepIndex >= 2) ? (i % 2 === 0 || state.stepIndex === 3) : false;

      if (isProduct && (iso === 'all' || iso === 'products')) {
        D.drawParticle(ctx, bx, by, 11, '#fef08a', 'ZnO', true);
      } else if (!isProduct && (iso === 'all' || iso === 'reactants')) {
        D.drawParticle(ctx, bx, by, 11, '#f59e0b', 'ZnS', false);
      }
    }

    // Escaping SO2 molecules through chimney
    if ((state.stepIndex >= 2 || iso === 'products') && (iso === 'all' || iso === 'products')) {
      for (let s = 0; s < 9; s++) {
        const p = ((t * 0.45 + s / 9) % 1);
        const sx = cx + 145 + Math.sin(t * 4 + s) * 12;
        const sy = (cy - 10) - p * 210;
        D.drawParticle(ctx, sx, sy, 10, '#a855f7', 'SO₂', true);
      }
    }

    window.CurrentHitBoxes = [];
    const c1 = D.drawCallout(ctx, cx - 260, cy - 55, 'Excess Oxygen Supply (3O₂)', cx - 215, cy - 20, state.selectedComponent === 'air_vents');
    const c2 = D.drawCallout(ctx, cx - 40, cy - 135, 'Roasting Hearth: 2ZnS + 3O₂ → 2ZnO + 2SO₂↑', cx - 20, cy - 5, state.selectedComponent === 'hearth');
    const c3 = D.drawCallout(ctx, cx + 250, cy - 165, 'SO₂ Gas Escaping Flue', cx + 145, cy - 165, state.selectedComponent === 'flue_stack');
    [c1, c2, c3].forEach((c, idx) => {
      if (c) window.CurrentHitBoxes.push({ ...c, id: ['air_vents', 'hearth', 'flue_stack'][idx] });
    });

    D.restoreTransform(ctx);
  }
});

// MODULE 8: CALCINATION
window.registerModule('mod8', {
  id: 'mod8',
  number: '08',
  title: 'Calcination',
  subtitle: 'Thermal Decomposition of Carbonate / Hydrated Ores in Limited or No Air Supply',
  category: 'Conversion into Oxide',
  equation: 'ZnCO₃ (Calamine) ──[Δ, Absence/Limited Air]──► ZnO (Porous Zinc Oxide) + CO₂↑',
  steps: [
    { title: "1. Charging Carbonate Ore (Calamine, ZnCO₃)", desc: "Concentrated Zinc Carbonate (ZnCO₃) or hydrated ore enters the furnace chamber." },
    { title: "2. Sealing Air Damper (Limited / No O₂)", desc: "Air inlet dampers are closed so heating occurs in the absence or very limited supply of air below fusion point." },
    { title: "3. Endothermic Thermal Decomposition", desc: "Heat energy breaks carbonate bonds (ZnCO₃ → ZnO + CO₂↑) and drives off moisture and volatile matter." },
    { title: "4. Roasting vs. Calcination Direct Comparison", desc: "Toggle side-by-side comparison to contrast Sulphide + Excess O₂ (Roasting) vs. Carbonate + No O₂ (Calcination)." }
  ],
  customControls: [
    { type: 'toggleGroup', label: 'Display Mode', key: 'customOption', options: [
      { value: 'default', label: 'Calcination Furnace (ZnCO₃ → ZnO + CO₂)' },
      { value: 'compare', label: 'Compare Roasting vs. Calcination' }
    ]}
  ],
  components: [
    { id: 'sealed_door', name: 'Closed Air Damper (Absence / Limited Air)', info: 'Prevents external oxygen entry; distinguishes calcination from roasting.' },
    { id: 'cal_bed', name: 'Calamine Ore Bed (ZnCO₃ → Porous ZnO)', info: 'Decomposes thermally into porous Zinc Oxide ready for reduction.' },
    { id: 'co2_vent', name: 'CO₂ Gas Exhaust Duct', info: 'Releases carbon dioxide (CO₂↑) turning limewater milky.' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.time;
    const cx = w * 0.5;
    const cy = h * 0.52;

    if (state.customOption === 'compare' || state.stepIndex === 3) {
      // Visual Side-by-Side Comparison: Roasting vs Calcination
      D.drawMetallicRect(ctx, cx - 330, cy - 140, 300, 270, 12, 'furnace', false);
      D.drawMetallicRect(ctx, cx + 30, cy - 140, 300, 270, 12, 'dark-carbon', true);

      ctx.fillStyle = '#f97316';
      ctx.font = 'bold 15px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ROASTING (Sulphide Ores)', cx - 180, cy - 110);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('CALCINATION (Carbonate/Hydrated Ores)', cx + 180, cy - 110);

      const rows = [
        ['Ore Type: ZnS, PbS, CuFeS₂', 'Ore Type: ZnCO₃, CaCO₃, Al₂O₃·2H₂O'],
        ['Air Supply: EXCESS Air (O₂)', 'Air Supply: ABSENCE / Limited Air'],
        ['Eq: 2ZnS + 3O₂ → 2ZnO + 2SO₂↑', 'Eq: ZnCO₃ → ZnO + CO₂↑'],
        ['Gas Evolved: Sulphur Dioxide (SO₂)', 'Gas Evolved: Carbon Dioxide (CO₂) / H₂O']
      ];
      ctx.font = '12px JetBrains Mono, monospace';
      rows.forEach((r, idx) => {
        const ry = cy - 65 + idx * 42;
        ctx.fillStyle = '#fef08a';
        ctx.fillText(r[0], cx - 180, ry);
        ctx.fillStyle = '#bae6fd';
        ctx.fillText(r[1], cx + 180, ry);
      });
      D.restoreTransform(ctx);
      return;
    }

    // Calcination Furnace (Closed air damper on left)
    D.drawMetallicRect(ctx, cx - 220, cy - 110, 440, 220, 14, 'dark-carbon', state.selectedComponent === 'cal_bed');
    D.drawMetallicRect(ctx, cx + 110, cy - 200, 70, 95, 4, 'steel', state.selectedComponent === 'co2_vent');

    // Closed Air Damper Plate on Left Wall
    D.drawMetallicRect(ctx, cx - 232, cy - 45, 18, 70, 3, 'copper', state.selectedComponent === 'sealed_door');
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('AIR DAMPER CLOSED (No O₂)', cx - 242, cy - 10);

    // Interior chamber & indirect heat
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(cx - 195, cy - 85, 390, 170);
    D.drawFlame(ctx, cx - 170, cy + 82, 340, 40, t);
    D.drawMetallicRect(ctx, cx - 160, cy + 10, 320, 22, 4, 'steel');

    // Carbonate ore particles decomposing into porous ZnO + CO2
    for (let i = 0; i < 13; i++) {
      const bx = cx - 135 + i * 22;
      const by = cy - 3;
      const decomposed = state.stepIndex >= 2 && (i % 2 === 0);
      D.drawParticle(
        ctx, bx, by, 11,
        decomposed ? '#fde047' : '#10b981',
        decomposed ? 'ZnO' : 'ZnCO₃',
        decomposed
      );
    }

    // Escaping CO2 molecules
    for (let c = 0; c < 8; c++) {
      const p = ((t * 0.42 + c / 8) % 1);
      const gx = cx + 145 + Math.sin(t * 3 + c) * 10;
      const gy = (cy - 10) - p * 205;
      D.drawParticle(ctx, gx, gy, 10, '#38bdf8', 'CO₂', true);
    }

    window.CurrentHitBoxes = [];
    const c1 = D.drawCallout(ctx, cx - 255, cy - 85, 'Closed Air Damper (No O₂ Entry)', cx - 223, cy - 15, state.selectedComponent === 'sealed_door');
    const c2 = D.drawCallout(ctx, cx - 35, cy - 135, 'Thermal Decomposition: ZnCO₃ → ZnO + CO₂↑', cx - 20, cy - 5, state.selectedComponent === 'cal_bed');
    const c3 = D.drawCallout(ctx, cx + 250, cy - 165, 'CO₂ Gas Escaping Flue', cx + 145, cy - 165, state.selectedComponent === 'co2_vent');
    [c1, c2, c3].forEach((c, idx) => {
      if (c) window.CurrentHitBoxes.push({ ...c, id: ['sealed_door', 'cal_bed', 'co2_vent'][idx] });
    });

    D.restoreTransform(ctx);
  }
});

// MODULE 9: REDUCTION OF METALLIC OXIDES (3 MOLECULAR REACTIONS)
window.registerModule('mod9', {
  id: 'mod9',
  number: '09',
  title: 'Reduction of Metallic Oxides',
  subtitle: 'Molecular-Level Oxygen Transfer Using Carbon (C), Carbon Monoxide (CO), and Hydrogen (H₂)',
  category: 'Extraction & Reduction',
  equation: 'A: ZnO + C → Zn + CO↑   |   B: Fe₂O₃ + 3CO → 2Fe + 3CO₂↑   |   C: CuO (Black) + H₂ → Cu (Reddish-Brown) + H₂O↑',
  steps: [
    { title: "1. Reactant Oxide & Reducing Agent Approach", desc: "Select Reaction A (Coke C), B (Carbon Monoxide CO), or C (Hydrogen H₂) and observe the reducing agent approaching the metal oxide lattice." },
    { title: "2. High-Temperature Collision & Bond Cleavage", desc: "Thermal activation weakens the Metal–Oxygen (M–O) ionic bond as the reducing agent coordinates with the oxygen atom." },
    { title: "3. Molecular Oxygen Transfer", desc: "Watch the Oxygen atom (O²⁻) transfer directly from the metallic oxide to C, CO, or H₂." },
    { title: "4. Pure Metal Liberation & Colour Transformation", desc: "In Reaction C, observe Black Copper(II) Oxide (CuO) visibly transform into gleaming Reddish-Brown Metallic Copper (Cu) + H₂O vapour." }
  ],
  customControls: [
    { type: 'toggleGroup', label: 'Select Reduction Reaction', key: 'subMode', options: [
      { value: 'normal', label: 'A: ZnO + C → Zn + CO' },
      { value: 'co_red', label: 'B: Fe₂O₃ + 3CO → 2Fe + 3CO₂' },
      { value: 'h2_red', label: 'C: CuO (Black) + H₂ → Cu (Red-Brown) + H₂O' }
    ]}
  ],
  components: [
    { id: 'oxide_mol', name: 'Metallic Oxide Reactant (ZnO / Fe₂O₃ / Black CuO)', info: 'Contains metal cations bonded to oxide ions waiting to be reduced.' },
    { id: 'reducer_mol', name: 'Reducing Agent (Coke C / CO / H₂ Gas)', info: 'Has high affinity for oxygen at elevated temperature.' },
    { id: 'reduced_metal', name: 'Reduced Free Metal (Zn / Fe / Reddish-Brown Cu)', info: 'Liberated zero-valent metal after oxygen removal.' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.time;
    const mode = state.subMode || 'normal';
    const cx = w * 0.5;
    const cy = h * 0.5;

    // Progress of molecular oxygen transfer (0 -> 1 cyclical or step-driven)
    const prog = state.playing ? ((t * 0.28) % 1) : (state.stepIndex / 3);

    // Hard glass combustion tube / reaction chamber
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
    ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(cx - 280, cy - 110, 560, 220, 18);
    ctx.fill();
    ctx.stroke();

    D.drawFlame(ctx, cx - 140, cy + 145, 280, 42, t);

    if (mode === 'normal') {
      // Reaction A: ZnO + C -> Zn + CO
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 16px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Reaction A (Retort Smelting at 1400°C): ZnO + C (Coke) → Zn + CO↑', cx, cy - 135);

      const znX = cx - 95;
      const oX = prog < 0.5 ? (cx - 45 + prog * 110) : (cx + 10 + (prog - 0.5) * 160);
      const cX = prog < 0.5 ? (cx + 130 - prog * 140) : (cx + 60 + (prog - 0.5) * 160);

      D.drawParticle(ctx, znX, cy, 34, prog > 0.5 ? '#e2e8f0' : '#94a3b8', 'Zn', prog > 0.5);
      D.drawParticle(ctx, oX, cy, 24, '#ef4444', 'O', true);
      D.drawParticle(ctx, cX, cy, 26, '#334155', 'C', false);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '13px Inter, sans-serif';
      ctx.fillText(prog > 0.5 ? 'Silvery Zinc Metal Liberated + CO Gas Escapes' : 'Carbon atom abstracting Oxygen from Zinc Oxide', cx, cy + 82);

    } else if (mode === 'co_red') {
      // Reaction B: Fe2O3 + 3CO -> 2Fe + 3CO2
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 16px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Reaction B (Blast Furnace Zone): Fe₂O₃ + 3CO → 2Fe (Molten Iron) + 3CO₂↑', cx, cy - 135);

      // Two Fe atoms
      D.drawParticle(ctx, cx - 125, cy - 32, 30, prog > 0.5 ? '#f8fafc' : '#b45309', 'Fe', prog > 0.5);
      D.drawParticle(ctx, cx - 125, cy + 32, 30, prog > 0.5 ? '#f8fafc' : '#b45309', 'Fe', prog > 0.5);

      // Three O atoms transferring to three CO molecules
      for (let k = 0; k < 3; k++) {
        const ky = cy - 52 + k * 52;
        const ox = prog < 0.5 ? (cx - 65 + prog * 110) : (cx - 10 + (prog - 0.5) * 180);
        const cox = prog < 0.5 ? (cx + 140 - prog * 150) : (cx + 65 + (prog - 0.5) * 180);
        D.drawParticle(ctx, ox, ky, 16, '#ef4444', 'O', true);
        D.drawParticle(ctx, cox, ky, 22, '#64748b', prog > 0.5 ? 'CO₂' : 'CO', prog > 0.5);
      }

    } else {
      // Reaction C: CuO (Black) + H2 -> Cu (Reddish-Brown) + H2O
      ctx.fillStyle = '#f97316';
      ctx.font = 'bold 16px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Reaction C: CuO (Black Copper Oxide) + H₂ → Cu (Reddish-Brown) + H₂O↑', cx, cy - 135);

      // Smooth colour interpolation of Copper from Black (#1e293b) to Reddish-Brown (#b45309 / #ea580c)
      const isReduced = prog > 0.5;
      const cuColor = isReduced ? '#d97706' : '#0f172a';
      D.drawParticle(ctx, cx - 105, cy, 38, cuColor, isReduced ? 'Cu (Red-Brown)' : 'CuO (Black)', isReduced);

      const ox = prog < 0.5 ? (cx - 45 + prog * 110) : (cx + 10 + (prog - 0.5) * 175);
      const hx = prog < 0.5 ? (cx + 135 - prog * 140) : (cx + 55 + (prog - 0.5) * 175);
      D.drawParticle(ctx, ox, cy, 22, '#ef4444', 'O', true);
      D.drawParticle(ctx, hx, cy, 24, '#38bdf8', isReduced ? 'H₂O' : 'H₂', isReduced);

      // Colour change indicator bar
      ctx.fillStyle = isReduced ? '#ea580c' : '#1e293b';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.fillRect(cx - 190, cy + 68, 380, 26);
      ctx.strokeRect(cx - 190, cy + 68, 380, 26);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.fillText(isReduced ? 'OBSERVATION: Black CuO turned Reddish-Brown Metallic Cu + Steam' : 'OBSERVATION: Black Copper(II) Oxide heated in stream of H₂', cx, cy + 81);
    }

    window.CurrentHitBoxes = [];
    const c1 = D.drawCallout(ctx, cx - 210, cy - 75, 'Metallic Oxide Lattice', cx - 105, cy - 25, state.selectedComponent === 'oxide_mol');
    const c2 = D.drawCallout(ctx, cx + 210, cy - 75, 'Reducing Agent & Oxygen Transfer', cx + 65, cy - 15, state.selectedComponent === 'reducer_mol');
    if (c1) window.CurrentHitBoxes.push({ ...c1, id: 'oxide_mol' });
    if (c2) window.CurrentHitBoxes.push({ ...c2, id: 'reducer_mol' });

    D.restoreTransform(ctx);
  }
});

// MODULE 10: ELECTROLYTIC EXTRACTION (DOWNS CELL CONCEPTUAL NaCl vs Al)
window.registerModule('mod10', {
  id: 'mod10',
  number: '10',
  title: 'Electrolytic Extraction',
  subtitle: 'Electrolysis of Fused Metallic Chlorides (Na⁺/Cl⁻) for Highly Electropositive Metals (K, Na, Ca, Mg)',
  category: 'Extraction & Reduction',
  equation: 'Cathode (Reduction): Na⁺ + e⁻ → Na (Metal)   |   Anode (Oxidation): 2Cl⁻ - 2e⁻ → Cl₂↑',
  steps: [
    { title: "1. Why Highly Reactive Metals Require Electrolysis", desc: "Metals high in the activity series (K, Na, Ca, Mg, Al) have extreme affinity for oxygen and cannot be reduced by C, CO, or H₂." },
    { title: "2. Fused (Molten) Electrolyte Dissociation", desc: "Fused NaCl dissociates into mobile Na⁺ cations and Cl⁻ anions (distinct from Aluminium's Hall-Héroult oxide-cryolite bath in Module 13)." },
    { title: "3. Ion Migration & Electron Flow in External Circuit", desc: "Na⁺ ions migrate to the negatively charged Iron Cathode; Cl⁻ ions migrate to the positively charged Graphite Anode." },
    { title: "4. Cathodic Metal Deposition & Anodic Gas Evolution", desc: "Na⁺ gains electrons (Na⁺ + e⁻ → Na) depositing silvery sodium at the cathode; Cl⁻ loses electrons releasing greenish-yellow Cl₂↑ gas." }
  ],
  components: [
    { id: 'cathode_rod', name: 'Negatively Charged Cathode (Na⁺ + e⁻ → Na)', info: 'Supplies electrons from DC battery to reduce Na⁺ ions into molten Sodium metal.' },
    { id: 'anode_rod', name: 'Positively Charged Graphite Anode (2Cl⁻ → Cl₂ + 2e⁻)', info: 'Accepts electrons from Cl⁻ ions, evolving Chlorine gas bubbles.' },
    { id: 'molten_bath', name: 'Molten Electrolyte (Fused NaCl: Na⁺ + Cl⁻)', info: 'Must be fused (molten) because aqueous solutions would discharge H⁺ instead of Na⁺.' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.time;
    const cx = w * 0.5;
    const cy = h * 0.54;

    // Distinction banner at top
    ctx.fillStyle = 'rgba(245, 158, 11, 0.15)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cx - 310, cy - 185, 620, 32, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CONCEPTUAL CHLORIDE ELECTROLYSIS (Fused NaCl) — For Industrial Al₂O₃ Extraction see Module 13', cx, cy - 165);

    // DC Battery at top
    D.drawMetallicRect(ctx, cx - 55, cy - 135, 110, 34, 6, 'dark-carbon');
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px JetBrains Mono, monospace';
    ctx.fillText('(-) DC SOURCE (+)', cx, cy - 114);

    // Wires to electrodes
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 55, cy - 118);
    ctx.lineTo(cx - 115, cy - 118);
    ctx.lineTo(cx - 115, cy - 60);
    ctx.moveTo(cx + 55, cy - 118);
    ctx.lineTo(cx + 115, cy - 118);
    ctx.lineTo(cx + 115, cy - 60);
    ctx.stroke();

    // Animated electrons (e-) along wires
    for (let e = 0; e < 6; e++) {
      const p = ((t * 0.6 + e / 6) % 1);
      // Anode -> Battery (+) -> Battery (-) -> Cathode
      const ex = (cx + 115) - p * 230;
      D.drawParticle(ctx, ex, cy - 118, 6, '#fde047', 'e⁻', true);
    }

    // Electrolytic cell tank
    ctx.fillStyle = 'rgba(234, 88, 12, 0.25)';
    ctx.fillRect(cx - 190, cy - 35, 380, 185);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 4;
    ctx.strokeRect(cx - 190, cy - 55, 380, 205);

    // Left Cathode (-) & Right Anode (+)
    D.drawMetallicRect(ctx, cx - 135, cy - 65, 38, 175, 4, 'aluminium', state.selectedComponent === 'cathode_rod');
    D.drawMetallicRect(ctx, cx + 97, cy - 65, 38, 175, 4, 'dark-carbon', state.selectedComponent === 'anode_rod');

    // Growing Sodium metal deposit layer on Cathode
    const depW = 6 + Math.sin(t * 2) * 3;
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(cx - 97, cy - 20, depW, 125);

    // Migrating Na+ cations toward left Cathode and Cl- anions toward right Anode
    for (let i = 0; i < 12; i++) {
      const p = ((t * 0.35 + i / 12) % 1);
      const nax = (cx + 40) - p * 130;
      const nay = cy - 10 + (i % 4) * 34;
      D.drawParticle(ctx, nax, nay, 12, '#38bdf8', 'Na⁺', true);

      const clx = (cx - 40) + p * 130;
      const cly = cy + 5 + (i % 4) * 32;
      D.drawParticle(ctx, clx, cly, 12, '#10b981', 'Cl⁻', false);
    }

    // Chlorine gas bubbles rising at right Anode
    for (let g = 0; g < 6; g++) {
      const gp = ((t * 0.5 + g / 6) % 1);
      D.drawParticle(ctx, cx + 85, (cy + 90) - gp * 135, 8, '#84cc16', 'Cl₂', true);
    }

    window.CurrentHitBoxes = [];
    const c1 = D.drawCallout(ctx, cx - 235, cy + 15, 'Cathode (-): Na⁺ + e⁻ → Na', cx - 116, cy + 15, state.selectedComponent === 'cathode_rod');
    const c2 = D.drawCallout(ctx, cx + 235, cy + 15, 'Anode (+): 2Cl⁻ - 2e⁻ → Cl₂↑', cx + 116, cy + 15, state.selectedComponent === 'anode_rod');
    const c3 = D.drawCallout(ctx, cx, cy + 125, 'Molten Electrolyte (Fused NaCl)', cx, cy + 85, state.selectedComponent === 'molten_bath');
    [c1, c2, c3].forEach((c, idx) => {
      if (c) window.CurrentHitBoxes.push({ ...c, id: ['cathode_rod', 'anode_rod', 'molten_bath'][idx] });
    });

    D.restoreTransform(ctx);
  }
});

// MODULE 11: ELECTROREFINING OF METALS (COPPER)
window.registerModule('mod11', {
  id: 'mod11',
  number: '11',
  title: 'Electrorefining',
  subtitle: 'Electrolytic Purification of Impure Copper Using Acidified CuSO₄ Solution',
  category: 'Refining & Purification',
  equation: 'Anode (+, Impure Cu): Cu - 2e⁻ → Cu²⁺ (Dissolves)   |   Cathode (-, Pure Cu): Cu²⁺ + 2e⁻ → Cu (Deposits 99.9%)',
  steps: [
    { title: "1. Setting Up Impure Anode & Thin Pure Cathode", desc: "Thick blocks of impure blister copper are connected as the Anode (+); thin sheets of pure copper serve as the Cathode (-) in acidified CuSO₄." },
    { title: "2. Anodic Oxidation (Impure Anode Dissolves)", desc: "On passing DC current, copper atoms from the thick impure anode lose electrons (Cu - 2e⁻ → Cu²⁺) and enter the aqueous electrolyte." },
    { title: "3. Cathodic Reduction (Pure Cathode Thickens)", desc: "Equivalent Cu²⁺ ions migrate to the pure cathode, gain 2e⁻, and deposit as 99.9% pure reddish-brown copper." },
    { title: "4. Formation of Precious Anode Mud / Sludge", desc: "Insoluble noble impurities (Gold Au, Silver Ag, Platinum Pt) settle directly beneath the eroding anode as valuable Anode Mud." }
  ],
  components: [
    { id: 'impure_anode', name: 'Thick Impure Copper Anode (+)', info: 'Gradually dissolves into solution as Cu → Cu²⁺ + 2e⁻.' },
    { id: 'pure_cathode', name: 'Thin Pure Copper Strip Cathode (-)', info: 'Grows thicker as pure Cu²⁺ ions discharge and plate onto its surface.' },
    { id: 'cuso4_bath', name: 'Acidified Copper Sulphate Electrolyte (CuSO₄ + dil. H₂SO₄)', info: 'Conducts Cu²⁺ ions from anode to cathode; acid prevents hydrolysis.' },
    { id: 'anode_mud', name: 'Anode Sludge / Mud (Au, Ag, Pt)', info: 'Insoluble noble metals falling below the anode; recovered as valuable by-products.' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.time;
    const cx = w * 0.5;
    const cy = h * 0.52;

    // Cyclic progress showing anode shrinking and cathode growing
    const cyc = state.playing ? ((t * 0.18) % 1) : (state.stepIndex / 3);
    const anodeW = 58 - cyc * 28;
    const cathodeW = 20 + cyc * 28;

    // Tank & Blue CuSO4 electrolyte
    ctx.fillStyle = 'rgba(2, 132, 199, 0.35)';
    ctx.fillRect(cx - 200, cy - 45, 400, 195);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3.5;
    ctx.strokeRect(cx - 200, cy - 65, 400, 215);

    // External DC circuit at top
    D.drawMetallicRect(ctx, cx - 50, cy - 140, 100, 32, 6, 'dark-carbon');
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 11.5px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('(+) DC  (-) ', cx, cy - 120);

    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx - 50, cy - 124);
    ctx.lineTo(cx - 115, cy - 124);
    ctx.lineTo(cx - 115, cy - 70);
    ctx.moveTo(cx + 50, cy - 124);
    ctx.lineTo(cx + 115, cy - 124);
    ctx.lineTo(cx + 115, cy - 70);
    ctx.stroke();

    // Left Thick Impure Copper Anode (+) shrinking
    D.drawMetallicRect(ctx, cx - 115 - anodeW / 2, cy - 70, anodeW, 165, 4, 'copper', state.selectedComponent === 'impure_anode');

    // Right Thin Pure Copper Cathode (-) growing
    D.drawMetallicRect(ctx, cx + 115 - cathodeW / 2, cy - 70, cathodeW, 165, 4, 'copper', state.selectedComponent === 'pure_cathode');

    // Cu2+ ions transferring from Left Anode (+) to Right Cathode (-)
    for (let i = 0; i < 9; i++) {
      const p = ((t * 0.4 + i / 9) % 1);
      const ix = (cx - 85) + p * 175;
      const iy = cy - 20 + (i % 3) * 38 + Math.sin(t * 4 + i) * 4;
      D.drawParticle(ctx, ix, iy, 13, '#0284c7', 'Cu²⁺', true);
    }

    // Anode mud (Au, Ag, Pt) settling beneath left Impure Anode
    for (let m = 0; m < 10; m++) {
      const mx = cx - 145 + m * 6.5;
      const my = cy + 138 - (m % 2) * 5;
      D.drawParticle(ctx, mx, my, 5.5, '#fde047', state.particleView ? 'Au/Ag' : '', true);
    }

    window.CurrentHitBoxes = [];
    const c1 = D.drawCallout(ctx, cx - 235, cy - 15, 'Impure Cu Anode (+): Erodes', cx - 115, cy - 15, state.selectedComponent === 'impure_anode');
    const c2 = D.drawCallout(ctx, cx + 235, cy - 15, 'Pure Cu Cathode (-): Thickens', cx + 115, cy - 15, state.selectedComponent === 'pure_cathode');
    const c3 = D.drawCallout(ctx, cx, cy + 115, 'Acidified CuSO₄ + dil. H₂SO₄ Electrolyte', cx, cy + 55, state.selectedComponent === 'cuso4_bath');
    const c4 = D.drawCallout(ctx, cx - 195, cy + 130, 'Anode Mud (Au, Ag, Pt)', cx - 115, cy + 138, state.selectedComponent === 'anode_mud');
    [c1, c2, c3, c4].forEach((c, idx) => {
      if (c) window.CurrentHitBoxes.push({ ...c, id: ['impure_anode', 'pure_cathode', 'cuso4_bath', 'anode_mud'][idx] });
    });

    D.restoreTransform(ctx);
  }
});
