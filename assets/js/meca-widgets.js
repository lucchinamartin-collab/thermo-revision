function mecaFmt(x, digits) {
  if (!isFinite(x)) return "—";
  const d = digits === undefined ? 2 : digits;
  if (x !== 0 && (Math.abs(x) >= 10000 || Math.abs(x) < 0.01)) return x.toExponential(2);
  return x.toFixed(d);
}

function mecaArrow(x1, y1, x2, y2, color, width) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  if (len < 0.001) return "";
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const w = width || 3;
  const hx = x2 - ux * 12;
  const hy = y2 - uy * 12;
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + hx + '" y2="' + hy + '" stroke="' + color + '" stroke-width="' + w + '"/>' +
    '<polygon points="' + x2 + ',' + y2 + ' ' + (hx + px * w * 1.8) + ',' + (hy + py * w * 1.8) + ' ' + (hx - px * w * 1.8) + ',' + (hy - py * w * 1.8) + '" fill="' + color + '"/>';
}

function initMecaChamp() {
  const root = document.getElementById("widget-meca-champ");
  if (!root) return;
  root.innerHTML =
    '<h3>🔄 Champ de vitesses : \\(\\vec v_P=\\vec v_O+\\vec\\Omega\\wedge\\vec{OP}\\)</h3>' +
    '<p class="hint">Dans le plan, \\(\\vec\\Omega=\\omega\\vec z\\). Déplacez le point \\(P=(x,y)\\), faites varier la translation \\(v_O\\) et la rotation \\(\\omega\\) : la flèche rouge est la vitesse résultante calculée par la formule de Varignon.</p>' +
    '<svg id="meca-champ-svg" viewBox="0 0 560 330" style="width:100%;max-width:560px;"></svg>' +
    '<div class="controls">' +
    '<div class="control"><label>\\(\\omega\\) : <span id="meca-omega-val"></span> rad/s</label><input type="range" id="meca-omega" min="-4" max="4" step="0.1" value="1"></div>' +
    '<div class="control"><label>\\(v_O\\) : <span id="meca-vo-val"></span> m/s</label><input type="range" id="meca-vo" min="-3" max="3" step="0.1" value="0"></div>' +
    '<div class="control"><label>\\(x\\) : <span id="meca-x-val"></span> m</label><input type="range" id="meca-x" min="-2" max="2" step="0.1" value="1"></div>' +
    '<div class="control"><label>\\(y\\) : <span id="meca-y-val"></span> m</label><input type="range" id="meca-y" min="-2" max="2" step="0.1" value="0.5"></div>' +
    '</div>' +
    '<div class="readout" id="meca-champ-out"></div>';
  const svg = document.getElementById("meca-champ-svg");
  const sOmega = document.getElementById("meca-omega");
  const sVo = document.getElementById("meca-vo");
  const sX = document.getElementById("meca-x");
  const sY = document.getElementById("meca-y");

  function update() {
    const omega = parseFloat(sOmega.value);
    const vO = parseFloat(sVo.value);
    const x = parseFloat(sX.value);
    const y = parseFloat(sY.value);
    document.getElementById("meca-omega-val").textContent = omega.toFixed(1);
    document.getElementById("meca-vo-val").textContent = vO.toFixed(1);
    document.getElementById("meca-x-val").textContent = x.toFixed(1);
    document.getElementById("meca-y-val").textContent = y.toFixed(1);
    const vx = vO - omega * y;
    const vy = omega * x;
    const speed = Math.sqrt(vx * vx + vy * vy);
    const cx = 280;
    const cy = 165;
    const scale = 55;
    const px = cx + x * scale;
    const py = cy - y * scale;
    let dx = vx * 28;
    let dy = -vy * 28;
    const len = Math.sqrt(dx * dx + dy * dy);
    const factor = len > 115 ? 115 / len : 1;
    dx *= factor;
    dy *= factor;
    let drawing = "";
    drawing += '<rect x="70" y="35" width="420" height="260" rx="10" fill="#fbfdff" stroke="#dbe4ee"/>';
    drawing += '<line x1="90" y1="' + cy + '" x2="470" y2="' + cy + '" stroke="#dbe4ee"/>';
    drawing += '<line x1="' + cx + '" y1="45" x2="' + cx + '" y2="285" stroke="#dbe4ee"/>';
    drawing += '<circle cx="' + cx + '" cy="' + cy + '" r="110" fill="rgba(15,111,222,0.07)" stroke="#0f6fde" stroke-width="2"/>';
    drawing += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#1c2733"/>';
    drawing += '<text x="' + (cx + 10) + '" y="' + (cy + 20) + '" font-size="13" fill="#1c2733">O</text>';
    drawing += mecaArrow(cx, cy, px, py, "#0f6fde", 2);
    drawing += '<circle cx="' + px + '" cy="' + py + '" r="7" fill="#17795e" stroke="#fff" stroke-width="2"/>';
    drawing += '<text x="' + (px + 10) + '" y="' + (py - 10) + '" font-size="14" fill="#17795e">P</text>';
    drawing += mecaArrow(px, py, px + dx, py + dy, "#c0392b", 4);
    drawing += '<text x="' + (px + dx + 8) + '" y="' + (py + dy - 8) + '" font-size="13" fill="#c0392b">v_P</text>';
    drawing += '<text x="90" y="55" font-size="13" fill="#5b6b7b">Bleu : OP • Rouge : v_P</text>';
    drawing += '<text x="90" y="280" font-size="13" fill="#5b6b7b">ω = ' + omega.toFixed(1) + ' rad/s • v_O = ' + vO.toFixed(1) + ' m/s</text>';
    svg.innerHTML = drawing;
    document.getElementById("meca-champ-out").innerHTML =
      "Composantes dans le plan : \\(v_{P,x}=v_O-\\omega y\\) = <strong>" + mecaFmt(vx, 2) + " m/s</strong> et \\(v_{P,y}=\\omega x\\) = <strong>" + mecaFmt(vy, 2) + " m/s</strong>.<br>" +
      "Norme : \\(\\|\\vec v_P\\|\\) = <strong>" + mecaFmt(speed, 2) + " m/s</strong>.<br>" +
      "<span class='hint'>La flèche est raccourcie uniquement pour rester lisible si la vitesse est grande ; les valeurs affichées sont exactes. Pour un autre point \\(Q\\), la même construction donne \\(\\vec v_P=\\vec v_Q+\\vec\\Omega\\wedge\\vec{QP}\\).</span>";
    renderMath();
  }

  [sOmega, sVo, sX, sY].forEach(function (slider) {
    slider.addEventListener("input", update);
  });
  update();
}

function initMecaRoulement() {
  const root = document.getElementById("widget-meca-roulement");
  if (!root) return;
  root.innerHTML =
    '<h3>🛞 Roue motorisée : roulement sans glissement</h3>' +
    '<p class="hint">Application du CM6 avec \\(M=2\\) kg et \\(I_\\Delta=kMR^2\\). \\(k=1\\) correspond au cerceau du scan, \\(k=1/2\\) à un cylindre plein. Les valeurs sont des grandeurs algébriques en valeur absolue dans les conventions du CM.</p>' +
    '<svg id="meca-roulement-svg" viewBox="0 0 560 280" style="width:100%;max-width:560px;"></svg>' +
    '<div class="controls">' +
    '<div class="control"><label>Rayon R : <span id="meca-r-val"></span> m</label><input type="range" id="meca-r" min="0.2" max="1.5" step="0.05" value="0.5"></div>' +
    '<div class="control"><label>Couple Γ : <span id="meca-gamma-val"></span> N·m</label><input type="range" id="meca-gamma" min="0" max="10" step="0.1" value="2"></div>' +
    '<div class="control"><label>\\(k=I_\\Delta/(MR^2)\\) : <span id="meca-k-val"></span></label><input type="range" id="meca-k" min="0.2" max="2" step="0.1" value="1"></div>' +
    '<div class="control"><label>Coefficient μ : <span id="meca-mu-val"></span></label><input type="range" id="meca-mu" min="0" max="1.5" step="0.05" value="0.5"></div>' +
    '</div>' +
    '<div class="readout" id="meca-roulement-out"></div>';
  const svg = document.getElementById("meca-roulement-svg");
  const sR = document.getElementById("meca-r");
  const sGamma = document.getElementById("meca-gamma");
  const sK = document.getElementById("meca-k");
  const sMu = document.getElementById("meca-mu");
  const M = 2;
  const g = 9.81;

  function update() {
    const R = parseFloat(sR.value);
    const gamma = parseFloat(sGamma.value);
    const k = parseFloat(sK.value);
    const mu = parseFloat(sMu.value);
    document.getElementById("meca-r-val").textContent = R.toFixed(2);
    document.getElementById("meca-gamma-val").textContent = gamma.toFixed(1);
    document.getElementById("meca-k-val").textContent = k.toFixed(1);
    document.getElementById("meca-mu-val").textContent = mu.toFixed(2);
    const inertia = k * M * R * R;
    const denominator = inertia + M * R * R;
    const dotOmega = gamma / denominator;
    const acceleration = gamma * R / denominator;
    const friction = M * gamma * R / denominator;
    const frictionMax = mu * M * g;
    const noSlip = friction <= frictionMax + 1e-9;
    const cx = 230;
    const cy = 125;
    const radius = 75;
    const contactY = cy + radius;
    let drawing = "";
    drawing += '<rect x="60" y="25" width="440" height="225" rx="10" fill="#fbfdff" stroke="#dbe4ee"/>';
    drawing += '<line x1="85" y1="' + contactY + '" x2="475" y2="' + contactY + '" stroke="#5b6b7b" stroke-width="3"/>';
    drawing += '<circle cx="' + cx + '" cy="' + cy + '" r="' + radius + '" fill="rgba(15,111,222,0.10)" stroke="#0f6fde" stroke-width="3"/>';
    drawing += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + radius) + '" y2="' + cy + '" stroke="#0f6fde" stroke-width="2"/>';
    drawing += '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + contactY + '" stroke="#5b6b7b" stroke-width="2" stroke-dasharray="5 4"/>';
    drawing += '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#1c2733"/>';
    drawing += '<text x="' + (cx + 10) + '" y="' + (cy - 10) + '" font-size="14" fill="#1c2733">C</text>';
    drawing += '<text x="' + (cx + radius - 5) + '" y="' + (cy - 8) + '" font-size="13" fill="#0f6fde">R</text>';
    drawing += '<circle cx="' + cx + '" cy="' + contactY + '" r="7" fill="#c0392b"/>';
    drawing += '<text x="' + (cx + 12) + '" y="' + (contactY + 20) + '" font-size="13" fill="#c0392b">I : v_I = 0</text>';
    drawing += mecaArrow(cx - 20, cy - 95, cx + 95, cy - 95, "#17795e", 4);
    drawing += '<text x="' + (cx + 15) + '" y="' + (cy - 105) + '" font-size="13" fill="#17795e">v_C = ωR</text>';
    drawing += mecaArrow(cx - 5, contactY + 25, cx - 85, contactY + 25, "#b25e09", 3);
    drawing += '<text x="' + (cx - 85) + '" y="' + (contactY + 45) + '" font-size="13" fill="#b25e09">f_s</text>';
    drawing += '<text x="330" y="75" font-size="14" fill="#1c2733">M = 2 kg</text>';
    drawing += '<text x="330" y="100" font-size="14" fill="#1c2733">IΔ = ' + mecaFmt(inertia, 2) + ' kg·m²</text>';
    drawing += '<text x="330" y="125" font-size="14" fill="#1c2733">a_C = ' + mecaFmt(acceleration, 2) + ' m/s²</text>';
    drawing += '<text x="330" y="150" font-size="14" fill="#1c2733">f_s = ' + mecaFmt(friction, 2) + ' N</text>';
    drawing += '<text x="330" y="175" font-size="14" fill="' + (noSlip ? "#17795e" : "#c0392b") + '">' + (noSlip ? "Non-glissement possible" : "Glissement") + '</text>';
    svg.innerHTML = drawing;
    document.getElementById("meca-roulement-out").innerHTML =
      "\\(I_\\Delta=kMR^2\\) = <strong>" + mecaFmt(inertia, 3) + " kg·m²</strong>.<br>" +
      "\\(\\dot\\omega=\\dfrac{\\Gamma}{I_\\Delta+MR^2}\\) = <strong>" + mecaFmt(dotOmega, 3) + " rad/s²</strong> ; " +
      "\\(a_C=\\dfrac{\\Gamma R}{I_\\Delta+MR^2}\\) = <strong>" + mecaFmt(acceleration, 3) + " m/s²</strong>.<br>" +
      "Frottement requis : \\(f_s=\\dfrac{M\\Gamma R}{I_\\Delta+MR^2}\\) = <strong>" + mecaFmt(friction, 3) + " N</strong> ; " +
      "frottement maximal \\(\\mu N=\\mu Mg\\) = <strong>" + mecaFmt(frictionMax, 3) + " N</strong>.<br>" +
      "<strong style=\"color:" + (noSlip ? "var(--green)" : "var(--red)") + ";\">" + (noSlip ? "✓ f_s ≤ μN : le roulement sans glissement est possible." : "✗ f_s > μN : la roue glisse, les équations du roulement sans glissement ne s'appliquent plus.") + "</strong>";
    renderMath();
  }

  [sR, sGamma, sK, sMu].forEach(function (slider) {
    slider.addEventListener("input", update);
  });
  update();
}

document.addEventListener("DOMContentLoaded", function () {
  initMecaChamp();
  initMecaRoulement();
});
