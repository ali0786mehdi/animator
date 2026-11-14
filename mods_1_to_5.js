// MODULE 1: METALLURGY – COMPLETE EXTRACTION JOURNEY
window.registerModule('mod1', {
  id: 'mod1',
  number: '01',
  title: 'Introduction to Metallurgy',
  subtitle: 'Complete 8-Stage Industrial Extraction Journey from Earth’s Crust to Pure Metal',
  category: 'Foundations & Ore Preparation',
  equation: 'Ore (Earth’s Crust) → Crushed Ore → Concentrated Ore → Metallic Oxide → Crude Metal → Pure Metal (99.9%)',
  steps: [
    { title: "1. Earth's Crust", desc: "Naturally occurring metallic compounds (minerals) embedded within rocky strata beneath the Earth's surface." },
    { title: "2. Mining", desc: "Extraction of rocky ore deposits from open-cast or underground mines via drilling and excavation." },
    { title: "3. Crushing & Grinding", desc: "Pulverising massive mined boulders in jaw crushers and ball mills into fine powder to maximize surface area." },
    { title: "4. Concentration (Ore Dressing)", desc: "Removal of earthly impurities (gangue/matrix) via gravity, magnetic separation, or froth flotation." },
    { title: "5. Conversion into Oxide", desc: "Thermal treatment via Roasting (with excess O₂ for sulphides) or Calcination (limited O₂ for carbonates) to obtain metal oxide." },
    { title: "6. Reduction of Oxide", desc: "Chemical reduction (using C, CO, H₂) or electrolytic reduction to convert the metallic oxide into free crude metal." },
    { title: "7. Refining (Purification)", desc: "Electrolytic refining or distillation removes residual impurities to yield 99.9% pure metal at the cathode." },
    { title: "8. Pure Metal Ingots", desc: "High-purity finished metallic ingots ready for industrial engineering and alloy synthesis." }
  ],
  components: [
    { id: 'crust', name: "Earth's Crust Deposit", info: "Source of minerals containing metal compounds mixed with silica and earthy matrix." },
    { id: 'mine', name: "Mining Shaft & Excavator", info: "Brings raw mineral-bearing rocks to the surface processing plant." },
    { id: 'crusher', name: "Pulveriser Unit", info: "Breaks boulders into fine uniform powder." },
    { id: 'concentrator', name: "Dressing / Concentrator", info: "Increases percentage of metal compound by rejecting gangue." },
    { id: 'kiln', name: "Roasting / Calcination Furnace", info: "Converts concentrated sulphide or carbonate ore into porous metallic oxide." },
    { id: 'smelter', name: "Reduction Blast / Electrolytic Unit", info: "Removes oxygen from metal oxide to liberate molten metal." },
    { id: 'refiner', name: "Electrorefining Tank", info: "Purifies crude metal to >99.9% purity." },
    { id: 'ingot', name: "Pure Metal Ingot Stack", info: "Final lustre-rich refined metal product." }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const activeIdx = state.stepIndex;
    const t = state.time;

    // Draw 3D-isometric pipeline stations in a 2-row serpentine layout
    const stations = [
      { id: 'crust', x: w * 0.14, y: h * 0.30, label: "1. Earth's Crust", color: '#854d0e', sub: 'Raw Mineral Vein' },
      { id: 'mine', x: w * 0.38, y: h * 0.30, label: "2. Mining", color: '#ca8a04', sub: 'Ore Excavation' },
      { id: 'crusher', x: w * 0.62, y: h * 0.30, label: "3. Crushing", color: '#64748b', sub: 'Pulverisation' },
      { id: 'concentrator', x: w * 0.86, y: h * 0.30, label: "4. Concentration", color: '#0284c7', sub: 'Gangue Removal' },
      { id: 'kiln', x: w * 0.86, y: h * 0.70, label: "5. Oxide Conversion", color: '#ea580c', sub: 'Roasting/Calcination' },
      { id: 'smelter', x: w * 0.62, y: h * 0.70, label: "6. Reduction", color: '#dc2626', sub: 'Oxide → Crude Metal' },
      { id: 'refiner', x: w * 0.38, y: h * 0.70, label: "7. Refining", color: '#2563eb', sub: 'Electro-Purification' },
      { id: 'ingot', x: w * 0.14, y: h * 0.70, label: "8. Pure Metal", color: '#10b981', sub: '99.9% Pure Ingot' }
    ];

    // Draw connecting conveyors & animated material packets
    for (let i = 0; i < stations.length - 1; i++) {
      const s1 = stations[i];
      const s2 = stations[i + 1];
      const isReached = i < activeIdx;
      const isCurrent = i === activeIdx;

      ctx.strokeStyle = isReached ? '#38bdf8' : 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(s1.x, s1.y);
      ctx.lineTo(s2.x, s2.y);
      ctx.stroke();

      // Animated material flow along conveyor
      for (let p = 0; p < 4; p++) {
        const frac = ((t * 0.45 + p * 0.25) % 1);
        const px = s1.x + (s2.x - s1.x) * frac;
        const py = s1.y + (s2.y - s1.y) * frac;
        const pColor = i < 3 ? '#a16207' : (i < 5 ? '#f97316' : '#38bdf8');
        D.drawParticle(ctx, px, py, isCurrent || isReached ? 6 : 4, pColor, '', isCurrent);
      }
    }

    // Render each 3D-styled industrial station node
    window.CurrentHitBoxes = [];
    stations.forEach((st, idx) => {
      const isActive = idx === activeIdx;
      const isSelected = state.selectedComponent === st.id;
      const bw = 148;
      const bh = 96;
      const bx = st.x - bw / 2;
      const by = st.y - bh / 2;

      // 3D Shadow pedestal
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath();
      ctx.roundRect(bx + 6, by + 8, bw, bh, 12);
      ctx.fill();

      // Station box
      const grad = ctx.createLinearGradient(bx, by, bx, by + bh);
      grad.addColorStop(0, isActive ? '#1e3a8a' : '#111c38');
      grad.addColorStop(1, isActive ? '#0f172a' : '#090f21');
      ctx.fillStyle = grad;
      ctx.strokeStyle = isActive || isSelected ? '#fde047' : (idx <= activeIdx ? '#38bdf8' : 'rgba(148,163,184,0.3)');
      ctx.lineWidth = isActive || isSelected ? 3 : 1.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 12);
      ctx.fill();
      ctx.stroke();

      // Custom animated mini-equipment inside station
      const cx = st.x;
      const cy = st.y - 6;
      if (idx === 0) {
        // Crust strata + glowing mineral veins
        ctx.fillStyle = '#713f12';
        ctx.beginPath();
        ctx.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx.fill();
        D.drawParticle(ctx, cx - 7, cy - 4, 5, '#38bdf8', '', true);
        D.drawParticle(ctx, cx + 8, cy + 5, 6, '#fbbf24', '', true);
      } else if (idx === 1) {
        // Mining pick/drill oscillation
        const osc = Math.sin(t * 6) * 5;
        D.drawMetallicRect(ctx, cx - 22 + osc, cy - 12, 44, 24, 4, 'copper', isActive);
      } else if (idx === 2) {
        // Rotating crusher rollers
        const squeeze = Math.sin(t * 7) * 3;
        D.drawParticle(ctx, cx - 14 + squeeze, cy, 12, '#64748b', '⚙');
        D.drawParticle(ctx, cx + 14 - squeeze, cy, 12, '#64748b', '⚙');
      } else if (idx === 3) {
        // Water & ore separator
        ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.fillRect(cx - 24, cy - 14, 48, 28);
        D.drawParticle(ctx, cx - 8, cy + 6, 6, '#f59e0b', '');
        D.drawParticle(ctx, cx + 10, cy - 6, 4, '#94a3b8', '');
      } else if (idx === 4) {
        // Furnace with flames
        D.drawMetallicRect(ctx, cx - 24, cy - 16, 48, 32, 4, 'furnace');
        D.drawFlame(ctx, cx - 18, cy + 14, 36, 22, t);
      } else if (idx === 5) {
        // Reduction chamber with CO/C removing O
        D.drawParticle(ctx, cx - 12, cy, 9, '#ef4444', 'MO');
        D.drawArrow(ctx, cx - 2, cy, cx + 10, cy, '#fde047', 2);
        D.drawParticle(ctx, cx + 18, cy, 9, '#e2e8f0', 'M');
      } else if (idx === 6) {
        // Electrorefining cell
        ctx.strokeStyle = '#38bdf8';
        ctx.strokeRect(cx - 20, cy - 14, 40, 28);
        ctx.fillStyle = '#b45309';
        ctx.fillRect(cx - 12, cy - 10, 6, 20);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(cx + 6, cy - 10, 6, 20);
      } else if (idx === 7) {
        // Gleaming pure metal ingots
        D.drawMetallicRect(ctx, cx - 22, cy - 6, 44, 16, 3, 'aluminium', true);
        D.drawMetallicRect(ctx, cx - 14, cy - 18, 28, 12, 3, 'aluminium', true);
      }

      // Station Title & Subtitle
      ctx.fillStyle = isActive ? '#fde047' : '#f8fafc';
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(st.label, st.x, by + bh - 16);

      if (state.showLabels) {
        ctx.fillStyle = '#94a3b8';
        ctx.font = '10.5px Inter, sans-serif';
        ctx.fillText(st.sub, st.x, by - 10);
      }

      // Particle view overlay: show chemical formula state at each stage
      if (state.particleView) {
        const pFormula = ['Mineral+SiO₂', 'Raw Ore Rock', 'Fine Ore Dust', 'Concentrated Ore', 'Metal Oxide (MO)', 'Crude Metal (M)', 'Mⁿ⁺ → Pure M', '99.9% Pure M'][idx];
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.fillRect(bx + 8, by + 6, bw - 16, 20);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 10.5px JetBrains Mono, monospace';
        ctx.fillText(pFormula, st.x, by + 16);
      }

      window.CurrentHitBoxes.push({
        x: bx, y: by, w: bw, h: bh,
        id: st.id,
        stepIdx: idx
      });
    });

    D.restoreTransform(ctx);
  }
});

// MODULE 2: MINERALS, ORES AND GANGUE
window.registerModule('mod2', {
  id: 'mod2',
  number: '02',
  title: 'Minerals, Ores and Gangue',
  subtitle: 'Comparative Microstructure, Economic Viability & Gangue Separation',
  category: 'Foundations & Ore Preparation',
  equation: 'Mined Ore Rock = Metallic Compound (Useful Ore Mineral) + Earthy Impurities (Gangue / Matrix, e.g., SiO₂)',
  steps: [
    { title: "1. Raw Crustal Rock Deposit", desc: "Inspect a natural rock specimen containing scattered mineral deposits, concentrated ore veins, and earthly gangue." },
    { title: "2. Mineral vs. Ore Comparison", desc: "All ores are minerals, but not all minerals are ores. Ores contain a high, profitably extractable percentage of metal." },
    { title: "3. Identifying Earthy Gangue (Matrix)", desc: "Highlight unwanted rocky impurities (sand, silica SiO₂, clay, limestone) intimately associated with the ore." },
    { title: "4. Physical Separation of Useful Ore", desc: "Watch high-grade ore particles separate from light gangue matrix for downstream metallurgical extraction." }
  ],
  customControls: [
    { type: 'toggleGroup', label: 'Comparison Mode', key: 'customOption', options: [
      { value: 'default', label: 'All Components' },
      { value: 'mineral', label: 'Mineral Only' },
      { value: 'ore', label: 'Ore Only (Profitable)' },
      { value: 'gangue', label: 'Gangue / Matrix Only' }
    ]}
  ],
  components: [
    { id: 'ore_vein', name: 'Rich Ore Particles (e.g., Bauxite Al₂O₃·2H₂O / Haematite Fe₂O₃)', info: 'Minerals from which metal can be extracted profitably and conveniently (High Metal %).' },
    { id: 'low_mineral', name: 'Low-Grade Mineral (e.g., China Clay Al₂O₃·2SiO₂·2H₂O)', info: 'Naturally occurring metallic compound in Earth’s crust, but extraction is uneconomical.' },
    { id: 'gangue_part', name: 'Gangue / Matrix (Silica SiO₂, Mud, Feldspar)', info: 'Unwanted earthy, rocky, or sandy impurities associated with the ore that must be removed.' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.time;
    const mode = state.customOption || 'default';
    const isSeparating = state.stepIndex === 3;
    const sepFactor = isSeparating ? (0.5 + 0.5 * Math.sin(t * 2)) : 0;

    const cx = w * 0.5;
    const cy = h * 0.48;

    // Draw main host rock polygon when not fully separated
    if (!isSeparating) {
      ctx.save();
      ctx.fillStyle = state.crossSectionView ? '#1e293b' : '#334155';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      const R = 155;
      for (let a = 0; a < 12; a++) {
        const ang = (a / 12) * Math.PI * 2;
        const rad = R + (a % 2 === 0 ? 14 : -10);
        const rx = cx + Math.cos(ang) * rad;
        const ry = cy + Math.sin(ang) * rad * 0.78;
        if (a === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else {
      // Two collection trays in step 4
      D.drawMetallicRect(ctx, cx - 260, cy + 75, 190, 55, 8, 'copper', true);
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 13px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('CONCENTRATED ORE BIN', cx - 165, cy + 110);

      D.drawMetallicRect(ctx, cx + 70, cy + 75, 190, 55, 8, 'steel', false);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('REJECTED GANGUE (MATRIX)', cx + 165, cy + 110);
    }

    // Generate deterministic particles inside the rock
    for (let i = 0; i < 42; i++) {
      const type = i % 3 === 0 ? 'ore' : (i % 3 === 1 ? 'gangue' : 'mineral');
      if (mode !== 'default' && mode !== type) continue;

      const angle = i * 1.7 + 0.3;
      const dist = 22 + (i * 2.8);
      let px = cx + Math.cos(angle) * dist * 1.1;
      let py = cy + Math.sin(angle) * dist * 0.72;

      if (isSeparating) {
        if (type === 'ore' || type === 'mineral') {
          px = px * (1 - sepFactor) + (cx - 165 + Math.cos(i) * 55) * sepFactor;
          py = py * (1 - sepFactor) + (cy + 40 + (i % 4) * 8) * sepFactor;
        } else {
          px = px * (1 - sepFactor) + (cx + 165 + Math.cos(i) * 55) * sepFactor;
          py = py * (1 - sepFactor) + (cy + 40 + (i % 4) * 8) * sepFactor;
        }
      }

      let col = '#f59e0b';
      let lbl = state.particleView ? 'Fe₂O₃' : '';
      let r = 13;
      if (type === 'gangue') {
        col = '#64748b';
        lbl = state.particleView ? 'SiO₂' : '';
        r = 10;
      } else if (type === 'mineral') {
        col = '#38bdf8';
        lbl = state.particleView ? 'Clay' : '';
        r = 11;
      }

      D.drawParticle(ctx, px, py, r, col, lbl, type === 'ore');
    }

    // Comparative table overlay at top-left and top-right
    window.CurrentHitBoxes = [];
    const b1 = D.drawCallout(ctx, cx - 220, cy - 125, 'Rich Ore Vein (High Metal %, Profitable)', cx - 45, cy - 25, state.selectedComponent === 'ore_vein');
    const b2 = D.drawCallout(ctx, cx + 210, cy - 125, 'Low-Grade Mineral (Uneconomical)', cx + 35, cy - 35, state.selectedComponent === 'low_mineral');
    const b3 = D.drawCallout(ctx, cx, cy - 165, 'Gangue / Matrix (SiO₂ Earthy Impurity)', cx + 10, cy + 20, state.selectedComponent === 'gangue_part');
    if (b1) window.CurrentHitBoxes.push({ ...b1, id: 'ore_vein' });
    if (b2) window.CurrentHitBoxes.push({ ...b2, id: 'low_mineral' });
    if (b3) window.CurrentHitBoxes.push({ ...b3, id: 'gangue_part' });

    D.restoreTransform(ctx);
  }
});

// MODULE 3: PULVERISATION
window.registerModule('mod3', {
  id: 'mod3',
  number: '03',
  title: 'Pulverisation',
  subtitle: 'Industrial Jaw Crusher, Ball Mill Grinding & Surface Area Amplification',
  category: 'Foundations & Ore Preparation',
  equation: 'Big Ore Boulders (Low Surface Area) ──[Jaw Crusher + Stamp/Ball Mill]──► Fine Powdered Ore (High Surface Area)',
  steps: [
    { title: "1. Feeding Large Ore Boulders", desc: "Massive mined rocks are fed into the heavy-duty steel hopper of a primary jaw crusher." },
    { title: "2. Primary Jaw Crushing", desc: "Reciprocating manganese-steel jaws compress and fracture big rocks into smaller pebbles." },
    { title: "3. Fine Grinding in Ball Mill", desc: "Rotating pulveriser drum with steel balls grinds the pebbles into fine uniform powder." },
    { title: "4. Before & After Surface Area Comparison", desc: "Compare initial boulder vs. pulverised powder: identical mass now exposes 100x greater reactive surface area." }
  ],
  customControls: [
    { type: 'toggleGroup', label: 'View Mode', key: 'customOption', options: [
      { value: 'default', label: 'Industrial Crusher & Mill' },
      { value: 'compare', label: 'Before vs. After Comparison' }
    ]}
  ],
  components: [
    { id: 'hopper', name: 'Feed Hopper (Big Ore Rocks)', info: 'Guides mined ore boulders into the crushing chamber.' },
    { id: 'jaws', name: 'Reciprocating Steel Jaws', info: 'Applies high compressive force to fracture large ore lumps.' },
    { id: 'grinder', name: 'Rotating Grinding Rollers / Ball Mill', info: 'Pulverises crushed stones into fine powder for chemical reactivity.' },
    { id: 'powder_tray', name: 'Pulverised Ore Collector', info: 'Collects fine ore dust with vastly increased exposed surface area.' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.time;
    const cx = w * 0.5;
    const cy = h * 0.5;

    if (state.customOption === 'compare' || state.stepIndex === 3) {
      // Side-by-side Before and After comparison
      D.drawMetallicRect(ctx, cx - 310, cy - 130, 270, 260, 12, 'dark-carbon', false);
      D.drawMetallicRect(ctx, cx + 40, cy - 130, 270, 260, 12, 'dark-carbon', true);

      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 15px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BEFORE PULVERISATION', cx - 175, cy - 95);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('AFTER PULVERISATION', cx + 175, cy - 95);

      // Single giant boulder on left
      D.drawParticle(ctx, cx - 175, cy - 10, 58, '#b45309', 'Big Lump', false);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '12.5px JetBrains Mono, monospace';
      ctx.fillText('Particle Size: ~120 mm', cx - 175, cy + 75);
      ctx.fillText('Specific Surface Area: 1x (Low)', cx - 175, cy + 98);

      // Cloud of fine reactive particles on right
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 7; c++) {
          const jx = cx + 85 + c * 30 + Math.sin(t * 4 + r + c) * 2;
          const jy = cy - 55 + r * 24 + Math.cos(t * 4 + r) * 2;
          D.drawParticle(ctx, jx, jy, 6, '#f59e0b', '', true);
        }
      }
      ctx.fillStyle = '#fde047';
      ctx.fillText('Particle Size: < 0.1 mm (Powder)', cx + 175, cy + 75);
      ctx.fillText('Exposed Surface Area: ~120x (High)', cx + 175, cy + 98);
      D.restoreTransform(ctx);
      return;
    }

    // Industrial Crusher + Roller Mill Machine
    const jawSwing = Math.sin(t * 8) * 10;

    // Left fixed jaw & Right swinging jaw
    D.drawMetallicRect(ctx, cx - 110, cy - 150, 28, 120, 4, 'steel', state.selectedComponent === 'jaws');
    ctx.save();
    ctx.translate(cx + 82 - jawSwing, cy - 150);
    ctx.rotate(0.18);
    D.drawMetallicRect(ctx, 0, 0, 28, 125, 4, 'copper', state.selectedComponent === 'jaws');
    ctx.restore();

    // Secondary Grinding Rollers below jaws
    const rY = cy + 25;
    D.drawParticle(ctx, cx - 42, rY, 32, '#475569', '⟳', state.selectedComponent === 'grinder');
    D.drawParticle(ctx, cx + 42, rY, 32, '#475569', '⟲', state.selectedComponent === 'grinder');

    // Bottom collection bin
    D.drawMetallicRect(ctx, cx - 130, cy + 95, 260, 55, 8, 'dark-carbon', state.selectedComponent === 'powder_tray');

    // Animate rocks falling, getting crushed into smaller stones, then fine powder
    for (let i = 0; i < 18; i++) {
      const prog = ((t * 0.35 + i / 18) % 1);
      const py = (cy - 190) + prog * 310;
      let radius = 22;
      let spread = 18;
      if (prog > 0.32 && prog <= 0.65) {
        radius = 11;
        spread = 30;
      } else if (prog > 0.65) {
        radius = 4.5;
        spread = 85;
      }
      const px = cx + Math.sin(i * 3.1 + t * 2) * spread;
      D.drawParticle(ctx, px, py, radius, prog > 0.65 ? '#fbbf24' : '#b45309', state.particleView && prog > 0.65 ? 'Ore' : '', prog > 0.65);
    }

    // Accumulated fine powder mound in tray
    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.moveTo(cx - 110, cy + 142);
    ctx.quadraticCurveTo(cx, cy + 92, cx + 110, cy + 142);
    ctx.closePath();
    ctx.fill();

    window.CurrentHitBoxes = [];
    const c1 = D.drawCallout(ctx, cx - 230, cy - 150, '1. Feed Hopper (Big Ore Lumps)', cx - 40, cy - 165, state.selectedComponent === 'hopper');
    const c2 = D.drawCallout(ctx, cx + 235, cy - 95, '2. Reciprocating Jaw Crusher', cx + 70, cy - 95, state.selectedComponent === 'jaws');
    const c3 = D.drawCallout(ctx, cx - 230, cy + 25, '3. Fine Grinding Rollers', cx - 65, cy + 25, state.selectedComponent === 'grinder');
    const c4 = D.drawCallout(ctx, cx + 235, cy + 120, '4. Pulverised Powder (High Surface Area)', cx + 90, cy + 125, state.selectedComponent === 'powder_tray');
    [c1, c2, c3, c4].forEach((c, idx) => {
      if (c) window.CurrentHitBoxes.push({ ...c, id: ['hopper', 'jaws', 'grinder', 'powder_tray'][idx] });
    });

    D.restoreTransform(ctx);
  }
});

// MODULE 4: HYDRAULIC WASHING (GRAVITY SEPARATION / LEVIGATION)
window.registerModule('mod4', {
  id: 'mod4',
  number: '04',
  title: 'Hydraulic Washing',
  subtitle: 'Gravity Separation / Wilfley Table based on Specific Gravity Difference',
  category: 'Concentration of Ores',
  equation: 'Powdered Oxide Ore (High Density: Fe₂O₃, SnO₂) + Gangue (Low Density) ──[Upward Water Stream]──► Heavy Ore Settles',
  steps: [
    { title: "1. Feeding Powdered Oxide Ore", desc: "Pulverised oxide ore (Haematite Fe₂O₃ or Tinstone SnO₂) mixed with lighter sandy gangue enters the inclined grooved table." },
    { title: "2. High-Velocity Water Jet Injection", desc: "A controlled stream of water flows across the sloping riffled bed (adjust water flow velocity using the slider)." },
    { title: "3. Dense Ore Settling in Riffles", desc: "Heavy metallic ore particles have high specific gravity and settle neatly behind the transverse wooden riffles/grooves." },
    { title: "4. Washing Away Lighter Gangue", desc: "Lighter earthy gangue particles are swept over the riffles by the water stream into the tailings discharge." }
  ],
  customControls: [
    { type: 'slider', label: 'Water Stream Velocity', key: 'waterFlow', min: 0.2, max: 2.0, step: 0.1 }
  ],
  components: [
    { id: 'ore_chute', name: 'Powdered Ore Feed Hopper', info: 'Introduces crushed Haematite (Fe₂O₃) or Tinstone (SnO₂) + silica gangue.' },
    { id: 'water_jet', name: 'Pressurised Water Inlet Pipe', info: 'Supplies steady hydraulic stream to suspend lighter gangue particles.' },
    { id: 'riffles', name: 'Sloping Table with Riffles (Grooves)', info: 'Traps high-density ore particles at the bottom while allowing water to pass over.' },
    { id: 'gangue_out', name: 'Gangue / Tailings Overflow Tank', info: 'Collects lighter earthly matrix washed away by water.' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.time * (state.waterFlow || 1.0);
    const cx = w * 0.5;
    const cy = h * 0.5;

    // Inclined Wilfley / Hydraulic washing table with riffles
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.fillStyle = state.crossSectionView ? 'rgba(15, 23, 42, 0.85)' : '#1e293b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 250, cy - 75);
    ctx.lineTo(cx + 180, cy + 55);
    ctx.lineTo(cx + 180, cy + 95);
    ctx.lineTo(cx - 250, cy - 35);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Draw 5 riffle grooves along the slope
    for (let r = 0; r < 5; r++) {
      const rx = (cx - 180) + r * 72;
      const ry = (cy - 54) + r * 22;
      D.drawMetallicRect(ctx, rx, ry - 20, 12, 24, 2, 'copper', state.selectedComponent === 'riffles');
      // Settled heavy ore particles trapped behind each riffle
      for (let k = 0; k < 4; k++) {
        D.drawParticle(ctx, rx - 10 - k * 9, ry - 6, 5.5, '#ef4444', state.particleView ? 'Fe' : '', true);
      }
    }

    // Water stream wave layer
    ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.beginPath();
    ctx.moveTo(cx - 250, cy - 95);
    ctx.lineTo(cx + 210, cy + 35);
    ctx.lineTo(cx + 180, cy + 55);
    ctx.lineTo(cx - 250, cy - 75);
    ctx.closePath();
    ctx.fill();

    // Animated particles: Heavy ore sinking vs Light gangue washing into right tank
    for (let i = 0; i < 26; i++) {
      const isHeavy = i % 2 === 0;
      const p = ((t * 0.4 + i / 26) % 1);
      if (isHeavy) {
        // Settles early into riffles
        const stopP = Math.min(p, 0.2 + (i % 5) * 0.14);
        const px = (cx - 220) + stopP * 380;
        const py = (cy - 90) + stopP * 125 + Math.min(1, p * 3) * 18;
        D.drawParticle(ctx, px, py, 6, '#dc2626', '', true);
      } else {
        // Washed all the way into the right gangue collector
        const px = (cx - 230) + p * 450;
        const py = (cy - 95) + p * 145 + Math.sin(t * 6 + i) * 4;
        D.drawParticle(ctx, px, py, 4.5, '#94a3b8', state.particleView ? 'SiO₂' : '', false);
      }
    }

    // Right gangue discharge tank
    D.drawMetallicRect(ctx, cx + 185, cy + 50, 115, 95, 6, 'steel', state.selectedComponent === 'gangue_out');
    ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.fillRect(cx + 190, cy + 75, 105, 65);

    window.CurrentHitBoxes = [];
    const c1 = D.drawCallout(ctx, cx - 180, cy - 150, 'Powdered Ore Feed (Fe₂O₃ + Gangue)', cx - 200, cy - 95, state.selectedComponent === 'ore_chute');
    const c2 = D.drawCallout(ctx, cx - 280, cy - 30, `Hydraulic Water Jet (${(state.waterFlow || 1).toFixed(1)}x)`, cx - 245, cy - 75, state.selectedComponent === 'water_jet');
    const c3 = D.drawCallout(ctx, cx - 20, cy + 95, 'Heavy Ore Settles in Riffles (High Density)', cx - 36, cy - 12, state.selectedComponent === 'riffles');
    const c4 = D.drawCallout(ctx, cx + 240, cy - 10, 'Lighter Gangue Washed Away', cx + 235, cy + 55, state.selectedComponent === 'gangue_out');
    [c1, c2, c3, c4].forEach((c, idx) => {
      if (c) window.CurrentHitBoxes.push({ ...c, id: ['ore_chute', 'water_jet', 'riffles', 'gangue_out'][idx] });
    });

    D.restoreTransform(ctx);
  }
});

// MODULE 5: MAGNETIC SEPARATION
window.registerModule('mod5', {
  id: 'mod5',
  number: '05',
  title: 'Magnetic Separation',
  subtitle: 'Electromagnetic Drum Roller Separating Magnetic vs. Non-Magnetic Components',
  category: 'Concentration of Ores',
  equation: 'Crushed Ore (Fe₃O₄ / FeWO₄ + Non-Magnetic SnO₂ / SiO₂) ──[Magnetic Roller]──► Two Distinct Heaps',
  steps: [
    { title: "1. Feeding Pulverised Ore onto Moving Belt", desc: "Finely ground ore (e.g., Tinstone SnO₂ containing magnetic Wolframite FeWO₄, or Magnetite Fe₃O₄) travels along a leather conveyor belt." },
    { title: "2. Passing Over Rotating Magnetic Drum", desc: "The right driving roller is magnetized; field lines attract ferromagnetic particles tightly against the belt surface." },
    { title: "3. Centrifugal Throw of Non-Magnetic Particles", desc: "Non-magnetic particles are unaffected by the magnetic field and fly outward due to inertia into the outer collector bin." },
    { title: "4. Detachment of Magnetic Particles", desc: "Magnetic particles cling to the belt around the drum until they leave the magnetic zone and drop into the inner magnetic bin." }
  ],
  customControls: [
    { type: 'toggle', label: 'Conveyor Belt Running', key: 'conveyorOn' },
    { type: 'toggle', label: 'Electromagnetic Drum ON', key: 'magnetOn' },
    { type: 'toggle', label: 'Isolate Magnetic Field Lines', key: 'showMagField' }
  ],
  components: [
    { id: 'belt', name: 'Moving Leather/Rubber Conveyor Belt', info: 'Carries pulverised mixture horizontally toward the magnetic roller.' },
    { id: 'mag_drum', name: 'Rotating Electromagnetic Roller', info: 'Generates strong magnetic flux that holds magnetic particles until belt leaves the drum.' },
    { id: 'mag_heap', name: 'Inner Heap: Magnetic Fraction (Fe₃O₄ / FeWO₄)', info: 'Falls closer to the roller once out of the magnetic field range.' },
    { id: 'nonmag_heap', name: 'Outer Heap: Non-Magnetic Fraction (SnO₂ / SiO₂)', info: 'Thrown further away from the roller due to centrifugal inertia.' }
  ],
  render(ctx, w, h, state) {
    const D = window.LabDraw;
    D.clear(ctx, w, h);
    D.applyTransform(ctx, w, h, state.zoom);

    const t = state.conveyorOn ? state.time : 0;
    const cx = w * 0.46;
    const cy = h * 0.42;

    const leftX = cx - 180;
    const rightX = cx + 90;
    const r = 42;

    // Isolate Magnetic Field visual rings around right roller
    if (state.showMagField && state.magnetOn) {
      for (let m = 1; m <= 3; m++) {
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.45 - m * 0.1})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(rightX, cy, r + m * 22 + Math.sin(state.time * 4) * 3, -Math.PI * 0.65, Math.PI * 0.85);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    // Conveyor belt loop
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(leftX, cy, r, Math.PI * 0.5, Math.PI * 1.5);
    ctx.arc(rightX, cy, r, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.closePath();
    ctx.stroke();

    // Left idle roller & Right Magnetic Roller
    D.drawParticle(ctx, leftX, cy, r - 4, '#475569', 'Idle');
    D.drawParticle(ctx, rightX, cy, r - 4, state.magnetOn ? '#dc2626' : '#64748b', state.magnetOn ? 'N / S' : 'OFF', state.magnetOn);

    // Collection bins below
    D.drawMetallicRect(ctx, rightX - 95, cy + 125, 115, 55, 6, 'copper', state.selectedComponent === 'mag_heap');
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 11.5px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MAGNETIC HEAP', rightX - 37, cy + 160);

    D.drawMetallicRect(ctx, rightX + 55, cy + 125, 125, 55, 6, 'steel', state.selectedComponent === 'nonmag_heap');
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('NON-MAGNETIC HEAP', rightX + 117, cy + 160);

    // Animate particles moving along belt and separating at right roller
    for (let i = 0; i < 28; i++) {
      const isMag = i % 2 === 0;
      const p = ((t * 0.38 + i / 28) % 1);
      let px, py;

      if (p < 0.55) {
        // Travelling along top belt
        const f = p / 0.55;
        px = leftX + f * (rightX - leftX);
        py = cy - r - 6;
      } else {
        const f = (p - 0.55) / 0.45;
        if (isMag && state.magnetOn) {
          // Clings around drum underneath then drops inward (leftward)
          if (f < 0.55) {
            const ang = -Math.PI / 2 + (f / 0.55) * (Math.PI * 1.15);
            px = rightX + Math.cos(ang) * (r + 5);
            py = cy + Math.sin(ang) * (r + 5);
          } else {
            const df = (f - 0.55) / 0.45;
            px = rightX - 20 - df * 25;
            py = cy + r + df * 90;
          }
        } else {
          // Thrown outward (parabolic trajectory to right non-magnetic bin)
          px = rightX + f * 125;
          py = (cy - r) + f * f * 175;
        }
      }

      D.drawParticle(
        ctx, px, py,
        isMag ? 6 : 5,
        isMag ? '#38bdf8' : '#a855f7',
        state.particleView ? (isMag ? 'Fe₃O₄' : 'SiO₂') : '',
        isMag && state.magnetOn
      );
    }

    window.CurrentHitBoxes = [];
    const c1 = D.drawCallout(ctx, cx - 40, cy - 105, 'Conveyor Belt (Crushed Ore + Gangue)', cx - 40, cy - r - 6, state.selectedComponent === 'belt');
    const c2 = D.drawCallout(ctx, rightX + 145, cy - 55, 'Rotating Electromagnetic Drum', rightX + 32, cy - 15, state.selectedComponent === 'mag_drum');
    const c3 = D.drawCallout(ctx, rightX - 140, cy + 95, 'Magnetic Ore (Fe₃O₄ / Wolframite)', rightX - 37, cy + 125, state.selectedComponent === 'mag_heap');
    const c4 = D.drawCallout(ctx, rightX + 165, cy + 90, 'Non-Magnetic (Cassiterite / Gangue)', rightX + 115, cy + 125, state.selectedComponent === 'nonmag_heap');
    [c1, c2, c3, c4].forEach((c, idx) => {
      if (c) window.CurrentHitBoxes.push({ ...c, id: ['belt', 'mag_drum', 'mag_heap', 'nonmag_heap'][idx] });
    });

    D.restoreTransform(ctx);
  }
});
