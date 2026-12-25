const R_GP = 8.314;
const K_B = 1.381e-23;

function fmt(x, digits) {
  if (!isFinite(x)) return "—";
  const d = digits === undefined ? 2 : digits;
  if (x !== 0 && (Math.abs(x) >= 10000 || Math.abs(x) < 0.01)) return x.toExponential(2);
  return x.toFixed(d);
}

function tempColor(T, Tmin, Tmax) {
  const t = Math.max(0, Math.min(1, (T - Tmin) / (Tmax - Tmin)));
  const r = Math.round(60 + 195 * t);
  const g = Math.round(120 - 60 * t);
  const b = Math.round(220 - 180 * t);
  return "rgb(" + r + "," + g + "," + b + ")";
}

function initWidgetGP() {
  const root = document.getElementById("widget-gp");
  if (!root) return;
  root.innerHTML =
    '<h3>⚛️ Gaz parfait : relier le microscopique au macroscopique</h3>' +
    '<p class="hint">Les particules symbolisent les molécules de diazote (M = 28 g/mol). Leur vitesse d\'agitation dépend de \\(T\\), le piston fixe \\(V\\). Observez la pression \\(P = nRT/V\\) calculée.</p>' +
    '<canvas id="gp-canvas" width="560" height="320" style="width:100%;max-width:560px;background:#0b1c2c;border-radius:8px;"></canvas>' +
    '<div class="controls">' +
    '<div class="control"><label>Température T : <span id="gp-T-val"></span> K</label><input type="range" id="gp-T" min="100" max="1000" step="10" value="300"></div>' +
    '<div class="control"><label>Volume V : <span id="gp-V-val"></span> L</label><input type="range" id="gp-V" min="1" max="10" step="0.1" value="5"></div>' +
    '<div class="control"><label>Quantité n : <span id="gp-n-val"></span> mol</label><input type="range" id="gp-n" min="0.05" max="0.5" step="0.01" value="0.2"></div>' +
    '</div>' +
    '<div class="readout" id="gp-out"></div>';
  const canvas = document.getElementById("gp-canvas");
  const ctx = canvas.getContext("2d");
  const sT = document.getElementById("gp-T");
  const sV = document.getElementById("gp-V");
  const sn = document.getElementById("gp-n");
  let particles = [];
  const M = 0.028;

  function pistonX() { return 40 + 36 * parseFloat(sV.value); }
  function speed() { return 1.2 * Math.sqrt(parseFloat(sT.value) / 300); }

  function syncParticles() {
    const target = Math.round(160 * parseFloat(sn.value));
    while (particles.length < target) {
      particles.push({
        x: 50 + Math.random() * (pistonX() - 70),
        y: 50 + Math.random() * 220,
        a: Math.random() * 2 * Math.PI
      });
    }
    particles.length = target;
  }

  function update() {
    document.getElementById("gp-T-val").textContent = sT.value;
    document.getElementById("gp-V-val").textContent = sV.value;
    document.getElementById("gp-n-val").textContent = sn.value;
    syncParticles();
    const n = parseFloat(sn.value);
    const T = parseFloat(sT.value);
    const V = parseFloat(sV.value) * 1e-3;
    const P = n * R_GP * T / V;
    const vq = Math.sqrt(3 * R_GP * T / M);
    const nstar = P / (K_B * T);
    document.getElementById("gp-out").innerHTML =
      "<strong>P = nRT/V = " + fmt(P / 1e5, 3) + " bar</strong> (" + fmt(P, 0) + " Pa) &nbsp;•&nbsp; " +
      "vitesse quadratique moyenne \\(v_{quad} = \\sqrt{3RT/M}\\) = <strong>" + fmt(vq, 0) + " m/s</strong> &nbsp;•&nbsp; " +
      "densité de particules \\(n^* = P/(k_B T)\\) = " + nstar.toExponential(2) + " m⁻³";
    renderMath();
  }

  function draw() {
    const px = pistonX();
    ctx.clearRect(0, 0, 560, 320);
    ctx.fillStyle = "#0b1c2c";
    ctx.fillRect(0, 0, 560, 320);
    ctx.fillStyle = "rgba(63,155,240,0.12)";
    ctx.fillRect(40, 40, px - 40, 240);
    ctx.strokeStyle = "#9fb6cc";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(40, 40); ctx.lineTo(px, 40); ctx.lineTo(px, 280); ctx.lineTo(40, 280); ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = "#c8d6e4";
    ctx.fillRect(px, 34, 10, 252);
    const v = speed();
    ctx.fillStyle = "#ffd166";
    particles.forEach(function (p) {
      p.x += v * Math.cos(p.a);
      p.y += v * Math.sin(p.a);
      if (p.x < 44) { p.x = 44; p.a = Math.PI - p.a; }
      if (p.x > px - 4) { p.x = px - 4; p.a = Math.PI - p.a; }
      if (p.y < 44) { p.y = 44; p.a = -p.a; }
      if (p.y > 276) { p.y = 276; p.a = -p.a; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, 2 * Math.PI);
      ctx.fill();
    });
    ctx.fillStyle = "#9fb6cc";
    ctx.font = "13px sans-serif";
    ctx.fillText("T = " + sT.value + " K", 46, 30);
    ctx.fillText("V = " + sV.value + " L", px - 70, 305);
    requestAnimationFrame(draw);
  }

  [sT, sV, sn].forEach(function (s) { s.addEventListener("input", update); });
  update();
  draw();
}

function initWidgetTravail() {
  const root = document.getElementById("widget-travail");
  if (!root) return;
  root.innerHTML =
    '<h3>🔧 Travail des forces de pression : compression monobare</h3>' +
    '<p class="hint">Une quantité \\(n = 0{,}1\\) mol de gaz parfait à \\(T = 300\\) K occupe initialement \\(V_i = 2\\) L. On impose une pression extérieure \\(P_{ext}\\) et on laisse le volume atteindre \\(V_f\\). Comparez le travail réel \\(W = -P_{ext}\\Delta V\\) au travail d\'une transformation réversible isotherme.</p>' +
    '<svg id="tw-svg" viewBox="0 0 560 240" style="width:100%;max-width:560px;"></svg>' +
    '<div class="controls">' +
    '<div class="control"><label>Pression extérieure P_ext : <span id="tw-P-val"></span> bar</label><input type="range" id="tw-P" min="0.5" max="5" step="0.1" value="3"></div>' +
    '<div class="control"><label>Volume final V_f : <span id="tw-V-val"></span> L</label><input type="range" id="tw-V" min="0.5" max="8" step="0.1" value="1"></div>' +
    '</div>' +
    '<button id="tw-anim">▶ Animer la transformation</button>' +
    '<div class="readout" id="tw-out"></div>';
  const svg = document.getElementById("tw-svg");
  const sP = document.getElementById("tw-P");
  const sV = document.getElementById("tw-V");
  const Vi = 2, n = 0.1, T = 300;
  let currentV = Vi;
  let anim = null;

  function xOf(V) { return 70 + 45 * V; }

  function draw() {
    const px = xOf(currentV);
    const compression = parseFloat(sV.value) < Vi;
    svg.innerHTML =
      '<rect x="70" y="50" width="410" height="140" fill="none" stroke="#9fb6cc" stroke-width="3"/>' +
      '<rect x="70" y="50" width="' + (px - 70) + '" height="140" fill="rgba(63,155,240,0.18)"/>' +
      '<rect x="' + px + '" y="42" width="12" height="156" fill="#c8d6e4" stroke="#7a8ea3"/>' +
      '<line x1="' + (px + 6) + '" y1="20" x2="' + (px + 6) + '" y2="42" stroke="#b25e09" stroke-width="3"/>' +
      '<polygon points="' + (px + 6) + ',42 ' + (px + 1) + ',32 ' + (px + 11) + ',32" fill="#b25e09"/>' +
      '<text x="' + (px + 16) + '" y="30" font-size="13" fill="#b25e09">P_ext = ' + sP.value + ' bar</text>' +
      '<text x="80" y="215" font-size="13" fill="#5b6b7b">V = ' + fmt(currentV, 1) + ' L</text>' +
      '<text x="300" y="215" font-size="13" fill="#5b6b7b">' + (compression ? "compression (V diminue)" : "détente (V augmente)") + '</text>' +
      '<text x="80" y="80" font-size="13" fill="#0b4f9e">gaz : n = 0,1 mol, T = 300 K</text>';
  }

  function update() {
    document.getElementById("tw-P-val").textContent = sP.value;
    document.getElementById("tw-V-val").textContent = sV.value;
    const Pext = parseFloat(sP.value) * 1e5;
    const Vf = parseFloat(sV.value);
    const W = -Pext * (Vf - Vi) * 1e-3;
    const Wrev = -n * R_GP * T * Math.log(Vf / Vi);
    document.getElementById("tw-out").innerHTML =
      "Travail reçu par le gaz (monobare) : <strong>W = −P_ext·(V_f − V_i) = " + fmt(W, 0) + " J</strong><br>" +
      "Travail reçu au cours d'une isotherme réversible entre les mêmes volumes : <strong>W_rév = −nRT·ln(V_f/V_i) = " + fmt(Wrev, 0) + " J</strong><br>" +
      "<span class='hint'>En valeur absolue, le travail réversible est le plus « doux » : pour une compression, |W_rév| &lt; |W| ; pour une détente, |W_rév| &gt; |W|.</span>";
    currentV = Vf;
    draw();
    renderMath();
  }

  document.getElementById("tw-anim").addEventListener("click", function () {
    if (anim) clearInterval(anim);
    const target = parseFloat(sV.value);
    const start = currentV;
    let t = 0;
    anim = setInterval(function () {
      t += 0.04;
      currentV = start + (target - start) * Math.min(1, t);
      draw();
      if (t >= 1) { clearInterval(anim); anim = null; }
    }, 40);
  });

  [sP, sV].forEach(function (s) { s.addEventListener("input", update); });
  update();
}

function initWidgetLaplace() {
  const root = document.getElementById("widget-laplace");
  if (!root) return;
  root.innerHTML =
    '<h3>📈 Adiabatique réversible (Laplace) vs isotherme</h3>' +
    '<p class="hint">Un gaz parfait (\\(P_i, V_i, T_i\\)) subit une transformation réversible jusqu\'à \\(V_f\\). En adiabatique réversible, \\(PV^\\gamma = \\text{cste}\\) et le gaz s\'échauffe ou se refroidit ; en isotherme, \\(PV = \\text{cste}\\). Les deux courbes partent du même point \\((V_i, P_i)\\).</p>' +
    '<svg id="lp-svg" viewBox="0 0 560 340" style="width:100%;max-width:560px;"></svg>' +
    '<div class="controls">' +
    '<div class="control"><label>γ = C_P/C_V : <span id="lp-g-val"></span></label><input type="range" id="lp-g" min="1.1" max="1.7" step="0.01" value="1.4"></div>' +
    '<div class="control"><label>T_i : <span id="lp-T-val"></span> K</label><input type="range" id="lp-T" min="200" max="500" step="5" value="300"></div>' +
    '<div class="control"><label>V_f / V_i : <span id="lp-V-val"></span></label><input type="range" id="lp-V" min="0.3" max="3" step="0.05" value="0.5"></div>' +
    '</div>' +
    '<div class="readout" id="lp-out"></div>';
  const svg = document.getElementById("lp-svg");
  const sG = document.getElementById("lp-g");
  const sT = document.getElementById("lp-T");
  const sV = document.getElementById("lp-V");
  const X = function (v) { return 70 + (v - 0.2) * 140; };
  const Y = function (p) { return 300 - Math.min(p, 4) * 62; };

  function curve(gamma, color, label) {
    let pts = [];
    for (let v = 0.3; v <= 3.21; v += 0.05) {
      const p = Math.pow(v, -gamma);
      pts.push(X(v).toFixed(1) + "," + Y(p).toFixed(1));
    }
    return '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + color + '" stroke-width="2.5"/>' +
      '<text x="470" y="' + (gamma === 1 ? 120 : 60) + '" font-size="13" fill="' + color + '">' + label + '</text>';
  }

  function update() {
    const g = parseFloat(sG.value);
    const Ti = parseFloat(sT.value);
    const Vf = parseFloat(sV.value);
    document.getElementById("lp-g-val").textContent = g.toFixed(2);
    document.getElementById("lp-T-val").textContent = sT.value;
    document.getElementById("lp-V-val").textContent = Vf.toFixed(2);
    const Tf = Ti * Math.pow(Vf, 1 - g);
    const Pf = Math.pow(Vf, -g);
    const Pfiso = 1 / Vf;
    let marks = "";
    [[Vf, Pf, "#c0392b"], [Vf, Pfiso, "#0f6fde"]].forEach(function (m) {
      marks += '<circle cx="' + X(m[0]) + '" cy="' + Y(m[1]) + '" r="5" fill="' + m[2] + '"/>';
    });
    svg.innerHTML =
      '<line x1="70" y1="300" x2="530" y2="300" stroke="#5b6b7b" stroke-width="2"/>' +
      '<line x1="70" y1="300" x2="70" y2="30" stroke="#5b6b7b" stroke-width="2"/>' +
      '<text x="500" y="322" font-size="13" fill="#5b6b7b">V / V_i</text>' +
      '<text x="20" y="40" font-size="13" fill="#5b6b7b">P / P_i</text>' +
      [0.5, 1, 1.5, 2, 2.5, 3].map(function (v) {
        return '<line x1="' + X(v) + '" y1="300" x2="' + X(v) + '" y2="305" stroke="#5b6b7b"/>' +
          '<text x="' + (X(v) - 8) + '" y="320" font-size="11" fill="#5b6b7b">' + v + '</text>';
      }).join("") +
      [1, 2, 3, 4].map(function (p) {
        return '<line x1="65" y1="' + Y(p) + '" x2="70" y2="' + Y(p) + '" stroke="#5b6b7b"/>' +
          '<text x="45" y="' + (Y(p) + 4) + '" font-size="11" fill="#5b6b7b">' + p + '</text>';
      }).join("") +
      curve(1, "#0f6fde", "isotherme : PV = cste") +
      curve(g, "#c0392b", "adiabatique : PV^γ = cste") +
      '<circle cx="' + X(1) + '" cy="' + Y(1) + '" r="5" fill="#17795e"/>' +
      '<text x="' + (X(1) + 8) + '" y="' + (Y(1) - 8) + '" font-size="12" fill="#17795e">état initial</text>' +
      marks;
    document.getElementById("lp-out").innerHTML =
      "Adiabatique réversible : <strong>T_f = T_i·(V_i/V_f)^(γ−1) = " + fmt(Tf, 0) + " K</strong> et <strong>P_f/P_i = (V_i/V_f)^γ = " + fmt(Pf, 2) + "</strong><br>" +
      "Isotherme entre les mêmes volumes : P_f/P_i = " + fmt(Pfiso, 2) + ", T_f = T_i = " + Ti + " K<br>" +
      "<span class='hint'>" + (Vf < 1 ? "Compression : l'adiabatique échauffe le gaz (T_f > T_i) et monte plus haut en pression que l'isotherme." : "Détente : l'adiabatique refroidit le gaz (T_f < T_i) et descend plus bas en pression que l'isotherme.") + "</span>";
    renderMath();
  }

  [sG, sT, sV].forEach(function (s) { s.addEventListener("input", update); });
  update();
}

function initWidgetContact() {
  const root = document.getElementById("widget-contact");
  if (!root) return;
  root.innerHTML =
    '<h3>🌡️ Deux corps en contact thermique : bilan d\'entropie</h3>' +
    '<p class="hint">Deux masses \\(m\\) d\'eau (\\(c = 4180\\) J·K⁻¹·kg⁻¹) à \\(T_1\\) et \\(T_2\\) sont mises en contact dans une enceinte calorifugée. Le système {2 corps} est isolé : \\(S_{éch} = 0\\), donc \\(S_{créée} = \\Delta S_{total}\\).</p>' +
    '<svg id="ct-svg" viewBox="0 0 560 200" style="width:100%;max-width:560px;"></svg>' +
    '<div class="controls">' +
    '<div class="control"><label>T₁ : <span id="ct-T1-val"></span> K</label><input type="range" id="ct-T1" min="250" max="400" step="1" value="280"></div>' +
    '<div class="control"><label>T₂ : <span id="ct-T2-val"></span> K</label><input type="range" id="ct-T2" min="250" max="400" step="1" value="360"></div>' +
    '<div class="control"><label>m (chaque corps) : <span id="ct-m-val"></span> kg</label><input type="range" id="ct-m" min="0.5" max="2" step="0.1" value="1"></div>' +
    '</div>' +
    '<button id="ct-go">🤝 Mettre en contact thermique</button>' +
    '<div class="readout" id="ct-out"></div>';
  const svg = document.getElementById("ct-svg");
  const s1 = document.getElementById("ct-T1");
  const s2 = document.getElementById("ct-T2");
  const sm = document.getElementById("ct-m");
  const c = 4180;
  let contacted = false;

  function update() {
    const T1 = parseFloat(s1.value), T2 = parseFloat(s2.value), m = parseFloat(sm.value);
    const Tf = (T1 + T2) / 2;
    document.getElementById("ct-T1-val").textContent = T1;
    document.getElementById("ct-T2-val").textContent = T2;
    document.getElementById("ct-m-val").textContent = m.toFixed(1);
    const dS1 = m * c * Math.log(Tf / T1);
    const dS2 = m * c * Math.log(Tf / T2);
    const Scree = dS1 + dS2;
    const Ta = contacted ? Tf : T1;
    const Tb = contacted ? Tf : T2;
    svg.innerHTML =
      '<rect x="60" y="50" width="180" height="100" rx="10" fill="' + tempColor(Ta, 250, 400) + '"/>' +
      '<rect x="320" y="50" width="180" height="100" rx="10" fill="' + tempColor(Tb, 250, 400) + '"/>' +
      '<text x="150" y="105" font-size="16" fill="#fff" text-anchor="middle">corps 1 : ' + fmt(Ta, 0) + ' K</text>' +
      '<text x="410" y="105" font-size="16" fill="#fff" text-anchor="middle">corps 2 : ' + fmt(Tb, 0) + ' K</text>' +
      (contacted ? '' : '<line x1="245" y1="100" x2="315" y2="100" stroke="#b25e09" stroke-width="3"/>' +
        '<polygon points="315,100 303,94 303,106" fill="#b25e09"/>' +
        '<text x="280" y="80" font-size="12" fill="#b25e09" text-anchor="middle">Q : chaud → froid</text>') +
      '<text x="280" y="180" font-size="13" fill="#5b6b7b" text-anchor="middle">' +
      (contacted ? "Équilibre thermique atteint : T_f = " + fmt(Tf, 1) + " K" : "Avant le contact") + '</text>';
    document.getElementById("ct-out").innerHTML =
      "Température finale (masses et capacités identiques) : <strong>T_f = (T₁+T₂)/2 = " + fmt(Tf, 1) + " K</strong><br>" +
      "ΔS₁ = mc·ln(T_f/T₁) = " + fmt(dS1, 1) + " J/K &nbsp;•&nbsp; ΔS₂ = mc·ln(T_f/T₂) = " + fmt(dS2, 1) + " J/K<br>" +
      "Système isolé : S_éch = 0, donc <strong>S_créée = ΔS₁ + ΔS₂ = mc·ln(T_f²/(T₁T₂)) = " + fmt(Scree, 1) + " J/K</strong><br>" +
      "<span class='hint'>T_f² &gt; T₁T₂ (moyenne arithmétique &gt; géométrique) donc S_créée &gt; 0 : la transformation est irréversible, même si elle est lente. " + (Math.abs(T1 - T2) < 2 ? "Ici T₁ ≈ T₂ : S_créée ≈ 0 (quasi-réversible)." : "") + "</span>";
    renderMath();
  }

  document.getElementById("ct-go").addEventListener("click", function () {
    contacted = true;
    update();
  });
  [s1, s2, sm].forEach(function (s) {
    s.addEventListener("input", function () { contacted = false; update(); });
  });
  update();
}

function initWidgetCarnot() {
  const root = document.getElementById("widget-carnot");
  if (!root) return;
  root.innerHTML =
    '<h3>♻️ Machine ditherme de Carnot : rendement et efficacités</h3>' +
    '<p class="hint">Cycle de Carnot réversible entre une source chaude \\(T_C\\) et une source froide \\(T_F\\). Choisissez le mode de fonctionnement : les flèches proportionnelles aux énergies échangées par cycle se mettent à jour (base 100 unités).</p>' +
    '<div class="controls"><div class="control"><label>Mode :</label>' +
    '<span class="chip active" data-mode="moteur">Moteur</span><span class="chip" data-mode="frigo">Réfrigérateur</span><span class="chip" data-mode="pac">PAC</span></div></div>' +
    '<svg id="cn-svg" viewBox="0 0 560 360" style="width:100%;max-width:560px;"></svg>' +
    '<div class="controls">' +
    '<div class="control"><label>Source chaude T_C : <span id="cn-TC-val"></span> K</label><input type="range" id="cn-TC" min="400" max="1000" step="10" value="600"></div>' +
    '<div class="control"><label>Source froide T_F : <span id="cn-TF-val"></span> K</label><input type="range" id="cn-TF" min="250" max="350" step="5" value="300"></div>' +
    '</div>' +
    '<div class="readout" id="cn-out"></div>';
  const svg = document.getElementById("cn-svg");
  const sTC = document.getElementById("cn-TC");
  const sTF = document.getElementById("cn-TF");
  let mode = "moteur";

  function arrow(x1, y1, x2, y2, w, color, label, lx, ly) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / len, uy = dy / len;
    const px = -uy, py = ux;
    const hx = x2 - ux * 14, hy = y2 - uy * 14;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + hx + '" y2="' + hy + '" stroke="' + color + '" stroke-width="' + w + '"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' + (hx + px * w) + ',' + (hy + py * w) + ' ' + (hx - px * w) + ',' + (hy - py * w) + '" fill="' + color + '"/>' +
      '<text x="' + lx + '" y="' + ly + '" font-size="13" fill="' + color + '" text-anchor="middle">' + label + '</text>';
  }

  function update() {
    const TC = parseFloat(sTC.value), TF = parseFloat(sTF.value);
    document.getElementById("cn-TC-val").textContent = TC;
    document.getElementById("cn-TF-val").textContent = TF;
    const r = 1 - TF / TC;
    const eF = TF / (TC - TF);
    const eC = TC / (TC - TF);
    let QC, QF, W, perf, perfLabel, dir;
    if (mode === "moteur") {
      QC = 100; W = 100 * r; QF = 100 - W;
      perf = r; perfLabel = "rendement r = −W/Q_C = 1 − T_F/T_C";
      dir = 1;
    } else if (mode === "frigo") {
      W = 100; QF = 100 * eF; QC = QF + W;
      perf = eF; perfLabel = "efficacité e_F = Q_F/W = T_F/(T_C − T_F)";
      dir = -1;
    } else {
      W = 100; QC = 100 * eC; QF = QC - W;
      perf = eC; perfLabel = "efficacité e_C = −Q_C/W = T_C/(T_C − T_F)";
      dir = -1;
    }
    const wQC = Math.max(3, QC / 12), wQF = Math.max(3, QF / 12), wW = Math.max(3, W / 12);
    let s = "";
    s += '<rect x="180" y="20" width="200" height="46" rx="8" fill="#f6c9c4" stroke="#c0392b"/>';
    s += '<text x="280" y="48" font-size="14" text-anchor="middle" fill="#8c2f23">Source chaude : T_C = ' + TC + ' K</text>';
    s += '<rect x="180" y="290" width="200" height="46" rx="8" fill="#c9dcf6" stroke="#0f6fde"/>';
    s += '<text x="280" y="318" font-size="14" text-anchor="middle" fill="#0b4f9e">Source froide : T_F = ' + TF + ' K</text>';
    s += '<circle cx="280" cy="178" r="46" fill="#fff" stroke="#1c2733" stroke-width="2"/>';
    s += '<text x="280" y="174" font-size="13" text-anchor="middle">Machine</text><text x="280" y="192" font-size="13" text-anchor="middle">(cycle)</text>';
    if (mode === "moteur") {
      s += arrow(280, 66, 280, 128, wQC, "#c0392b", "Q_C = +" + fmt(QC, 0) + " (reçue)", 280, 92);
      s += arrow(280, 232, 280, 288, wQF, "#0f6fde", "Q_F = " + fmt(-QF, 0) + " (cédée)", 280, 266);
      s += arrow(326, 178, 440, 178, wW, "#17795e", "−W = " + fmt(W, 0) + " fourni", 395, 160);
    } else {
      s += arrow(280, 288, 280, 232, wQF, "#0f6fde", "Q_F = +" + fmt(QF, 0) + " (prélevée)", 280, 266);
      s += arrow(280, 128, 280, 66, wQC, "#c0392b", "Q_C = " + fmt(-QC, 0) + " (cédée)", 280, 92);
      s += arrow(440, 178, 326, 178, wW, "#b25e09", "W = +" + fmt(W, 0) + " reçu", 395, 160);
    }
    const x0 = 60, x1 = 150, yT = 60, yB = 300;
    s += '<line x1="40" y1="330" x2="40" y2="30" stroke="#5b6b7b" stroke-width="2"/>';
    s += '<text x="14" y="40" font-size="12" fill="#5b6b7b">T</text>';
    s += '<text x="46" y="345" font-size="12" fill="#5b6b7b">S</text>';
    s += '<line x1="' + x0 + '" y1="' + yT + '" x2="' + x1 + '" y2="' + yT + '" stroke="#c0392b" stroke-width="3"/>';
    s += '<line x1="' + x0 + '" y1="' + yB + '" x2="' + x1 + '" y2="' + yB + '" stroke="#0f6fde" stroke-width="3"/>';
    s += '<line x1="' + x0 + '" y1="' + yT + '" x2="' + x0 + '" y2="' + yB + '" stroke="#17795e" stroke-width="3"/>';
    s += '<line x1="' + x1 + '" y1="' + yT + '" x2="' + x1 + '" y2="' + yB + '" stroke="#17795e" stroke-width="3"/>';
    s += '<text x="' + (x0 - 6) + '" y="' + (yT + 4) + '" font-size="12" fill="#c0392b" text-anchor="end">T_C</text>';
    s += '<text x="' + (x0 - 6) + '" y="' + (yB + 4) + '" font-size="12" fill="#0f6fde" text-anchor="end">T_F</text>';
    s += '<text x="105" y="200" font-size="12" fill="#5b6b7b" text-anchor="middle">cycle de</text><text x="105" y="216" font-size="12" fill="#5b6b7b" text-anchor="middle">Carnot (T,S)</text>';
    s += '<text x="105" y="' + (dir === 1 ? 44 : 322) + '" font-size="12" fill="#5b6b7b" text-anchor="middle">' + (dir === 1 ? "sens horaire : moteur" : "sens inverse : récepteur") + '</text>';
    svg.innerHTML = s;
    document.getElementById("cn-out").innerHTML =
      "<strong>" + perfLabel + " = " + fmt(perf, 3) + "</strong><br>" +
      "Bilan du 1er principe sur un cycle : W + Q_C + Q_F = 0 &nbsp;•&nbsp; 2nd principe réversible : Q_C/T_C + Q_F/T_F = 0<br>" +
      "<span class='hint'>" + (mode === "moteur" ? "Un moteur ditherme a toujours r &lt; 1 : une partie Q_F est forcément cédée à la source froide." : mode === "pac" ? "Une PAC a toujours e_C &gt; 1 : elle cède à la source chaude plus d'énergie qu'elle ne consomme de travail (le complément est prélevé à l'extérieur)." : "Plus T_F est proche de T_C, plus l'efficacité est grande (moins de travail à fournir).") + "</span>";
    renderMath();
  }

  root.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      root.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      mode = chip.dataset.mode;
      update();
    });
  });
  [sTC, sTF].forEach(function (s) { s.addEventListener("input", update); });
  update();
}

function initWidgetPhase() {
  const root = document.getElementById("widget-phase");
  if (!root) return;
  root.innerHTML =
    '<h3>🗺️ Diagramme de phase (P, T) : où se trouve l\'état du corps pur ?</h3>' +
    '<p class="hint">Allure simplifiée du diagramme de l\'eau. Déplacez les curseurs (ou cliquez dans le diagramme) : le point (T, P) se déplace et l\'état stable est déterminé. Courbes tracées avec la relation de Clapeyron à \\(L\\) constante.</p>' +
    '<svg id="ph-svg" viewBox="0 0 560 430" style="width:100%;max-width:560px;cursor:crosshair;"></svg>' +
    '<div class="controls">' +
    '<div class="control"><label>Température T : <span id="ph-T-val"></span> K</label><input type="range" id="ph-T" min="220" max="700" step="1" value="300"></div>' +
    '<div class="control"><label>Pression P : <span id="ph-P-val"></span></label><input type="range" id="ph-P" min="1" max="7.5" step="0.05" value="5" data-log="1"></div>' +
    '</div>' +
    '<div class="readout" id="ph-out"></div>';
  const svg = document.getElementById("ph-svg");
  const sT = document.getElementById("ph-T");
  const sP = document.getElementById("ph-P");
  const Tt = 273.16, Pt = 611;
  const Tc = 647, Lv = 40700, Ls = 51000;
  const Tmin = 220, Tmax = 700, Lmin = 1, Lmax = 7.5;
  const X = function (T) { return 70 + (T - Tmin) / (Tmax - Tmin) * 460; };
  const Y = function (logP) { return 390 - (logP - Lmin) / (Lmax - Lmin) * 350; };

  function Pvap(T) { return Pt * Math.exp(-Lv / R_GP * (1 / T - 1 / Tt)); }
  function Psub(T) { return Pt * Math.exp(-Ls / R_GP * (1 / T - 1 / Tt)); }
  function Tfus(P) { return Tt - 7.4e-8 * (P - Pt); }

  function state(T, P) {
    if (T > Tc && P > Pvap(Tc)) return { name: "Fluide supercritique", msg: "au-delà du point critique : plus de distinction liquide/vapeur." };
    if (P <= Pt) {
      if (T < Tt && P >= Psub(T)) return { name: "Solide", msg: "P < P_point triple : seul l'équilibre solide–vapeur existe." };
      return { name: "Vapeur (gaz)", msg: "sous la pression du point triple, le liquide n'existe pas : sublimation directe." };
    }
    if (T < Tfus(P)) return { name: "Solide (glace)", msg: "à gauche de la courbe de fusion." };
    if (T < Tc && P < Pvap(T)) return { name: "Vapeur (gaz)", msg: "P < P_sat(T) : le liquide s'évapore." };
    if (T < Tc && Math.abs(P - Pvap(T)) / P < 0.02) return { name: "Équilibre liquide–vapeur", msg: "P = P_sat(T) : changement d'état possible à T constante (chaleur latente)." };
    return { name: "Liquide", msg: "P > P_sat(T) et T > T_fus(P)." };
  }

  function update() {
    const T = parseFloat(sT.value);
    const logP = parseFloat(sP.value);
    const P = Math.pow(10, logP);
    document.getElementById("ph-T-val").textContent = T;
    document.getElementById("ph-P-val").textContent = fmt(P, 0) + " Pa (" + fmt(P / 1e5, 3) + " bar)";
    let curves = "";
    let pts = [];
    for (let t = Tt; t <= Tc; t += 4) pts.push(X(t).toFixed(1) + "," + Y(Math.log10(Pvap(t))).toFixed(1));
    curves += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="#0f6fde" stroke-width="2.5"/>';
    pts = [];
    for (let t = 231; t <= Tt; t += 2) pts.push(X(t).toFixed(1) + "," + Y(Math.log10(Psub(t))).toFixed(1));
    curves += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="#6d3fc0" stroke-width="2.5"/>';
    curves += '<line x1="' + X(Tt) + '" y1="' + Y(Math.log10(Pt)) + '" x2="' + X(Tfus(Math.pow(10, Lmax))) + '" y2="' + Y(Lmax) + '" stroke="#17795e" stroke-width="2.5"/>';
    const st = state(T, P);
    let s = "";
    s += '<rect x="70" y="40" width="460" height="350" fill="#fbfdff" stroke="#dbe4ee"/>';
    s += '<line x1="70" y1="390" x2="530" y2="390" stroke="#5b6b7b" stroke-width="2"/>';
    s += '<line x1="70" y1="390" x2="70" y2="40" stroke="#5b6b7b" stroke-width="2"/>';
    s += '<text x="490" y="412" font-size="13" fill="#5b6b7b">T (K)</text>';
    s += '<text x="16" y="50" font-size="13" fill="#5b6b7b">log P</text>';
    [300, 400, 500, 600, 700].forEach(function (t) {
      s += '<text x="' + (X(t) - 10) + '" y="406" font-size="11" fill="#5b6b7b">' + t + '</text>';
    });
    [2, 3, 4, 5, 6, 7].forEach(function (l) {
      s += '<text x="34" y="' + (Y(l) + 4) + '" font-size="11" fill="#5b6b7b">10^' + l + '</text>';
    });
    s += curves;
    s += '<text x="' + X(245) + '" y="' + Y(6.4) + '" font-size="15" fill="#17795e">Solide</text>';
    s += '<text x="' + X(430) + '" y="' + Y(6.4) + '" font-size="15" fill="#0f6fde">Liquide</text>';
    s += '<text x="' + X(480) + '" y="' + Y(2.2) + '" font-size="15" fill="#6d3fc0">Vapeur</text>';
    s += '<text x="' + (X(360)) + '" y="' + (Y(Math.log10(Pvap(360))) - 8) + '" font-size="11" fill="#0f6fde">vaporisation</text>';
    s += '<text x="' + (X(238)) + '" y="' + (Y(Math.log10(Psub(238))) - 8) + '" font-size="11" fill="#6d3fc0">sublimation</text>';
    s += '<text x="' + (X(Tt) + 6) + '" y="' + (Y(6.8)) + '" font-size="11" fill="#17795e" transform="rotate(-90 ' + (X(Tt) + 6) + ' ' + Y(6.8) + ')">fusion</text>';
    s += '<circle cx="' + X(Tt) + '" cy="' + Y(Math.log10(Pt)) + '" r="5" fill="#1c2733"/>';
    s += '<text x="' + (X(Tt) + 8) + '" y="' + (Y(Math.log10(Pt)) + 16) + '" font-size="11" fill="#1c2733">point triple</text>';
    s += '<circle cx="' + X(Tc) + '" cy="' + Y(Math.log10(Pvap(Tc))) + '" r="5" fill="#1c2733"/>';
    s += '<text x="' + (X(Tc) - 90) + '" y="' + (Y(Math.log10(Pvap(Tc))) - 8) + '" font-size="11" fill="#1c2733">point critique</text>';
    s += '<circle cx="' + X(T) + '" cy="' + Y(logP) + '" r="8" fill="#c0392b" stroke="#fff" stroke-width="2"/>';
    svg.innerHTML = s;
    document.getElementById("ph-out").innerHTML =
      "À T = <strong>" + T + " K</strong> et P = <strong>" + fmt(P, 0) + " Pa</strong> : état stable = <strong>" + st.name + "</strong>. " + st.msg + "<br>" +
      "<span class='hint'>Pression de vapeur saturante à cette température : P_sat(" + T + " K) ≈ " + fmt(Pvap(T), 0) + " Pa. Sur la courbe de vaporisation, liquide et vapeur coexistent (théorème des moments). Pour l'eau réelle : point triple 273,16 K / 611 Pa, point critique 647 K / 221 bar, et la courbe de fusion a une pente négative (la glace flotte).</span>";
    renderMath();
  }

  svg.addEventListener("click", function (ev) {
    const rect = svg.getBoundingClientRect();
    const x = (ev.clientX - rect.left) / rect.width * 560;
    const y = (ev.clientY - rect.top) / rect.height * 430;
    const T = Math.round(Tmin + (x - 70) / 460 * (Tmax - Tmin));
    const logP = Lmin + (390 - y) / 350 * (Lmax - Lmin);
    if (T < Tmin || T > Tmax || logP < Lmin || logP > Lmax) return;
    sT.value = Math.max(Tmin, Math.min(Tmax, T));
    sP.value = Math.max(Lmin, Math.min(Lmax, logP));
    update();
  });

  [sT, sP].forEach(function (s) { s.addEventListener("input", update); });
  update();
}

function initWidgetMoments() {
  const root = document.getElementById("widget-moments");
  if (!root) return;
  root.innerHTML =
    '<h3>⚖️ Théorème des moments : mélange diphasé eau à 100 °C</h3>' +
    '<p class="hint">À \\(T = 373{,}15\\) K, l\'eau bout sous \\(P_{sat} = 1{,}013\\) bar. Un kilogramme de mélange liquide–vapeur contient une fraction massique \\(x\\) de vapeur (titre). Les fonctions massiques du mélange s\'obtiennent par la règle des moments : \\(f = (1-x)f_l + x f_v\\).</p>' +
    '<svg id="mm-svg" viewBox="0 0 560 240" style="width:100%;max-width:560px;"></svg>' +
    '<div class="controls">' +
    '<div class="control"><label>Titre massique en vapeur x : <span id="mm-x-val"></span></label><input type="range" id="mm-x" min="0" max="1" step="0.01" value="0.3"></div>' +
    '</div>' +
    '<div class="readout" id="mm-out"></div>';
  const svg = document.getElementById("mm-svg");
  const sx = document.getElementById("mm-x");
  const vl = 1.043e-3, vv = 1.672, hl = 419.1, hv = 2676.1, sl = 1.3069, sv = 7.3549, T = 373.15;

  function update() {
    const x = parseFloat(sx.value);
    document.getElementById("mm-x-val").textContent = x.toFixed(2);
    const v = (1 - x) * vl + x * vv;
    const h = (1 - x) * hl + x * hv;
    const s = (1 - x) * sl + x * sv;
    const w = 420;
    svg.innerHTML =
      '<text x="70" y="30" font-size="13" fill="#5b6b7b">Composition du mélange (1 kg)</text>' +
      '<rect x="70" y="42" width="' + (w * (1 - x)) + '" height="34" fill="#0f6fde"/>' +
      '<rect x="' + (70 + w * (1 - x)) + '" y="42" width="' + (w * x) + '" height="34" fill="#bfe0f7"/>' +
      '<rect x="70" y="42" width="' + w + '" height="34" fill="none" stroke="#5b6b7b"/>' +
      '<text x="' + (70 + w * (1 - x) / 2) + '" y="64" font-size="12" fill="#fff" text-anchor="middle">liquide : ' + fmt((1 - x) * 100, 0) + ' %</text>' +
      '<text x="' + (70 + w * (1 - x) + w * x / 2) + '" y="64" font-size="12" fill="#0b4f9e" text-anchor="middle">' + (x > 0.12 ? "vapeur : " + fmt(x * 100, 0) + " %" : "") + '</text>' +
      '<line x1="70" y1="200" x2="530" y2="200" stroke="#5b6b7b" stroke-width="2"/>' +
      '<line x1="70" y1="200" x2="70" y2="110" stroke="#5b6b7b" stroke-width="2"/>' +
      '<text x="500" y="222" font-size="12" fill="#5b6b7b">v (m³/kg)</text>' +
      '<text x="20" y="120" font-size="12" fill="#5b6b7b">P</text>' +
      '<line x1="' + (90) + '" y1="150" x2="510" y2="150" stroke="#0f6fde" stroke-width="3"/>' +
      '<text x="300" y="140" font-size="12" fill="#0f6fde" text-anchor="middle">palier de vaporisation à P_sat (T = cste)</text>' +
      '<circle cx="' + (90 + x * 420) + '" cy="150" r="7" fill="#c0392b"/>' +
      '<text x="90" y="172" font-size="11" fill="#5b6b7b">v_l</text>' +
      '<text x="500" y="172" font-size="11" fill="#5b6b7b">v_v</text>' +
      '<text x="' + (90 + x * 420) + '" y="128" font-size="12" fill="#c0392b" text-anchor="middle">v = ' + fmt(v, 3) + '</text>';
    document.getElementById("mm-out").innerHTML =
      "v = (1−x)·v_l + x·v_v = <strong>" + fmt(v, 4) + " m³/kg</strong> &nbsp;•&nbsp; " +
      "h = <strong>" + fmt(h, 1) + " kJ/kg</strong> &nbsp;•&nbsp; s = <strong>" + fmt(s, 3) + " kJ·K⁻¹·kg⁻¹</strong><br>" +
      "Vérification de la relation de changement d'état : h_v − h_l = " + fmt(hv - hl, 1) + " kJ/kg et T·(s_v − s_l) = " + fmt(T * (sv - sl), 1) + " kJ/kg → <strong>Δh_vap = T·Δs_vap</strong> ✓";
    renderMath();
  }

  sx.addEventListener("input", update);
  update();
}

document.addEventListener("DOMContentLoaded", function () {
  initWidgetGP();
  initWidgetTravail();
  initWidgetLaplace();
  initWidgetContact();
  initWidgetCarnot();
  initWidgetPhase();
  initWidgetMoments();
});
