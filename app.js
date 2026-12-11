"use strict";
const $ = (id) => document.getElementById(id),
  cv = $("pic"),
  c = cv.getContext("2d");
const langs = {
  "C#": [
    "cs",
    "using namespace class static void int string bool var if else return new public private foreach in true false null async await",
  ],
  JavaScript: [
    "js",
    "const let var function return if else new class async await for of import export default from true false null undefined",
  ],
  TypeScript: [
    "ts",
    "type interface extends implements public private readonly string boolean number const let function return if else class async await import export from true false null",
  ],
  Python: [
    "py",
    "def class import from as if elif else for in while return print with try except lambda and or not pass True False None",
  ],
  Java: [
    "java",
    "class public private static void int boolean String if else return new import package extends throws for while null true false",
  ],
  "C++": [
    "cpp",
    "include namespace using std class public private int void char bool auto if else for while return new const nullptr",
  ],
  Go: [
    "go",
    "package import func var const if else range for return defer struct type map nil go chan",
  ],
  Rust: [
    "rs",
    "fn let mut pub impl use match if else enum struct for in return self true false",
  ],
  SQL: [
    "sql",
    "select from where insert into update set delete join on group by order asc desc as and or not null create table values limit distinct",
  ],
  Bash: [
    "sh",
    "if then else elif fi for in do done while function echo exit export case esac",
  ],
  JSON: ["json", "true false null"],
  "متن ساده": ["txt", ""],
};
for (const k of Object.keys(langs)) $("lang").add(new Option(k, k));
const colorIds = [
  "surface",
  "ink",
  "keyword",
  "str",
  "num",
  "mutedInk",
  "mark",
  "commentInk",
  "headerInk",
];
[
  "پس‌زمینهٔ داخل پنجره",
  "متن و شناسه‌ها",
  "کلمات کلیدی",
  "رشته‌های متنی",
  "اعداد",
  "شمارهٔ خط و عنوان",
  "پس‌زمینهٔ خط برجسته",
  "توضیحات کد (کامنت)",
  "پس‌زمینهٔ نوار عنوان",
].forEach((title, i) => {
  let label = document.createElement("label"),
    input = document.createElement("input");
  input.type = "color";
  input.id = colorIds[i];
  label.append(title, input);
  $("paletteFields").append(label);
});
const ids = [
    ...colorIds,
    ..."chunk texture imprint d1 d2 d3 shape diam side lang filename code theme bg a b pad size dots shadow focus author note nums fmt quality".split(
      " ",
    ),
  ],
  key = "codeframe-studio-v2";
function snapshot() {
  return Object.fromEntries(
    ids.map((k) => [k, $(k).type === "checkbox" ? $(k).checked : $(k).value]),
  );
}
function restore(s) {
  if (!s || typeof s.code !== "string" || !Object.hasOwn(langs, s.lang))
    throw Error();
  setPalette(Object.hasOwn(palettes, s.theme) ? s.theme : "night");
  $("chunk").value = "0";
  page = 0;
  $("texture").value = "none";
  $("imprint").value = "off";
  for (const k of ["d1", "d2", "d3"]) $(k).value = $(k).defaultValue;
  for (const k of ["shape", "side", "diam"])
    $(k).selectedIndex = k === "diam" ? 1 : 0;
  for (const k of ids) {
    const e = $(k),
      v = s[k];
    if (e.type === "checkbox") {
      if (typeof v === "boolean") e.checked = v;
    } else if (
      typeof v === "string" &&
      (e.tagName !== "SELECT" || [...e.options].some((o) => o.value === v)) &&
      (e.type !== "color" || /^#[\da-f]{6}$/i.test(v))
    )
      e.value = v.slice(0, e.maxLength > 0 ? e.maxLength : 60000);
  }
}
const palettes = {
  night: [
    "#172129",
    "#e2efee",
    "#cca8ff",
    "#a0e5ba",
    "#ffb892",
    "#8da2aa",
    "#30483e",
  ],
  plum: [
    "#30263c",
    "#faf2ff",
    "#eea4e0",
    "#ffd1a0",
    "#9ae2e4",
    "#b9a7c1",
    "#4d3854",
  ],
  paper: [
    "#fffaf0",
    "#2d2a26",
    "#6831a0",
    "#336c32",
    "#a43e1b",
    "#66756a",
    "#f1e4bc",
  ],
};
function setPalette(theme) {
  const p = palettes[theme];
  colorIds.forEach((k, i) => ($(k).value = p[i] || (i === 7 ? p[5] : p[0])));
}
let page = 0;
const looks = {
  tile: [
    "night",
    "#76c9bc",
    "#214c53",
    "#132f34",
    "#f8ce88",
    "#97e1cd",
    "tile",
    "ring",
  ],
  gold: [
    "night",
    "#e3c996",
    "#81623c",
    "#211e19",
    "#ecc87c",
    "#c8dcaa",
    "lines",
    "ring",
  ],
  atlas: [
    "night",
    "#56739e",
    "#162742",
    "#162134",
    "#93cfff",
    "#b1deca",
    "grid",
    "square",
  ],
  press: [
    "paper",
    "#f6ecdf",
    "#cba68b",
    "#fff9ec",
    "#934736",
    "#486749",
    "speck",
    "circle",
  ],
};
function applyLook(k) {
  const [theme, a, b, surface, keyword, str, texture, shape] = looks[k];
  setPalette(theme);
  Object.entries({
    theme,
    a,
    b,
    surface,
    headerInk: surface,
    keyword,
    str,
    texture,
    shape,
    bg: "grad",
    d1: keyword,
    d2: str,
    d3: b,
  }).forEach(([id, v]) => ($(id).value = v));
}
applyLook("gold");
for (const el of document.querySelectorAll("[data-look]"))
  el.onclick = () => {
    applyLook(el.dataset.look);
    changed();
    $("msg").textContent = "قاب «" + el.textContent + "» اعمال شد.";
  };
$("zoom").onclick = () => {
  const on = $("stage").classList.toggle("zoom");
  $("zoom").setAttribute("aria-pressed", on);
  $("zoom").textContent = on ? "نمای کامل" : "نمای نزدیک";
};
try {
  const saved = localStorage.getItem(key);
  if (saved) restore(JSON.parse(saved));
} catch {}
$("resetPalette").onclick = () => {
  setPalette($("theme").value);
  changed();
};
function engraving(mode, w, h) {
  if (mode === "none") return;
  if (mode === "tile") {
    const tile = document.createElement("canvas");
    tile.width = tile.height = 64;
    const t = tile.getContext("2d");
    t.strokeStyle = "rgba(239,236,194,.45)";
    for (const [x, y] of [
      [32, 32],
      [0, 0],
      [0, 64],
      [64, 0],
      [64, 64],
    ]) {
      t.beginPath();
      for (let j = 0; j < 16; j++) {
        const angle = (j * Math.PI) / 8,
          r = j % 2 ? 12 : 21,
          u = x + r * Math.cos(angle),
          v = y + r * Math.sin(angle);
        j ? t.lineTo(u, v) : t.moveTo(u, v);
      }
      t.closePath();
      t.stroke();
      t.strokeRect(x - 5, y - 5, 10, 10);
    }
    c.fillStyle = c.createPattern(tile, "repeat");
    c.fillRect(0, 0, w, h);
    return;
  }
  const tile = document.createElement("canvas");
  tile.width = tile.height = mode === "grid" ? 24 : 12;
  const t = tile.getContext("2d");
  t.strokeStyle = t.fillStyle = "rgba(34,26,18,.20)";
  t.lineWidth = 1;
  t.beginPath();
  if (mode === "lines") {
    t.moveTo(0, 12);
    t.lineTo(12, 0);
  } else if (mode === "grid") {
    t.moveTo(0.5, 24);
    t.lineTo(0.5, 0.5);
    t.lineTo(24, 0.5);
  } else {
    t.arc(6, 6, 1.1, 0, 2 * Math.PI);
    t.fill();
  }
  t.stroke();
  c.fillStyle = c.createPattern(tile, "repeat");
  c.fillRect(0, 0, w, h);
}
function editionId(text) {
  let n = 2166136261;
  for (let i = 0; i < text.length; i++)
    n = Math.imul(n ^ text.charCodeAt(i), 16777619);
  return (n >>> 0).toString(16).toUpperCase().padStart(8, "0");
}
function fa(n) {
  return n.toLocaleString("fa-IR");
}
function render(state, forPage) {
  const s = state || snapshot(),
    p = colorIds.map((k) => s[k]),
    z = +s.size,
    pad = +s.pad,
    lh = Math.ceil(z * 1.6),
    font = z + "px monospace",
    all = s.code.replace(/\t/g, "    ").split("\n"),
    chunk = +s.chunk,
    count = chunk ? Math.ceil(all.length / chunk) : 1,
    idx = Math.min(forPage ?? page, count - 1),
    first = chunk * idx,
    lines = chunk ? all.slice(first, first + chunk) : all,
    slots = chunk || lines.length;
  if (!state) {
    page = idx;
    $("pager").hidden = !chunk;
    $("prev").disabled = !idx;
    $("next").disabled = idx + 1 === count;
    $("pageInfo").textContent = "ورق " + fa(idx + 1) + " از " + fa(count);
  }
  $("b").disabled = s.bg !== "grad";
  $("a").disabled = $("texture").disabled = s.bg === "clear";
  const stop = (t) => {
    cv.hidden = true;
    $("save").disabled = true;
    $("warn").hidden = false;
    $("warn").textContent = t;
    $("info").textContent = "—";
  };
  if (lines.length > 220)
    return stop(
      "۲۲۰ خط بیشتر در تک‌قاب جا نمی‌گیرد. در «دفترِ ورق» برش کد را انتخاب کن.",
    );
  c.font = font;
  const gutter = s.nums ? c.measureText(String(all.length)).width + 21 : 0,
    body = Math.ceil(
      all.reduce(
        (m, l) => Math.max(m, c.measureText(l).width + 50 + gutter),
        350,
      ),
    ),
    w = body + 2 * pad,
    footer =
      (s.note ? 34 : 0) + (s.author ? 28 : 0) + (s.imprint === "off" ? 0 : 43),
    h = 2 * pad + 78 + lh * slots + footer + (chunk ? 29 : 0);
  if (w > 3600)
    return stop(
      "یکی از خط‌ها خیلی بلند است. آن را بشکن یا اندازهٔ نوشته را کمتر کن.",
    );
  const scale = Math.min(+s.quality, Math.sqrt(11000000 / (w * h)), 8000 / h);
  cv.width = Math.round(w * scale);
  cv.height = Math.round(h * scale);
  cv.hidden = false;
  $("save").disabled = false;
  $("warn").hidden = true;
  $("info").textContent = cv.width + " × " + cv.height + " px";
  c.scale(cv.width / w, cv.height / h);
  if (s.bg !== "clear") {
    let g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, s.a);
    g.addColorStop(1, s.bg === "flat" ? s.a : s.b);
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    engraving(s.texture, w, h);
  }
  c.fillStyle = p[0];
  if (s.shadow) {
    c.shadowBlur = 14;
    c.shadowOffsetY = 6;
    c.shadowColor = "#0005";
  }
  c.beginPath();
  c.roundRect(pad, pad, body, h - 2 * pad, 12);
  c.fill();
  c.shadowColor = "transparent";
  c.save();
  c.clip();
  c.fillStyle = p[8];
  c.fillRect(pad, pad, body, 45);
  c.restore();
  c.direction = "ltr";
  const right = s.side === "right",
    r = Number(s.diam) / 2;
  for (const k of ["d1", "d2", "d3", "shape", "diam", "side"])
    $(k).disabled = !s.dots;
  if (s.dots)
    [s.d1, s.d2, s.d3].forEach((v, i) => {
      const start = right ? w - pad - 18 - 2 * (2 * r + 6) : pad + 18,
        x = start + i * (2 * r + 6),
        y = pad + 24;
      c.fillStyle = v;
      c.strokeStyle = v;
      c.lineWidth = 2;
      c.beginPath();
      if (s.shape === "square") c.roundRect(x - r, y - r, 2 * r, 2 * r, r / 3);
      else c.arc(x, y, s.shape === "ring" ? r - 1 : r, 0, Math.PI * 2);
      if (s.shape === "ring") c.stroke();
      else c.fill();
    });
  c.fillStyle = p[5];
  c.font = "14px sans-serif";
  c.textAlign = "center";
  c.fillText(s.filename, pad + body / 2, pad + 29, body - 170);
  c.textAlign = right ? "left" : "right";
  c.fillText(s.lang, right ? pad + 15 : w - pad - 15, pad + 29, 60);
  c.fillStyle = p[6];
  c.fillRect(pad + 12, pad + 45, body - 24, 1);
  const focus = s.focus
    .replace(/[۰-۹]/g, (v) => "۰۱۲۳۴۵۶۷۸۹".indexOf(v))
    .split(/[,،]/)
    .map((x) => x.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/))
    .filter(Boolean);
  const hash = ["Python", "Bash"].includes(s.lang),
    sql = s.lang === "SQL",
    plain = s.lang === "متن ساده",
    words = new Set(langs[s.lang][1].split(" "));
  const rx = new RegExp(
    (hash ? "#.*|" : sql ? "--.*|" : s.lang !== "JSON" ? "//.*|" : "") +
      "\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'|`[^`]*`|[\\p{L}_$][\\p{L}\\p{M}\\d_$]*|\\d+(?:\\.\\d+)?|\\s+|.",
    "gu",
  );
  c.font = font;
  lines.forEach((line, i) => {
    const n = first + i + 1,
      y = pad + 58 + i * lh;
    if (focus.some((m) => n >= +m[1] && n <= +(m[2] || m[1]))) {
      c.fillStyle = p[6];
      c.fillRect(pad + 5, y, body - 10, lh);
      c.fillStyle = p[2];
      c.fillRect(pad + 5, y, 3, lh);
    }
    if (s.nums) {
      c.fillStyle = p[5];
      c.textAlign = "right";
      c.fillText(n, pad + gutter + 4, y + z + 2);
    }
    c.textAlign = "left";
    let x = pad + 24 + gutter;
    for (const t of plain ? [line] : line.match(rx) || []) {
      c.fillStyle = plain
        ? p[1]
        : (hash && t.startsWith("#")) ||
            (sql && t.startsWith("--")) ||
            t.startsWith("//")
          ? p[7]
          : /^["'`]/.test(t)
            ? p[3]
            : /^\d/.test(t)
              ? p[4]
              : words.has(sql ? t.toLowerCase() : t)
                ? p[2]
                : p[1];
      c.fillText(t, x, y + z + 2);
      x += c.measureText(t).width;
    }
  });
  let y = pad + 64 + lh * slots;
  if (chunk) {
    c.textAlign = "left";
    c.fillStyle = p[2];
    c.font = "bold 12px monospace";
    c.fillText(
      "FOLIO  " +
        String(idx + 1).padStart(2, "0") +
        " / " +
        String(count).padStart(2, "0"),
      pad + 20,
      y + 15,
    );
    const bw = Math.min(86, body / 4);
    c.fillStyle = p[6];
    c.fillRect(w - pad - 20 - bw, y + 10, bw, 3);
    c.fillStyle = p[2];
    c.fillRect(w - pad - 20 - bw, y + 10, (bw * (idx + 1)) / count, 3);
    y += 29;
  }
  c.textAlign = "right";
  c.direction = "rtl";
  if (s.note) {
    c.fillStyle = p[6];
    c.fillRect(pad + 14, y, body - 28, 1);
    c.font = "16px sans-serif";
    c.fillStyle = p[1];
    c.fillText(s.note, w - pad - 22, y + 25, body - 44);
    y += 34;
  }
  if (s.author) {
    c.font = "14px sans-serif";
    c.fillStyle = p[5];
    c.fillText("اثر " + s.author, w - pad - 22, y + 20, body - 44);
    y += 28;
  }
  if (s.imprint !== "off") {
    c.direction = "ltr";
    c.fillStyle = p[6];
    c.fillRect(pad + 18, y + 1, body - 36, 1);
    c.textAlign = "left";
    c.font = "bold 16px Georgia,serif";
    c.fillStyle = p[2];
    c.fillText("GR.Frame", pad + 20, y + 27);
    c.fillStyle = p[5];
    c.textAlign = "right";
    c.font = "12px monospace";
    c.fillText(
      (s.imprint === "edition" ? editionId(s.code) + "  /  " : "") +
        "grframe.ir",
      w - pad - 20,
      y + 27,
      body - 150,
    );
  }
}
function changed() {
  render();
  try {
    localStorage.setItem(key, JSON.stringify(snapshot()));
    $("persist").textContent = "پیش‌نویس در همین مرورگر ذخیره شد.";
  } catch {
    $("persist").textContent =
      "ذخیرهٔ خودکار در دسترس نیست؛ از «ذخیرهٔ پروژه» استفاده کن.";
  }
}
let timer;
ids.forEach((k) =>
  $(k).addEventListener("input", () => {
    if (k === "chunk") page = 0;
    if (k === "theme") setPalette($("theme").value);
    if (k === "lang")
      $("filename").value =
        ($("filename").value.replace(/\.[^.]*$/, "") || "Main") +
        "." +
        langs[$("lang").value][0];
    clearTimeout(timer);
    timer = setTimeout(changed, 90);
  }),
);
function download(blob, name) {
  let u = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = u;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 10000);
}
$("save").onclick = () => {
  render();
  if (cv.hidden) return;
  const name =
    ($("filename").value || "frame") +
    (+$("chunk").value ? "-" + String(page + 1).padStart(3, "0") : "");
  cv.toBlob(
    (b) => {
      if (b) download(b, name + "." + b.type.split("/")[1]);
      else $("msg").textContent = "ساخت تصویر ممکن نشد.";
    },
    "image/" + $("fmt").value,
    0.95,
  );
};
$("project").onclick = () =>
  download(
    new Blob([JSON.stringify({ version: 1, settings: snapshot() }, null, 2)], {
      type: "application/json",
    }),
    "GR.Frame-project.json",
  );
$("open").onclick = () => $("upload").click();
$("upload").onchange = async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    if (f.size > 900000) throw Error();
    const data = JSON.parse(await f.text());
    if (data.version !== 1) throw Error();
    restore(data.settings);
    changed();
    $("msg").textContent = "پروژه باز شد.";
  } catch {
    $("msg").textContent = "این فایل پروژهٔ معتبر قاب کد نیست.";
  }
  e.target.value = "";
};
let signatureTimer;
$("signature").onclick = function () {
  const on = this.getAttribute("aria-pressed") !== "true";
  this.setAttribute("aria-pressed", String(on));
  clearTimeout(signatureTimer);
  this.classList.add("changing");
  signatureTimer = setTimeout(
    () => {
      $("signature-name").textContent = on ? "حسین رسولی" : "Golden Rakham";
      this.classList.remove("changing");
    },
    matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 150,
  );
};
$("prev").onclick = () => {
  page--;
  render();
};
$("next").onclick = () => {
  page++;
  render();
};
// Uncompressed ZIP: images are already compressed. Use local headers + central directory.
const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let j = 0; j < 8; j++) n = (n >>> 1) ^ (n & 1 ? 0xedb88320 : 0);
  return n >>> 0;
});
function imageZip(entries) {
  const parts = [],
    central = [];
  let offset = 0,
    total = 0;
  const header = (n) => {
    const b = new Uint8Array(n),
      d = new DataView(b.buffer);
    return {
      b,
      u16: (k, v) => d.setUint16(k, v, true),
      u32: (k, v) => d.setUint32(k, v, true),
    };
  };
  for (const [name, data] of entries) {
    const fn = new TextEncoder().encode(name);
    let crc = 0xffffffff;
    for (const byte of data) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 255];
    crc ^= 0xffffffff;
    const h = header(30),
      d = header(46);
    h.u32(0, 0x04034b50);
    h.u16(4, 20);
    h.u16(12, 33);
    h.u32(14, crc);
    h.u32(18, data.length);
    h.u32(22, data.length);
    h.u16(26, fn.length);
    d.u32(0, 0x02014b50);
    d.u16(4, 20);
    d.u16(6, 20);
    d.u16(14, 33);
    d.u32(16, crc);
    d.u32(20, data.length);
    d.u32(24, data.length);
    d.u16(28, fn.length);
    d.u32(42, offset);
    parts.push(h.b, fn, data);
    central.push(d.b, fn);
    offset += 30 + fn.length + data.length;
    total += 46 + fn.length;
  }
  const end = header(22);
  end.u32(0, 0x06054b50);
  end.u16(8, entries.length);
  end.u16(10, entries.length);
  end.u32(12, total);
  end.u32(16, offset);
  return new Blob([...parts, ...central, end.b], { type: "application/zip" });
}
$("bundle").onclick = async () => {
  const s = snapshot(),
    n = Math.ceil(s.code.split("\n").length / +s.chunk);
  if (n > 80) {
    $("msg").textContent =
      "هر دفتر تا ۸۰ ورق جا دارد. برش بزرگ‌تری انتخاب کن یا کد را به چند پروژه تقسیم کن.";
    return;
  }
  clearTimeout(timer);
  changed();
  const lock = document.querySelectorAll(".grid > section, .editions");
  lock.forEach((el) => (el.inert = true));
  const entries = [];
  let bytes = 0;
  try {
    for (let i = 0; i < n; i++) {
      $("msg").textContent =
        "در حال آماده‌سازی ورق " + fa(i + 1) + " از " + fa(n) + "…";
      render(s, i);
      if (cv.hidden) throw Error($("warn").textContent);
      const blob = await new Promise((resolve) =>
        cv.toBlob(resolve, "image/" + s.fmt, 0.95),
      );
      if (!blob) throw Error();
      bytes += blob.size;
      if (bytes > 96 * 1024 * 1024)
        throw Error("حجم دفتر زیاد است؛ مقیاس کوچک‌تر یا WebP را انتخاب کن.");
      entries.push([
        "folio-" +
          String(i + 1).padStart(3, "0") +
          "." +
          blob.type.split("/")[1],
        new Uint8Array(await blob.arrayBuffer()),
      ]);
    }
    download(imageZip(entries), (s.filename || "GR.Frame") + "-folio.zip");
    $("msg").textContent =
      "دفتر آماده شد؛ تصاویر به ترتیب ورق شماره‌گذاری شده‌اند.";
  } catch (e) {
    $("msg").textContent =
      e.message || "ساخت دفتر ممکن نشد. مقیاس کوچک‌تری انتخاب کن.";
  } finally {
    lock.forEach((el) => (el.inert = false));
    render();
    $("bundle").focus({ preventScroll: true });
  }
};
render();
