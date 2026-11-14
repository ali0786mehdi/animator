// Core Engine & State Management for METALLURGY - INTERACTIVE SCIENCE LAB
window.LabState = {
  currentModuleId: null,
  playing: true,
  speed: 1.0,
  stepIndex: 0,
  maxSteps: 1,
  zoom: 1.0,
  showLabels: true,
  particleView: false,
  crossSectionView: true,
  teacherMode: false,
  selectedComponent: null,
  customOption: 'default',
  subMode: 'normal', // used in Module 9 (A/B/C), Module 12 (stages), Module 13 (normal/ion/electrode), Module 15 (alloys)
  ionFilter: 'all',  // used in Module 13 (all, Al3+, O2-, e-, O2, CO2)
  waterFlow: 1.0,    // used in Module 4
  conveyorOn: true,  // used in Module 5
  magnetOn: true,    // used in Module 5
  showMagField: true,// used in Module 5
  reactantIso: 'all',// used in Module 7 & 8
  time: 0,
  stepProgress: 0
};

window.ModulesRegistry = {};

window.registerModule = function(id, config) {
  window.ModulesRegistry[id] = config;
};

// Shared 2D Canvas Drawing Utilities for Scientific Equipment, Particles, Flames, Bubbles & Labels
window.LabDraw = {
  clear(ctx, w, h) {
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 40, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
    grad.addColorStop(0, '#132347');
    grad.addColorStop(0.65, '#081024');
    grad.addColorStop(1, '#040814');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle scientific grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.05)';
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < w; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  },

  applyTransform(ctx, w, h, zoom) {
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-w / 2, -h / 2);
  },

  restoreTransform(ctx) {
    ctx.restore();
  },

  drawMetallicRect(ctx, x, y, w, h, radius = 6, tone = 'steel', highlight = false) {
    const grad = ctx.createLinearGradient(x, y, x + w, y + h);
    if (tone === 'copper') {
      grad.addColorStop(0, '#b45309');
      grad.addColorStop(0.5, '#f59e0b');
      grad.addColorStop(1, '#78350f');
    } else if (tone === 'aluminium') {
      grad.addColorStop(0, '#94a3b8');
      grad.addColorStop(0.5, '#f1f5f9');
      grad.addColorStop(1, '#64748b');
    } else if (tone === 'dark-carbon') {
      grad.addColorStop(0, '#1e293b');
      grad.addColorStop(0.5, '#334155');
      grad.addColorStop(1, '#0f172a');
    } else if (tone === 'furnace') {
      grad.addColorStop(0, '#451a03');
      grad.addColorStop(0.5, '#7c2d12');
      grad.addColorStop(1, '#270e02');
    } else {
      grad.addColorStop(0, '#334155');
      grad.addColorStop(0.5, '#64748b');
      grad.addColorStop(1, '#1e293b');
    }
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fill();
    ctx.lineWidth = highlight ? 3 : 1.5;
    ctx.strokeStyle = highlight ? '#fde047' : 'rgba(226, 232, 240, 0.35)';
    ctx.stroke();
  },

  drawParticle(ctx, x, y, r, color, label = '', glow = false) {
    ctx.save();
    if (glow) {
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
    }
    const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.35, color);
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (label) {
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${Math.max(9, Math.floor(r * 0.85))}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x, y);
    }
  },

  drawFlame(ctx, x, y, w, h, time) {
    for (let i = 0; i < 7; i++) {
      const fx = x + (i + 0.5) * (w / 7);
      const wave = Math.sin(time * 8 + i * 1.4) * 6;
      const fh = h * (0.75 + 0.25 * Math.sin(time * 10 + i * 2));
      const grad = ctx.createLinearGradient(fx, y, fx, y - fh);
      grad.addColorStop(0, 'rgba(239, 68, 68, 0.9)');
      grad.addColorStop(0.5, 'rgba(245, 158, 11, 0.85)');
      grad.addColorStop(1, 'rgba(254, 240, 138, 0.0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(fx - w / 10, y);
      ctx.quadraticCurveTo(fx + wave, y - fh * 0.6, fx, y - fh);
      ctx.quadraticCurveTo(fx - wave, y - fh * 0.6, fx + w / 10, y);
      ctx.closePath();
      ctx.fill();
    }
  },

  drawArrow(ctx, x1, y1, x2, y2, color = '#38bdf8', width = 2.5, dashed = false) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    if (dashed) ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const headLen = 9;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  },

  drawCallout(ctx, x, y, text, targetX, targetY, isSelected = false) {
    if (!window.LabState.showLabels) return null;
    ctx.save();
    // Leader line
    if (targetX !== undefined && targetY !== undefined) {
      ctx.strokeStyle = isSelected ? '#fde047' : 'rgba(56, 189, 248, 0.65)';
      ctx.lineWidth = isSelected ? 2.2 : 1.3;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(targetX, targetY);
      ctx.stroke();

      ctx.fillStyle = isSelected ? '#fde047' : '#38bdf8';
      ctx.beginPath();
      ctx.arc(targetX, targetY, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.font = '600 12px Inter, sans-serif';
    const padX = 10;
    const tw = ctx.measureText(text).width + padX * 2;
    const th = 26;
    const bx = x - tw / 2;
    const by = y - th / 2;

    ctx.fillStyle = isSelected ? 'rgba(14, 116, 144, 0.96)' : 'rgba(9, 16, 36, 0.92)';
    ctx.strokeStyle = isSelected ? '#fde047' : 'rgba(56, 189, 248, 0.6)';
    ctx.lineWidth = isSelected ? 2 : 1.2;
    ctx.beginPath();
    ctx.roundRect(bx, by, tw, th, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isSelected ? '#fef08a' : '#f8fafc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
    ctx.restore();

    return { x: bx, y: by, w: tw, h: th, text };
  }
};
