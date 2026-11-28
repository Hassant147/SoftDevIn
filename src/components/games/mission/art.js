// Canvas drawing for Mission: Launch: space background, ship modules, planets, threats and particles.

export function makeStars(count, width, height) {
    return Array.from({ length: count }, () => {
        const depth = Math.random();
        return { x: Math.random() * width, y: Math.random() * height, depth, size: 0.4 + depth * 1.8, twinkle: Math.random() * Math.PI * 2 };
    });
}

export function drawSpace(ctx, w, h, stars, t, speed = 0) {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#050819');
    bg.addColorStop(0.55, '#0b0f2e');
    bg.addColorStop(1, '#1a0b33');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Drifting nebula clouds.
    [[0.2, 0.25, '#7c3aed', 0.28], [0.85, 0.7, '#0ea5e9', 0.2], [0.6, 0.1, '#ec4899', 0.14]].forEach(([fx, fy, colour, alpha], i) => {
        const x = w * fx + Math.sin(t * 0.15 + i * 2) * 30 - ((t * speed * 0.05) % 40);
        const y = h * fy + Math.cos(t * 0.12 + i) * 20;
        const r = Math.max(w, h) * 0.38;
        const cloud = ctx.createRadialGradient(x, y, 0, x, y, r);
        cloud.addColorStop(0, `${colour}${Math.round(alpha * 255).toString(16).padStart(2, '0')}`);
        cloud.addColorStop(1, `${colour}00`);
        ctx.fillStyle = cloud;
        ctx.fillRect(0, 0, w, h);
    });

    stars.forEach((star) => {
        if (speed) {
            star.x -= speed * (0.2 + star.depth) / 60;
            if (star.x < -4) {
                star.x = w + 4;
                star.y = Math.random() * h;
            }
        }
        const alpha = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.6 + star.depth) + star.twinkle));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = star.depth > 0.85 ? '#c4b5fd' : '#ffffff';
        if (speed > 200 && star.depth > 0.5) {
            ctx.fillRect(star.x, star.y, star.size * (speed / 40), star.size * 0.6);
        } else {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size * 0.8, 0, Math.PI * 2);
            ctx.fill();
        }
    });
    ctx.globalAlpha = 1;
}

export function drawPlanet(ctx, x, y, r, t) {
    ctx.save();
    const halo = ctx.createRadialGradient(x, y, r * 0.9, x, y, r * 1.5);
    halo.addColorStop(0, 'rgba(93,224,230,0.45)');
    halo.addColorStop(1, 'rgba(93,224,230,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, r * 1.5, 0, Math.PI * 2);
    ctx.fill();

    const body = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r);
    body.addColorStop(0, '#a7f3d0');
    body.addColorStop(0.45, '#22d3ee');
    body.addColorStop(1, '#312e81');
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // City lights orbiting across the surface.
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();
    for (let i = 0; i < 40; i += 1) {
        const a = (i * 2.39996 + t * 0.08) % (Math.PI * 2);
        const d = ((i * 37) % 100) / 110;
        const lx = x + Math.cos(a) * r * d;
        const ly = y + Math.sin(i * 1.7) * r * 0.8;
        ctx.fillStyle = i % 3 ? 'rgba(254,240,138,0.85)' : 'rgba(255,255,255,0.7)';
        ctx.fillRect(lx, ly, 2.2, 2.2);
    }
    ctx.restore();

    ctx.strokeStyle = 'rgba(196,181,253,0.65)';
    ctx.lineWidth = Math.max(2, r * 0.05);
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.65, r * 0.38, -0.25, Math.PI * 0.05, Math.PI * 0.95);
    ctx.stroke();
}

function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
}

function flame(ctx, x, y, s, t, power) {
    const len = s * (0.55 + 0.25 * Math.sin(t * 30)) * power;
    const grad = ctx.createLinearGradient(x, y, x - len, y);
    grad.addColorStop(0, '#fef9c3');
    grad.addColorStop(0.35, '#fb923c');
    grad.addColorStop(1, 'rgba(236,72,153,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(x, y - s * 0.12);
    ctx.quadraticCurveTo(x - len * 0.55, y - s * 0.16, x - len, y);
    ctx.quadraticCurveTo(x - len * 0.55, y + s * 0.16, x, y + s * 0.12);
    ctx.fill();
}

// The ship faces right. Each chosen feature bolts on a visible part.
export function drawShip(ctx, x, y, s, modules, t, power = 1) {
    ctx.save();
    ctx.translate(x, y);
    const has = (id) => modules.includes(id);

    flame(ctx, -s * 0.62, 0, s, t, power);
    if (has('offline')) {
        flame(ctx, -s * 0.45, -s * 0.33, s * 0.6, t + 1, power);
        flame(ctx, -s * 0.45, s * 0.33, s * 0.6, t + 2, power);
        ctx.fillStyle = '#4ade80';
        roundRect(ctx, -s * 0.48, -s * 0.42, s * 0.3, s * 0.16, 4);
        ctx.fill();
        roundRect(ctx, -s * 0.48, s * 0.26, s * 0.3, s * 0.16, 4);
        ctx.fill();
    }

    // Wings.
    ctx.fillStyle = '#6d28d9';
    ctx.beginPath();
    ctx.moveTo(-s * 0.25, -s * 0.2);
    ctx.lineTo(-s * 0.55, -s * 0.55);
    ctx.lineTo(s * 0.12, -s * 0.22);
    ctx.moveTo(-s * 0.25, s * 0.2);
    ctx.lineTo(-s * 0.55, s * 0.55);
    ctx.lineTo(s * 0.12, s * 0.22);
    ctx.fill();

    // Hull.
    const hull = ctx.createLinearGradient(0, -s * 0.28, 0, s * 0.28);
    hull.addColorStop(0, '#f8fafc');
    hull.addColorStop(0.5, '#cbd5e1');
    hull.addColorStop(1, '#64748b');
    ctx.fillStyle = hull;
    ctx.beginPath();
    ctx.moveTo(s * 0.72, 0);
    ctx.quadraticCurveTo(s * 0.42, -s * 0.3, -s * 0.2, -s * 0.25);
    ctx.lineTo(-s * 0.62, -s * 0.16);
    ctx.lineTo(-s * 0.62, s * 0.16);
    ctx.lineTo(-s * 0.2, s * 0.25);
    ctx.quadraticCurveTo(s * 0.42, s * 0.3, s * 0.72, 0);
    ctx.fill();
    ctx.fillStyle = '#7c3aed';
    ctx.fillRect(-s * 0.3, -s * 0.035, s * 0.6, s * 0.07);

    // Cockpit.
    const glass = ctx.createRadialGradient(s * 0.33, -s * 0.07, 1, s * 0.33, 0, s * 0.18);
    glass.addColorStop(0, '#ecfeff');
    glass.addColorStop(1, '#0891b2');
    ctx.fillStyle = glass;
    ctx.beginPath();
    ctx.ellipse(s * 0.34, -s * 0.03, s * 0.15, s * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();

    if (has('ai-documents')) {
        const pulse = 0.6 + 0.4 * Math.sin(t * 4);
        ctx.fillStyle = `rgba(232,121,249,${pulse})`;
        ctx.shadowColor = '#e879f9';
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(-s * 0.02, -s * 0.25, s * 0.13, Math.PI, 0);
        ctx.fill();
        ctx.shadowBlur = 0;
    }
    if (has('live-map')) {
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-s * 0.33, -s * 0.22);
        ctx.lineTo(-s * 0.36, -s * 0.48);
        ctx.stroke();
        ctx.save();
        ctx.translate(-s * 0.36, -s * 0.5);
        ctx.rotate(Math.sin(t * 2) * 0.7);
        ctx.beginPath();
        ctx.ellipse(0, 0, s * 0.13, s * 0.05, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#22d3ee';
        ctx.fill();
        ctx.restore();
    }
    if (has('payments')) {
        ctx.fillStyle = '#fbbf24';
        roundRect(ctx, -s * 0.18, s * 0.22, s * 0.34, s * 0.15, s * 0.07);
        ctx.fill();
        ctx.fillStyle = '#92400e';
        ctx.font = `bold ${s * 0.12}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('$', -s * 0.01, s * 0.34);
    }
    if (has('accounts')) {
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = s * 0.035;
        ctx.beginPath();
        ctx.arc(s * 0.1, 0, s * 0.07, 0, Math.PI * 2);
        ctx.stroke();
    }
    if (has('admin')) {
        ctx.fillStyle = '#38bdf8';
        for (let i = 0; i < 3; i += 1) ctx.fillRect(-s * 0.22 + i * s * 0.08, -s * 0.12, s * 0.05, s * 0.05);
    }
    if (has('notifications')) {
        ctx.fillStyle = Math.sin(t * 9) > 0 ? '#f43f5e' : '#fecdd3';
        ctx.beginPath();
        ctx.arc(s * 0.55, -s * 0.12, s * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }
    if (has('analytics')) {
        ctx.fillStyle = '#a3e635';
        [0.07, 0.11, 0.16].forEach((bar, i) => ctx.fillRect(-s * 0.48 + i * s * 0.07, s * 0.1 - bar * s, s * 0.045, bar * s));
    }
    ctx.restore();
}

export function drawShieldBubble(ctx, x, y, r, colours, t, flash = 0) {
    colours.forEach((colour, i) => {
        ctx.strokeStyle = colour;
        ctx.globalAlpha = 0.35 + flash * 0.65;
        ctx.lineWidth = 2 + flash * 4;
        ctx.setLineDash([r * 0.9, r * 0.5]);
        ctx.lineDashOffset = (i % 2 ? 1 : -1) * t * (30 + i * 12);
        ctx.beginPath();
        ctx.arc(x, y, r + i * 5, 0, Math.PI * 2);
        ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
}

export function drawThreat(ctx, threat, t) {
    const { x, y, r, colour, spin } = threat;
    ctx.save();
    ctx.translate(x, y);
    ctx.shadowColor = colour;
    ctx.shadowBlur = threat.boss ? 30 : 8;
    ctx.rotate(t * spin);
    ctx.fillStyle = threat.boss ? colour : '#57534e';
    ctx.beginPath();
    const points = threat.boss ? 14 : 8;
    for (let i = 0; i < points; i += 1) {
        const a = (i / points) * Math.PI * 2;
        const jag = threat.boss ? (i % 2 ? 0.68 : 1.12) : 0.75 + ((i * 7) % 5) / 12;
        ctx.lineTo(Math.cos(a) * r * jag, Math.sin(a) * r * jag);
    }
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.rotate(-t * spin);
    if (threat.boss) {
        ctx.fillStyle = '#0b0f2e';
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.52, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef2f2';
        ctx.beginPath();
        ctx.ellipse(-r * 0.18, -r * 0.08, r * 0.09, r * 0.13, 0.4, 0, Math.PI * 2);
        ctx.ellipse(r * 0.18, -r * 0.08, r * 0.09, r * 0.13, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fef2f2';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, r * 0.3, r * 0.18, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
    }
    ctx.restore();
}

export function drawUserOrb(ctx, x, y, t) {
    ctx.save();
    ctx.shadowColor = '#fde047';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(x, y, 9 + Math.sin(t * 6 + x) * 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#854d0e';
    ctx.beginPath();
    ctx.arc(x, y - 2, 2.6, 0, Math.PI * 2);
    ctx.arc(x, y + 5, 4.2, Math.PI, 0);
    ctx.fill();
    ctx.restore();
}

export function burst(particles, x, y, colour, count = 24, force = 220) {
    for (let i = 0; i < count; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const v = Math.random() * force;
        particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.5 + Math.random() * 0.6, age: 0, colour, size: 1.5 + Math.random() * 3 });
    }
}

export function stepParticles(ctx, particles, dt) {
    for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.life) {
            particles.splice(i, 1);
        } else {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vx *= 0.97;
            p.vy *= 0.97;
            ctx.globalAlpha = 1 - p.age / p.life;
            ctx.fillStyle = p.colour;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    ctx.globalAlpha = 1;
}
