// net/world-registry.js
import { createHmac } from "node:crypto";
var endpoint = "https://zexio-the-last-dose.actual-enter-6848.chatgpt.site/api/world-state";
function registry(secret2 = process.env.ZX_WORLD_REGISTRY, send = fetch) {
  if (!secret2) return null;
  if (!/^[a-f0-9]{64}$/.test(secret2)) throw Error("Registro sin configurar");
  let mac = (s) => createHmac("sha256", secret2).update(s).digest("hex");
  return async function(uuid, remove = !1) {
    let stamp = String(Math.floor(Date.now() / 1e3)), id = mac("world/" + uuid), action = remove ? "retire" : "check", signature = mac([action, id, stamp].join("/")), res = await send(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "X-Zexio-Seal": signature }, body: JSON.stringify({ id, action, stamp }), redirect: "error", signal: AbortSignal.timeout(4900) });
    if (res.status !== 200) throw Error("Registro no disponible");
    let data = await res.json();
    if (typeof data.retired != "boolean" || remove && !data.retired) throw Error("Registro inesperado");
    return data.retired;
  };
}

// net/discovery.js
import { randomBytes as randomBytes2 } from "node:crypto";

// game/mainland.js
var mainlandShore = [
  [-540, 20],
  [-637, 20],
  [-666, 38],
  [-693, 137],
  [-648, 251],
  [-685, 398],
  [-857, 453],
  [-936, 642],
  [-819, 748],
  [-688, 815],
  [-735, 1050],
  [-967, 1211],
  [-1102, 1174],
  [-1238, 1329],
  [-1183, 1457],
  [-1020, 1503],
  [-1083, 1744],
  [-1324, 1912],
  [-1577, 1870],
  [-1713, 2094],
  [-1946, 2051],
  [-2114, 1936],
  [-2214, 1678],
  [-2319, 1657],
  [-2386, 1883],
  [-2642, 2002],
  [-2702, 2192],
  [-2951, 2275],
  [-3154, 2170],
  [-3319, 1905],
  [-3461, 1814],
  [-3608, 1873],
  [-3690, 2064],
  [-3998, 2088],
  [-4211, 1916],
  [-4168, 1750],
  [-4368, 1537],
  [-4586, 1542],
  [-4835, 1450],
  [-5011, 1178],
  [-4875, 1e3],
  [-4710, 969],
  [-4488, 680],
  [-4524, 592],
  [-4736, 772],
  [-4928, 759],
  [-5121, 482],
  [-5089, 206],
  [-4928, 81],
  [-5013, -137],
  [-4901, -304],
  [-4779, -359],
  [-4719, -581],
  [-4852, -797],
  [-4797, -1151],
  [-4583, -1329],
  [-4471, -1572],
  [-4207, -1677],
  [-4055, -1611],
  [-3920, -1761],
  [-3766, -2046],
  [-3490, -2111],
  [-3279, -1993],
  [-3166, -1776],
  [-3028, -1647],
  [-2874, -1784],
  [-2727, -2150],
  [-2489, -2292],
  [-2310, -2175],
  [-2240, -1973],
  [-2059, -1812],
  [-1829, -1874],
  [-1571, -1711],
  [-1495, -1500],
  [-1300, -1476],
  [-1122, -1625],
  [-869, -1488],
  [-784, -1246],
  [-875, -1086],
  [-1067, -1024],
  [-1130, -869],
  [-891, -805],
  [-785, -619],
  [-635, -556],
  [-604, -357],
  [-704, -245],
  [-666, -109],
  [-640, 6],
  [-538, 6]
], biomes = {
  bosque: ["Bosque atl\xE1ntico", 7901270],
  pinar: ["Pinar alto", 6389870],
  sierra: ["Sierra", 8680039],
  costa: ["Costa", 5408900],
  paramo: ["P\xE1ramo", 12296557],
  vega: ["Vega", 7640909],
  ruina: ["Pol\xEDgono", 11166788],
  valle: ["Valle", 9601876]
}, nodes = [
  ["El Desfiladero", -822, 12, "pinar", "Vigilancia del paso"],
  // 0
  ["Cala Perdida", -915, -462, "costa", "Aduana del norte"],
  ["Balneario", -1389, -897, "bosque", "Pabell\xF3n termal"],
  ["Puerto Blanco", -1136, -1323, "costa", "Capitan\xEDa"],
  ["Campo de Abril", -1742, -1297, "vega", "Granero de Abril"],
  ["Alto del Cuervo", -1885, -1669, "sierra", "Baliza norte"],
  ["Santa Cruz", -2331, -1540, "paramo", "Convento"],
  ["La Ant\xE1rtida", -2494, -2018, "sierra", "Base glacial"],
  ["Hoces de L\xFAa", -2990, -1381, "bosque", "Centro de fauna"],
  ["Minas del Ocaso", -3474, -1624, "sierra", "Pozo de descenso"],
  ["El Centinela", -3676, -1900, "sierra", "Radar de cumbre"],
  //10
  ["San Telmo", -4090, -1327, "costa", "Dique de carga"],
  ["F\xE1brica de Sal", -4532, -998, "ruina", "Secadero de sal"],
  ["Presa del Norte", -3690, -913, "ruina", "Turbina norte"],
  ["Loma del Viento", -3191, -771, "paramo", "Generador de loma"],
  ["Torre de Brea", -2497, -956, "bosque", "Guardia de Brea"],
  ["El Silo", -1963, -749, "vega", "Cooperativa"],
  ["Cementerio Real", -1468, -378, "valle", "Capilla del rey"],
  ["Colinas de Fuego", -2063, -147, "ruina", "Brigada de incendios"],
  ["Nuevo Horizonte", -2799, -257, "valle", "Intercambiador"],
  ["Las Agujas", -3527, -403, "sierra", "Telef\xE9rico"],
  //20
  ["Ca\xF1\xF3n de Hierro", -4117, -521, "ruina", "Fundici\xF3n de hierro"],
  ["Varadero", -4540, -208, "costa", "Varadero seco"],
  ["Isla Negra", -4728, 381, "costa", "Faro negro"],
  ["Casa del Eco", -4140, 186, "bosque", "Archivo de campo"],
  ["Ciudad Hundida", -3376, 178, "ruina", "Hotel Pac\xEDfico"],
  ["Umbral", -2558, 424, "bosque", "Aduana forestal"],
  ["Campo Siete", -1857, 435, "paramo", "Torre de vuelo"],
  ["Lago de Ceniza", -1294, 212, "pinar", "Centro de rescate"],
  ["Cabo Verde", -1019, 936, "costa", "Guardacostas"],
  ["V\xEDa Muerta", -1601, 929, "ruina", "Taller del convoy"],
  //30
  ["Los Girasoles", -2177, 1067, "vega", "Molino de aceite"],
  ["Barranco Seco", -2780, 1022, "paramo", "Linde del barranco"],
  ["Bosque Inm\xF3vil", -3430, 775, "pinar", "Caba\xF1a de caza"],
  ["Los N\xE1ufragos", -3976, 876, "costa", "Hospital de costa"],
  ["Puerto Rojo", -4654, 1195, "costa", "Lonja roja"],
  ["Villa Victoria", -3995, 1449, "vega", "Casa consistorial"],
  ["Punta Espera", -3814, 1831, "costa", "Radio de socorro"],
  ["Lomas del Sur", -3319, 1437, "sierra", "Observatorio sur"],
  ["\xDAltima Frontera", -2929, 1994, "sierra", "Refugio de cumbre"],
  ["El Cruce", -2644, 1527, "valle", "Estaci\xF3n de servicio"],
  //40
  ["Vega de Ana", -1899, 1613, "vega", "Huerta de Ana"],
  ["Las Ballenas", -1362, 1630, "costa", "Casa de mareas"],
  ["Agua Clara", -1442, 679, "valle", "Planta de filtrado"],
  ["Campo Once", -2301, 9, "paramo", "Parada del p\xE1ramo"],
  ["Arboleda", -3054, 561, "bosque", "Observaci\xF3n de aves"],
  ["Los Sauces", -3833, -55, "bosque", "Casa de le\xF1adores"],
  ["Mirador de Jon\xE1s", -1065, -172, "pinar", "Mirador de Jon\xE1s"]
], townships = nodes.map(([name2, x, z, biome, label2], id) => ({
  name: name2,
  x,
  z,
  biome,
  label: label2,
  id,
  zone: id + 31,
  color: biomes[biome][1]
})), corridorLinks = [
  [[-514, 11], [-540, 13], [-637, 13], [-699, 13], 0, 28, 27, 44, 19, 25, 46, 24, 23],
  [0, 1, 17, 2, 3, 4, 5, 6, 7],
  [6, 8, 9, 10],
  [9, 11, 12, 22, 23],
  [1, 2, 4, 16, 15, 14, 13, 11],
  [17, 16, 6],
  [17, 18, 19, 20, 21, 22],
  [12, 21, 13, 9],
  [13, 20, 46, 21],
  [20, 14, 8, 15, 6],
  [15, 19, 26, 27, 18, 16],
  [25, 33, 38, 39, 40, 41, 42],
  [24, 34, 35, 36, 37],
  [34, 33, 45, 26, 32, 31, 30, 29],
  [36, 38, 40, 32, 33],
  [28, 43, 29],
  [28, 17, 47, 0],
  [18, 44],
  [23, 34, 36],
  [25, 45, 32],
  [26, 31, 41],
  [42, 30, 43, 27],
  [27, 30],
  [47, 1]
];
function path(control, index) {
  let knots = control.map((id) => typeof id == "number" ? [townships[id].x, townships[id].z] : id), route2 = [];
  for (let i = 1; i < knots.length; i++) {
    let [x, z] = knots[i - 1], [u, v2] = knots[i], len = Math.hypot(u - x, v2 - z), prev = knots[i - 2] || knots[i - 1], next = knots[i + 1] || knots[i], count = Math.ceil(len / 8), straight = x > -660 && u > -670, bend = straight ? 0 : Math.min(56, len * 0.087) * Math.sin(17 * i + index * 3.1);
    for (let j = 0; j < count; j++) {
      let t = j / count, f = t * t * (3 - 2 * t), a = (t ** 3 - 2 * t * t + t) * 0.46, b = (t ** 3 - t * t) * 0.46, sway = bend * Math.sin(t * Math.PI * 2) * Math.sin(Math.PI * t) ** 2;
      straight ? route2.push([x + (u - x) * t, z + (v2 - z) * t]) : route2.push([
        x + (u - x) * f + a * (u - prev[0]) + b * (next[0] - x) - sway * (v2 - z) / len,
        z + (v2 - z) * f + a * (v2 - prev[1]) + b * (next[1] - z) + sway * (u - x) / len
      ]);
    }
  }
  return route2.push(knots.at(-1)), route2;
}
var arteries = corridorLinks.map(path), arteryWidth = (i) => i === 0 ? 7.2 : i < 5 ? 6.4 : i < 17 ? 5.22 : 4.15, continentBounds = Object.freeze({ left: -5122, right: 201, top: -2293, bottom: 2276 }), causeway = (x, z) => x <= -538 && x >= -642 && z > 6 && z < 20;
function extendShore(points) {
  let at = points.findIndex(([x, z]) => x === -543 && z === 14);
  return points.slice(0, at).concat(mainlandShore, points.slice(at + 1));
}

// game/creative/ground.js
var surfaces = {
  prado: "Pradera",
  arena: "Arena",
  hormigon: "Hormig\xF3n",
  barro: "Tierra",
  nieve: "Nieve",
  piedra: "Piedra",
  asfalto: "Asfalto",
  musgo: "Musgo"
}, pigments = Object.keys(surfaces);
var clamp = (v2, l, h) => Math.max(l, Math.min(h, v2)), grids = /* @__PURE__ */ new WeakMap(), encode = (b) => btoa(String.fromCharCode(...b)), decode = (s, n, label2) => {
  if (typeof s != "string" || s.length !== Math.ceil(n / 3) * 4 || !/^[a-zA-Z0-9+/]+={0,2}$/.test(s))
    throw Error("mapa." + label2 + " \xB7 malla no v\xE1lida");
  let b = Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  if (b.length !== n || encode(b) !== s) throw Error("mapa." + label2 + " \xB7 longitud incorrecta");
  return b;
};
function terrain(map) {
  let g2 = grids.get(map);
  if (g2) return g2;
  let h = new Float32Array(9409).fill(map.nivel), color = new Uint8Array(9409).fill(pigments.indexOf(map.piso));
  if (map.alturas != null) {
    let src = decode(map.alturas, 9409, "alturas");
    for (let i = 0; i < 9409; i++) {
      if (src[i] < 10 || src[i] > 220)
        throw Error("mapa.alturas \xB7 fuera del intervalo 1 a 22 m");
      h[i] = src[i] / 10;
    }
  }
  if (map.tintes != null) {
    let src = decode(map.tintes, Math.ceil(4704.5), "tintes");
    for (let i = 0; i < 9409; i++)
      if (color[i] = src[i >> 1] >> i % 2 * 4 & 15, color[i] >= pigments.length) throw Error("mapa.tintes \xB7 \xEDndice de superficie no v\xE1lido");
  }
  return g2 = { h, color, step: map.lado / 96, half: map.lado / 2, revision: 0 }, grids.set(map, g2), g2;
}
function storeTerrain(map) {
  let g2 = terrain(map), h = new Uint8Array(9409), paint = new Uint8Array(Math.ceil(9409 / 2)), changed = !1, painted = !1, def = pigments.indexOf(map.piso);
  for (let i = 0; i < 9409; i++)
    h[i] = Math.round(g2.h[i] * 10), h[i] !== Math.round(map.nivel * 10) && (changed = !0), g2.h[i] = h[i] / 10, g2.color[i] !== def && (painted = !0), paint[i >> 1] |= g2.color[i] << i % 2 * 4;
  return changed ? map.alturas = encode(h) : delete map.alturas, painted ? map.tintes = encode(paint) : delete map.tintes, ++g2.revision, map;
}
function sample(g2, x, z) {
  let u = clamp((x + g2.half) / g2.step, 0, 95.999999), v2 = clamp((z + g2.half) / g2.step, 0, 96 - 1e-6), i = u | 0, j = v2 | 0, a = u - i, b = v2 - j, o = j * 97 + i, h = g2.h;
  if (a + b <= 1) return h[o] + (h[o + 1] - h[o]) * a + (h[o + 97] - h[o]) * b;
  let d = h[o + 97 + 1];
  return d + (h[o + 97] - d) * (1 - a) + (h[o + 1] - d) * (1 - b);
}
var ground = (map, x, z) => sample(terrain(map), x, z);
function worldHeight(w, x, z) {
  let map = w?.mod?.mapa;
  return map ? ground(map, x, z - 8192) : 0;
}
function groundPaint(map, x, z) {
  let g2 = terrain(map), l = (val) => clamp(Math.round((val + g2.half) / g2.step), 0, 96);
  return pigments[g2.color[l(x) + 97 * l(z)]];
}
function sculpt(map, x, z, radius2, tool, amount, level, paint) {
  let g2 = terrain(map), s = g2.step, h = g2.h, r = Math.max(radius2, s * 0.84), u = (x + g2.half) / s, v2 = (z + g2.half) / s, j0 = Math.max(0, Math.floor(v2 - r / s)), j1 = Math.min(96, Math.ceil(v2 + r / s)), i0 = Math.max(0, Math.floor(u - r / s)), i1 = Math.min(96, Math.ceil(u + r / s)), src = tool === "alisar" ? h.slice() : null, target = clamp(level ?? map.nivel, 1, 22), tint = pigments.indexOf(paint), touched = !1;
  for (let j = j0; j <= j1; j++)
    for (let i = i0; i <= i1; i++) {
      let k = i + j * 97, d = ((u - i) ** 2 + (v2 - j) ** 2) * s * s / (r * r);
      if (d >= 1) continue;
      let f = (1 - d) ** 2, delta = amount * f, prev = h[k];
      if (tool === "pintar") {
        tint >= 0 && d <= 0.89 && g2.color[k] !== tint && (g2.color[k] = tint, touched = !0);
        continue;
      }
      let val = prev;
      if (tool === "elevar" || tool === "descender") val += tool === "elevar" ? delta : -delta;
      else if (tool === "nivelar" || tool === "restaurar") {
        let diff = (tool === "nivelar" ? target : map.nivel) - prev;
        val += clamp(diff, -delta, delta);
      } else if (src) {
        let n = (src[k + (i > 0 ? -1 : 0)] + src[k + (i < 96 ? 1 : 0)] + src[k + (j > 0 ? -97 : 0)] + src[k + (j < 96 ? 97 : 0)]) / 4;
        val += (n - prev) * Math.min(1, delta * 1.72);
      }
      h[k] = clamp(val, 1, 22), touched ||= h[k] !== prev;
    }
  return touched && ++g2.revision, touched;
}
function fromLocal(map, p) {
  return map ? { ...p, z: p.z + 8192 } : p;
}
function localDistance(map, a, b) {
  return Math.hypot(a.x - b.x, a.z + (map ? 8192 : 0) - b.z);
}

// game/atlas-plots.js
var villages = [
  [0, -819, 26, 0],
  [1, -904, -472, 0],
  [2, -1406, -892, 0],
  [3, -1129, -1336, 0],
  [4, -1738, -1310, 0],
  [5, -1888, -1683, 0],
  [6, -2321, -1551, 0],
  [7, -2495, -2031, 0],
  [8, -2992, -1396, 0],
  [9, -3468, -1638, 0],
  [10, -3672, -1912, 0],
  [11, -4098, -1338, 0],
  [12, -4545, -1008, 0],
  [13, -3669, -917, 0],
  [14, -3177, -761, 0],
  [15, -2501, -971, 0],
  [16, -1959, -768, 0],
  [17, -1461, -398, 0],
  [18, -2080, -156, 0],
  [19, -2784, -270, 0],
  [20, -3542, -394, 0],
  [21, -4122, -536, 0],
  [22, -4553, -213, 0],
  [23, -4727, 396, 0],
  [24, -4148, 174, 0],
  [25, -3377, 164, 0],
  [26, -2573, 429, 0],
  [27, -1862, 415, 0],
  [28, -1280, 221, 0],
  [29, -1008, 944, 0],
  [30, -1585, 938, 0],
  [31, -2186, 1080, 0],
  [32, -2790, 1032, 0],
  [33, -3444, 767, 0],
  [34, -3997, 878, 0],
  [35, -4667, 1197, 0],
  [36, -4e3, 1463, 0],
  [37, -3806, 1841, 0],
  [38, -3311, 1421, 0],
  [39, -2933, 2006, 0],
  [40, -2636, 1539, 0],
  [41, -1899, 1626, 0],
  [42, -1366, 1642, 0],
  [43, -1454, 688, 0],
  [44, -2308, 22, 0],
  [45, -3047, 544, 0],
  [46, -3827, -41, 0],
  [47, -1072, -161, 0],
  [0, -854, 8, "Senderistas \xB7 01"],
  [0, -788, 15, "Caba\xF1a \xB7 01"],
  [1, -911, -440, "La sirena \xB7 02"],
  [1, -941, -449, "Repuestos \xB7 02"],
  [1, -934, -499, "Tienda de buceo \xB7 02"],
  [2, -1392, -927, "Casa de gu\xEDas \xB7 03"],
  [2, -1357, -896, "Taller forestal \xB7 03"],
  [2, -1380, -866, "Farmacia \xB7 03"],
  [2, -1358, -925, "Albergue \xB7 03"],
  [3, -1150, -1299, "Tienda de buceo \xB7 04"],
  [3, -1115, -1305, "Librer\xEDa \xB7 04"],
  [4, -1773, -1293, "Colmado \xB7 05"],
  [4, -1707, -1305, "Reparto \xB7 05"],
  [4, -1752, -1264, "Oficina de riego \xB7 05"],
  [5, -1897, -1658, "Control de nieve \xB7 06"],
  [5, -1850, -1663, "Taller de rescate \xB7 06"],
  [5, -1917, -1686, "Casa del gu\xEDa \xB7 06"],
  [5, -1868, -1638, "Hostal \xB7 06"],
  [6, -2362, -1544, "Alojamiento \xB7 07"],
  [6, -2352, -1516, "Estaci\xF3n postal \xB7 07"],
  [7, -2475, -2001, "Casa del gu\xEDa \xB7 08"],
  [7, -2507, -1991, "Hostal \xB7 08"],
  [7, -2471, -1974, "Control de nieve \xB7 08"],
  [8, -2967, -1363, "Farmacia \xB7 09"],
  [8, -2962, -1400, "Albergue \xB7 09"],
  [8, -3022, -1401, "Casa de gu\xEDas \xB7 09"],
  [8, -3027, -1369, "Taller forestal \xB7 09"],
  [9, -3467, -1600, "Control de nieve \xB7 10"],
  [9, -3501, -1627, "Taller de rescate \xB7 10"],
  [10, -3683, -1879, "Taller de rescate \xB7 11"],
  [10, -3650, -1884, "Casa del gu\xEDa \xB7 11"],
  [10, -3676, -1854, "Hostal \xB7 11"],
  [11, -4065, -1321, "Tienda de buceo \xB7 12"],
  [11, -4069, -1355, "Librer\xEDa \xB7 12"],
  [11, -4084, -1291, "La sirena \xB7 12"],
  [11, -4128, -1325, "Repuestos \xB7 12"],
  [12, -4513, -1e3, "Chatarrer\xEDa \xB7 13"],
  [12, -4534, -1033, "Patio de motores \xB7 13"],
  [13, -3718, -913, "Patio de motores \xB7 14"],
  [13, -3691, -882, "Bar de guardia \xB7 14"],
  [13, -3697, -945, "Nave de env\xEDos \xB7 14"],
  [14, -3220, -783, "Alojamiento \xB7 15"],
  [14, -3164, -788, "Estaci\xF3n postal \xB7 15"],
  [14, -3217, -754, "Taller de radio \xB7 15"],
  [14, -3194, -809, "Dep\xF3sito \xB7 15"],
  [15, -2519, -939, "Taller forestal \xB7 16"],
  [15, -2463, -942, "Farmacia \xB7 16"],
  [16, -1988, -758, "Colmado \xB7 17"],
  [16, -1937, -741, "Reparto \xB7 17"],
  [16, -1984, -727, "Oficina de riego \xB7 17"],
  [17, -1454, -353, "Mercado \xB7 18"],
  [17, -1498, -381, "Panader\xEDa \xB7 18"],
  [17, -1489, -353, "Ambulatorio \xB7 18"],
  [17, -1432, -394, "Tienda \xB7 18"],
  [18, -2045, -135, "Bar de guardia \xB7 19"],
  [18, -2078, -124, "Nave de env\xEDos \xB7 19"],
  [19, -2813, -271, "Ambulatorio \xB7 20"],
  [19, -2815, -237, "Tienda \xB7 20"],
  [19, -2784, -224, "Mercado \xB7 20"],
  [20, -3540, -422, "Hostal \xB7 21"],
  [20, -3498, -410, "Control de nieve \xB7 21"],
  [20, -3519, -368, "Taller de rescate \xB7 21"],
  [20, -3511, -435, "Casa del gu\xEDa \xB7 21"],
  [21, -4124, -504, "Patio de motores \xB7 22"],
  [21, -4092, -506, "Bar de guardia \xB7 22"],
  [22, -4522, -196, "Repuestos \xB7 23"],
  [22, -4552, -239, "Tienda de buceo \xB7 23"],
  [22, -4561, -178, "Librer\xEDa \xB7 23"],
  [23, -4736, 353, "Tienda de buceo \xB7 24"],
  [23, -4702, 359, "Librer\xEDa \xB7 24"],
  [23, -4692, 388, "La sirena \xB7 24"],
  [23, -4697, 415, "Repuestos \xB7 24"],
  [24, -4154, 209, "Farmacia \xB7 25"],
  [24, -4108, 189, "Albergue \xB7 25"],
  [25, -3348, 185, "Patio de motores \xB7 26"],
  [25, -3367, 210, "Bar de guardia \xB7 26"],
  [25, -3406, 193, "Nave de env\xEDos \xB7 26"],
  [26, -2529, 420, "Casa de gu\xEDas \xB7 27"],
  [26, -2568, 390, "Taller forestal \xB7 27"],
  [26, -2575, 457, "Farmacia \xB7 27"],
  [26, -2603, 420, "Albergue \xB7 27"],
  [27, -1860, 457, "Estaci\xF3n postal \xB7 28"],
  [27, -1831, 423, "Taller de radio \xB7 28"],
  [28, -1315, 195, "Senderistas \xB7 29"],
  [28, -1292, 246, "Caba\xF1a \xB7 29"],
  [28, -1284, 177, "La despensa \xB7 29"],
  [29, -1019, 919, "La sirena \xB7 30"],
  [29, -1045, 946, "Repuestos \xB7 30"],
  [29, -1048, 909, "Tienda de buceo \xB7 30"],
  [29, -1074, 941, "Librer\xEDa \xB7 30"],
  [30, -1625, 917, "Bar de guardia \xB7 31"],
  [30, -1615, 944, "Nave de env\xEDos \xB7 31"],
  [31, -2160, 1050, "Casa rural \xB7 32"],
  [31, -2155, 1080, "Colmado \xB7 32"],
  [31, -2172, 1105, "Reparto \xB7 32"],
  [32, -2760, 1019, "Taller de radio \xB7 33"],
  [32, -2764, 994, "Dep\xF3sito \xB7 33"],
  [32, -2819, 1019, "Alojamiento \xB7 33"],
  [32, -2772, 1057, "Estaci\xF3n postal \xB7 33"],
  [33, -3445, 792, "Caba\xF1a \xB7 34"],
  [33, -3413, 797, "La despensa \xB7 34"],
  [34, -3956, 861, "Repuestos \xB7 35"],
  [34, -3951, 889, "Tienda de buceo \xB7 35"],
  [34, -3985, 911, "Librer\xEDa \xB7 35"],
  [35, -4657, 1171, "Tienda de buceo \xB7 36"],
  [35, -4660, 1222, "Librer\xEDa \xB7 36"],
  [35, -4621, 1186, "La sirena \xB7 36"],
  [35, -4619, 1214, "Repuestos \xB7 36"],
  [36, -3975, 1437, "Colmado \xB7 37"],
  [36, -4007, 1423, "Reparto \xB7 37"],
  [37, -3806, 1814, "La sirena \xB7 38"],
  [37, -3839, 1819, "Repuestos \xB7 38"],
  [37, -3820, 1789, "Tienda de buceo \xB7 38"],
  [38, -3334, 1453, "Taller de rescate \xB7 39"],
  [38, -3341, 1422, "Casa del gu\xEDa \xB7 39"],
  [38, -3287, 1454, "Hostal \xB7 39"],
  [38, -3282, 1425, "Control de nieve \xB7 39"],
  [39, -2933, 1979, "Casa del gu\xEDa \xB7 40"],
  [39, -2898, 2001, "Hostal \xB7 40"],
  [40, -2653, 1514, "Tienda \xB7 41"],
  [40, -2606, 1528, "Mercado \xB7 41"],
  [40, -2639, 1489, "Panader\xEDa \xB7 41"],
  [41, -1881, 1601, "Reparto \xB7 42"],
  [41, -1870, 1626, "Oficina de riego \xB7 42"],
  [41, -1931, 1623, "Casa rural \xB7 42"],
  [41, -1898, 1575, "Colmado \xB7 42"],
  [42, -1389, 1609, "Repuestos \xB7 43"],
  [42, -1396, 1644, "Tienda de buceo \xB7 43"],
  [43, -1414, 695, "Ambulatorio \xB7 44"],
  [43, -1449, 714, "Tienda \xB7 44"],
  [43, -1435, 646, "Mercado \xB7 44"],
  [44, -2299, -16, "Taller de radio \xB7 45"],
  [44, -2266, 12, "Dep\xF3sito \xB7 45"],
  [44, -2337, 9, "Alojamiento \xB7 45"],
  [44, -2270, -22, "Estaci\xF3n postal \xB7 45"],
  [45, -3058, 581, "Albergue \xB7 46"],
  [45, -3028, 569, "Casa de gu\xEDas \xB7 46"],
  [46, -3807, -67, "Casa de gu\xEDas \xB7 47"],
  [46, -3856, -38, "Taller forestal \xB7 47"],
  [46, -3849, -89, "Farmacia \xB7 47"],
  [47, -1070, -194, "Parque de bomberos \xB7 48"],
  [47, -1041, -179, "Senderistas \xB7 48"],
  [47, -1101, -175, "Caba\xF1a \xB7 48"],
  [47, -1043, -140, "La despensa \xB7 48"],
  [28, -1569, 326, "Apeadero 1 \xB7 13"],
  [44, -2127, 152, "Apeadero 1 \xB7 21"],
  [19, -3090, -72, "Apeadero 1 \xB7 33"],
  [24, -4361, 248, "Apeadero 1 \xB7 48"],
  [1, -876, -276, "Apeadero 2 \xB7 5"],
  [17, -1502, -589, "Apeadero 2 \xB7 15"],
  [4, -1844, -1452, "Apeadero 2 \xB7 32"],
  [6, -2480, -1445, "Apeadero 3 \xB7 3"],
  [10, -3598, -1752, "Apeadero 3 \xB7 16"],
  [11, -3959, -1364, "Apeadero 4 \xB7 8"],
  [12, -4531, -851, "Apeadero 4 \xB7 16"],
  [22, -4616, 20, "Apeadero 4 \xB7 25"],
  [2, -1159, -737, "Apeadero 5 \xB7 6"],
  [16, -1863, -848, "Apeadero 5 \xB7 19"],
  [15, -2635, -923, "Apeadero 5 \xB7 27"],
  [14, -3420, -826, "Apeadero 5 \xB7 36"],
  [17, -1585, -502, "Apeadero 6 \xB7 4"],
  [15, -2186, -1154, "Apeadero 6 \xB7 13"],
  [44, -2405, -194, "Apeadero 7 \xB7 12"],
  [20, -3176, -319, "Apeadero 7 \xB7 20"],
  [22, -4339, -373, "Apeadero 7 \xB7 32"],
  [13, -3820, -675, "Apeadero 8 \xB7 12"],
  [13, -3618, -772, "Apeadero 9 \xB7 3"],
  [14, -3341, -634, "Apeadero 10 \xB7 5"],
  [8, -3032, -1222, "Apeadero 10 \xB7 12"],
  [15, -2391, -1169, "Apeadero 10 \xB7 23"],
  [15, -2626, -664, "Apeadero 11 \xB7 5"],
  [26, -2707, 183, "Apeadero 11 \xB7 15"],
  [27, -1888, 303, "Apeadero 11 \xB7 26"],
  [16, -2043, -453, "Apeadero 11 \xB7 34"],
  [33, -3427, 637, "Apeadero 12 \xB7 7"],
  [38, -3218, 1654, "Apeadero 12 \xB7 17"],
  [39, -2820, 1810, "Apeadero 12 \xB7 24"],
  [41, -2218, 1548, "Apeadero 12 \xB7 32"],
  [24, -4036, 455, "Apeadero 13 \xB7 5"],
  [34, -4273, 998, "Apeadero 13 \xB7 13"],
  [35, -4344, 1335, "Apeadero 13 \xB7 20"],
  [34, -3790, 880, "Apeadero 14 \xB7 3"],
  [26, -2779, 461, "Apeadero 14 \xB7 15"],
  [32, -2557, 1070, "Apeadero 14 \xB7 26"],
  [30, -1466, 927, "Apeadero 14 \xB7 37"],
  [38, -3614, 1467, "Apeadero 15 \xB7 6"],
  [40, -2620, 1298, "Apeadero 15 \xB7 18"],
  [33, -3153, 854, "Apeadero 15 \xB7 26"],
  [28, -1356, 57, "Apeadero 17 \xB7 3"],
  [44, -2194, -75, "Apeadero 18 \xB7 3"],
  [34, -4299, 656, "Apeadero 19 \xB7 7"],
  [25, -3296, 309, "Apeadero 20 \xB7 3"],
  [32, -2898, 893, "Apeadero 20 \xB7 11"],
  [31, -2292, 919, "Apeadero 21 \xB7 7"],
  [42, -1386, 1501, "Apeadero 22 \xB7 3"],
  [43, -1571, 592, "Apeadero 22 \xB7 15"],
  [47, -1002, -321, "Apeadero 24 \xB7 4"]
], roadside = [
  [0, -835, 26, "troncos"],
  [0, -837, 8, "antena"],
  [0, -803, -6, "casa"],
  [0, -803, 25, "casa"],
  [0, -815, -13, "van"],
  [0, -830, -5, "familiar"],
  [0, -837, -15, "autobus"],
  [0, -834, 40, "casa"],
  [0, -844, 33, "familiar"],
  [1, -898, -458, "grua"],
  [1, -918, -484, "carga"],
  [1, -885, -462, "casa"],
  [1, -918, -426, "casa"],
  [1, -938, -462, "van"],
  [1, -928, -485, "familiar"],
  [1, -928, -455, "autobus"],
  [1, -884, -445, "casa"],
  [1, -908, -484, "familiar"],
  [2, -1373, -892, "troncos"],
  [2, -1385, -880, "carpa"],
  [2, -1365, -911, "casa"],
  [2, -1414, -908, "casa"],
  [2, -1404, -877, "van"],
  [2, -1392, -915, "familiar"],
  [2, -1412, -876, "autobus"],
  [2, -1354, -882, "casa"],
  [2, -1374, -908, "familiar"],
  [3, -1142, -1314, "grua"],
  [3, -1120, -1323, "carga"],
  [3, -1157, -1320, "casa"],
  [3, -1145, -1347, "casa"],
  [3, -1137, -1305, "van"],
  [3, -1167, -1326, "familiar"],
  [3, -1160, -1348, "autobus"],
  [3, -1122, -1290, "casa"],
  [3, -1111, -1293, "familiar"],
  [4, -1743, -1282, "silo"],
  [4, -1753, -1281, "torreAgua"],
  [4, -1733, -1277, "casa"],
  [4, -1753, -1316, "casa"],
  [4, -1760, -1298, "van"],
  [4, -1722, -1305, "familiar"],
  [4, -1724, -1318, "autobus"],
  [4, -1721, -1279, "casa"],
  [4, -1773, -1307, "familiar"],
  [5, -1871, -1679, "antena"],
  [5, -1882, -1654, "radar"],
  [5, -1914, -1662, "casa"],
  [5, -1862, -1680, "casa"],
  [5, -1865, -1667, "van"],
  [5, -1874, -1688, "familiar"],
  [5, -1903, -1689, "autobus"],
  [5, -1926, -1658, "casa"],
  [5, -1885, -1645, "familiar"],
  [6, -2343, -1529, "turbina"],
  [6, -2343, -1562, "deposito"],
  [6, -2331, -1565, "casa"],
  [6, -2303, -1544, "casa"],
  [6, -2330, -1517, "van"],
  [6, -2313, -1524, "familiar"],
  [6, -2301, -1519, "autobus"],
  [6, -2344, -1576, "casa"],
  [6, -2359, -1556, "familiar"],
  [7, -2479, -2024, "antena"],
  [7, -2499, -2008, "radar"],
  [7, -2512, -2023, "casa"],
  [7, -2498, -1977, "casa"],
  [7, -2479, -2015, "van"],
  [7, -2480, -2034, "familiar"],
  [7, -2498, -1963, "autobus"],
  [7, -2467, -1959, "casa"],
  [7, -2509, -2005, "familiar"],
  [8, -3006, -1390, "troncos"],
  [8, -2977, -1396, "carpa"],
  [8, -3e3, -1362, "casa"],
  [8, -2999, -1349, "casa"],
  [8, -2981, -1368, "van"],
  [8, -2982, -1359, "familiar"],
  [8, -3010, -1353, "autobus"],
  [8, -2952, -1361, "casa"],
  [8, -3006, -1401, "familiar"],
  [9, -3455, -1621, "antena"],
  [9, -3453, -1634, "radar"],
  [9, -3487, -1649, "casa"],
  [9, -3490, -1605, "casa"],
  [9, -3475, -1651, "van"],
  [9, -3445, -1618, "familiar"],
  [9, -3438, -1623, "autobus"],
  [9, -3470, -1585, "casa"],
  [9, -3500, -1600, "familiar"],
  [10, -3686, -1892, "antena"],
  [10, -3661, -1896, "radar"],
  [10, -3692, -1912, "casa"],
  [10, -3657, -1910, "casa"],
  [10, -3670, -1873, "van"],
  [10, -3697, -1893, "familiar"],
  [10, -3647, -1865, "autobus"],
  [10, -3635, -1857, "casa"],
  [10, -3650, -1896, "familiar"],
  [11, -4082, -1342, "grua"],
  [11, -4084, -1307, "carga"],
  [11, -4113, -1333, "casa"],
  [11, -4105, -1306, "casa"],
  [11, -4084, -1350, "van"],
  [11, -4096, -1305, "familiar"],
  [11, -4052, -1319, "autobus"],
  [11, -4107, -1293, "casa"],
  [11, -4058, -1333, "familiar"],
  [12, -4546, -984, "chimenea"],
  [12, -4537, -1019, "carga"],
  [12, -4556, -993, "casa"],
  [12, -4511, -1015, "casa"],
  [12, -4529, -976, "van"],
  [12, -4512, -986, "familiar"],
  [12, -4552, -972, "autobus"],
  [12, -4500, -984, "casa"],
  [12, -4559, -982, "familiar"],
  [13, -3703, -906, "chimenea"],
  [13, -3710, -897, "carga"],
  [13, -3666, -931, "casa"],
  [13, -3712, -942, "casa"],
  [13, -3674, -893, "van"],
  [13, -3701, -933, "familiar"],
  [13, -3684, -948, "autobus"],
  [13, -3654, -915, "casa"],
  [13, -3658, -902, "familiar"],
  [14, -3200, -785, "turbina"],
  [14, -3187, -749, "deposito"],
  [14, -3197, -795, "casa"],
  [14, -3161, -760, "casa"],
  [14, -3195, -748, "van"],
  [14, -3188, -739, "familiar"],
  [14, -3199, -734, "autobus"],
  [14, -3160, -802, "casa"],
  [14, -3204, -763, "familiar"],
  [15, -2515, -966, "troncos"],
  [15, -2492, -936, "carpa"],
  [15, -2478, -945, "casa"],
  [15, -2482, -978, "casa"],
  [15, -2523, -971, "van"],
  [15, -2497, -927, "familiar"],
  [15, -2461, -966, "autobus"],
  [15, -2521, -925, "casa"],
  [15, -2479, -934, "familiar"],
  [16, -1960, -725, "silo"],
  [16, -1936, -758, "torreAgua"],
  [16, -1968, -783, "casa"],
  [16, -1944, -777, "casa"],
  [16, -1959, -780, "van"],
  [16, -1950, -720, "familiar"],
  [16, -1959, -713, "autobus"],
  [16, -1933, -727, "casa"],
  [16, -1987, -771, "familiar"],
  [17, -1475, -402, "fuente"],
  [17, -1472, -414, "casa"],
  [17, -1457, -338, "casa"],
  [17, -1482, -339, "casa"],
  [17, -1446, -403, "van"],
  [17, -1447, -393, "familiar"],
  [17, -1439, -354, "autobus"],
  [17, -1506, -396, "casa"],
  [17, -1508, -367, "familiar"],
  [18, -2049, -157, "chimenea"],
  [18, -2054, -168, "carga"],
  [18, -2080, -171, "casa"],
  [18, -2037, -160, "casa"],
  [18, -2047, -121, "van"],
  [18, -2056, -177, "familiar"],
  [18, -2032, -139, "autobus"],
  [18, -2099, -158, "casa"],
  [18, -2039, -171, "familiar"],
  [19, -2781, -243, "fuente"],
  [19, -2786, -285, "casa"],
  [19, -2812, -285, "casa"],
  [19, -2828, -272, "casa"],
  [19, -2768, -272, "van"],
  [19, -2791, -236, "familiar"],
  [19, -2771, -239, "autobus"],
  [19, -2809, -223, "casa"],
  [19, -2776, -284, "familiar"],
  [20, -3511, -410, "antena"],
  [20, -3514, -389, "radar"],
  [20, -3504, -386, "casa"],
  [20, -3557, -389, "casa"],
  [20, -3524, -382, "van"],
  [20, -3539, -381, "familiar"],
  [20, -3547, -379, "autobus"],
  [20, -3536, -438, "casa"],
  [20, -3553, -423, "familiar"],
  [21, -4109, -541, "chimenea"],
  [21, -4099, -532, "carga"],
  [21, -4139, -538, "casa"],
  [21, -4140, -501, "casa"],
  [21, -4118, -491, "van"],
  [21, -4094, -541, "familiar"],
  [21, -4156, -522, "autobus"],
  [21, -4089, -491, "casa"],
  [21, -4110, -490, "familiar"],
  [22, -4555, -201, "grua"],
  [22, -4524, -208, "carga"],
  [22, -4526, -182, "casa"],
  [22, -4511, -216, "casa"],
  [22, -4535, -194, "van"],
  [22, -4531, -227, "familiar"],
  [22, -4563, -197, "autobus"],
  [22, -4527, -240, "casa"],
  [22, -4556, -191, "familiar"],
  [23, -4742, 386, "grua"],
  [23, -4738, 366, "carga"],
  [23, -4712, 411, "casa"],
  [23, -4726, 336, "casa"],
  [23, -4748, 378, "van"],
  [23, -4723, 408, "familiar"],
  [23, -4740, 399, "autobus"],
  [23, -4693, 343, "casa"],
  [23, -4686, 358, "familiar"],
  [24, -4122, 186, "troncos"],
  [24, -4133, 168, "carpa"],
  [24, -4163, 180, "casa"],
  [24, -4122, 206, "casa"],
  [24, -4140, 208, "van"],
  [24, -4122, 165, "familiar"],
  [24, -4174, 182, "autobus"],
  [24, -4138, 224, "casa"],
  [24, -4142, 162, "familiar"],
  [25, -3371, 196, "chimenea"],
  [25, -3397, 171, "carga"],
  [25, -3390, 199, "casa"],
  [25, -3361, 156, "casa"],
  [25, -3399, 158, "van"],
  [25, -3362, 183, "familiar"],
  [25, -3410, 167, "autobus"],
  [25, -3345, 155, "casa"],
  [25, -3391, 160, "familiar"],
  [26, -2546, 412, "troncos"],
  [26, -2562, 408, "carpa"],
  [26, -2545, 463, "casa"],
  [26, -2575, 443, "casa"],
  [26, -2543, 424, "van"],
  [26, -2563, 444, "familiar"],
  [26, -2553, 399, "autobus"],
  [26, -2588, 427, "casa"],
  [26, -2550, 449, "familiar"],
  [27, -1870, 439, "turbina"],
  [27, -1878, 441, "deposito"],
  [27, -1877, 418, "casa"],
  [27, -1889, 444, "casa"],
  [27, -1840, 408, "van"],
  [27, -1839, 454, "familiar"],
  [27, -1874, 465, "autobus"],
  [27, -1863, 401, "casa"],
  [27, -1831, 457, "familiar"],
  [28, -1306, 206, "troncos"],
  [28, -1308, 227, "antena"],
  [28, -1276, 191, "casa"],
  [28, -1265, 218, "casa"],
  [28, -1293, 232, "van"],
  [28, -1286, 193, "familiar"],
  [28, -1323, 210, "autobus"],
  [28, -1333, 211, "casa"],
  [28, -1316, 209, "familiar"],
  [29, -1027, 943, "grua"],
  [29, -1007, 931, "carga"],
  [29, -1064, 901, "casa"],
  [29, -1030, 955, "casa"],
  [29, -1032, 917, "van"],
  [29, -1021, 957, "familiar"],
  [29, -1061, 942, "autobus"],
  [29, -1077, 905, "casa"],
  [29, -1088, 935, "familiar"],
  [30, -1586, 921, "chimenea"],
  [30, -1586, 912, "carga"],
  [30, -1583, 952, "casa"],
  [30, -1609, 958, "casa"],
  [30, -1575, 919, "van"],
  [30, -1596, 911, "familiar"],
  [30, -1607, 900, "autobus"],
  [30, -1570, 943, "casa"],
  [30, -1628, 944, "familiar"],
  [31, -2175, 1056, "silo"],
  [31, -2194, 1053, "torreAgua"],
  [31, -2176, 1044, "casa"],
  [31, -2204, 1060, "casa"],
  [31, -2173, 1089, "van"],
  [31, -2199, 1085, "familiar"],
  [31, -2206, 1088, "autobus"],
  [31, -2144, 1053, "casa"],
  [31, -2181, 1092, "familiar"],
  [32, -2774, 1008, "turbina"],
  [32, -2800, 1016, "deposito"],
  [32, -2754, 1034, "casa"],
  [32, -2742, 1032, "casa"],
  [32, -2764, 1007, "van"],
  [32, -2776, 1041, "familiar"],
  [32, -2777, 996, "autobus"],
  [32, -2769, 980, "casa"],
  [32, -2803, 1026, "familiar"],
  [33, -3440, 756, "troncos"],
  [33, -3423, 756, "antena"],
  [33, -3412, 755, "casa"],
  [33, -3460, 771, "casa"],
  [33, -3448, 754, "van"],
  [33, -3401, 774, "familiar"],
  [33, -3424, 745, "autobus"],
  [33, -3439, 745, "casa"],
  [33, -3440, 806, "familiar"],
  [34, -3976, 859, "grua"],
  [34, -3979, 900, "carga"],
  [34, -4002, 892, "casa"],
  [34, -3976, 848, "casa"],
  [34, -3998, 860, "van"],
  [34, -3986, 852, "familiar"],
  [34, -4007, 861, "autobus"],
  [34, -3969, 911, "casa"],
  [34, -3959, 849, "familiar"],
  [35, -4641, 1186, "grua"],
  [35, -4662, 1211, "carga"],
  [35, -4635, 1160, "casa"],
  [35, -4635, 1207, "casa"],
  [35, -4670, 1185, "van"],
  [35, -4644, 1166, "familiar"],
  [35, -4652, 1238, "autobus"],
  [35, -4641, 1238, "casa"],
  [35, -4636, 1194, "familiar"],
  [36, -4015, 1455, "silo"],
  [36, -3973, 1457, "torreAgua"],
  [36, -3986, 1479, "casa"],
  [36, -4025, 1451, "casa"],
  [36, -3995, 1475, "van"],
  [36, -3980, 1423, "familiar"],
  [36, -3963, 1462, "autobus"],
  [36, -3970, 1422, "casa"],
  [36, -4029, 1439, "familiar"],
  [37, -3825, 1833, "grua"],
  [37, -3803, 1825, "carga"],
  [37, -3826, 1843, "casa"],
  [37, -3841, 1804, "casa"],
  [37, -3826, 1822, "van"],
  [37, -3852, 1805, "familiar"],
  [37, -3851, 1791, "autobus"],
  [37, -3833, 1774, "casa"],
  [37, -3793, 1833, "familiar"],
  [38, -3303, 1445, "antena"],
  [38, -3303, 1453, "radar"],
  [38, -3318, 1465, "casa"],
  [38, -3318, 1406, "casa"],
  [38, -3297, 1422, "van"],
  [38, -3295, 1431, "familiar"],
  [38, -3351, 1453, "autobus"],
  [38, -3356, 1427, "casa"],
  [38, -3328, 1467, "familiar"],
  [39, -2917, 1986, "antena"],
  [39, -2918, 1975, "radar"],
  [39, -2913, 2007, "casa"],
  [39, -2948, 2006, "casa"],
  [39, -2908, 1983, "van"],
  [39, -2953, 1994, "familiar"],
  [39, -2960, 2006, "autobus"],
  [39, -2907, 1972, "casa"],
  [39, -2948, 1980, "familiar"],
  [40, -2655, 1543, "fuente"],
  [40, -2621, 1530, "casa"],
  [40, -2671, 1526, "casa"],
  [40, -2657, 1555, "casa"],
  [40, -2640, 1506, "van"],
  [40, -2622, 1513, "familiar"],
  [40, -2670, 1552, "autobus"],
  [40, -2683, 1519, "casa"],
  [40, -2662, 1526, "familiar"],
  [41, -1897, 1596, "silo"],
  [41, -1913, 1620, "torreAgua"],
  [41, -1915, 1633, "casa"],
  [41, -1918, 1601, "casa"],
  [41, -1885, 1629, "van"],
  [41, -1902, 1587, "familiar"],
  [41, -1868, 1604, "autobus"],
  [41, -1932, 1596, "casa"],
  [41, -1893, 1587, "familiar"],
  [42, -1349, 1626, "grua"],
  [42, -1352, 1617, "carga"],
  [42, -1350, 1640, "casa"],
  [42, -1356, 1607, "casa"],
  [42, -1378, 1621, "van"],
  [42, -1380, 1638, "familiar"],
  [42, -1366, 1591, "autobus"],
  [42, -1355, 1594, "casa"],
  [42, -1342, 1626, "familiar"],
  [43, -1457, 674, "fuente"],
  [43, -1423, 680, "casa"],
  [43, -1472, 671, "casa"],
  [43, -1426, 665, "casa"],
  [43, -1458, 647, "van"],
  [43, -1449, 702, "familiar"],
  [43, -1475, 656, "autobus"],
  [43, -1427, 723, "casa"],
  [43, -1412, 708, "familiar"],
  [44, -2296, -1, "turbina"],
  [44, -2321, 10, "deposito"],
  [44, -2292, 33, "casa"],
  [44, -2315, -21, "casa"],
  [44, -2281, 11, "van"],
  [44, -2283, -17, "familiar"],
  [44, -2280, 43, "autobus"],
  [44, -2290, 46, "casa"],
  [44, -2334, -4, "familiar"],
  [45, -3073, 552, "troncos"],
  [45, -3032, 543, "carpa"],
  [45, -3060, 530, "casa"],
  [45, -3084, 558, "casa"],
  [45, -3075, 580, "van"],
  [45, -3075, 543, "familiar"],
  [45, -3053, 596, "autobus"],
  [45, -3073, 591, "casa"],
  [45, -3050, 532, "familiar"],
  [46, -3821, -69, "troncos"],
  [46, -3841, -38, "carpa"],
  [46, -3849, -74, "casa"],
  [46, -3834, -78, "casa"],
  [46, -3814, -40, "van"],
  [46, -3860, -59, "familiar"],
  [46, -3806, -34, "autobus"],
  [46, -3870, -58, "casa"],
  [46, -3840, -67, "familiar"],
  [47, -1084, -172, "troncos"],
  [47, -1057, -157, "antena"],
  [47, -1063, -147, "casa"],
  [47, -1037, -195, "casa"],
  [47, -1086, -195, "van"],
  [47, -1042, -166, "familiar"],
  [47, -1029, -163, "autobus"],
  [47, -1057, -208, "casa"],
  [47, -1088, -161, "familiar"],
  [0, -1028, 86, "deposito"],
  [27, -1687, 452, "carga"],
  [27, -2044, 330, "deposito"],
  [44, -2454, -94, "familiar"],
  [19, -2561, -215, "autobus"],
  [25, -3209, 118, "familiar"],
  [46, -3636, 75, "antena"],
  [23, -4561, 350, "troncos"],
  [0, -796, -145, "familiar"],
  [1, -1078, -424, "autobus"],
  [17, -1319, -410, "familiar"],
  [2, -1253, -1087, "deposito"],
  [3, -1424, -1300, "carga"],
  [6, -2192, -1536, "troncos"],
  [7, -2459, -1787, "deposito"],
  [6, -2657, -1462, "autobus"],
  [9, -3269, -1470, "deposito"],
  [9, -3628, -1576, "autobus"],
  [11, -3804, -1464, "autobus"],
  [11, -4294, -1191, "carga"],
  [12, -4432, -1139, "autobus"],
  [12, -4558, -632, "deposito"],
  [22, -4546, -431, "carpa"],
  [23, -4646, 153, "carga"],
  [1, -1052, -555, "antena"],
  [2, -1513, -1109, "carga"],
  [4, -1851, -1038, "troncos"],
  [16, -2206, -823, "van"],
  [15, -2339, -927, "troncos"],
  [15, -2802, -897, "van"],
  [14, -2986, -832, "autobus"],
  [13, -3814, -983, "autobus"],
  [11, -3940, -1187, "familiar"],
  [16, -1793, -536, "autobus"],
  [16, -2108, -984, "familiar"],
  [6, -2220, -1363, "carga"],
  [17, -1729, -245, "carga"],
  [19, -2592, -180, "deposito"],
  [19, -3045, -332, "carga"],
  [20, -3380, -352, "troncos"],
  [20, -3811, -475, "deposito"],
  [12, -4464, -877, "carpa"],
  [21, -4327, -707, "deposito"],
  [13, -3610, -1195, "antena"],
  [9, -3518, -1363, "antena"],
  [20, -3576, -604, "autobus"],
  [46, -3987, -242, "troncos"],
  [14, -3172, -941, "carpa"],
  [14, -3130, -1084, "van"],
  [8, -2813, -1288, "carpa"],
  [15, -2700, -1087, "carga"],
  [6, -2381, -1377, "deposito"],
  [15, -2557, -807, "autobus"],
  [19, -2749, -494, "carga"],
  [19, -2793, -16, "troncos"],
  [26, -2239, 518, "familiar"],
  [27, -2116, 484, "carga"],
  [18, -1924, 91, "van"],
  [18, -2009, -12, "autobus"],
  [25, -3411, 359, "antena"],
  [33, -3410, 502, "autobus"],
  [33, -3392, 1018, "carpa"],
  [38, -3391, 1249, "carga"],
  [39, -3129, 1772, "carpa"],
  [39, -3070, 1907, "deposito"],
  [40, -2794, 1647, "troncos"],
  [40, -2455, 1513, "troncos"],
  [42, -1594, 1614, "familiar"],
  [24, -4076, 329, "antena"],
  [34, -3991, 664, "van"],
  [34, -4099, 939, "deposito"],
  [35, -4467, 1141, "deposito"],
  [35, -4509, 1299, "antena"],
  [36, -4158, 1383, "carga"],
  [36, -3882, 1584, "deposito"],
  [33, -3654, 794, "carpa"],
  [45, -3148, 643, "deposito"],
  [26, -2645, 554, "troncos"],
  [32, -2686, 745, "familiar"],
  [31, -2392, 1107, "carga"],
  [30, -1836, 1012, "carpa"],
  [29, -1289, 917, "carpa"],
  [36, -3802, 1425, "antena"],
  [38, -3125, 1508, "autobus"],
  [40, -2975, 1505, "deposito"],
  [32, -2676, 1160, "carga"],
  [32, -3016, 927, "antena"],
  [28, -1396, 383, "carga"],
  [29, -1206, 881, "deposito"],
  [17, -1394, -102, "carga"],
  [47, -1174, -280, "antena"],
  [23, -4565, 466, "carpa"],
  [23, -4417, 556, "antena"],
  [34, -4130, 764, "familiar"],
  [36, -3932, 1194, "antena"],
  [45, -3173, 406, "autobus"],
  [45, -2917, 706, "familiar"],
  [26, -2472, 560, "troncos"],
  [26, -2399, 695, "troncos"],
  [31, -2102, 1254, "familiar"],
  [41, -1960, 1436, "antena"],
  [42, -1470, 1354, "autobus"],
  [30, -1530, 1189, "antena"],
  [27, -1774, 548, "troncos"],
  [30, -1708, 717, "antena"]
], transport = [
  [-814, 1],
  [-920, -474],
  [-1380, -903],
  [-1147, -1324],
  [-1734, -1287],
  [-1874, -1672],
  [-2336, -1552],
  [-2506, -2013],
  [-2990, -1368],
  [-3461, -1624],
  [-3689, -1901],
  [-4091, -1314],
  [-4545, -997],
  [-3694, -923],
  [-3194, -785],
  [-2489, -944],
  [-1960, -736],
  [-1472, -391],
  [-2058, -157],
  [-2789, -247],
  [-3521, -390],
  [-4108, -531],
  [-4548, -201],
  [-4741, 375],
  [-4131, 195],
  [-3383, 186],
  [-2554, 412],
  [-1864, 426],
  [-1292, 199],
  [-1020, 947],
  [-1593, 921],
  [-2188, 1062],
  [-2791, 1019],
  [-3421, 763],
  [-3977, 888],
  [-4644, 1200],
  [-3989, 1462],
  [-3817, 1842],
  [-3311, 1444],
  [-2922, 2004],
  [-2648, 1537],
  [-1908, 1604],
  [-1362, 1617],
  [-1435, 668],
  [-2289, 7],
  [-3066, 559],
  [-3832, -67],
  [-1076, -171]
], footprints = { troncos: [5, 2], carpa: [5, 5], grua: [3, 3], carga: [8, 3], silo: [4, 4], torreAgua: [4, 4], chimenea: [3, 3], turbina: [2, 2], deposito: [5, 5], antena: [2, 2], radar: [4, 4], fuente: [4, 4], casa: [7, 8], van: [2.2, 4.6], familiar: [2.1, 4.5], autobus: [2.8, 11.2] };

// game/provinces.js
var styles = {
  bosque: "bosque",
  pinar: "puesto",
  sierra: "ciencia",
  paramo: "eolica",
  costa: "muelle",
  ruina: "fabrica",
  vega: "huerta",
  valle: "mercado"
}, farmsteads = villages.map(([id, x, z, name2], index) => {
  let t = townships[id];
  return { ...t, x, z, label: name2 || t.label, main: index < townships.length, style: styles[t.biome] };
}), ruralHubs = farmsteads.slice(0, townships.length), roadProps = roadside.map(([id, x, z, kind]) => {
  let [w, d] = footprints[kind];
  return { x, z, kind, w, d, zone: townships[id].zone };
}), townBikes = transport;
function township(x, z) {
  let chosen, best = 1 / 0;
  for (let t of townships) {
    let ds = (t.x - x) ** 2 + (t.z - z) ** 2;
    ds < best && (best = ds, chosen = t);
  }
  return chosen;
}
var stride = 4096, tileSize = 48, tileId = (i, j) => i * stride + j, tileFor = (x, z) => tileId(Math.floor(x / tileSize), Math.floor(z / tileSize));
function cellsAround(x, z, w, d, visit) {
  for (let i = Math.floor((x - w) / tileSize); i <= Math.floor((x + w) / tileSize); i++)
    for (let j = Math.floor((z - d) / tileSize); j <= Math.floor((z + d) / tileSize); j++)
      if (visit(tileId(i, j), i, j)) return !0;
  return !1;
}
function indexCell(map, v2, w, d) {
  cellsAround(v2.x, v2.z, w, d, (key) => {
    let list = map.get(key);
    list || map.set(key, list = []), list.push(v2);
  });
}
var estates = /* @__PURE__ */ new Map(), tones = /* @__PURE__ */ new Map(), hillRoads = /* @__PURE__ */ new Map();
for (let r of farmsteads)
  indexCell(estates, { ...r, w: 14, d: 10 }, 11, 9), r.label.startsWith("Apeadero") && indexCell(tones, { ...r, pad: 15 }, 175, 175);
for (let t of townships) {
  let pad = 14 + Math.max(
    ...farmsteads.filter((r) => r.id === t.id && !r.label.startsWith("Apeadero")).map((r) => Math.hypot(r.x - t.x, r.z - t.z)),
    ...roadProps.filter((r) => r.zone === t.zone && Math.hypot(r.x - t.x, r.z - t.z) < 100).map((r) => Math.hypot(r.x - t.x, r.z - t.z))
  );
  indexCell(tones, { ...t, pad }, pad + 195, pad + 195);
}
for (let p of roadProps) indexCell(estates, p, p.w / 2 + 4, p.d / 2 + 4);
for (let [x, z] of transport) indexCell(estates, { x, z, w: 2, d: 3 }, 5, 6);
var atPlot = (x, z, extra = 0) => estates.get(tileFor(x, z))?.some((r) => Math.abs(x - r.x) < r.w / 2 + extra && Math.abs(z - r.z) < r.d / 2 + extra);
for (let [id, path2] of arteries.entries())
  for (let j = 1; j < path2.length; j++) {
    let [x, z] = path2[j - 1], [xx, zz] = path2[j], u = xx - x, v2 = zz - z, seg = {
      id,
      j,
      a: x,
      b: z,
      u,
      v: v2,
      x: (x + xx) / 2,
      z: (z + zz) / 2,
      inv: 1 / (u * u + v2 * v2 || 1),
      width: arteryWidth(id) / 2
    };
    indexCell(hillRoads, seg, Math.abs(u) * 0.5 + 13, Math.abs(v2) * 0.5 + 13);
  }
function distanceToLane(x, z) {
  let best = 1 / 0, paths = hillRoads.get(tileFor(x, z));
  if (!paths) return best;
  for (let s of paths) {
    let u = x - s.a, v2 = z - s.b, t = Math.max(0, Math.min(1, (u * s.u + v2 * s.v) * s.inv)), d = Math.sqrt((u - t * s.u) ** 2 + (v2 - t * s.v) ** 2) - s.width;
    d < best && (best = d);
  }
  return best;
}
var square = 4, ease = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
function bedrock(x, z) {
  let foothills = Math.sin(x * 61e-4 + z * 33e-4) * 6.8 + Math.cos(z * 93e-4) * 3.35 + Math.sin((x - z) * 0.018) * 1.13, range = 22 * Math.sin(x * 248e-5) ** 2 + 15 * Math.cos(z * 207e-5) ** 2 + 16 * Math.sin(2e-3 * (x + z)) ** 2;
  return 4.15 + ease((-x - 655) / 1060) * 0.62 * (13.8 + range + foothills);
}
var heights = /* @__PURE__ */ new Map();
function peak(x, z) {
  if (x >= -655) return 4.15;
  let key = x / square * stride + z / square, hit = heights.get(key);
  if (hit != null) return hit;
  let h = bedrock(x, z), pads = tones.get(tileFor(x, z));
  if (pads) {
    let low = -1 / 0, high = 1 / 0;
    for (let r of pads) {
      let d = Math.hypot(r.x - x, r.z - z) - r.pad, limit = Math.max(0, d) * 0.11, centre = bedrock(r.x, r.z);
      if (!limit) {
        h = centre, low = -1 / 0, high = 1 / 0;
        break;
      }
      low = Math.max(low, centre - limit), high = Math.min(high, centre + limit);
    }
    h = low <= high ? Math.max(low, Math.min(high, h)) : (low + high) * 0.5;
  }
  return heights.size > 9e4 && heights.clear(), heights.set(key, h), h;
}
function ruralHeight(x, z) {
  let u = Math.floor(x / square) * square, v2 = Math.floor(z / square) * square, a = (x - u) / square, b = (z - v2) / square, tr = peak(u + 4, v2), bl = peak(u, v2 + 4);
  return a + b <= 1 ? peak(u, v2) * (1 - a - b) + tr * a + bl * b : peak(u + 4, v2 + 4) * (a + b - 1) + tr * (1 - b) + bl * (1 - a);
}
function seededStream(seed) {
  let x = Math.imul(seed ^ 2654435769, 2246822507);
  return () => (x = Math.imul(x, 1664525) + 1013904223 >>> 0) / 4294967296;
}

// game/western-plots.js
var plots = [
  [0, -179, -11],
  [1, -216, 39],
  [2, -215, 172],
  [3, -290, 88],
  [4, -212, -166],
  [5, -275, -89],
  [6, -314, -195],
  [7, -311, -21],
  [8, -315, 77],
  [9, -415, 156],
  [10, -472, 184],
  [11, -428, 80],
  [12, -498, 17],
  [13, -475, -50],
  [14, -414, -160],
  [15, -393, -80],
  [16, -389, 18],
  [17, -199, -71],
  [0, -173, 8, "Archivo de peajes"],
  [1, -201, 16, "Colmado"],
  [2, -170, 150, "Cofrad\xEDa"],
  [3, -289, 62, "Vivero 14"],
  [4, -263, -164, "Vestuario de mina"],
  [5, -270, -106, "Banco de sangre"],
  [6, -312, -169, "Torre de medici\xF3n"],
  [7, -330, -43, "Taller fotogr\xE1fico"],
  [8, -330, 57, "Compuerta 2"],
  [9, -398, 176, "Escuela del bosque"],
  [10, -426, 183, "Oficina de aduanas"],
  [11, -403, 94, "Oficina de vuelo"],
  [12, -477, 8, "Puesto 44"],
  [13, -479, -73, "Unidad de colada"],
  [14, -416, -181, "Archivo estelar"],
  [15, -390, -61, "Oficina de l\xEDnea"],
  [16, -417, 3, "Carnicer\xEDa"],
  [17, -194, -87, "Afiladur\xEDa"],
  [0, -175, -34, "Taller San Blas"],
  [1, -198, -1, "Granja Santa Ana"],
  [2, -193, 169, "Tasca del puerto"],
  [3, -266, 70, "Dep\xF3sito de riego"],
  [4, -198, -116, "Polvor\xEDn viejo"],
  [5, -276, -69, "Rehabilitaci\xF3n"],
  [6, -293, -186, "Casa de enlace"],
  [7, -290, -39, "La imprenta"],
  [8, -328, 40, "Sala de turbinas"],
  [9, -388, 145, "Caba\xF1a de Bruno"],
  [10, -499, 147, "Comedor de estiba"],
  [11, -396, 78, "Recambios Vega"],
  [12, -491, 45, "Bar del rompeolas"],
  [13, -475, -18, "Sala de moldes"],
  [14, -397, -178, "Estaci\xF3n s\xEDsmica"],
  [15, -414, -84, "Edificio Azul"],
  [16, -383, 56, "Casa del reloj"],
  [17, -206, -30, "Pabell\xF3n de madera"],
  [0, -171, 36, "Tr\xE1nsito"],
  [1, -186, 54, "Molino viejo"],
  [2, -263, 148, "Fonda Nieves"],
  [4, -168, -109, "Economato"],
  [5, -304, -81, "Lavander\xEDa"],
  [7, -303, -3, "La Esquina"],
  [9, -383, 94, "Campamento"],
  [10, -378, 175, "Nave seca"],
  [11, -406, 58, "Servicio postal"],
  [12, -522, 30, "Refugio de costa"],
  [13, -502, -64, "Sindicato"],
  [15, -401, -106, "Residencia Aurora"],
  [16, -428, 24, "Zapater\xEDa"],
  [5, -309, -102, "Unidad de sue\xF1o"],
  [7, -316, 21, "Piso de Iria"],
  [16, -406, 36, "Parada de taxis"]
], scenery = [
  [-175, -2, 8, 3, "carga", 13],
  [-165, -13, 7, 8, "casa", 13],
  [-211, 58, 4, 4, "silo", 14],
  [-187, 18, 7, 8, "casa", 14],
  [-213, 186, 8, 3, "carga", 15],
  [-202, 183, 3, 3, "grua", 15],
  [-283, 98, 4, 4, "silo", 16],
  [-302, 84, 4, 4, "silo", 16],
  [-213, -177, 5, 5, "castillete", 17],
  [-205, -157, 8, 3, "carga", 17],
  [-257, -89, 7, 8, "casa", 18],
  [-289, -95, 2, 2, "antena", 18],
  [-303, -198, 2, 2, "turbina", 19],
  [-326, -200, 2, 2, "turbina", 19],
  [-308, -205, 2, 2, "turbina", 19],
  [-317, -8, 7, 8, "casa", 20],
  [-324, -24, 7, 8, "casa", 20],
  [-327, -13, 4, 4, "fuente", 20],
  [-330, 74, 4, 4, "torreAgua", 21],
  [-315, 88, 4, 4, "silo", 21],
  [-428, 159, 7, 8, "casa", 22],
  [-421, 140, 5, 5, "carpa", 22],
  [-474, 197, 3, 3, "grua", 23],
  [-487, 184, 8, 3, "carga", 23],
  [-480, 174, 8, 3, "carga", 23],
  [-429, 92, 2, 2, "antena", 24],
  [-432, 52, 5, 5, "deposito", 24],
  [-494, 1, 5.4, 5.4, "faro", 25],
  [-482, 29, 8, 3, "carga", 25],
  [-474, -38, 3, 3, "chimenea", 26],
  [-468, -38, 3, 3, "chimenea", 26],
  [-482, -39, 8, 3, "carga", 26],
  [-427, -155, 4, 4, "radar", 27],
  [-404, -151, 2, 2, "antena", 27],
  [-392, -92, 2, 2, "antena", 28],
  [-400, -93, 7, 8, "casa", 28],
  [-380, -90, 7, 8, "casa", 28],
  [-375, 20, 4, 4, "fuente", 29],
  [-390, 30, 5, 5, "carpa", 29],
  [-381, 32, 7, 8, "casa", 29],
  [-185, -67, 5, 2, "troncos", 30],
  [-187, -72, 5, 2, "troncos", 30]
], groves = [
  [-348.2, 60.8, 0],
  [-343, 62.2, 1],
  [-339, 42.1, 1],
  [-344.3, 43.2, 1],
  [-277.3, -0.2, 0],
  [-268, -9.5, 0],
  [-285.3, -1.8, 0],
  [-286.8, -12.5, 0],
  [-328.2, 11.2, 1],
  [-323.3, -0.3, 1],
  [-318.4, 10.6, 0],
  [-323.8, 8.9, 1],
  [-338.8, 0.6, 1],
  [-338.6, 4.9, 0],
  [-319.6, 1.2, 1],
  [-332.5, 14.6, 1],
  [-320.9, 5.1, 0],
  [-328.5, 0.2, 1],
  [-519.7, 41.4, 1],
  [-504.1, 45.8, 1],
  [-525.7, 40.8, 1],
  [-512.6, 58.7, 0],
  [-510.6, 48.2, 1],
  [-507.3, 36.8, 1],
  [-515.6, 49.9, 1],
  [-506.6, 58, 0],
  [-515.7, 53.4, 1],
  [-250.1, 165.3, 0],
  [-247.9, 159.7, 1],
  [-242.3, 166.1, 0],
  [-244.3, 171.9, 1],
  [-249.4, 168.8, 0],
  [-242.1, 162.3, 0],
  [-376.7, 191.2, 1],
  [-391.1, 188.3, 0],
  [-405.5, 185.6, 0],
  [-395.9, 190.3, 1],
  [-375.9, 186.4, 0],
  [-192.5, -140.4, 0],
  [-178.1, -143.3, 0],
  [-182.3, -136.4, 0],
  [-183.3, -132.6, 0],
  [-190.6, -145.7, 0],
  [-197.6, -144.3, 1],
  [-191.9, -134.9, 0],
  [-185, -142.5, 0],
  [-177.8, -137.1, 0],
  [-180.4, -149.4, 0],
  [-197.3, 26, 1],
  [-459.8, -153.4, 0],
  [-458.7, -161.1, 1],
  [-455.9, -151, 0],
  [-462.8, -144.2, 1],
  [-462.4, -161.1, 0],
  [-468.8, -153.8, 0],
  [-453.7, -157.6, 0],
  [-505.1, -76.3, 0],
  [-512.8, -57.9, 0],
  [-514.6, -65.4, 1],
  [-509.8, -82.3, 1],
  [-513.5, -73.8, 0],
  [-262.9, 189.6, 1],
  [-282.9, 194.2, 1],
  [-265.6, 194.8, 1],
  [-271.4, 199.8, 1],
  [-280.4, 185.6, 1],
  [-260.1, 182.7, 1],
  [-284, 189, 1],
  [-266.2, 191.1, 1],
  [-263.7, 181.2, 1],
  [-162.9, -29.7, 0],
  [-156.7, -33.7, 0],
  [-460.2, -105.2, 0],
  [-469.7, -106.7, 0],
  [-461, -109.9, 0],
  [-461.4, -123.9, 1],
  [-465.1, -114, 1],
  [-462.5, -117.9, 0],
  [-322.8, 93.9, 1],
  [-328.5, 89.9, 1],
  [-331.4, 81.3, 1],
  [-327.1, 93.6, 0],
  [-327.3, 84.5, 1],
  [-322.3, 89.3, 1],
  [-333.1, 88.6, 1],
  [-283.5, 155, 0],
  [-265.6, 163.4, 0],
  [-269.1, 174.1, 1],
  [-274.2, 171.6, 1],
  [-268.9, 166.2, 1],
  [-272.4, 161.9, 1],
  [-275, 150.9, 1],
  [-273.4, 174.9, 1],
  [-292.7, -113.4, 0],
  [-309.8, -114.7, 0],
  [-312.5, -111, 0],
  [-306.9, -118.4, 0],
  [-183.7, -59.6, 0],
  [-176.6, -66.9, 0],
  [-187.6, -77.1, 0],
  [-368.5, 137.4, 1],
  [-386.7, 156.9, 0],
  [-382.3, 132, 1],
  [-378.1, 135.6, 1],
  [-361.6, 143.9, 0],
  [-372.1, 144.6, 0],
  [-376.5, 148.5, 0],
  [-396.2, 49.5, 1],
  [-396, 58.3, 1],
  [-345.4, -74.1, 1],
  [-349.5, -71.1, 0],
  [-355.7, -89.3, 0],
  [-355.9, -74.1, 0],
  [-183.8, 118.5, 0],
  [-165.9, 116.4, 1],
  [-183, 113, 1],
  [-186.9, 121.9, 1],
  [-188.9, 104.3, 1],
  [-376.2, -160, 0],
  [-368.3, -159.1, 1],
  [-370.9, -165.3, 1],
  [-333.2, -60.5, 0],
  [-331.7, -51.8, 0],
  [-392.8, -2.9, 0],
  [-394.2, -9.3, 0],
  [-402.9, -15.4, 0],
  [-402.5, -10.5, 0],
  [-396.2, -16.1, 0],
  [-398.9, -4.1, 1],
  [-397.3, -0.3, 0],
  [-390.5, -150.5, 0],
  [-391, -156.9, 0],
  [-396.6, -159.6, 0],
  [-397.1, -156.2, 1],
  [-390.7, -31.4, 0],
  [-399.8, -52.3, 0],
  [-377.6, -40, 0],
  [-388.8, -45.7, 0],
  [-392.3, -50.3, 0],
  [-385.3, -40.8, 0],
  [-373.7, -35.5, 0],
  [-384, -30.2, 1],
  [-405, -39.2, 0],
  [-385.3, -35.1, 0],
  [-386.4, -25, 0],
  [-241.5, -117.9, 0],
  [-243.2, -111.5, 0],
  [-239.4, -111.4, 0],
  [-238.1, -120.6, 0],
  [-240.4, -125.1, 0],
  [-228.8, 92, 1],
  [-220.3, 100.3, 1],
  [-218.8, 83.7, 1],
  [-216.9, 91.3, 1],
  [-233.7, 102.6, 0],
  [-236.2, 93, 1],
  [-275.6, 36.3, 1],
  [-274.4, 23.3, 0],
  [-272.4, 31.8, 0],
  [-282.2, 25.5, 0],
  [-277.2, -138.5, 1],
  [-265.6, -138.8, 0],
  [-266.6, -145.6, 0],
  [-274.6, -147.9, 0],
  [-259.4, -145.6, 1],
  [-273.9, -144.1, 0],
  [-273.4, -135.7, 0],
  [-294.7, -140.5, 0],
  [-294.7, -151.9, 0],
  [-300.4, -144, 0],
  [-288.1, -154.9, 0],
  [-431.9, 3.8, 1],
  [-409, -17.7, 1],
  [-415.2, -10.1, 1],
  [-402.8, -1.5, 1],
  [-424.1, -14.1, 1],
  [-417.5, 18.7, 0],
  [-400.7, 3.3, 0],
  [-367.9, -45.5, 1],
  [-370.6, -61.3, 0],
  [-377.5, -49.8, 0],
  [-375.8, -62.6, 1],
  [-372, -64.8, 0],
  [-363.9, -54.6, 0],
  [-175.4, 76.5, 1],
  [-175.5, 51.9, 1],
  [-187.6, 69.9, 1],
  [-176.4, 70, 1],
  [-186.6, 63.5, 1],
  [-182.7, 76, 1],
  [-428.7, 42.5, 1],
  [-439.7, 54.2, 1],
  [-426.9, 71.3, 1],
  [-412.7, 44.9, 1],
  [-305.4, 52.7, 1],
  [-305, 49.2, 1],
  [-211.5, -47.7, 0],
  [-228.9, -30.9, 0],
  [-206.5, -17.1, 1],
  [-205.3, -41.7, 0],
  [-232.1, -173.5, 0],
  [-238.5, -176.3, 0],
  [-234.1, -165.4, 0],
  [-240.5, -160.2, 1],
  [-226.7, -173.4, 0],
  [-230.3, -164.9, 0],
  [-238.4, -168.3, 1],
  [-241.9, -173.8, 0],
  [-243, -166.6, 0],
  [-410.9, 175.1, 1],
  [-413.4, 182, 1],
  [-409.9, 182.8, 1],
  [-408.5, 179.5, 0],
  [-296.4, 123.8, 1],
  [-285.4, 149.9, 1],
  [-290, 131, 1],
  [-274.3, 132.4, 1],
  [-292, 141.7, 1],
  [-274.5, 139.5, 0],
  [-285.2, 115.6, 1],
  [-281.7, 136, 0],
  [-299.9, 116.6, 1],
  [-482.3, -26.3, 0],
  [-486.6, -25.3, 0],
  [-486.8, -19.5, 0],
  [-310.9, -120.7, 0],
  [-318.6, -121.2, 0],
  [-320.5, -126.1, 0],
  [-331.1, -121.8, 0],
  [-334.6, -121.5, 0],
  [-440.1, 166.8, 0],
  [-431.9, 145.5, 0],
  [-443.7, 163.3, 1],
  [-436.8, 161.1, 0],
  [-442.7, 154.4, 1],
  [-408.2, 82.2, 1],
  [-224.7, 78.8, 0],
  [-217.7, 79.8, 1],
  [-207.4, 72.6, 1],
  [-219.7, 72.6, 1],
  [-212.3, 95.1, 0],
  [-205, 83.1, 1],
  [-223.8, 92.6, 0],
  [-411.4, -75.5, 0],
  [-408.7, -95.5, 1],
  [-416.9, -66.7, 0],
  [-239.4, -141.3, 0],
  [-240.5, -137.8, 0],
  [-242.5, -130, 0],
  [-246.4, -132.1, 0],
  [-243.3, -141.9, 0],
  [-386.3, 122, 1],
  [-387.3, 118.3, 1],
  [-377.7, 120.8, 0],
  [-377.8, 111.6, 1],
  [-371.1, 121.7, 0],
  [-381.6, 121.8, 1],
  [-381.5, 125.3, 0],
  [-386.5, 125.9, 1],
  [-378.5, 108.2, 1],
  [-146.4, 144.8, 1],
  [-148.9, 132.2, 0],
  [-147.8, 138.9, 1],
  [-150.9, 143.2, 0],
  [-408.3, -195.5, 0],
  [-426.3, -189.4, 1],
  [-303.9, 97.7, 0],
  [-278.4, 91.2, 1],
  [-289.7, 104.2, 1],
  [-275.6, 98.4, 1],
  [-278.5, 105, 1],
  [-293.9, 103.2, 1],
  [-256.5, -59.2, 0],
  [-246.7, -41, 0],
  [-242.1, -49.2, 0],
  [-251.1, -39.1, 0],
  [-238.7, -45.4, 0],
  [-246.2, -44.9, 1],
  [-251.5, -47.8, 0],
  [-520.7, -49.8, 0],
  [-516.3, -38.6, 0],
  [-515.8, -49.5, 0],
  [-509.3, -35.4, 0],
  [-504.7, -37.3, 0],
  [-506.6, -50.6, 1],
  [-513, -53.6, 0],
  [-511.8, -43.9, 0],
  [-502.8, -55.5, 1],
  [-335.1, -182.4, 0],
  [-344.3, -167.4, 0],
  [-341.3, -191.7, 0],
  [-351.1, -164.6, 0],
  [-348.5, -182.2, 1],
  [-354, -175.9, 0],
  [-342.2, -178.1, 0],
  [-155, 119.1, 1],
  [-154.3, 134, 1],
  [-149.3, 115.9, 1],
  [-152.2, 138.9, 1],
  [-141.7, 133.7, 0],
  [-147.1, 122.4, 1],
  [-159.9, 125.6, 1],
  [-148.3, 127.6, 1],
  [-145.5, 133.3, 1],
  [-350.8, -63.7, 1],
  [-353.2, -59.7, 0],
  [-346.2, -70.6, 0],
  [-357.4, -62.2, 0],
  [-345, -58.8, 0],
  [-356.1, -65.9, 0],
  [-341.8, -66.8, 1],
  [-340.5, -57.9, 0],
  [-351.6, -53.7, 0],
  [-352.1, -67.1, 0],
  [-346.2, -64.1, 0],
  [-284.2, -7.8, 0],
  [-461.5, 4.6, 0],
  [-446.2, -15.3, 1],
  [-459.3, -22.5, 0],
  [-460.5, -14.4, 0],
  [-372.2, 26.2, 1],
  [-367, 32.7, 0],
  [-366.2, 29.2, 1],
  [-363.6, 32.6, 1],
  [-364.7, 36.5, 1],
  [-157.3, 140, 0],
  [-155.3, 148.2, 1],
  [-169.5, 140.5, 0],
  [-160, 145.4, 1],
  [-162.4, 135, 0],
  [-164.6, 141.3, 0],
  [-494.2, -79.7, 0],
  [-490.2, -83.1, 1],
  [-360.1, -12.9, 0],
  [-358.2, -2.4, 0],
  [-369.5, -10.1, 0],
  [-374.7, -20.9, 0],
  [-354.2, -8.2, 0],
  [-345.8, -21, 0],
  [-357.1, -17.4, 1],
  [-361.3, -33.6, 0],
  [-291.1, 45.1, 1],
  [-294.6, 38.8, 1],
  [-300.5, 45.9, 1],
  [-299.9, 51.1, 0],
  [-286.2, 45.7, 1],
  [-290.5, 27.1, 1],
  [-282.9, 37.5, 1],
  [-388, 173.9, 0],
  [-404.8, 189.2, 1],
  [-412.2, 78, 1],
  [-421.8, 90.9, 0],
  [-418.9, 96.5, 1],
  [-377.8, 124.6, 0],
  [-373, 112.9, 1],
  [-378.5, 117.4, 1],
  [-384.2, 111.4, 1],
  [-374.2, 118.4, 0],
  [-341.7, 78.1, 0],
  [-345.9, 79.1, 0],
  [-325.3, 97.5, 1],
  [-336.7, 77.7, 0],
  [-335.9, 73.2, 0],
  [-347.9, 89, 1],
  [-341.4, 81.6, 1],
  [-335, 83.9, 1],
  [-335.2, 94.4, 1],
  [-430.8, -3.3, 0],
  [-442.4, -2.5, 1],
  [-445.7, 11.9, 1],
  [-427.8, 3.3, 1],
  [-441.5, 14.9, 1],
  [-426.6, -5.3, 1],
  [-435.2, -99.9, 0],
  [-445.3, -102.6, 1],
  [-439.1, -97.5, 0],
  [-444.8, -98.7, 0],
  [-447.9, -89.9, 0],
  [-451.7, -98.4, 0],
  [-443.3, -87, 1],
  [-424.5, -57.9, 0],
  [-412.7, -48.1, 1],
  [-425.1, -70.7, 0],
  [-421.1, -64.1, 1],
  [-412, -61.4, 0],
  [-414.1, -52.6, 0],
  [-424.7, -63.9, 1],
  [-428.8, -60.6, 0],
  [-404.1, -64.3, 1],
  [-400.1, 18.2, 1],
  [-402.7, 24.9, 1],
  [-330.7, -3.7, 0],
  [-419.2, 145.7, 0],
  [-314.4, -212, 0],
  [-313.6, -207.8, 1],
  [-300.4, -208, 0],
  [-303.9, -191.3, 0],
  [-326.3, -183.2, 1],
  [-432, 57.8, 1],
  [-424.8, 62.9, 0],
  [-428.3, 58.6, 1],
  [-432.8, 45.9, 1],
  [-230.7, 7.2, 1],
  [-234.1, 11.8, 1],
  [-242.9, 0.5, 1],
  [-225.7, 3.9, 0],
  [-256.2, 14, 0],
  [-243.7, 6, 0],
  [-259.8, 9.1, 1],
  [-146, 105.6, 1],
  [-159.1, 120.1, 1],
  [-152.1, 128.3, 1],
  [-161.4, 113.4, 1],
  [-169, 105.5, 1],
  [-167.9, 121.5, 0],
  [-469.9, 160.2, 0],
  [-463.2, 159.4, 0],
  [-466, 167.2, 0],
  [-474.2, 157.1, 1],
  [-166.5, -58.8, 0],
  [-188.6, -60.7, 0],
  [-175, -56.7, 1],
  [-314.7, -67.8, 0],
  [-325.7, -70.6, 0],
  [-319.4, -78.8, 0],
  [-318.1, -64.7, 0],
  [-316.2, -71.3, 0],
  [-315.9, -75.3, 0],
  [-311.3, -72.2, 1],
  [-326.7, -77.8, 0],
  [-312.8, -64.1, 0],
  [-226, -178.1, 0],
  [-335.1, -144.8, 0],
  [-335.4, -158, 1],
  [-329.6, -154.9, 1],
  [-332.5, -150.5, 0],
  [-336.9, -150.7, 0],
  [-224.6, -117.9, 1],
  [-242.7, -107.3, 1],
  [-233.7, -106.9, 0],
  [-222.5, -114.6, 0],
  [-231.6, -119, 0],
  [-247.6, -105.8, 0],
  [-250.6, -111.5, 1],
  [-246.6, -109.6, 0],
  [-237.5, -116, 0],
  [-234, -99.8, 1],
  [-234.1, -114.1, 1],
  [-192.1, -62.1, 0],
  [-279.4, -10.6, 0],
  [-289.5, -17.3, 1],
  [-225.7, 111.6, 0],
  [-240.9, 100.5, 1],
  [-250.7, 125, 1],
  [-220.1, 113.3, 1],
  [-251, 113.3, 1],
  [-252.5, 121.3, 1],
  [-227.6, 106.7, 0],
  [-235.2, 120.2, 0],
  [-240.2, 124.7, 0],
  [-224, 116.9, 0],
  [-234, 116.8, 1],
  [-261.4, -50.2, 0],
  [-275.9, -34.6, 0],
  [-253, -43.6, 0],
  [-278.5, -39, 0],
  [-266, -56.6, 0],
  [-279.4, -60.5, 0],
  [-268.4, -34.9, 0],
  [-264.4, -43.1, 0],
  [-259.9, -55.3, 0],
  [-254.4, -39.7, 0],
  [-277.9, -45.1, 1],
  [-266.1, -39.1, 0],
  [-160.2, 9.7, 1],
  [-162.5, -0.9, 1],
  [-233.3, 73.5, 0],
  [-224.5, 85.7, 1],
  [-233.4, 86.2, 1],
  [-179.1, 44, 1],
  [-170.4, 46.8, 1],
  [-185.8, -48, 0],
  [-191.4, -48.2, 0],
  [-189.5, -51.6, 1],
  [-199.4, -49.4, 0],
  [-192.4, -40.1, 1],
  [-195.9, -52.5, 0],
  [-191.5, -44, 0],
  [-160.3, 23.7, 1],
  [-164.8, 27.2, 1],
  [-271, -42.6, 1],
  [-284.5, -54.6, 1],
  [-261.3, -60.9, 1],
  [-280.3, -49, 0],
  [-256.8, -62.5, 1],
  [-268.8, -51, 0],
  [-275.9, -56.6, 1],
  [-271.3, -58.9, 1],
  [-260.4, -66, 1],
  [-148.1, 28.1, 1],
  [-158.1, 27, 1],
  [-459.8, -48.7, 0],
  [-458.6, -45.4, 0],
  [-463.7, -47.5, 0],
  [-464.2, -43, 0],
  [-457.7, -40.6, 0],
  [-249.7, -72.5, 0],
  [-236.7, -70.5, 0],
  [-257.2, -73.5, 0],
  [-241.6, -87.2, 0],
  [-239.9, -63.8, 0],
  [-257.3, -69.4, 0],
  [-242.6, -68.4, 0],
  [-201.9, -21.6, 0],
  [-187.8, 1, 0],
  [-298.4, -67.5, 0],
  [-297.2, -55.3, 1],
  [-290.5, -72.6, 0],
  [-294.2, -64.9, 0],
  [-306, -62.8, 0],
  [-298.1, -72, 0],
  [-303.9, -59, 0],
  [-289.1, -56.8, 0],
  [-203.7, -144.5, 0],
  [-188.8, -142, 0],
  [-188.2, -135.6, 0],
  [-194.2, -145.3, 0],
  [-234.2, 182.2, 1],
  [-225.6, 191.4, 0],
  [-228.9, 188.3, 1],
  [-219.2, 192, 1],
  [-235.6, 189, 1],
  [-227.5, 175.4, 1],
  [-163.8, -40.3, 0],
  [-156.9, -38.7, 0],
  [-232.1, 138.6, 1],
  [-241.8, 128.7, 1],
  [-247.3, 154.9, 1],
  [-230.2, 144.9, 1],
  [-226.3, 132.7, 1],
  [-401.5, 162.1, 0],
  [-293.5, -81, 0],
  [-292.9, -77.4, 0],
  [-523.7, -2.6, 0],
  [-504.7, -11.3, 0],
  [-517.5, -2.7, 0],
  [-502.5, -16.6, 1],
  [-369.6, 165.8, 0],
  [-357.7, 176.3, 0],
  [-362.3, 171.9, 0],
  [-358.7, 164.6, 1],
  [-364.9, 154, 0],
  [-342.3, 147.8, 0],
  [-360.1, 153.8, 0],
  [-358.3, 142.8, 1],
  [-348, 169.8, 1],
  [-352.1, 142.8, 0],
  [-358.4, 160.4, 0],
  [-342.8, 153.9, 0],
  [-343.8, 157.4, 0],
  [-350.2, 157.2, 1],
  [-362.5, 159.1, 0],
  [-256.6, 184.9, 1],
  [-255, 195.9, 1],
  [-256.6, 189.2, 1],
  [-261.1, 193.4, 1],
  [-296.6, 49.1, 1],
  [-304.2, 57.9, 1],
  [-290.4, 51.8, 0],
  [-444.7, -46.6, 0],
  [-448.9, -47.5, 0],
  [-427.5, -42.3, 0],
  [-435.2, -70.9, 0],
  [-431.1, -45.5, 1],
  [-431.8, -55.5, 0],
  [-433, -49.8, 0],
  [-439.6, -60.5, 0],
  [-438.6, -36.6, 0],
  [-437.2, -65.3, 0],
  [-433.4, -40.7, 1],
  [-444.5, -70.6, 0],
  [-452.7, -63.6, 0],
  [-441.7, -56.8, 0],
  [-510.8, 33.3, 1],
  [-179, 128, 1],
  [-161.3, 131.4, 1],
  [-157.4, 114.2, 1],
  [-178.4, 115.3, 1],
  [-500.3, -75.8, 0],
  [-249.6, -168.3, 1],
  [-240.5, -156.6, 0],
  [-233.4, -146.4, 0],
  [-357.8, -184.1, 0],
  [-353.6, -185.5, 1],
  [-362.9, -174.1, 0],
  [-362.8, -177.4, 1],
  [-362.4, -169.2, 0],
  [-358.6, -170.2, 0],
  [-438.8, 92.9, 0],
  [-455.8, 95.5, 1],
  [-431, 96, 1],
  [-454.7, 102.1, 0],
  [-438.6, 111.1, 1],
  [-439.6, 106.3, 1],
  [-440.4, 96.3, 0],
  [-488.4, 172.4, 0],
  [-491.2, 190.4, 0],
  [-486.7, 194.3, 0],
  [-288.3, 125, 1],
  [-283.9, 124.5, 1],
  [-284.8, 110.6, 1],
  [-283, 120.5, 1],
  [-287.2, 120.5, 1],
  [-279.4, 113.5, 1],
  [-281.9, 117.2, 1],
  [-278.3, 120.7, 1],
  [-291.8, 115.7, 1],
  [-269.1, 183.1, 1],
  [-275.4, 178.4, 1],
  [-282.8, 173.1, 0],
  [-279.5, 166.3, 1],
  [-262.2, 170, 1],
  [-412.5, -27.2, 0],
  [-438.7, -31.3, 0],
  [-432.8, -35.7, 0],
  [-424.1, -41.6, 1],
  [-428.4, -19.4, 1],
  [-433.2, -27.1, 0],
  [-428.7, -32.8, 1],
  [-412.5, -32.9, 1],
  [-431.7, -22.3, 0],
  [-437.7, -40.4, 0],
  [-418.7, -47.8, 0],
  [-426.3, -49.7, 0],
  [-461.8, 108.9, 0],
  [-463.1, 101.4, 1],
  [-464.7, 98, 1],
  [-465.9, 109.4, 1],
  [-458.1, 102.4, 1],
  [-467.7, 102.8, 1],
  [-302.4, -159, 0],
  [-285.4, -165.3, 0],
  [-350.3, 37.9, 1],
  [-348.9, 33.4, 1],
  [-345.1, 33.2, 1],
  [-357.2, 22.4, 1],
  [-339.2, 26.9, 1],
  [-353.9, 15.3, 1],
  [-362.4, 48.4, 1],
  [-359, 49.5, 1],
  [-367.5, 23.2, 1],
  [-210.5, 64, 1],
  [-229.4, 66.3, 1],
  [-226, 72.2, 1],
  [-162.8, 119.9, 1],
  [-423.5, -147.2, 0],
  [-416.7, -134.9, 1],
  [-401.4, -136.8, 0],
  [-409.2, -143.5, 0],
  [-418.4, -144.5, 1],
  [-408.7, -148.2, 0],
  [-399.3, -145, 0],
  [-390.7, -136.4, 0],
  [-395.6, -143.4, 0],
  [-396.3, -131.3, 0],
  [-414.8, -149.6, 0],
  [-421.6, -141.2, 0],
  [-282, 159.7, 1],
  [-273, 143.1, 1],
  [-282.3, 141.6, 0],
  [-285.2, 163.6, 1],
  [-229.8, -183.6, 0],
  [-225.5, -186.2, 0],
  [-298.9, 136.2, 1],
  [-293.4, 134.3, 1],
  [-294.8, 129, 1],
  [-399.8, 187.3, 0],
  [-503.5, -20, 0],
  [-511.9, -19.1, 0],
  [-523.8, -41.5, 0],
  [-505.5, -27.1, 0],
  [-437.5, 139, 0],
  [-441.4, 147.7, 1],
  [-435.4, 169.3, 0],
  [-427.4, 151.3, 0],
  [-445.3, 158.1, 0],
  [-449.4, 163.3, 0],
  [-447.1, 151.6, 0],
  [-265.1, 129.2, 1],
  [-260.6, 133.7, 0],
  [-231.6, 120.8, 1],
  [-257.1, 139.9, 0],
  [-253.2, 116.9, 1],
  [-265.9, 132.6, 1],
  [-413.6, -123.1, 1],
  [-412.5, -130.1, 0],
  [-419.3, -122.4, 0],
  [-417.8, -140.5, 0],
  [-424.1, -134.2, 0],
  [-425.8, -139.2, 1],
  [-419.6, -111.1, 0],
  [-407.9, -120.1, 0],
  [-427.7, -133.9, 1],
  [-444.4, 40.3, 1],
  [-440, 46.1, 1],
  [-434.1, 38.6, 1],
  [-425.9, 50.6, 0],
  [-426, 47.2, 1],
  [-437.4, 41.8, 0],
  [-433, 33.8, 1],
  [-228.8, 170.1, 0],
  [-231.6, 173.6, 1],
  [-237, 178.8, 0],
  [-230.3, 153.8, 0],
  [-238.5, 173.4, 1],
  [-238.4, 161.5, 1]
], westernBikes = [
  [-193, -10],
  [-213, 29],
  [-226, 165],
  [-295, 78],
  [-226, -165],
  [-282, -103],
  [-313, -178],
  [-300, -16],
  [-303, 76],
  [-402, 157],
  [-459, 184],
  [-439, 87],
  [-487, 18],
  [-487, -50],
  [-402, -162],
  [-382, -80],
  [-405, 19],
  [-212, -73]
];

// game/frontier.js
var westernShore = [
  [-112, 26],
  [-132, 39],
  [-160, 42],
  [-174, 58],
  [-165, 82],
  [-141, 106],
  [-136, 131],
  [-146, 157],
  [-168, 159],
  [-191, 186],
  [-219, 197],
  [-243, 192],
  [-268, 209],
  [-290, 194],
  [-289, 163],
  [-305, 140],
  [-303, 105],
  [-314, 93],
  [-325, 111],
  [-321, 138],
  [-329, 165],
  [-361, 195],
  [-390, 208],
  [-419, 198],
  [-450, 218],
  [-478, 217],
  [-495, 194],
  [-494, 171],
  [-522, 141],
  [-527, 117],
  [-498, 101],
  [-474, 98],
  [-464, 79],
  [-481, 62],
  [-515, 67],
  [-534, 53],
  [-543, 14],
  [-525, -11],
  [-529, -43],
  [-516, -84],
  [-482, -92],
  [-470, -113],
  [-473, -160],
  [-451, -191],
  [-416, -205],
  [-386, -189],
  [-354, -196],
  [-330, -219],
  [-296, -212],
  [-276, -188],
  [-251, -183],
  [-222, -195],
  [-198, -181],
  [-194, -161],
  [-161, -142],
  [-145, -121],
  [-155, -94],
  [-183, -78],
  [-159, -62],
  [-138, -61],
  [-126, -36]
], westernRoads = [
  [
    [-90.7, -12],
    [-103, -13],
    [-129, -13],
    [-154, -24],
    [-183, -22],
    [-212, -8],
    [-241, -5],
    [-263, -12],
    [-302, -31],
    [-332, -32],
    [-365, -21],
    [-385, 1],
    [-407, 12],
    [-432, 11],
    [-458, -3],
    [-498, -9]
  ],
  [
    [-90.9, 8],
    [-117, 9],
    [-151, 13],
    [-177, 24],
    [-195, 41],
    [-198, 70],
    [-184, 98],
    [-173, 119],
    [-182, 144],
    [-206, 161],
    [-240, 154],
    [-258, 128],
    [-267, 98],
    [-283, 78],
    [-318, 66],
    [-350, 76],
    [-365, 104],
    [-365, 141],
    [-385, 165],
    [-418, 166],
    [-451, 180],
    [-474, 164],
    [-488, 134],
    [-456, 111],
    [-444, 82],
    [-451, 51],
    [-477, 36],
    [-503, 34],
    [-514, 11],
    [-498, -9],
    [-497, -50],
    [-464, -67],
    [-437, -84],
    [-429, -115],
    [-442, -145],
    [-428, -169],
    [-402, -168],
    [-363, -151],
    [-340, -164],
    [-313, -184],
    [-282, -158],
    [-245, -150],
    [-223, -158],
    [-202, -136],
    [-178, -118],
    [-209, -90],
    [-215, -65],
    [-183, -22]
  ],
  [
    [-117, 9],
    [-129, -13],
    [-144, -40],
    [-167, -45],
    [-187, -56],
    [-215, -65],
    [-245, -79],
    [-280, -79],
    [-302, -92],
    [-343, -91],
    [-373, -74],
    [-410, -71],
    [-437, -84]
  ],
  [
    [-154, -24],
    [-151, 13]
  ],
  [
    [-212, -8],
    [-217, 16],
    [-195, 41],
    [-224, 55],
    [-267, 98]
  ],
  [
    [-245, -150],
    [-259, -123],
    [-245, -79],
    [-257, -44],
    [-263, -12],
    [-244, 20],
    [-224, 55],
    [-209, 88],
    [-206, 119],
    [-206, 161]
  ],
  [
    [-340, -164],
    [-355, -131],
    [-343, -91],
    [-324, -60],
    [-302, -31],
    [-291, 2],
    [-308, 33],
    [-318, 66]
  ],
  [
    [-429, -115],
    [-391, -118],
    [-355, -131],
    [-325, -140],
    [-286, -115],
    [-259, -123]
  ],
  [
    [-464, -67],
    [-451, -38],
    [-458, -3],
    [-451, 51],
    [-417, 70],
    [-385, 66],
    [-350, 76]
  ],
  [
    [-410, -71],
    [-400, -39],
    [-385, 1],
    [-362, 25],
    [-350, 76]
  ],
  [
    [-385, 165],
    [-407, 141],
    [-414, 108],
    [-417, 70],
    [-422, 43],
    [-407, 12]
  ],
  [
    [-488, 134],
    [-458, 137],
    [-414, 108],
    [-386, 103],
    [-365, 104]
  ],
  [
    [-283, 78],
    [-267, 47],
    [-244, 20],
    [-217, 16]
  ],
  [
    [-302, -92],
    [-282, -114],
    [-282, -158]
  ],
  [
    [-503, 34],
    [-469, 17],
    [-451, 51]
  ],
  [
    [-240, 154],
    [-209, 141],
    [-173, 119]
  ],
  [
    [-429, -115],
    [-449, -133],
    [-442, -145]
  ],
  [
    [-332, -32],
    [-343, 5],
    [-333, 26],
    [-308, 33]
  ]
], westernWidth = (i) => i === 0 ? 5.85 : i === 1 ? 5.16 : i < 11 ? 4.24 : 3.46, islandBounds = Object.freeze({ left: -544, right: 201, top: -220, bottom: 219 }), terraceX = [
  [-465, -435, -4.25],
  [-371, -338, 3.55],
  [-253, -223, 2.52],
  [-161, -127, 2.33]
];
function westHeight(x, z) {
  let h = 0;
  for (let [lo, hi, rise] of terraceX) x < hi && (h += x < lo ? rise : rise * (hi - x) / (hi - lo));
  return z < -121 && (h += z < -149 ? 1.58 : 1.58 * (-121 - z) / 28), z > 101 && (h -= z > 137 ? 1.23 : 1.23 * (z - 101) / 36), h;
}
var corridors = [
  ["El Portazgo", "Control de salida", -183, -19, "puesto", 13264702],
  ["Las Higueras", "Casa de labor", -212, 62, "huerta", 8492603],
  ["Puerto de Bruma", "Lonja de Bruma", -214, 158, "muelle", 4753540],
  ["Los Invernaderos", "Semillero 3", -268, 90, "huerta", 9213249],
  ["Mina Mercedes", "Casa de m\xE1quinas", -217, -145, "mina", 10184017],
  ["San L\xE1zaro", "Pabell\xF3n de ingreso", -277, -98, "clinica", 3966850],
  ["Pico de Niebla", "Estaci\xF3n de viento", -316, -179, "eolica", 5668230],
  ["Barrio Alto", "Cine Maravillas", -294, -14, "cine", 12084051],
  ["Presa del Lobo", "Control de caudal", -318, 64, "agua", 5598837],
  ["El Robledal", "Albergue del paso", -392, 152, "bosque", 7963210],
  ["D\xE1rsena Sur", "Tinglado 7", -472, 161, "carga", 10707516],
  ["Base del Valle", "Hangar de correo", -421, 77, "hangar", 5600139],
  ["Isla de la Cruz", "Salvamento", -502, 14, "rescate", 12341813],
  ["La Fundici\xF3n", "Alto horno", -465, -54, "fabrica", 8605766],
  ["Sierra Negra", "Observatorio", -414, -160, "ciencia", 5469859],
  ["Colonia Mirador", "Central telef\xF3nica", -389, -75, "radio", 11438673],
  ["Plaza del Sol", "Mercado cubierto", -388, 7, "mercado", 12159038],
  ["El Aserradero", "Secadero", -201, -76, "bosque", 8224847]
].map(([name2, label2, x, z, style, color], i) => ({ name: name2, label: label2, x, z, style, color, zone: 13 + i }));

// game/coast.js
var coast = [
  [-114, -26],
  [-102, -34],
  [-103, -51],
  [-89, -68],
  [-64, -72],
  [-50, -64],
  [-36, -68],
  [-14, -87],
  [8, -90],
  [36, -79],
  [48, -65],
  [68, -62],
  [86, -71],
  [103, -64],
  [111, -49],
  [103, -37],
  [92, -28],
  [94, -21],
  [116, -13],
  [130, 4],
  [128, 11],
  [149, 11],
  [150, 5],
  [143, -10],
  [151, -23],
  [163, -26],
  [167, -21],
  [166, 4],
  [164, 11],
  [179, 11],
  [180, 3],
  [176, -12],
  [181, -23],
  [193, -18],
  [200, -4],
  [198, 12],
  [192, 23],
  [188, 31],
  [177, 29],
  [179, 19],
  [164, 19],
  [161, 27],
  [151, 25],
  [150, 19],
  [126, 19],
  [114, 25],
  [96, 25],
  [91, 35],
  [96, 51],
  [78, 70],
  [61, 71],
  [41, 59],
  [29, 62],
  [14, 83],
  [-9, 90],
  [-26, 83],
  [-33, 71],
  [-56, 63],
  [-81, 71],
  [-103, 60],
  [-106, 40],
  [-99, 27],
  ...westernShore
], shoreline = extendShore(coast), caves = [
  { x: 156, z: -9, name: "Gruta del Salitre", zone: 11 },
  { x: 188, z: -7, name: "Cantera del Este", zone: 12 }
], bridges = [
  { x: 138.5, z: 15, w: 23 },
  { x: 171.5, z: 15, w: 15.5 }
], caveAt = (p) => caves.find((v2) => Math.abs(p.x - v2.x) < 4 && Math.abs(p.z - v2.z) < 9), onBridge = (x, z) => causeway(x, z) || Math.abs(z - 15) < 4 && bridges.some((v2) => Math.abs(x - v2.x) < v2.w / 2), smooth01 = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
function elevation(x, z, state) {
  return z > 4e3 ? worldHeight(state, x, z) : x < -640 || x < -555 && Math.abs(z) > 200 ? ruralHeight(x, z) : x <= 120 ? x < -122 ? westHeight(x, z) : 0 : smooth01((x - 120) / 36) * 1.32 + smooth01((x - 149) / 36) * 0.95 + smooth01((8 - z) / 22) * smooth01((x - 140) / 14) * 1.4 + 0.39 * Math.sin(x * 0.17 + z * 0.087) * smooth01((x - 173) / 20);
}
var heightOf = (p, w) => elevation(p.x, p.z, w), edgesOf = (coast2) => coast2.map(([x, z], i) => {
  let [bx, bz] = coast2[(i + 1) % coast2.length], dx = bx - x, dz = bz - z;
  return { x, z, bx, bz, dx, dz, length: Math.hypot(dx, dz) };
}), coastEdges = edgesOf(coast), shoreEdges = edgesOf(shoreline), coastBands = /* @__PURE__ */ new Map();
for (let e of shoreEdges)
  for (let j = Math.floor(Math.min(e.z, e.bz) / 16); j <= Math.floor(Math.max(e.z, e.bz) / 16); j++)
    coastBands.has(j) || coastBands.set(j, []), coastBands.get(j).push(e);
function onLand(x, z) {
  let yes = !1;
  for (let e of coastBands.get(Math.floor(z / 16)) || [])
    e.z > z != e.bz > z && x < e.x + (z - e.z) * e.dx / e.dz && (yes = !yes);
  return yes;
}
var sites = [
  // Name, building, center, district accent
  ["Astilleros", "Nave 12", -75, -52, 10902075],
  ["Canal Norte", "Radio Costa", -9, -68, 5863556],
  ["Pinar", "Guardabosques", 65, -48, 6386771],
  ["Cabo del Faro", "Casa del farero", 104, 6, 12674112],
  ["Salinas", "Bombeo", 67, 49, 5536640],
  ["La Feria", "Taquillas", -3, 68, 12222777],
  ["Barrio del R\xEDo", "Pensi\xF3n R\xEDo", -77, 47, 9330262],
  ["Terminal Oeste", "Aduana", -101, -4, 4680047]
].map(([name2, label2, x, z, color], i) => ({ name: name2, label: label2, x, z, color, zone: i + 3 })), westernRooms = plots.map(([i, x, z, label2]) => ({
  ...corridors[i],
  x,
  z,
  label: label2 || corridors[i].label,
  main: !label2
})), westernSites = westernRooms.slice(0, corridors.length), allSites = [...sites, ...westernSites], islandRooms = [
  ...sites,
  ...[
    ["Cafeter\xEDa", -40, -42],
    ["Cl\xEDnica", 28, -48],
    ["Librer\xEDa", 37, 38],
    ["Correos", -37, 40]
  ].map(([label2, x, z], i) => ({
    label: label2,
    x,
    z,
    zone: [4, 5, 7, 9][i],
    color: [11696963, 4818816, 9590855, 5269378][i]
  })),
  ...westernRooms
], rooms = [...islandRooms, ...farmsteads], nearRooms = /* @__PURE__ */ new Map(), roomKey = (x, z) => Math.floor(x / 16) * 4096 + Math.floor(z / 16);
for (let r of rooms)
  for (let a = Math.floor((r.x - 7) / 16); a <= Math.floor((r.x + 7) / 16); a++)
    for (let b = Math.floor((r.z - 5) / 16); b <= Math.floor((r.z + 5) / 16); b++) {
      let key = a * 4096 + b;
      nearRooms.has(key) || nearRooms.set(key, []), nearRooms.get(key).push(r);
    }
var roomAt = (p) => nearRooms.get(roomKey(p.x, p.z))?.find((r) => Math.abs(p.x - r.x) < 7 && Math.abs(p.z - r.z) < 5), outer = (p) => Math.abs(p.x) > 75 || p.z < -22 || p.z > 21;
function coastZone(p) {
  if (p.x > 133) return p.x < 172 ? 11 : 12;
  if (p.x < -122) {
    let r = roomAt(p);
    if (r) return r.zone;
  }
  if (p.x < -615) return township(p.x, p.z).zone;
  let best = 1 / 0, zone = 0;
  for (let s of p.x < -120 ? allSites : sites) {
    let ds = (s.x - p.x) ** 2 + (s.z - p.z) ** 2;
    ds < best && (best = ds, zone = s.zone);
  }
  return zone;
}
function outerColliders(box2) {
  for (let cave of caves) {
    for (let sign of [-1, 1]) box2(cave.x + sign * 4.05, cave.z, 1.9, 17.5, "roca", cave.zone);
    box2(cave.x, cave.z - 8.3, 9.3, 1.85, "roca", cave.zone);
  }
  function interior(r) {
    let add = (dx, dz, w, d, kind) => box2(r.x + dx, r.z + dz, w, d, kind, r.zone);
    for (let s of [-1, 1]) {
      add(6.88 * s, 0, 0.24, 10, "muro");
      for (let v2 of [-1, 1]) add(4.05 * v2, 4.88 * s, 5.9, 0.24, "muro");
      add(6.1 * s, -2 * s, 1.05, 3.8, "armario");
    }
    add(0, 0.15, 4, 0.22, "tabique"), add(-3.9, -2.5, 2.1, 1.1, "mesa"), add(3.9, 2.7, 2.2, 1.15, "mesa");
  }
  rooms.slice(0, 12).forEach(interior);
  for (let [x, z, w, d, kind] of [
    [-88, -44, 3, 11, "carga"],
    [-79, -34, 11, 3, "carga"],
    [-63, -53, 3, 9, "carga"],
    [-65, -40, 9, 3, "carga"],
    [-98.9, -19, 10, 3, "carga"],
    [-86, 10, 3, 11, "carga"],
    [-87, 18, 3, 4, "carga"],
    [-86, 35, 7, 6, "casa"],
    [-60, 44, 6, 11, "casa"],
    [-90, 50, 5, 9, "casa"],
    [-51, 37, 8, 7, "casa"],
    [-51, 49, 8, 7, "casa"],
    [-22, -59, 6, 8, "casa"],
    [6, -68, 6, 9, "casa"],
    [-9, -78, 2, 2, "antena"],
    [52.6, 48, 2.4, 8, "carga"],
    [71, 34, 11, 3, "carga"],
    [78.5, 49, 4, 4, "silo"],
    [78, 55, 4, 4, "silo"],
    [114, 7, 5.4, 5.4, "faro"],
    [95, -9, 4, 5, "casa"],
    [82, 15, 5, 4, "casa"],
    [-3, 51, 9, 2, "noria"],
    [8, 63, 5, 5, "carpa"],
    [-16, 58, 5, 5, "carpa"],
    [-15, 69, 5, 5, "carpa"],
    [21, 40, 5, 5, "carpa"],
    [14.3, 38, 5, 5, "carpa"],
    [-12, 34, 4, 4, "fuente"],
    [14, -34, 5, 5, "fuente"]
  ])
    box2(x, z, w, d, kind, coastZone({ x, z }));
  let seed = 812, rand = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296;
  for (let [cx, cz, d, n] of [
    [157, 20, 5, 9],
    [185, 20, 5, 11],
    [193, 1, 3, 4],
    [149, -3, 3, 5],
    [85, -49, 14, 24],
    [48, -54, 11, 17],
    [66, -34, 7, 8],
    [-44, 56, 9, 9],
    [-46, -59, 7, 7],
    [20, -66, 10, 11],
    [1, 36, 7, 6],
    [-89, -28, 6, 6],
    [66, 60, 7, 8],
    [82, -14, 6, 5],
    [-73, 58, 6, 6]
  ]) {
    let trees2 = [];
    for (let j = 0; j < n; j++) {
      let a = rand() * 6.28, radius2 = Math.sqrt(rand()) * d, x = cx + Math.cos(a) * radius2, z = cz + Math.sin(a) * radius2;
      !onLand(x, z) || caveAt({ x, z }) || caves.some((c) => Math.abs(c.x - x) < 5.5 && Math.abs(c.z - z) < 9.7) || x > 143 && Math.abs(x - 156) < 2 && z < 15 || roads.slice(0, 14).some((path2) => path2.some(([u, v2]) => Math.hypot(u - x, v2 - z) < 3.05)) || rooms.some((r) => Math.abs(x - r.x) < 9 && Math.abs(z - r.z) < 7) || trees2.some((t) => Math.hypot(t.x - x, t.z - z) < 2.6) || (trees2.push({ x, z }), box2(x, z, 0.72, 0.72, rand() < 0.52 ? "pino" : "roble", coastZone({ x, z })));
    }
  }
  westernRooms.forEach(interior);
  for (let entry of scenery) box2(...entry);
  for (let [x, z, id] of groves) box2(x, z, 0.72, 0.72, id ? "roble" : "pino", coastZone({ x, z }));
  farmsteads.forEach(interior);
  for (let p of roadProps) box2(p.x, p.z, p.w, p.d, p.kind, p.zone);
}
function smooth(points) {
  let out = [];
  for (let i = 1; i < points.length; i++) {
    let a = points[i - 2] || points[i - 1], b = points[i - 1], c = points[i], d = points[i + 1] || c;
    for (let j = 0; j < 10; j++) {
      let t = j / 10;
      out.push(
        [0, 1].map(
          (k) => b[k] + 0.5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k] + t * (3 * b[k] - 3 * c[k] + d[k] - a[k])))
        )
      );
    }
  }
  return [...out, points.at(-1)];
}
var roads = [
  [
    [-75, 1],
    [-83, 1],
    [-90.7, -12],
    [-86, -25],
    [-67, -29],
    [-52, -33],
    [-27, -31],
    [-9, -43],
    [5, -55],
    [21, -62],
    [39, -54],
    [41, -38],
    [56, -29],
    [78, -28],
    [85, -15],
    [84, 0],
    [96, 16],
    [109, 19],
    [116, 16],
    [126, 15],
    [138, 15],
    [149, 15],
    [160, 15],
    [172, 15],
    [186, 15],
    [192, 10],
    [192, 6]
  ],
  [
    [-90.7, -12],
    [-90.9, 8],
    [-92, 23],
    [-72, 32],
    [-66, 39],
    [-66.7, 51],
    [-64, 56],
    [-58, 57],
    [-44, 56],
    [-33, 54],
    [-24, 47],
    [-23, 34],
    [-9, 27],
    [5, 33],
    [11, 48],
    [26, 53],
    [44, 51],
    [53, 34],
    [65, 28],
    [81, 26],
    [93, 13],
    [89, 2],
    [75, 1]
  ],
  [
    [-60, -21],
    [-60, -31],
    [-54, -46],
    [-58, -59],
    [-73, -63],
    [-87, -59]
  ],
  [
    [-30, -21],
    [-30, -33],
    [-26, -47],
    [-13, -53],
    [-6, -58]
  ],
  [
    [0, -21],
    [0, -30],
    [-8, -41],
    [-4, -51]
  ],
  [
    [30, -21],
    [30, -28],
    [39, -37],
    [52, -35],
    [64, -38],
    [76, -40],
    [89, -60]
  ],
  [
    [60, -21],
    [60, -30],
    [64, -38]
  ],
  [
    [-60, 20],
    [-60, 26],
    [-68, 31],
    [-75, 38]
  ],
  [
    [-30, 20],
    [-30, 28],
    [-24, 40],
    [-29, 52],
    [-22, 72],
    [-17, 78],
    [-4, 80],
    [7, 75],
    [18, 57],
    [11, 48]
  ],
  [
    [0, 20],
    [-2, 31],
    [-4, 40],
    [-12, 47],
    [-11, 53],
    [-3, 59],
    [5, 54],
    [6, 47],
    [-4, 40]
  ],
  [
    [30, 20],
    [30, 25],
    [42, 29],
    [51, 30],
    [61, 39],
    [65, 40]
  ],
  [
    [60, 20],
    [61, 30],
    [57, 46],
    [59, 57],
    [77, 62],
    [87, 55],
    [87, 47],
    [81, 27]
  ],
  [
    [156, 15],
    [156, 9],
    [156, 4]
  ],
  [
    [186, 15],
    [186, 9],
    [188, 5]
  ],
  ...westernRoads
].map(smooth), widthAt = (i) => i >= 14 ? westernWidth(i - 14) : i === 0 ? 5.25 : i === 1 ? 4.6 : i === 11 ? 4.2 : i > 11 ? 3.5 : 4.22, roadTiles = /* @__PURE__ */ new Map(), cell = (x) => Math.floor(x / 16);
for (let [k, path2] of roads.entries())
  for (let i = 1; i < path2.length; i++) {
    let [x, z] = path2[i - 1], [xx, zz] = path2[i], u = xx - x, v2 = zz - z, seg = { k, x, z, u, v: v2, inv: 1 / (u * u + v2 * v2 || 1), width: widthAt(k) * 0.5 };
    for (let a = cell(Math.min(x, xx) - 12); a <= cell(Math.max(x, xx) + 12); a++)
      for (let b = cell(Math.min(z, zz) - 12); b <= cell(Math.max(z, zz) + 12); b++) {
        let key = a * 4096 + b;
        roadTiles.has(key) || roadTiles.set(key, []), roadTiles.get(key).push(seg);
      }
  }
function roadDistance(x, z, ignore = -1) {
  let closest = x < -498 ? distanceToLane(x, z) : 1 / 0, paths = roadTiles.get(cell(x) * 4096 + cell(z));
  if (!paths) return closest;
  for (let s of paths) {
    if (s.k === ignore) continue;
    let dx = x - s.x, dz = z - s.z, t = Math.max(0, Math.min(1, (dx * s.u + dz * s.v) * s.inv)), dist = Math.sqrt((dx - t * s.u) ** 2 + (dz - t * s.v) ** 2) - s.width;
    dist < closest && (closest = dist);
  }
  return closest;
}

// game/regions.js
var city = [
  ["Instituto Arce", -60, 1, -2],
  ["Las Torres", -30, 1, -1],
  ["Distrito 06", 0, 13, 0],
  ["Estaci\xF3n Sur", 30, 1, 1],
  ["Parque del Este", 60, 1, 2]
].map(([name2, x, z, zone]) => ({ name: name2, x, z, zone, region: "Distrito" })), destinations = [
  city[2],
  ...city.filter((t) => t.zone !== 0),
  ...sites.map((o) => ({ ...o, region: "Costa" })),
  ...caves.map((o) => ({ ...o, region: "Islas" })),
  ...westernSites.map((o) => ({ ...o, region: "Oeste" })),
  ...ruralHubs.map((o) => ({ ...o, region: biomes[o.biome][0] }))
], destinationsByZone = new Map(destinations.map((o) => [o.zone, o]));
function arrival(zone) {
  let o = destinationsByZone.get(zone) || destinations[0];
  return o.zone >= 3 && ![11, 12].includes(o.zone) ? { x: o.x, z: o.z + 2.35, yaw: Math.PI } : o.zone === 11 || o.zone === 12 ? { x: o.x, z: o.z + 3.1, yaw: Math.PI } : { x: o.x, z: o.z, yaw: 0 };
}

// net/vault.js
import { randomBytes, createCipheriv, createDecipheriv, createHmac as createHmac2 } from "node:crypto";
import { deflateRawSync, inflateRawSync } from "node:zlib";
var secret = /^[0-9a-f]{64}$/i.test(process.env.ZEXIO_SAVE_KEY || "") ? Buffer.from(process.env.ZEXIO_SAVE_KEY, "hex") : randomBytes(32), expedition = () => randomBytes(9).toString("base64url"), profile = (room, value) => createHmac2("sha256", secret).update(
  room.uuid + "|" + (typeof value == "string" && /^[a-zA-Z0-9_-]{20,60}$/.test(value) ? value : expedition())
).digest("base64url");
function belongings(w, id) {
  let gear = w.posts?.filter((q) => q.owner === id), guide = w.distress?.guide === id;
  return gear?.length || guide ? { belongings: { gear, guide } } : {};
}
function unpackGear(w, p) {
  let items2 = p.belongings;
  if (items2) {
    if (items2.guide && w.distress && !w.distress.guide && (w.distress.guide = p.id), items2.gear?.length) {
      w.posts ??= [];
      for (let q of items2.gear.slice(0, 2)) w.posts.length < 12 && w.posts.push({ ...q, owner: p.id });
    }
    delete p.belongings;
  }
}
function park(room, m) {
  let p = room.sim.state.players[m.id];
  p && (room.returning.delete(m.profile), room.returning.set(m.profile, { ...p, ...belongings(room.sim.state, m.id), online: !1, held: !1, seq: -1, riding: null }), room.returning.size > 12 && room.returning.delete(room.returning.keys().next().value));
}
function archive(room) {
  let w = room.sim.state, returning = new Map(room.returning);
  for (let m of room.members.values()) {
    if (m.visitor && !m.accepted) continue;
    let p = w.players[m.id];
    returning.set(m.profile, { ...p, ...belongings(w, m.id), visitor: !1, id: "", online: !1, held: !1, riding: null, seq: -1 });
  }
  let state = {
    ...w,
    players: {},
    ...w.outbreak ? { outbreak: { ...w.outbreak, roles: {}, finish: null, result: null }, enemies: [], parts: [] } : {},
    restVote: null,
    ...w.posts ? { posts: [] } : {},
    ...w.distress ? { distress: { ...w.distress, guide: null } } : {},
    bikes: w.bikes?.map((b) => ({ ...b, rider: null, speed: 0 })),
    sounds: [],
    effects: [],
    throws: [],
    marks: []
  }, owner = returning.get(room.owner);
  owner && (returning.delete(room.owner), returning.set(room.owner, owner));
  let data = Buffer.from(
    JSON.stringify(
      {
        version: 1,
        uuid: room.uuid,
        owner: room.owner,
        title: room.title,
        state,
        profiles: [...returning].slice(-12)
      },
      (_, v2) => typeof v2 == "number" && !Number.isInteger(v2) ? Math.round(v2 * 1e5) / 1e5 : v2
    )
  ), nonce = randomBytes(12), cipher = createCipheriv("aes-256-gcm", secret, nonce), bytes = Buffer.concat([
    nonce,
    cipher.update(deflateRawSync(data, { level: 4 })),
    cipher.final(),
    cipher.getAuthTag()
  ]);
  return {
    blob: bytes.toString("base64url"),
    uuid: room.uuid,
    title: room.title,
    tick: w.tick,
    bytes: bytes.length
  };
}
function restore(blob) {
  try {
    if (typeof blob != "string" || blob.length > 9e4 || !/^[a-zA-Z0-9_-]+$/.test(blob)) return null;
    let bytes = Buffer.from(blob, "base64url");
    if (bytes.toString("base64url") !== blob) return null;
    let decipher = createDecipheriv("aes-256-gcm", secret, bytes.subarray(0, 12));
    decipher.setAuthTag(bytes.subarray(-16));
    let compressed = Buffer.concat([decipher.update(bytes.subarray(12, -16)), decipher.final()]), data = JSON.parse(inflateRawSync(compressed, { maxOutputLength: 1024 * 1024 }).toString());
    return data.version !== 1 || !data.state?.coop || data.state.mode !== "survival" ? null : data;
  } catch {
    return null;
  }
}

// game/release.json
var release_default = { version: "0.4.7", code: 18, title: "\xDAltima se\xF1al" };

// net/discovery.js
var edition = release_default.version, capacity = (room) => room.sim.state.rules.seats || 6, coordinator = (room) => [...room.members.values()].find((m) => m.active && !m.visitor && m.profile === room.owner);
function setVisibility(room, visible) {
  visible && !room.listing && (room.listing = randomBytes2(15).toString("base64url")), visible || (room.listing = null);
}
function discoverable(room, time) {
  let host = coordinator(room), w = room.sim.state;
  return !!(room.listing && host && !room.deleted && !w.pitch?.result && !w.challenge?.end && (!room.running || w.rules.late !== !1) && time - host.seen <= 18e3 && time - room.action <= 15 * 6e4 && time - room.created <= 3 * 36e5);
}
function roomRegion(w) {
  return w.mod?.mapa ? w.mod.nombre : w.pitch ? "Estadio del puerto" : destinationsByZone.get(w.rules.region)?.name || "Distrito 06";
}
function listing(room) {
  let w = room.sim.state, r = w.rules;
  return {
    handle: room.listing,
    title: room.title,
    online: [...room.members.values()].filter((m) => m.active).length,
    open: capacity(room) - room.members.size,
    limit: capacity(room),
    running: room.running,
    mode: w.mod?.modo || "normal",
    mod: w.mod?.nombre || "",
    region: roomRegion(w),
    chat: r.chat,
    voice: r.voice,
    copies: r.copies,
    density: r.density,
    damage: r.damage,
    edition
  };
}
function fault(error) {
  return { error };
}
var currentArena = (w) => !!w.outbreak || !!w.mod?.funciones?.some((v2) => ["curar", "energia", "contagio", "traslado", "desarmar", "sigilo"].includes(v2.funcion));
function discover(rooms4, time, request) {
  if (request.edition !== edition) return fault("version");
  let rows = [...rooms4.values()].filter((room) => discoverable(room, time) && (!currentArena(room.sim.state) || request.arena === 1));
  if (request.op === "browse") return { op: "directory", edition, rooms: rows.map(listing) };
  if (request.op === "visit") {
    let room = rows.find((r) => r.listing === request.handle);
    return room ? room.banned.has(profile(room, request.profile)) ? fault("expelled") : room.members.size >= capacity(room) ? fault("full") : { room } : fault("closed");
  }
  if (request.op !== "quick") return fault("action");
  let candidates = rows.filter((r) => {
    let row = listing(r);
    return row.open && !r.banned.has(profile(r, request.profile)) && (!request.mode || row.mode === request.mode) && (!request.phase || request.phase === "playing" && row.running || request.phase === "waiting" && !row.running) && (!request.vanilla || !row.mod) && (!request.query || row.title.toLowerCase().includes(String(request.query).slice(0, 30).toLowerCase()));
  });
  return candidates.sort((a, b) => Number(b.running) - Number(a.running) || b.members.size - a.members.size || a.created - b.created), candidates.length ? { room: candidates[0] } : fault("empty");
}

// net/preferences.js
var preferences = {
  chat: ["Chat de texto", ["free", "quick", "off"], ["Libre y r\xE1pido", "Solo mensajes r\xE1pidos", "Desactivado"], "free"],
  globalChat: ["Canal global", [!0, !1], ["Disponible al activarlo", "Solo la sala"], !0],
  voice: ["Voz", ["near", "squad", "off"], ["Por proximidad", "Todo el equipo", "Desactivada"], "near"],
  copies: ["Copias del mundo", ["team", "owner", "all"], ["Equipo con invitaci\xF3n", "Solo propietario", "Todos, incluidas visitas"], "team"],
  late: ["Con la partida empezada", [!0, !1], ["Permitir entrar", "Cerrar nuevas entradas"], !0],
  ready: ["Para empezar", ["host", "all"], ["Decide el anfitri\xF3n", "Todos listos"], "host"],
  construction: ["Construcci\xF3n de visitas", ["own", "off"], ["Solo sus piezas", "Sin construcci\xF3n"], "own"],
  exchange: ["Intercambiar recursos", [!0, !1], ["Permitido", "Desactivado"], !0]
}, quickText = {
  ready: "Estoy listo",
  wait: "Esperadme",
  thanks: "\xA1Gracias!",
  good: "\xA1Bien hecho!",
  yes: "De acuerdo",
  no: "Negativo",
  here: "Agrup\xE9monos",
  danger: "\xA1Peligro cerca!",
  help: "Necesito ayuda",
  loot: "He encontrado bot\xEDn",
  move: "Avancemos",
  back: "\xA1Retirada!",
  ride: "Voy en moto",
  cover: "Cubridme",
  heal: "Necesito una venda",
  water: "Necesito agua",
  pass: "\xA1P\xE1samela!",
  goal: "Voy a porter\xEDa",
  defend: "\xA1A defender!",
  attack: "Voy al ataque"
};
function policy(rules) {
  return Object.fromEntries(Object.entries(preferences).map(([k, [, values, , fallback]]) => [k, values.includes(rules?.[k]) ? rules[k] : fallback]));
}
function canCopy(member) {
  let r = member.room;
  return member.visitor ? r.sim.state.rules.copies === "all" && !!member.accepted : member.profile === r.owner || r.sim.state.rules.copies !== "owner";
}
function globalAllowed(rules) {
  return rules.chat === "free" && rules.globalChat !== !1;
}

// game/creative/angles.js
var rad = Math.PI / 180;
var yaw = (type, item) => type === "objetos" ? item.ry ?? (item.giro || 0) * 90 : type === "inicio" ? -(item.giro || 0) : item.giro || 0;
function projected(o, x, y, z, w, h, d) {
  let a = (o.rx || 0) * rad, g2 = (o.rz || 0) * rad, ca = Math.cos(a), sa = Math.sin(a), cg = Math.cos(g2), sg = Math.sin(g2), py = x * sg + y * cg, ww = Math.abs(cg) * w + Math.abs(sg) * h, q = Math.abs(sg) * w + Math.abs(cg) * h;
  return { x: x * cg - y * sg, y: ca * py - sa * z, z: sa * py + ca * z, w: ww, h: Math.abs(ca) * q + Math.abs(sa) * d, d: Math.abs(sa) * q + Math.abs(ca) * d };
}
function footprint(o, w, h, d) {
  let b = projected(o, 0, h * 0.5, 0, w, h, d), y = yaw("objetos", o) * rad, c = Math.cos(y), s = Math.sin(y);
  return { w: Math.abs(c) * b.w + Math.abs(s) * b.d, d: Math.abs(s) * b.w + Math.abs(c) * b.d, dx: b.x * c + b.z * s, dz: b.z * c - b.x * s };
}
var follows = /* @__PURE__ */ new Set(["calle", "cruce", "giro", "acera", "barricada", "tronco", "coche", "jeep", "roca", "palet", "arbusto", "hierba"]), magnetEnabled = (o) => o.iman ?? follows.has(o.tipo);
function adhere(m, item, type = "piezas") {
  if (!m || !magnetEnabled(item)) return item;
  let d = (item.escala || 1) * 0.84, x = item.x, z = item.z, nx = ground(m, x - d, z) - ground(m, x + d, z), nz = ground(m, x, z - d) - ground(m, x, z + d), ny = 2 * d, y = yaw(type, item) * rad, c = Math.cos(y), s = Math.sin(y), vx = nx * c - nz * s, vz = nx * s + nz * c;
  return { ...item, rx: (item.rx || 0) + Math.atan2(vz, ny) / rad, rz: (item.rz || 0) - Math.atan2(vx, Math.hypot(ny, vz)) / rad };
}

// game/creative/catalog.js
var creatureNames = [
  "errante",
  "corredor",
  "durmiente",
  "imitador",
  "gritador",
  "acechador",
  "reptante",
  "rastreador",
  "febril",
  "silbador",
  "blindado",
  "mutado"
], props = {
  casa: ["Casa", 8, 6, 4.4, "Edificios"],
  clinica: ["Puesto m\xE9dico", 10, 7, 3.8, "Edificios"],
  almacen: ["Nave", 12, 9, 5.35, "Edificios"],
  refugio: ["Refugio", 6, 5, 3.65, "Edificios"],
  cobertizo: ["Cobertizo", 5, 4, 3.06, "Edificios"],
  carpa: ["Carpa", 4, 5, 2.85, "Edificios"],
  torre: ["Dep\xF3sito elevado", 4, 4, 8, "Edificios"],
  arco: ["Control de acceso", 7.4, 1.3, 4.75, "Edificios"],
  calle: ["Carretera", 6, 6, 0.035, "Calles"],
  giro: ["Curva", 6, 6, 0.035, "Calles"],
  cruce: ["Cruce", 6, 6, 0.035, "Calles"],
  acera: ["Acera", 2, 6, 0.15, "Calles"],
  barricada: ["Barricada", 2.45, 0.78, 1.24, "Calles"],
  cartel: ["Se\xF1al", 1.45, 0.26, 2.35, "Calles"],
  farola: ["Farola", 0.32, 0.32, 4.9, "Calles"],
  contenedor: ["Contenedor", 2.5, 5.8, 2.56, "Calles"],
  coche: ["Coche abandonado", 2.1, 4.5, 1.51, "Calles"],
  jeep: ["Todoterreno", 2.1, 4.5, 1.75, "Calles"],
  autobus: ["Autob\xFAs", 2.75, 10, 3.7, "Calles"],
  vagon: ["Vag\xF3n", 3, 13, 4.2, "Calles"],
  pino: ["Pino", 3.3, 3.3, 6.8, "Vegetaci\xF3n"],
  roble: ["Roble", 5.6, 5.6, 6.2, "Vegetaci\xF3n"],
  seco: ["\xC1rbol muerto", 3.6, 3.6, 5.4, "Vegetaci\xF3n"],
  arbusto: ["Zarza", 1.6, 1.48, 1.14, "Vegetaci\xF3n"],
  hierba: ["Hierba alta", 1.6, 1.6, 0.64, "Vegetaci\xF3n"],
  roca: ["Roca", 2.25, 1.46, 1.62, "Vegetaci\xF3n"],
  tronco: ["Tronco ca\xEDdo", 3.45, 0.61, 0.58, "Vegetaci\xF3n"],
  barril: ["Barril", 0.64, 0.64, 0.98, "Utiler\xEDa"],
  cajas: ["Cajas apiladas", 1.6, 1.1, 1.54, "Utiler\xEDa"],
  palet: ["Pal\xE9", 1.25, 1.16, 0.22, "Utiler\xEDa"],
  escombro: ["Escombros", 2.48, 2.22, 0.93, "Utiler\xEDa"],
  saco: ["Sacos terreros", 2.14, 0.91, 0.94, "Utiler\xEDa"],
  antena: ["Antena", 1.7, 1.7, 7.1, "Utiler\xEDa"],
  reja: ["Cerca met\xE1lica", 3.2, 0.12, 2.29, "Utiler\xEDa"]
}, buildings = ["casa", "clinica", "almacen", "refugio", "cobertizo", "carpa", "torre", "arco"], vegetation = ["pino", "roble", "seco", "arbusto", "hierba", "tronco"], elementTypes = ["caja", "cilindro", "esfera", "cono", "aro", "rampa", "cable"], substances = ["mate", "metal", "madera", "tela", "luz", "piedra"], lootTypes = {
  water: "Agua",
  food: "Comida",
  kit: "Piezas",
  bandage: "Venda",
  echo: "Granada eco",
  supply: "Suministros",
  serum: "Ant\xEDdoto",
  lure: "Se\xF1uelo",
  pack: "Mochila",
  coat: "Equipo t\xE1ctico",
  xen: "Xen",
  rescate: "Botiqu\xEDn",
  smoke: "Humo",
  flare: "Bengala"
};
var itemTags = [
  "suelo",
  "pared",
  "ventana",
  "puerta",
  "techo",
  "mesa",
  "silla",
  "cama",
  "arcon",
  "farol",
  "banco",
  "jardinera",
  "valla",
  "taller",
  "estante",
  "sofa",
  "trampa",
  "alarma",
  "cebo",
  "freno",
  "moto",
  "tanque"
], ceilings = {
  piezas: 240,
  focos: 16,
  botin: 24,
  modelos: 12,
  partes: 40,
  formas: 64,
  activos: 56,
  coste: 840
}, weatherNames = ["seco", "lluvia", "niebla", "tormenta", "variable"];
var terrains = [64, 96, 144, 192], dimensions = (map, o) => {
  if (o.tipo === "propio") {
    let v2 = map.modelos?.[o.modelo];
    return v2 ? [v2.nombre, v2.ancho, v2.fondo, v2.alto, "Mis objetos"] : null;
  }
  return props[o.tipo];
};
function costOf(map) {
  let units = 0;
  for (let o of map.piezas)
    o.tipo === "propio" ? units += Math.ceil((map.modelos[o.modelo]?.partes.length || 1) / 3) + 1 : buildings.includes(o.tipo) ? units += 13 : ["coche", "jeep", "vagon", "autobus"].includes(o.tipo) ? units += 10 : vegetation.includes(o.tipo) ? units += 3 : units += 2;
  return units + map.focos.reduce((n, x) => n + x.max * 3, 0);
}

// game/creative/layout.js
var radians = Math.PI / 180, rooms2 = ["casa", "clinica", "almacen", "refugio", "cobertizo", "carpa"], roads2 = ["calle", "giro", "cruce", "acera"], entrance = (o) => o.tipo === "almacen" ? 4.25 : o.tipo === "carpa" ? 2.15 : 1.75, heightOffset = (o) => o.y ?? 0, cache = /* @__PURE__ */ new WeakMap();
var walkable = /* @__PURE__ */ new Set([...roads2, "palet", "hierba", "arbusto"]), trunks = /* @__PURE__ */ new Set(["pino", "roble", "seco", "farola", "antena", "cartel"]);
function layout(map) {
  let previous = cache.get(map);
  if (previous && previous.revision === terrain(map).revision) return previous;
  let grid = /* @__PURE__ */ new Map(), boxes = [], flows = /* @__PURE__ */ new Map(), ref, add = (o, ix, iz, w, d, h, low = 0) => {
    if (o = adhere(map, o), o.rx || o.rz) {
      let ext = projected(o, ix, (h + low) * 0.5, iz, w, h - low, d);
      ix = ext.x, iz = ext.z, w = ext.w, d = ext.d, low = ext.y - ext.h * 0.5, h = ext.y + ext.h * 0.5;
    }
    let scale = o.escala ?? 1, t = (o.giro ?? 0) * radians, c = Math.cos(t), s = Math.sin(t), x = o.x + (ix * c + iz * s) * scale, z = o.z + (iz * c - ix * s) * scale, a = w * scale * 0.5, b = d * scale * 0.5, u = Math.abs(c) * a + Math.abs(s) * b, v2 = Math.abs(c) * b + Math.abs(s) * a, y = ground(map, o.x, o.z) + heightOffset(o), box2 = { ref, x, z, a, b, c, s, y0: y + low * scale, y1: y + h * scale, u, v: v2 };
    boxes.push(box2);
    for (let i = Math.floor((x - u) / 6); i <= Math.floor((x + u) / 6); i++)
      for (let j = Math.floor((z - v2) / 6); j <= Math.floor((z + v2) / 6); j++) {
        let k = i * 512 + j;
        grid.has(k) || grid.set(k, []), grid.get(k).push(box2);
      }
  };
  for (let [index, o] of map.piezas.entries()) {
    if (ref = ["pino", "roble", "seco", "carpa"].includes(o.tipo) ? "isla:" + index : void 0, walkable.has(o.tipo)) continue;
    let dims = dimensions(map, o);
    if (!dims) continue;
    let [, w, d, h] = dims;
    if (rooms2.includes(o.tipo)) {
      let gap = entrance(o), thick = 0.18;
      add(o, 0, -d / 2 + thick / 2, w, thick, h);
      for (let k of [-1, 1])
        add(o, k * (w - thick) / 2, 0, thick, d, h), add(o, k * (w + gap) / 4, (d - thick) / 2, (w - gap) / 2, thick, h);
    } else if (o.tipo === "arco")
      for (let k of [-1, 1]) add(o, k * (w - 0.58) / 2, 0, 0.58, d, h);
    else if (o.tipo === "torre")
      for (let k of [-1, 1]) for (let j of [-1, 1]) add(o, k * 1.35, j * 1.35, 0.31, 0.31, h);
    else trunks.has(o.tipo) ? add(o, 0, 0, o.tipo === "roble" ? 0.58 : 0.32, o.tipo === "roble" ? 0.58 : 0.32, h) : (o.tipo !== "propio" || map.modelos[o.modelo].solido) && add(o, 0, 0, w, d, h);
  }
  let out = { revision: terrain(map).revision, boxes, grid, flows };
  return cache.set(map, out), out;
}
function localBlocked(map, x, z, r = 0.32, cut) {
  let half = map.lado / 2;
  if (!Number.isFinite(x + z) || Math.abs(x) + r > half || Math.abs(z) + r > half) return !0;
  let { grid } = layout(map), at = ground(map, x, z);
  for (let i = Math.floor((x - r) / 6); i <= Math.floor((x + r) / 6); i++)
    for (let j = Math.floor((z - r) / 6); j <= Math.floor((z + r) / 6); j++) {
      let group = grid.get(i * 512 + j);
      if (group)
        for (let b of group) {
          if (b.ref && cut?.includes(b.ref) || b.y0 > at + 1.85 || b.y1 < at + 0.23) continue;
          let dx = x - b.x, dz = z - b.z;
          if (Math.abs(dx * b.c - dz * b.s) < b.a + r && Math.abs(dx * b.s + dz * b.c) < b.b + r) return !0;
        }
    }
  return !1;
}
var mapBlocked = (m, x, z, r, cut) => localBlocked(m, x, z - 8192, r, cut);
function mapLine(map, a, b, r = 0, cut) {
  let x = a.x, z = a.z - 8192, dx = b.x - x, dz = b.z - a.z, sy = ground(map, x, z) + (a.crawl ? 0.48 : 1.32), ey = ground(map, b.x, b.z - 8192) + (b.crawl ? 0.48 : 1.32), mx = x + dx / 2, mz = z + dz / 2, rx = Math.abs(dx) / 2 + r, rz = Math.abs(dz) / 2 + r;
  for (let o of layout(map).boxes) {
    if (o.ref && cut?.includes(o.ref) || Math.abs(o.x - mx) > o.u + rx || Math.abs(o.z - mz) > o.v + rz) continue;
    let u = (o.x - x) * o.c - (o.z - z) * o.s, v2 = (o.x - x) * o.s + (o.z - z) * o.c, du = dx * o.c - dz * o.s, dv = dx * o.s + dz * o.c, a2 = o.a + r, b2 = o.b + r;
    if (Math.abs(u - du * 0.5) > a2 + Math.abs(du) * 0.5 || Math.abs(v2 - dv * 0.5) > b2 + Math.abs(dv) * 0.5 || Math.abs(u * dv - v2 * du) > a2 * Math.abs(dv) + b2 * Math.abs(du))
      continue;
    let t = Math.max(0, Math.min(1, (u * du + v2 * dv) / (dx * dx + dz * dz || 1))), y = sy + (ey - sy) * t;
    if (y >= o.y0 - 0.15 && y <= o.y1 + 0.05 || r > 0.2 && o.y0 <= y + 0.6 && o.y1 >= y - 1.09)
      return !1;
  }
  if (!map.alturas) return !0;
  let n = Math.ceil(Math.max(Math.abs(dx), Math.abs(dz)) / (terrain(map).step * 0.5));
  for (let i = 1; i < n; i++) {
    let t = i / n;
    if (ground(map, x + dx * t, z + dz * t) > sy + (ey - sy) * t + 0.05) return !1;
  }
  return !0;
}
function mapStep(a, b, state, blocked2, line4) {
  let map = state.mod.mapa, table = layout(map), size = 0.68, n = Math.ceil(map.lado / size), h = (n - 1) / 2, clamp6 = (v2) => Math.min(n - 1, Math.max(0, Math.round(v2 / size + h))), cell2 = (p2) => clamp6(p2.x) + n * clamp6(p2.z - 8192), at = (i2) => ({ x: (i2 % n - h) * size, z: 8192 + (Math.floor(i2 / n) - h) * size }), start = cell2(a), goal = cell2(b), stamp = state.tick / 90 | 0, f = table.flows.get(goal);
  if (!f || stamp !== f.stamp || f.version !== state.structureId) {
    let q2 = new Int32Array(n * n), next2 = new Int32Array(n * n).fill(-1);
    q2[0] = goal, next2[goal] = goal, f = { q: q2, next: next2, stamp, version: state.structureId, head: 0, tail: 1 }, table.flows.size >= 6 && table.flows.delete(table.flows.keys().next().value), table.flows.set(goal, f);
  }
  let { q, next } = f, shifts = [1, -1, n, -n], budget = 1800;
  for (; f.head < f.tail && next[start] === -1 && budget-- > 0; ) {
    let i2 = q[f.head++];
    for (let d of shifts) {
      let idx = i2 + d;
      if (next[idx] !== -1 || d === 1 && idx % n === 0 || d === -1 && i2 % n === 0) continue;
      let p2 = at(idx);
      blocked2(p2.x, p2.z, 0.32, state) ? next[idx] = -2 : (next[idx] = i2, q[f.tail++] = idx);
    }
  }
  let i = start;
  if (next[i] < 0) {
    let best = 1 / 0;
    for (let d of [...shifts, n - 1, n + 1, 1 - n, -n - 1]) {
      let j = start + d;
      if (!(next[j] >= 0)) continue;
      let p2 = at(j), dist = Math.hypot(p2.x - b.x, p2.z - b.z);
      dist < best && line4(a, p2, 0.28, state) && (best = dist, i = j);
    }
  }
  if (next[i] < 0) return b;
  let p = at(i);
  for (let j = 0; j < 9 && i !== goal; j++) {
    i = next[i];
    let v2 = at(i);
    if (!line4(a, v2, 0.3, state)) break;
    p = v2;
  }
  return p;
}

// game/local-index.js
function localIndex(list, size = 24) {
  let cells2 = /* @__PURE__ */ new Map(), cell2 = (x) => Math.floor(x / size);
  list.forEach((v2, i) => {
    let key = cell2(v2.x) * 4096 + cell2(v2.z);
    cells2.has(key) || cells2.set(key, []), cells2.get(key).push(i);
  });
  let index = {
    visit(x, z, r, callback) {
      for (let a = cell2(x - r); a <= cell2(x + r); a++) for (let b = cell2(z - r); b <= cell2(z + r); b++) {
        let bucket = cells2.get(a * 4096 + b);
        if (bucket)
          for (let i of bucket) {
            let v2 = list[i];
            Math.abs(v2.x - x) <= r && Math.abs(v2.z - z) <= r && callback(v2, i);
          }
      }
    },
    find(x, z, r, predicate) {
      let best = -1;
      return index.visit(x, z, r, (v2, i) => {
        (best < 0 || i < best) && predicate(v2, i) && (best = i);
      }), best;
    },
    at(x, z, r, predicate) {
      return list[index.find(x, z, r, predicate)];
    }
  };
  return index;
}

// game/woods.js
var patches = /* @__PURE__ */ new Map(), vegetation2 = {
  bosque: 54,
  pinar: 44,
  sierra: 19,
  paramo: 7,
  costa: 15,
  ruina: 18,
  vega: 12,
  valle: 27
};
function canopy(i, j) {
  if (i >= -13) return [];
  let key = tileId(i, j);
  if (patches.has(key)) return patches.get(key);
  let out = [];
  patches.size >= 512 && patches.delete(patches.keys().next().value), patches.set(key, out);
  let px = i * tileSize, pz = j * tileSize, t = township(px + 24, pz + 24), rand = seededStream(key ^ 348778), count = Math.floor(vegetation2[t.biome] * (0.48 + rand() * 0.84));
  for (let a = 0; a < count; a++) {
    let x = px + 1.5 + rand() * 45, z = pz + 1.5 + rand() * 45;
    if (x > -664 || !onLand(x, z) || atPlot(x, z, 3.8) || distanceToLane(x, z) < 2.13 || out.some((v2) => (v2.x - x) ** 2 + (v2.z - z) ** 2 < 8))
      continue;
    let type = rand() < 0.12 ? 2 : rand() < 0.14 ? 3 : ["pinar", "sierra", "costa"].includes(t.biome) ? 0 : 1, ref = 1e6 + ((i + 120) * 128 + j + 60) * 128 + a;
    out.push({
      x,
      z,
      w: 0.68,
      d: 0.68,
      h: 4.6 + rand() * 6.7,
      zone: t.zone,
      kind: type === 1 ? "roble" : "pino",
      type,
      ref
    });
  }
  return out;
}
function wildTree(x, z, r, state) {
  if (x > -653) return;
  let tree;
  return cellsAround(x, z, r + 0.34, r + 0.34, (key, i, j) => {
    for (let t of canopy(i, j))
      if (Math.abs(t.x - x) < r + 0.34 && Math.abs(t.z - z) < r + 0.34 && !state?.cut?.includes(t.ref))
        return tree = t, !0;
  }), tree;
}
function woodsBlock(a, b, r, state) {
  if (Math.min(a.x, b.x) > -652) return !1;
  let dx = b.x - a.x, dz = b.z - a.z;
  return cellsAround(
    (a.x + b.x) / 2,
    (a.z + b.z) / 2,
    Math.abs(dx) / 2 + r + 0.34,
    Math.abs(dz) / 2 + r + 0.34,
    (key, i, j) => {
      for (let t of canopy(i, j)) {
        let x = t.x - a.x, z = t.z - a.z, w = 0.34 + r;
        if (Math.abs(x - dx / 2) <= w + Math.abs(dx) / 2 && Math.abs(z - dz / 2) <= w + Math.abs(dz) / 2 && Math.abs(x * dz - z * dx) <= w * (Math.abs(dx) + Math.abs(dz)) && !state?.cut?.includes(t.ref))
          return !0;
      }
    }
  );
}

// game/local-nav.js
var directions = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1]
];
function ruralStep(a, goal, clear, blocked2, state) {
  let grid = /* @__PURE__ */ new Map(), heap = [], step2 = 1.15, best, dest = goal;
  function offer(parent, i, j, d) {
    let key = i * 512 + j;
    if ((grid.get(key) ?? 1 / 0) <= d) return;
    let x = a.x + i * step2, z = a.z + j * step2, dist = Math.hypot(x - dest.x, z - dest.z), q = { x, z, i, j, d, parent, dist, f: d + dist / step2 };
    if (parent && (blocked2(x, z, 0.326, state) || !clear(parent, q, 0.32, state))) return;
    grid.set(key, d);
    let lo = 0, hi = heap.length;
    for (; lo < hi; ) {
      let n2 = lo + hi >> 1;
      heap[n2].f > q.f ? lo = n2 + 1 : hi = n2;
    }
    heap.splice(lo, 0, q);
  }
  offer(null, 0, 0, 0);
  let n = 0;
  for (; heap.length && n++ < 900; ) {
    let q = heap.pop();
    if (!(grid.get(q.i * 512 + q.j) < q.d)) {
      if ((!best || q.dist < best.dist) && (best = q), q.parent && q.dist < 30 && clear(q, dest, 0.32, state)) {
        best = q;
        break;
      }
      for (let [i, j] of directions) offer(q, q.i + i, q.j + j, q.d + (i && j ? Math.SQRT2 : 1));
    }
  }
  if (best && best.parent) {
    for (; best.parent.parent && !clear(a, best, 0.32, state); ) best = best.parent;
    return { x: best.x, z: best.z };
  }
  return goal;
}

// game/world.js
var shelter = { x: 0, z: 13 }, clamp2 = (n, min, max) => Math.max(min, Math.min(max, n)), distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), zones = [
  ["Instituto Arce", "ARCHIVO XEN", "MUELLE  17", "BIOBANCO", "ENTRADA  B"],
  ["Las Torres", "CONSULTORIO", "VIVIENDAS", "BOTICA", "TALLER"],
  ["Distrito 06", "\u271A   U R G E N C I A S", "REFUGIO   /   06", "FARMACIA    +", "MERCADO  24"],
  ["Estaci\xF3n Sur", "AND\xC9N   06", "CERCAN\xCDAS", "TAQUILLAS", "CAF\xC9  SOL"],
  ["Parque del Este", "SUBESTACI\xD3N", "JARD\xCDN BOT\xC1NICO", "VIVEROS", "INVERNADERO"]
];
zones.push(...sites.map((s) => [s.name, s.label]));
zones.push(...caves.map((c) => [c.name, c.name]));
zones.push(...westernSites.map((s) => [s.name, s.label]));
zones.push(...townships.map((t) => [t.name, t.label]));
var district = (p) => outer(p) ? coastZone(p) : clamp2(Math.floor((p.x + 15) / 30), -2, 2), districts = [-2, -1, 0, 1, 2], obstacles = [], box = (x, z, w, d, kind, zone) => obstacles.push({ x, z, w, d, kind, zone });
for (let n of districts) {
  let u = n * 30;
  for (let s of [-1, 1])
    box(u + 9 * s, -20, 12, 4, "hospital", n), box(u + 9 * s, 19, 12, 4, "refugio", n);
  for (let s of [-1, 1]) {
    let x = u + 10.75 * s;
    n * s === 2 ? (box(x, -10.3, 8.5, 15.4, "bloque", n), box(x, 11, 8.5, 12, "bloque", n)) : (box(x, -7.2, 8.5, 9.2, "bloque", n), box(x, 11, 8.5, 12, "bloque", n));
  }
  if (n < 2 && (box(u + 15, 3.8, 5.2, 0.72, "estante", n), box(u + 13, -1.7, 3.6, 0.64, "estante", n), box(u + 17, -13, 0.96, 1.3, "caja", n), box(u + 15, -16.9, 1.7, 1.4, "caja", n)), n === 2)
    for (let i = 0; i < 4; i++)
      for (let s of [-1, 1]) box(u + s * (3 + i % 2), -12 + i * 7, 1.5, 1.5, "arbol", n);
  else if (n === 1)
    box(u - 3.85, 4, 3.1, 14, "tren", n), box(u + 4, -7, 3.1, 13, "tren", n), box(u + 3.1, 10, 2, 1.3, "caja", n);
  else if (n === -2)
    for (let i = 0; i < 4; i++) box(u + (i % 2 ? -1 : 1) * 3.35, -11 + i * 7, 4.1, 1.3, "estante", n);
  else
    box(u - 3.6, 3, 2.1, 4.6, "auto", n), box(u + 3.2, -4.8, 2.2, 4.4, "auto", n), box(u - 3.4, -9, 2.1, 3.8, "auto", n), box(u + 4.1, 8, 2, 1.3, "caja", n), box(u - 4.8, -3, 1.4, 1.4, "caja", n), box(u + 4, -10, 2.4, 1.2, "caja", n);
}
outerColliders(box);
obstacles.forEach((o, i) => o.ref = i);
var loot = [
  ["radio", 0, -14, "Recuperar transmisi\xF3n", "radio"],
  ["eva", 15, 1, "Hablar con Eva", "npc"],
  ["power", 60, -14, "Reactivar la subestaci\xF3n", "switch"],
  ["tape", 30, -14, "Escuchar la cinta del and\xE9n", "radio"],
  ["chart", -30, 12, "Leer el historial de Zexio", "file"],
  ["sample", -60, -14, "Abrir el archivo XEN", "xen"],
  ["xen", 2, 5, "Recoger Xen", "xen"],
  ["rescate", -2.3, -5, "Recoger botiqu\xEDn", "rescate"],
  ["water", -4, 9, "Guardar agua", "water"],
  ["food", 10, 2.8, "Guardar raciones", "food"],
  ["pack1", 19, -15, "Recoger suministros", "pack"],
  ["pack2", 46, 1, "Recoger suministros", "pack"],
  ["pack3", -16, -15, "Recoger suministros", "pack"],
  ["pack4", -42, 2, "Recoger suministros", "pack"],
  ["pack5", -60, 12, "Recoger suministros", "pack"],
  ["xenB", -32, -14, "Recoger Xen gris", "xen"],
  ["kit", 58, 12, "Encontrar repuestos", "kit"],
  ["coat", 31, 13, "Recoger protecci\xF3n", "coat"],
  ["serum", -54, -15, "Recoger ant\xEDdoto experimental", "serum"],
  ["note", -12, 3, "Leer la carta de Eva", "file"],
  ["meal", -32, 3, "Recoger provisiones", "food"],
  ["stock", -62, 5, "Tomar repuestos", "kit"],
  ...rooms.flatMap((r, i) => [
    ["supply-" + i, r.x - 3.7, r.z + 2.7, "Registrar \xB7 " + r.label, "supply"],
    ["locker-" + i, r.x + 3.9, r.z - 2.6, "Abrir taquilla", "locker"],
    ...i < 8 ? [["voice-" + i, r.x + 1.6, r.z - 2.3, "Escuchar memoria \xB7 " + r.name, "voice"]] : []
  ]),
  ["pit", 156, -14, "Abrir cofre del salitre", "pack"],
  ["mine", 188, -12, "Registrar puesto minero", "pack"],
  ["lifeboat", 185, 22, "Botiqu\xEDn del embarcadero", "rescate"],
  ["pier", 110, 13, "Abrir equipaje", "pack"],
  ["canal", -5, -79, "Registrar maleta", "pack"],
  ["grove", 92, -47, "Abrir equipaje", "pack"],
  ["tent", -2, 56, "Recoger caja", "pack"],
  ["bunker", -95, 42, "Abrir equipaje", "pack"],
  ["drift", -77, -61, "Recoger caja", "pack"]
].map(([id, x, z, label2, kind]) => ({ id, x, z, label: label2, kind })), lootNear = localIndex(loot), missions = [
  [
    "Frecuencia muerta",
    "Recupera la radio en Urgencias",
    "\xABNo cortes la se\xF1al, Zexio. Estoy bajo el letrero del mercado. Soy Eva\xBB."
  ],
  [
    "La voz del mercado",
    "Encuentra a Eva en el mercado",
    "Eva reconoce la voz de su hermano entre los infectados. La estaci\xF3n necesita energ\xEDa para reproducir su \xFAltimo mensaje."
  ],
  [
    "Volver a encender",
    "Conecta la subestaci\xF3n del parque",
    "Vuelven las luces. Entre los pasajeros del and\xE9n seis, alguien sigue pidiendo un billete."
  ],
  [
    "El \xFAltimo tren",
    "Escucha la cinta del and\xE9n 06",
    "\xABT\xFA tambi\xE9n estabas en el ensayo, Zexio. Mira la lista del bloque de viviendas. Nos borraron la \xFAltima semana\xBB."
  ],
  [
    "Habitaci\xF3n 17",
    "Recupera tu historial en Las Torres",
    "Tu firma aparece bajo el ensayo XEN. La infecci\xF3n ya exist\xEDa. El Instituto Arce intent\xF3 ocultar sus s\xEDntomas."
  ],
  [
    "Memoria de la ciudad",
    "Recupera el archivo del Instituto",
    "La \xFAltima dosis no cura. Devuelve unos minutos de memoria. El archivo puede salvar a quienes a\xFAn recuerdan."
  ],
  ["La \xFAltima dosis", "Emite el archivo desde el refugio", ""]
];
var indoor = (p) => outer(p) ? !!roomAt(p) || !!caveAt(p) : Math.abs(p.x - district(p) * 30) > 6.5 && p.z > -2.6 && p.z < 5, cells = /* @__PURE__ */ new Map();
function query(x, z, w, d, cb) {
  for (let i = Math.floor((x - w) / 8); i <= Math.floor((x + w) / 8); i++)
    for (let j = Math.floor((z - d) / 8); j <= Math.floor((z + d) / 8); j++)
      if (cb(i * 4096 + j)) return !0;
  return !1;
}
for (let o of obstacles)
  query(o.x, o.z, o.w / 2, o.d / 2, (key) => {
    cells.has(key) || cells.set(key, []), cells.get(key).push(o);
  });
var edges = /* @__PURE__ */ new Map(), terrain2 = /* @__PURE__ */ new Map();
for (let e of shoreEdges)
  query((e.x + e.bx) / 2, (e.z + e.bz) / 2, Math.abs(e.dx) / 2 + 1, Math.abs(e.dz) / 2 + 1, (k) => {
    edges.has(k) || edges.set(k, []), edges.get(k).push(e);
  });
function obstacleAt(w, x, z, r = 0.32) {
  return w?.structures?.find(
    (o) => ![0, 4, 16, 17, 18, 19].includes(o.k) && !o.open && Math.abs(x - o.x - (o.dx || 0)) < o.w * 0.5 + r && Math.abs(z - o.z - (o.dz || 0)) < o.d * 0.5 + r
  );
}
function blocked(x, z, r = 0.32, state, ignoreBuild = !1) {
  if (!ignoreBuild && obstacleAt(state, x, z, r)) return !0;
  if (state?.mod?.mapa) return mapBlocked(state.mod.mapa, x, z, r, state.cut);
  if (!Number.isFinite(x + z) || x < continentBounds.left || x > continentBounds.right || z < continentBounds.top || z > continentBounds.bottom)
    return !0;
  let key = Math.floor(x / 8) * 4096 + Math.floor(z / 8), border = edges.get(key);
  if (border) {
    if (!onLand(x, z)) return !0;
    for (let e of border) {
      let t = clamp2(((x - e.x) * e.dx + (z - e.z) * e.dz) / e.length ** 2, 0, 1);
      if ((x - e.x - e.dx * t) ** 2 + (z - e.z - e.dz * t) ** 2 < r * r) return !0;
    }
  } else if (terrain2.has(key) || terrain2.set(key, onLand(x, z)), !terrain2.get(key)) return !0;
  return x < -650 && wildTree(x, z, r, state) ? !0 : query(
    x,
    z,
    r,
    r,
    (k) => cells.get(k)?.some(
      (o) => !state?.cut?.includes(o.ref) && Math.abs(x - o.x) < o.w / 2 + r && Math.abs(z - o.z) < o.d / 2 + r
    )
  );
}
function move(p, x, z, doors, state) {
  !blocked(p.x + x, p.z, 0.32, state) && !doorsBlock(p.x + x, p.z, doors) && (p.x += x), !blocked(p.x, p.z + z, 0.32, state) && !doorsBlock(p.x, p.z + z, doors) && (p.z += z);
}
function line(a, b, r = 0, state) {
  let dx = b.x - a.x, dz = b.z - a.z;
  return !state?.mod?.mapa && woodsBlock(a, b, r, state) || state?.structures?.some((o) => {
    if (![1, 2, 3, 14].includes(o.k) || o.open) return !1;
    let x = o.x + (o.dx || 0) - a.x, z = o.z + (o.dz || 0) - a.z, w = o.w / 2 + r, d = o.d / 2 + r;
    return Math.abs(x - dx / 2) <= w + Math.abs(dx) / 2 && Math.abs(z - dz / 2) <= d + Math.abs(dz) / 2 && Math.abs(x * dz - z * dx) <= w * Math.abs(dz) + d * Math.abs(dx);
  }) ? !1 : state?.mod?.mapa ? mapLine(state.mod.mapa, a, b, r, state.cut) : !query(
    (a.x + b.x) * 0.5,
    (a.z + b.z) * 0.5,
    Math.abs(dx) / 2 + r,
    Math.abs(dz) / 2 + r,
    (k) => {
      let coast2 = edges.get(k);
      if (coast2)
        for (let edge of coast2) {
          let { x, z, dx: u, dz: v2, length } = edge, l = Math.hypot(dx, dz), sa = (x - a.x) * dz - (z - a.z) * dx, sb = sa + u * dz - v2 * dx, da = (a.x - x) * v2 - (a.z - z) * u, db = da + dx * v2 - dz * u;
          if (Math.min(sa, sb) <= r * l && Math.max(sa, sb) >= -r * l && Math.min(da, db) <= r * length && Math.max(da, db) >= -r * length && Math.max(a.x, b.x) + r >= Math.min(x, x + u) && Math.min(a.x, b.x) - r <= Math.max(x, x + u) && Math.max(a.z, b.z) + r >= Math.min(z, z + v2) && Math.min(a.z, b.z) - r <= Math.max(z, z + v2))
            return !0;
        }
      let list = cells.get(k);
      if (!list) return !1;
      for (let o of list) {
        if (state?.cut?.includes(o.ref)) continue;
        let x = o.x - a.x, z = o.z - a.z, w = o.w / 2 + r, d = o.d / 2 + r;
        if (!(Math.abs(x - dx / 2) > w + Math.abs(dx) / 2 || Math.abs(z - dz / 2) > d + Math.abs(dz) / 2) && Math.abs(x * dz - z * dx) <= w * Math.abs(dz) + d * Math.abs(dx))
          return !0;
      }
      return !1;
    }
  );
}
var corners = [], net = /* @__PURE__ */ new Map();
function addCorner(p) {
  if (blocked(p.x, p.z, 0.37)) return;
  p.links = null;
  let k = Math.floor(p.x / 12) * 4096 + Math.floor(p.z / 12);
  net.has(k) || net.set(k, []), net.get(k).push(p), corners.push(p);
}
for (let o of obstacles)
  if (!(o.zone >= 31)) {
    if (o.zone >= 13 && (o.kind === "pino" || o.kind === "roble")) {
      let sign = o.ref % 2 ? 1 : -1;
      addCorner({ x: o.x + 1, z: o.z + sign }), addCorner({ x: o.x - 1, z: o.z - sign });
      continue;
    }
    for (let i of [-1, 1])
      for (let j of [-1, 1]) addCorner({ x: o.x + i * (o.w / 2 + 0.56), z: o.z + j * (o.d / 2 + 0.56) });
  }
for (let x = Math.ceil(islandBounds.left / 10) * 10; x <= islandBounds.right; x += 10)
  for (let z = Math.ceil(islandBounds.top / 10) * 10 + 5; z <= islandBounds.bottom; z += 10)
    addCorner({ x, z });
for (let e of coastEdges)
  for (let t of [0.2, 0.5, 0.8])
    addCorner({
      x: e.x + e.dx * t - e.dz * 1.1 / e.length,
      z: e.z + e.dz * t + e.dx * 1.1 / e.length
    });
function adjacent(a, visit) {
  let key = Math.floor(a.x / 12) * 4096 + Math.floor(a.z / 12);
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++) {
      let list = net.get(key + i * 4096 + j);
      if (list) for (let v2 of list) visit(v2);
    }
}
function connections(a) {
  if (a.links) return a.links;
  let links = a.links = [];
  return adjacent(a, (b) => {
    let d2 = (a.x - b.x) ** 2 + (a.z - b.z) ** 2;
    d2 > 4e-4 && d2 < 225 && line(a, b, 0.334) && links.push({ b, d: Math.sqrt(d2) });
  }), links;
}
function pinAt(x, z) {
  if (!blocked(x, z, 0.4) && !doorsBlock(x, z, barriers())) return { x, z };
  if (x < -540) {
    for (let d = 0.7; d <= 19; d += 0.7)
      for (let k = 0; k < 24; k++) {
        let u = x + Math.sin(k * Math.PI / 12) * d, v2 = z + Math.cos(k * Math.PI / 12) * d;
        if (!blocked(u, v2, 0.4)) return { x: u, z: v2 };
      }
    let best2 = 1 / 0, point5;
    for (let t of townships) {
      let d = (t.x - x) ** 2 + (t.z - z) ** 2;
      d < best2 && (point5 = { x: t.x, z: t.z }, best2 = d);
    }
    return point5;
  }
  let best = 1 / 0, point4 = shelter;
  for (let a of corners) {
    let d = (x - a.x) ** 2 + (z - a.z) ** 2;
    d < best && !doorsBlock(a.x, a.z, barriers()) && (best = d, point4 = a);
  }
  return { x: point4.x, z: point4.z };
}
var search = 0;
function waypoint(a, b, state) {
  if (line(a, b, 0.319, state)) return b;
  if (state?.mod?.mapa) return mapStep(a, b, state, blocked, line);
  if (a.x < -540 || b.x < -540) return ruralStep(a, b, line, blocked, state);
  let q = [], stamp = ++search, enqueue = (n, cost, first) => {
    if (n.stamp === stamp && cost >= n.cost) return;
    n.stamp = stamp, n.cost = cost, n.first = first;
    let f = cost + distance(n, b), l = 0, h = q.length;
    for (; l < h; ) {
      let m = l + h >> 1;
      q[m].f > f ? l = m + 1 : h = m;
    }
    q.splice(l, 0, { n, f, cost });
  };
  for (adjacent(a, (v2) => {
    let d = distance(v2, a);
    d > 0.082 && line(a, v2, 0.319) && enqueue(v2, d, v2);
  }); q.length; ) {
    let { n, cost } = q.pop();
    if (!(n.cost < cost)) {
      if (Math.abs(b.x - n.x) < 19 && Math.abs(b.z - n.z) < 19 && line(n, b, 0.319))
        return { x: n.first.x, z: n.first.z };
      for (let e of connections(n)) enqueue(e.b, cost + e.d, n.first);
    }
  }
  return b;
}
function barriers() {
  return [-45, -15, 15, 45].map((x, i) => ({
    x,
    z: -14.9,
    id: "barrier-" + i,
    glass: i % 2 === 1,
    open: !1,
    hits: 0
  }));
}
function crossing(a, b, doors = []) {
  for (let o of doors) {
    if (o.open || Math.min(a.x, b.x) > o.x + 0.08 || Math.max(a.x, b.x) < o.x - 0.08) continue;
    let k = clamp2((o.x - a.x) / (b.x - a.x || 1e-5), 0, 1);
    if (Math.abs(a.z + (b.z - a.z) * k - o.z) < 3.15) return o;
  }
}
function doorsBlock(x, z, doors = []) {
  return doors.some((o) => !o.open && Math.abs(o.x - x) < 0.4 && Math.abs(o.z - z) < 3.18);
}
function materialAt(x, z, doors) {
  if (doorsBlock(x, z, doors)) return "cristal";
  let o = cells.get(Math.floor(x / 8) * 4096 + Math.floor(z / 8))?.find((o2) => Math.abs(x - o2.x) < o2.w * 0.5 + 0.09 && Math.abs(z - o2.z) < o2.d * 0.5 + 0.09);
  return o?.kind === "auto" || o?.kind === "tren" ? "metal" : o?.kind === "caja" || o?.kind === "estante" ? "madera" : ["arbol", "pino", "roble", "seco", "arbusto"].includes(o?.kind) ? "hojas" : "piedra";
}

// game/starting-kit.js
var professions = {
  civil: ["Equipo est\xE1ndar, sin bonificaciones.", {}, []],
  doctor: ["Botiquines, ant\xEDdoto y m\xE1s curaci\xF3n.", { rescate: 2, serum: 1, bandage: 2 }, [5]],
  carpenter: ["Herramientas, materiales extra y m\xE1s madera al talar.", { kit: 3 }, [2, 7]],
  courier: ["Mochila, provisiones y menor consumo de energ\xEDa.", { water: 2, food: 2 }, [2, 7]],
  ranger: ["Botas, bengalas y pisada m\xE1s silenciosa.", { flare: 2, lure: 2 }, [6]],
  mechanic: ["Piezas y menor consumo de combustible.", { kit: 4 }, [7]],
  rescuer: ["Chaleco, casco y suministros de emergencia.", { rescate: 1, shield: 1 }, [0, 1]],
  nomad: ["Mochila, agua y menor consumo de provisiones.", { water: 2, food: 2 }, [2]]
};
function spawnPoint(w, slot = 0, coop = !1, p) {
  let zone = w.rules?.region || 0, m = w.mod?.mapa, pos2 = m ? { ...fromLocal(m, m.inicio), yaw: m.inicio.giro * Math.PI / 180 } : arrival(zone), test = (x, z) => !blocked(x, z, 0.39, w) && !Object.values(w.players).some((q) => q !== p && q.online && distance(q, { x, z }) < 0.625), adjust = (dx, dz) => ({ x: pos2.x + dx, z: pos2.z + dz, yaw: pos2.yaw });
  if (!zone && !m) {
    let first = adjust(coop ? (slot - 2.5) * 0.62 : slot * 0.65, 0);
    if (!blocked(first.x, first.z, 0.35, w)) return first;
  }
  let offsets = [[0, 0], [0.75, 0], [-0.75, 0], [0, 0.78], [0.75, 0.78], [-0.75, 0.78], [0, -0.8], [0.75, -0.8], [-0.75, -0.8]];
  for (let i = 0; i < offsets.length; i++) {
    let v2 = adjust(...offsets[(i + slot) % offsets.length]);
    if (test(v2.x, v2.z)) return v2;
  }
  for (let r = 1; r < 14; r++) for (let j = 0; j < 20; j++) {
    let v2 = adjust(r * Math.sin(j * Math.PI / 10), r * Math.cos(j * Math.PI / 10));
    if (test(v2.x, v2.z)) return v2;
  }
  return pos2;
}
function applyKit(p, r) {
  let [, add, gear] = professions[r.task] || professions.civil;
  if (p.role = r.task, p.hp = r.health, p.stress = r.trauma, p.infection = r.fever, p.energy = r.energy, p.credits = r.credits, p.wood = r.wood + (r.task === "carpenter" ? 8 : 0), p.fuel = r.cans, r.bag) p.inventory = { ...r.bag };
  else for (let [k, v2] of Object.entries(add)) p.inventory[k] += v2;
  return p.gear = r.armor ? [...r.armor] : [.../* @__PURE__ */ new Set([...p.gear, ...gear])], p.owned = [.../* @__PURE__ */ new Set([...p.owned, ...p.gear])], p.stock = p.stock.map((n) => Math.round(n * r.reserves)), p.paint = r.paint, p.slot = r.primary, p.wheel = p.slot < 4 ? [0, 1, 2, 3] : [p.slot, 1, 2, 3], p.slot >= 7 && p.licenses.push(p.slot), p.config[p.slot] = { paint: p.paint, optic: p.optic, brace: p.brace }, p;
}
function startPlayer(w, p, slot) {
  w.mode === "practice" || w.pitch || (Object.assign(p, spawnPoint(w, slot, !!w.coop, p)), p.explored = [w.rules.region], p.camps = [0], applyKit(p, w.rules));
}

// game/rules.js
var percent = (label2, values, base = 1) => [label2, values, values.map((v2) => v2 === 0 ? "Sin efecto" : Math.round(v2 * 100) + " %"), base], numbers = (label2, values, base, unit = "") => [label2, values, values.map((v2) => String(v2) + unit), base], pace = [0.5, 0.75, 1, 1.25, 1.5, 2], multiplier = [0, 0.5, 1, 1.5, 2], choices = {
  ...preferences,
  region: ["Lugar de aparici\xF3n", destinations.map((o) => o.zone), destinations.map((o) => o.name), 0],
  start: ["Hora de inicio", [7, 16, 22, 0, 3, 5, 9, 12, 14, 18, 19, 20], ["07 h \xB7 Amanecer", "16 h \xB7 Tarde", "22 h \xB7 Noche", "00 h \xB7 Medianoche", "03 h \xB7 Madrugada", "05 h \xB7 Alba", "09 h \xB7 Ma\xF1ana", "12 h \xB7 Mediod\xEDa", "14 h \xB7 Sol alto", "18 h \xB7 Ocaso", "19 h \xB7 Crep\xFAsculo", "20 h \xB7 Anochecer"], 16],
  weather: ["Clima", ["seco", "variable", "lluvia", "niebla", "tormenta"], ["Despejado", "Variable por regiones", "Lluvia", "Niebla", "Tormenta"], "variable"],
  time: ["Ciclo de 24 horas", [0.5, 1, 2, 5, 10, 0], ["6 min", "12 min", "24 min", "60 min", "120 min", "Hora fija"], 1],
  fronts: ["Cambio de clima", [900, 2400, 5400, 10800], ["Cada 30 s", "Cada 80 s", "Cada 3 min", "Cada 6 min"], 2400],
  moon: ["Luz de noche", [0.038, 0.09, 0.19, 0.32], ["Sin luna", "Creciente", "Luna llena", "Noche clara"], 0.09],
  events: ["Sucesos imprevistos", [0, 1, 0.5, 2], ["Desactivados", "Habituales", "Espaciados", "Frecuentes"], 1],
  density: ["Cantidad de zombis", [0, 0.55, 1, 1.6, 2], ["Ninguno", "Pocos", "Normal", "Muchos", "Extrema"], 1],
  damage: ["Da\xF1o recibido", [0.6, 1, 1.45, 0.25, 2.1], ["Suave", "Normal", "Cr\xEDtico", "Muy bajo", "Letal"], 1],
  vitality: percent("Resistencia del infectado", [0.5, 0.75, 1, 1.5, 2, 3, 5]),
  pace: percent("Velocidad del infectado", pace),
  vision: percent("Alcance visual", pace),
  hearing: percent("Sensibilidad al ruido", multiplier),
  persistence: percent("Memoria de rastreo", [0.4, 0.7, 1, 1.5, 2.5]),
  hive: ["Coordinaci\xF3n de horda", [0, 1, 2], ["Aislados", "Cooperan", "Alerta extendida"], 1],
  rush: ["Velocidad nocturna", [1, 1.16, 1.34, 1.7], ["Como de d\xEDa", "Mayor", "R\xE1pida", "Fren\xE9tica"], 1.16],
  arrivals: ["Nuevos encuentros", [0, 0.5, 1, 1.6, 2.5], ["Solo residentes", "Raros", "Normales", "Frecuentes", "Constantes"], 1],
  strain: ["Variedad dominante", ["all", "walkers", "runners", "stalkers", "armoured", "mutants"], ["Todas", "Errantes", "Corredores", "Acechadores", "Blindados", "Mutantes"], "all"],
  safety: ["Radio inicial protegido", [5, 9, 16, 26, 38], ["5 m", "9 m", "16 m", "26 m", "38 m"], 9],
  task: ["Oficio", ["civil", "doctor", "carpenter", "courier", "ranger", "mechanic", "rescuer", "nomad"], ["Civil", "Sanitario", "Carpintero", "Mensajero", "Guardabosques", "Mec\xE1nico", "Rescatista", "N\xF3mada"], "civil"],
  health: numbers("Salud inicial", [25, 50, 75, 90, 100], 100, " PV"),
  trauma: numbers("Estr\xE9s inicial", [0, 15, 35, 60, 85], 15, " %"),
  fever: numbers("Infecci\xF3n inicial", [0, 10, 25, 50, 70], 0, " %"),
  energy: numbers("Energ\xEDa inicial", [30, 60, 80, 100], 100, " %"),
  credits: numbers("Cr\xE9ditos iniciales", [0, 120, 360, 600, 1e3, 2500, 5e3], 360, " CR"),
  wood: numbers("Madera inicial", [0, 4, 8, 16, 32, 64, 128], 8),
  cans: numbers("Bidones iniciales", [0, 1, 2, 4, 8], 1),
  supplies: ["Hambre y sed", [0, 1, 1.6, 0.5, 2.3], ["Desactivadas", "Normales", "Intensas", "Reducidas", "Extremas"], 1],
  fatigue: percent("Acumulaci\xF3n de fatiga", multiplier),
  stress: percent("Presi\xF3n psicol\xF3gica", multiplier),
  infection: percent("Contagio y fiebre", multiplier),
  medical: percent("Eficacia de curas", pace),
  xenTime: percent("Duraci\xF3n del alivio Xen", pace),
  stride: percent("Ritmo a pie", [0.75, 0.9, 1, 1.12, 1.25, 1.5]),
  drain: percent("Coste de correr y saltar", multiplier),
  recharge: percent("Recuperar energ\xEDa", pace),
  footstep: percent("Ruido de pasos", multiplier),
  loot: ["Bot\xEDn", [0.6, 1, 1.75, 2.5], ["Escaso", "Normal", "Abundante", "Reservas m\xE1ximas"], 1],
  reserves: percent("Reservas iniciales", [0, 0.25, 0.5, 1, 2, 4]),
  wear: percent("Desgaste del equipo", multiplier),
  primary: ["Equipo inicial", Array.from({ length: 14 }, (_, i) => i), ["Carabina", "Pistola", "Escopeta", "Porra", "Bruma", "D\xE1rsena", "Centinela", "Sniper", "Vector", "Lince", "Atlas", "Cuervo", "Mistral", "Basti\xF3n"], 0],
  paint: ["Acabado", [0, 1, 2, 3, 4, 5, 6], ["Pizarra", "Arena", "Acero", "Bosque", "\xD3xido", "Nieve", "Costa"], 0],
  harvest: ["Materiales de tala", [1, 2, 4, 6], ["Normal", "Doble", "Cu\xE1druple", "Seis veces"], 1],
  build: percent("Coste de construcci\xF3n", [0, 0.5, 1, 1.5, 2]),
  reinforce: percent("Solidez de estructuras", [0.5, 1, 2, 4]),
  refund: percent("Recuperar al desmontar", [0, 0.25, 0.5, 0.75, 1], 0.5),
  growing: ["Tiempo de cosecha", [600, 1200, 2400, 5400], ["20 s", "40 s", "80 s", "3 min"], 2400],
  fuel: percent("Dep\xF3sitos al crear el mundo", [0, 0.1, 0.25, 0.5, 0.75, 1]),
  consumption: percent("Consumo de veh\xEDculos", [0, 0.25, 0.5, 1, 1.5, 2]),
  handling: ["Ayuda al conducir", ["tour", "safe", "sport", "classic"], ["Ruta \xB7 alta", "Paseo \xB7 sin ca\xEDda por giro", "Deportiva", "Cl\xE1sica \xB7 exigente"], "tour"],
  falls: percent("Da\xF1o al caer de la moto", multiplier),
  travel: ["Viaje entre refugios", ["off", "ration", "free"], ["A pie o en veh\xEDculo", "Una raci\xF3n", "Gratis"], "ration"],
  recovery: numbers("Reaparici\xF3n en sala", [10, 20, 45, 5, 90], 20, " s"),
  rescue: numbers("Tiempo de auxilio", [1, 2, 4, 6, 9], 2, " s"),
  seats: numbers("Tama\xF1o de sala", [2, 3, 4, 5, 6], 6, " plazas"),
  recon: ["Vigilancia", [0, 1, 2], ["Desactivada", "Solo sensor", "Sensor y c\xE1mara"], 2],
  voiceRange: numbers("Distancia de voz", [6, 12, 19, 24, 36, 48], 19, " m")
}, sections = [
  ["origin", "Mundo", ["region", "start", "weather", "time", "fronts", "moon", "events"]],
  ["identity", "Superviviente", ["task", "health", "energy", "trauma", "fever", "credits", "wood", "cans"]],
  ["kit", "Equipo", ["primary", "paint", "reserves", "wear", "loot", "recon"]],
  ["horde", "Infectados", ["density", "strain", "safety", "vitality", "damage", "pace", "vision", "hearing", "persistence", "hive", "rush", "arrivals"]],
  ["needs", "Supervivencia", ["supplies", "fatigue", "stress", "infection", "medical", "xenTime", "stride", "drain", "recharge", "footstep"]],
  ["settle", "Base y viajes", ["harvest", "build", "reinforce", "refund", "growing", "fuel", "consumption", "handling", "falls", "travel"]],
  ["room", "Cooperativo", ["seats", "voiceRange", "recovery", "rescue", ...Object.keys(preferences)]]
], goods = { xen: 1, xenB: 0, rescate: 1, bandage: 2, water: 1, food: 1, serum: 0, kit: 0, lure: 2, echo: 3, flare: 1, smoke: 1, stun: 1, shield: 1 };
function normalizeRules(raw) {
  let out = {};
  for (let [key, [, list, , fallback]] of Object.entries(choices)) out[key] = list.includes(raw?.[key]) ? raw[key] : fallback;
  if (raw?.bag && typeof raw.bag == "object" && !Array.isArray(raw.bag)) {
    out.bag = {};
    for (let [key, value] of Object.entries(goods)) {
      let v2 = raw.bag[key];
      out.bag[key] = Number.isInteger(v2) && v2 >= 0 && v2 <= 12 ? v2 : value;
    }
  }
  return Array.isArray(raw?.armor) && (out.armor = [...new Set(raw.armor.filter((v2) => Number.isInteger(v2) && v2 >= 0 && v2 <= 7))].sort((a, b) => a - b)), out;
}
function chooseSeed(raw, fallback = 0) {
  return Number.isInteger(raw) && raw >= 0 && raw <= 999999 ? raw : fallback;
}
var presets = [
  ["Costa cl\xE1sica", "La campa\xF1a original desde el Distrito 06.", {}],
  ["Kil\xF3metro cero", "Mec\xE1nico en El Desfiladero con autonom\xEDa extra.", { region: 31, task: "mechanic", consumption: 0.25, cans: 4, start: 7, weather: "variable", time: 5, primary: 8, credits: 600, armor: [2, 3, 4, 5] }],
  ["La \xFAltima guardia", "Noche sin luna entre infectados que cazan en grupo.", { region: 18, task: "rescuer", start: 22, moon: 0.038, weather: "niebla", density: 1.6, hive: 2, vitality: 1.5, hearing: 1.5, arrivals: 1.6, primary: 10, loot: 0.6 }],
  ["Colonia", "Reserva de madera y cosechas r\xE1pidas en Los Girasoles.", { region: 62, task: "carpenter", wood: 64, build: 0.5, harvest: 4, growing: 600, refund: 1, reinforce: 2, density: 0.55, time: 5, weather: "seco", start: 9 }],
  ["Zona cero", "Mutantes, recursos escasos y fiebre en la f\xE1brica.", { region: 43, task: "doctor", health: 75, fever: 25, density: 1.6, strain: "mutants", infection: 1.5, loot: 0.6, weather: "tormenta", start: 5, credits: 120 }],
  ["Ruta libre", "Explora y construye sin infectados ni necesidades.", { region: 34, task: "nomad", density: 0, supplies: 0, fatigue: 0, drain: 0, build: 0, weather: "seco", start: 12, time: 0, travel: "free", consumption: 0, falls: 0 }],
  ["Contrarreloj", "Cruza la cordillera hacia la costa antes de la noche.", { region: 68, task: "courier", weather: "variable", start: 14, drain: 0.5, consumption: 0.5, footstep: 0.5, density: 1.6, arrivals: 1.6, safety: 16, primary: 11 }],
  ["Sin margen", "Empiezas herido, casi sin material y sin viaje r\xE1pido.", { region: 69, health: 25, energy: 60, trauma: 60, credits: 0, wood: 0, primary: 3, reserves: 0.25, armor: [], loot: 0.6, travel: "off", bag: Object.fromEntries(Object.keys(goods).map((k) => [k, k === "bandage" || k === "food" ? 1 : 0])) }]
];

// game/contact.js
var floors = /* @__PURE__ */ new WeakMap(), lookup = (x, z) => Math.floor(x / 6) * 512 + Math.floor(z / 6);
function streets(m) {
  let key = layout(m), grid = floors.get(key);
  if (grid) return grid;
  grid = /* @__PURE__ */ new Map();
  for (let [i, item] of m.piezas.entries()) {
    if (!rooms2.includes(item.tipo) && !roads2.includes(item.tipo)) continue;
    let o = adhere(m, item), [, w, d] = dimensions(m, o), scale = o.escala || 1, angle3 = (o.giro || 0) * rad, cx = Math.cos((o.rx || 0) * rad), sx = Math.sin((o.rx || 0) * rad), cz = Math.cos((o.rz || 0) * rad), sz = Math.sin((o.rz || 0) * rad);
    if (cx * cz < 0.68) continue;
    let info = {
      x: o.x,
      z: o.z,
      c: Math.cos(angle3),
      s: Math.sin(angle3),
      a: w * 0.5 * scale,
      b: d * 0.5 * scale,
      base: ground(m, o.x, o.z) + (o.y || 0),
      slopeX: sz / (cx * cz),
      slopeZ: -sx / cx,
      scale: scale / (cx * cz),
      type: o.tipo,
      ref: o.tipo === "carpa" ? "isla:" + i : null,
      roof: rooms2.includes(o.tipo)
    }, radius2 = Math.hypot(info.a, info.b);
    for (let x = Math.floor((o.x - radius2) / 6); x <= Math.floor((o.x + radius2) / 6); x++)
      for (let z = Math.floor((o.z - radius2) / 6); z <= Math.floor((o.z + radius2) / 6); z++) {
        let key2 = x * 512 + z;
        grid.has(key2) || grid.set(key2, []), grid.get(key2).push(info);
      }
  }
  return floors.set(key, grid), grid;
}
function streetHeight(w, x, z, base, roof = !1) {
  let group = streets(w.mod.mapa).get(lookup(x, z - 8192));
  if (group) for (let o of group) {
    let dx = x - o.x, dz = z - 8192 - o.z, px = dx * o.c - dz * o.s, pz = dx * o.s + dz * o.c;
    if (Math.abs(px) > o.a || Math.abs(pz) > o.b || o.ref && w.cut?.includes(o.ref)) continue;
    if (roof) {
      if (o.roof) return !0;
      continue;
    }
    if (o.type === "giro" && Math.hypot(px + o.a, pz - o.b) > o.a * 2) continue;
    let layer = o.roof ? o.type === "carpa" ? 0.016 : 0.033 : o.type === "acera" ? px < -0.82 * o.a ? 0.175 : 0.135 : 0.056, h = o.base + o.slopeX * px + o.slopeZ * pz + layer * o.scale;
    h - base < 0.68 && (base = Math.max(h, base));
  }
  return roof ? !1 : base;
}
function contact(w, x, z) {
  let base = elevation(x, z, w);
  if (w.mod?.mapa) return streetHeight(w, x, z, base) + 0.01;
  let p = { x, z };
  if (!outer(p)) {
    let lane = Math.abs(x - district(p) * 30);
    return lane >= 4.37 && lane < 6.6 ? base + (lane < 4.64 ? 0.144 : 0.121) : lane >= 6.5 && indoor(p) ? base + 0.115 : base + 0.018;
  }
  return base + (indoor(p) ? 0.124 : 0.035);
}

// game/aim.js
function shoulder(w, p, lean = p.lean || 0) {
  if (!lean) return { x: p.x, z: p.z };
  let side = clamp2(lean, -1, 1) * 0.32, q = { x: p.x + Math.cos(p.yaw) * side, z: p.z + Math.sin(p.yaw) * side };
  return blocked(q.x, q.z, 0.11, w) || doorsBlock(q.x, q.z, w.doors) || !line(p, q, 0.075, w) || crossing(p, q, w.doors) ? { x: p.x, z: p.z } : q;
}
function eye(w, p) {
  let q = shoulder(w, p);
  return q.y = heightOf(p, w) + 1.61 - (p.stance || 0) * 0.48 + 0.52 * Math.sin(Math.PI * (p.jump || 0) / 0.69), q;
}
function overRidge(w, a, b, endY) {
  if (!w.mod?.mapa && Math.min(a.x, b.x) > -122 && Math.max(a.x, b.x) < 120) return !0;
  let dx = b.x - a.x, dz = b.z - a.z, steps = Math.ceil(Math.sqrt(dx * dx + dz * dz) / (w.mod?.mapa?.lado < 100 ? 0.45 : 1.1));
  for (let i = 1; i < steps; i++) {
    let k = i / steps;
    if (elevation(a.x + dx * k, a.z + dz * k, w) > a.y + (endY - a.y) * k + 0.02) return !1;
  }
  return !0;
}
function floorMaterial(w, x, z) {
  if (w.mod?.mapa) {
    let paint = groundPaint(w.mod.mapa, x, z - 8192);
    return ["arena", "prado", "barro", "musgo", "nieve"].includes(paint) ? "tierra" : "piedra";
  }
  if (onBridge(x, z)) return "metal";
  if (!onLand(x, z)) return "agua";
  let v2 = { x, z };
  return outer(v2) && !indoor(v2) && roadDistance(x, z) > 0.36 ? "tierra" : "piedra";
}
function markSurface(sim, p, o, x, y, z, floor, gate) {
  let w = sim.state, mat = floor ? floorMaterial(w, x, z) : gate ? gate.glass ? "cristal" : "metal" : materialAt(x, z, w.doors), nx = 0, ny = 0, nz = 0;
  if (floor)
    y = mat === "agua" ? -0.51 : contact(w, x, z) + 0.012, ny = 1, mat !== "agua" && (nx = (contact(w, x - 0.04, z) - contact(w, x + 0.04, z)) / 0.08, nz = (contact(w, x, z - 0.04) - contact(w, x, z + 0.04)) / 0.08, Math.abs(nx) > 1.25 && (nx = 0), Math.abs(nz) > 1.25 && (nz = 0));
  else if (gate)
    nx = o.x < gate.x ? -1 : 1, x = gate.x + nx * 0.088;
  else {
    let dx = Math.sin(p.yaw), dz = -Math.cos(p.yaw), a = 0, b = 0.16;
    for (let k = 0; k < 6; k++) {
      let mid = (a + b) * 0.5;
      blocked(x - dx * mid, z - dz * mid, 0.02, w) ? a = mid : b = mid;
    }
    x -= dx * b, z -= dz * b, blocked(x + Math.sign(dx) * 0.012, z, 0.02, w) ? nx = -Math.sign(dx) : blocked(x, z + Math.sign(dz) * 0.012, 0.02, w) ? nz = -Math.sign(dz) : (nx = -dx, nz = -dz), x += nx * 6e-3, z += nz * 6e-3;
  }
  w.marks.length >= 28 && w.marks.shift();
  let m = { x, y, z, mat, nx, ny, nz, tick: w.tick };
  gate && !floor && (m.gate = w.doors.indexOf(gate)), w.marks.push(m), gate?.glass && !floor && (gate.open = !0, sim.emit("rotura", { id: p.id, x, z }), sim.noise({ x, z }, 20, !0)), sim.emit("material", { id: p.id, x, z }, mat);
}

// game/infection/rules.js
var weak = 32, duration = 135, blow = 58, reviveDelay = 96, isParticipant = (f, id) => !!f && (f.attacker === id || f.target === id);
function locked(w, id) {
  let o = w.outbreak;
  return !!(o.result || o.roles[id]?.revive > w.tick || isParticipant(o.finish, id));
}
function exposed(w, q) {
  return !!(q.online && w.outbreak.roles[q.id] && !locked(w, q.id) && !(w.outbreak.roles[q.id].safe > w.tick));
}
function nearbyEnemy(w, p, radius2, execution = !1) {
  let o = w.outbreak, side = o.roles[p.id]?.z;
  if (!o.roles[p.id] || locked(w, p.id)) return;
  let found;
  for (let q of Object.values(w.players)) {
    if (!exposed(w, q) || o.roles[q.id].z === side || execution && q.hp > weak) continue;
    let d = distance(p, q);
    if (d > radius2 || Math.abs(heightOf(q, w) - heightOf(p, w)) > 1.3 || !line(p, q, 0, w)) continue;
    let dot = (q.x - p.x) * Math.sin(p.yaw) - (q.z - p.z) * Math.cos(p.yaw);
    d > 0.32 && dot < 0.36 * d || (found = q, radius2 = d);
  }
  return found;
}
function nearGun(w, p) {
  return w.outbreak.guns.find(
    (g2) => g2.ready <= w.tick && distance(p, g2) < 1.9 && line(p, g2, 0, w) && Math.abs(heightOf(p, w) - heightOf(g2, w)) < 1
  );
}
function dropGun(w, p) {
  let o = w.outbreak;
  p.slot !== 3 && (o.guns.length >= 12 && o.guns.splice(4, 1), o.guns.push({ x: p.x, z: p.z, slot: p.slot, ready: w.tick, loose: !0 }));
}
function hurt(sim, victim, attacker, damage, zone = "torso", execution = !1) {
  let w = sim.state, o = w.outbreak, r = o.roles[victim.id];
  if (!r || !execution && !exposed(w, victim)) return;
  let lethal = damage >= victim.hp;
  victim.hp = Math.max(1, victim.hp - damage), r.hurt = w.tick, r.zone = zone, lethal && (dropGun(w, victim), r.revive = execution ? o.finish.end + 27 : w.tick + reviveDelay, victim.held = victim.moving = victim.running = victim.aim = !1, attacker.inventory && attacker.kills++, r.deaths++);
  let yaw2 = attacker.yaw ?? Math.atan2(victim.x - attacker.x, attacker.z - victim.z);
  sim.emit(lethal ? "baja" : "impacto", victim, {
    dmg: Math.ceil(damage / 9),
    zone,
    source: attacker.id,
    angle: yaw2,
    pitch: attacker.pitch || 0,
    finisher: execution,
    free: execution && zone === "cabeza",
    side: attacker.shots % 2 ? 1 : -1
  });
}
function hitOpponent(sim, p, cat, best, assist) {
  let w = sim.state, roles = w.outbreak.roles, origin = eye(w, p), infected2 = roles[p.id].z, seed = p.shots * 2.399963 + w.tick * 0.89, yaw2 = p.yaw + (infected2 ? 0.145 * Math.sin(seed) : 0), pitch = p.pitch + (infected2 ? 0.107 * Math.cos(seed * 1.21) : 0), a = Math.sin(yaw2), b = Math.cos(yaw2), chosen, zone;
  for (let q of Object.values(w.players)) {
    if (!exposed(w, q) || roles[q.id].z === infected2) continue;
    let d = distance(origin, q), x = q.x - origin.x, z = q.z - origin.z;
    if (d >= best || x * a - z * b < 0) continue;
    let lateral = Math.abs(x * b + z * a), level = origin.y - heightOf(q, w) + Math.tan(pitch) * d - (q.jump ? 0.5 * Math.sin(Math.PI * q.jump / 0.69) : 0), top = [1.87, 1.42, 0.61][q.stance] || 1.87;
    level < -0.09 || level > top || lateral > 0.39 + d * (infected2 ? 15e-4 : Math.max(0, assist * 0.53)) || !line(origin, q, 0, w) || !overRidge(w, origin, q, origin.y + Math.tan(pitch) * d) || (chosen = q, best = d, zone = level > top - 0.37 && lateral < 0.22 + d * 9e-3 ? "cabeza" : level < top * 0.42 ? "piernas" : lateral > 0.3 ? "brazo" : "torso");
  }
  if (!chosen) return !1;
  p.hits++;
  let factor = { cabeza: 1.55, torso: 1, brazo: 0.68, piernas: 0.51 }[zone];
  return hurt(sim, chosen, p, Math.round(cat.power * factor * (infected2 ? 8.2 : 10.1)), zone), !0;
}
function placeClear(w, center, x, z, separate = []) {
  for (let i = 0; i < 82; i++) {
    let d = i === 0 ? 0 : 0.45 * Math.sqrt(i), a = i * 2.399963, v2 = { x: x + Math.sin(a) * d, z: z + Math.cos(a) * d };
    if (!blocked(v2.x, v2.z, 0.38, w) && !separate.some((q) => distance(v2, q) < 0.84)) return v2;
  }
  let radius2 = Math.min(0.38 * (w.mod?.mapa?.lado || 72), Math.max(1.38, distance(center, { x, z }))), bearing = Math.atan2(x - center.x, z - center.z), open = (v2) => !blocked(v2.x, v2.z, 0.38, w) && !separate.some((q) => distance(v2, q) < 0.84);
  for (let scale of [1, 0.75, 0.49, 0.28])
    for (let i = 0; i < 36; i++) {
      let angle3 = bearing + Math.ceil(i * 0.5) * (i % 2 ? -1 : 1) * Math.PI / 18, v2 = { x: center.x + Math.sin(angle3) * scale * radius2, z: center.z + Math.cos(angle3) * scale * radius2 };
      if (open(v2)) return v2;
    }
  for (let i = 1; i <= 480; i++) {
    let angle3 = i * 2.399963, d = 0.46 * Math.sqrt(i), v2 = { x: center.x + Math.sin(angle3) * d, z: center.z + Math.cos(angle3) * d };
    if (open(v2)) return v2;
  }
  return { x: center.x, z: center.z };
}

// game/blueprints.js
var blueprints = {
  puesto: ["Puesto de guardia", "Ventana, cubierta y parapeto", [
    [0, 0, 0],
    [4, 0, 0],
    [2, 0, -1],
    [12, 1, 0, 1],
    [12, -1, 0, 1],
    [9, -0.72, 0.62]
  ]],
  cabana: ["Caba\xF1a", "4 \xD7 4 m \xB7 Entrada, cama y reserva", [
    ...[-1, 1].flatMap((x) => [-1, 1].flatMap((z) => [[0, x, z], [4, x, z]])),
    [2, -1, -2],
    [1, 1, -2],
    [1, -1, 2],
    [3, 1, 2],
    [1, -2, -1, 1],
    [2, -2, 1, 1],
    [2, 2, -1, 1],
    [1, 2, 1, 1],
    [7, -1.23, -0.8],
    [8, 1.08, -1.42],
    [9, -1.61, 1.33]
  ]],
  torreon: ["B\xFAnker", "6 \xD7 2 m \xB7 Frente protegido", [
    ...[-2, 0, 2].flatMap((x) => [[0, x, 0], [4, x, 0], [2, x, -1], [x ? 1 : 3, x, 1]]),
    [1, -3, 0, 1],
    [1, 3, 0, 1],
    [14, -2.61, 0, 1],
    [8, 2.21, 0.26]
  ]],
  tallerCasa: ["Taller abierto", "Zona de trabajo y descanso", [
    [0, -1, 0],
    [0, 1, 0],
    [4, -1, 0],
    [4, 1, 0],
    [1, -1, -1],
    [2, 1, -1],
    [1, -2, 0, 1],
    [12, 2, 0, 1],
    [13, -1, -0.38],
    [14, 1, -0.57],
    [9, 1.53, 0.61]
  ]],
  perimetro: ["Control de paso", "Alarma, dos vallas y freno", [
    [12, -2, 0],
    [12, 2, 0],
    [17, 0, -1.48],
    [19, 0, 0.2],
    [9, 2.31, 0.53]
  ]],
  campamento: ["Vivac", "Cama, reserva y farol", [
    [7, -0.95, 0],
    [8, 0.66, -0.5],
    [9, 0.94, 0.33]
  ]]
};
function assembly(key, x, z, turn = 0) {
  let plan2 = blueprints[key];
  if (!plan2) return [];
  let s = Math.round(Math.sin(turn * Math.PI / 2)), c = Math.round(Math.cos(turn * Math.PI / 2));
  return plan2[2].map(([k, u, v2, rot = 0]) => ({ tipo: itemTags[k], x: Math.round((x + u * c + v2 * s) * 100) / 100, z: Math.round((z + v2 * c - u * s) * 100) / 100, giro: (turn + rot) % 4 }));
}

// game/creative/blocks.js
var meters = Object.freeze({
  curar: ["hp", "Salud", 1],
  energia: ["energy", "Energ\xEDa", 1],
  contagio: ["infection", "Contagio", 1],
  calma: ["stress", "Estr\xE9s", -1],
  susto: ["stress", "Estr\xE9s", 1],
  antidoto: ["infection", "Contagio", -1],
  saciar: ["hunger", "Hambre", -1],
  hidratar: ["thirst", "Sed", -1]
}), buttons = {
  disparo: "pulse",
  salto: "jump",
  mira: "aim",
  correr: "sprint",
  eco: "echo",
  mochila: "bag",
  xen: "xen",
  postura: "stance",
  recarga: "reload"
};
function toolsMod(raw) {
  let num3 = (v2, a, b, d) => {
    if (v2 === void 0 && d !== void 0) return d;
    if (!Number.isFinite(v2) || v2 < a || v2 > b) throw Error("Valor de mod fuera del rango");
    return v2;
  }, pick2 = (v2, list2) => {
    if (!list2.includes(v2)) throw Error("Opci\xF3n de bloque no v\xE1lida");
    return v2;
  }, label2 = (v2) => {
    if (typeof v2 != "string" || !v2.trim() || v2.length > 42 || /[<>\p{C}]/u.test(v2))
      throw Error("Texto de bloque inv\xE1lido");
    return v2.trim();
  }, list = (v2, n) => {
    if (v2 === void 0) return [];
    if (!Array.isArray(v2) || v2.length > n) throw Error("Demasiados bloques");
    return v2;
  }, edge = raw.mapa?.lado / 2 - 0.45, pos2 = (v2) => raw.mapa ? { x: num3(v2.x, -edge, edge), z: num3(v2.z, -edge, edge) } : { x: num3(v2.x, continentBounds.left, continentBounds.right), z: num3(v2.z, continentBounds.top, continentBounds.bottom) }, zonas = list(raw.zonas, 8).map((v2) => ({
    nombre: label2(v2.nombre),
    ...pos2(v2),
    radio: num3(v2.radio, 1, 65, 6)
  })), objetos = list(raw.objetos, 32).map((v2) => ({
    tipo: pick2(v2.tipo, itemTags),
    ...pos2(v2),
    giro: pick2(v2.giro ?? 0, [0, 1, 2, 3]),
    ...v2.iman !== void 0 ? { iman: pick2(v2.iman, [!0, !1]) } : {},
    ...Object.fromEntries(["rx", "ry", "rz"].filter((k) => v2[k] !== void 0).map((k) => [k, num3(v2[k], -360, 360)]))
  }));
  if (objetos.filter((v2) => ["tanque", "moto"].includes(v2.tipo)).length > 8)
    throw Error("M\xE1ximo ocho veh\xEDculos adicionales");
  let funciones = list(raw.funciones, 16).map((v2) => {
    let funcion = pick2(v2.funcion, [
      "ocultar",
      "renombrar",
      "crearBoton",
      "camara",
      "alEntrar",
      "suministro",
      "alarma",
      "clima",
      "ritmo",
      ...Object.keys(meters),
      "traslado",
      "desarmar",
      "sigilo"
    ]), b = {
      funcion,
      cuando: pick2(v2.cuando ?? "siempre", [
        "siempre",
        ...raw.mapa ? [] : ["estadio", "refugio"],
        ...zonas.map((o) => o.nombre)
      ])
    };
    if (["renombrar", "ocultar"].includes(funcion) && (b.boton = pick2(v2.boton, Object.keys(buttons))), ["renombrar", "crearBoton", "alEntrar"].includes(funcion) && (b.texto = label2(v2.texto)), funcion === "crearBoton" && (b.accion = pick2(v2.accion, ["saltar", "luz", "chutar", "eco", "usar", "postura"])), funcion === "suministro" && (b.objeto = pick2(v2.objeto, ["water", "food", "bandage", "echo", "wood"]), b.cantidad = pick2(v2.cantidad ?? 1, [1, 2, 3, 4, 5])), Object.hasOwn(meters, funcion) && (b.cantidad = Math.round(num3(v2.cantidad, 1, 100, 20)), b.espera = Math.round(num3(v2.espera, 0, 600, 0))), funcion === "traslado") {
      if (!raw.mapa) throw Error("Traslado requiere una isla propia");
      if (b.destino = pick2(v2.destino, zonas.map((z) => z.nombre)), !zonas.some((z) => z.nombre === b.cuando) || b.destino === b.cuando) throw Error("Elige dos zonas distintas para el traslado");
    }
    return funcion === "sigilo" && (b.factor = num3(v2.factor, 0, 1, 0.25)), funcion === "alarma" && (b.radio = num3(v2.radio, 3, 42, 18)), funcion === "clima" && (b.tiempo = pick2(v2.tiempo, ["seco", "lluvia", "niebla", "tormenta"])), funcion === "ritmo" && (b.factor = num3(v2.factor, 0.55, 1.35, 1)), funcion === "camara" && Object.assign(b, {
      vista: pick2(v2.vista, ["primera", "tercera", "cenital"]),
      distancia: num3(v2.distancia, 1, 9, 3.8),
      altura: num3(v2.altura, 0, 5, 1.3),
      lateral: num3(v2.lateral, -2, 2, 0.4),
      fov: num3(v2.fov, 55, 98, 73)
    }), b;
  });
  if (funciones.filter((v2) => v2.funcion === "crearBoton").length > 3)
    throw Error("M\xE1ximo tres botones nuevos");
  if (new Set(zonas.map((v2) => v2.nombre)).size !== zonas.length || zonas.some((v2) => ["siempre", "estadio", "refugio"].includes(v2.nombre)))
    throw Error("Usa nombres de zona \xFAnicos y no reservados");
  return { objetos, zonas, funciones };
}

// game/modtools.js
function generateObjects(w, m) {
  for (let [i, src] of m.objetos.entries()) {
    let o = fromLocal(m.mapa, adhere(m.mapa, src, "objetos")), k = itemTags.indexOf(o.tipo);
    if (blocked(o.x, o.z, 0.23, m.mapa ? w : void 0, !!m.mapa) || !m.mapa && distance(o, { x: 0, z: 13 }) < 1.6)
      continue;
    if (k >= pieces.length) {
      w.bikes.push(vehicle(o.x, o.z, "mod" + i, o.tipo, (o.ry ?? o.giro * 90) * Math.PI / 180));
      continue;
    }
    let [, cost, a, h, b] = pieces[k], rotated = o.rx || o.ry != null || o.rz ? footprint(o, a, h, b) : null;
    w.structures.push({
      id: ++w.structureId,
      x: o.x,
      z: o.z,
      k,
      cost,
      rot: o.giro,
      w: o.giro % 2 ? b : a,
      d: o.giro % 2 ? a : b,
      ...rotated ? { ...rotated, rx: o.rx || 0, ry: o.ry ?? o.giro * 90, rz: o.rz || 0 } : {},
      h,
      life: 8,
      on: !0
    });
  }
}
function applies(w, p, v2) {
  return v2.cuando === "siempre" || v2.cuando === "estadio" && w.pitch || v2.cuando === "refugio" && distance(p, { x: 0, z: 13 }) < 5 || w.mod.zonas.some((z) => z.nombre === v2.cuando && localDistance(w.mod.mapa, z, p) <= z.radio);
}
function localRule(w, p, kind) {
  let rules = w.mod?.funciones;
  if (!(!p || !rules || w.pitch)) {
    for (let i = rules.length - 1; i >= 0; i--)
      if (rules[i].funcion === kind && applies(w, p, rules[i])) return rules[i];
  }
}
function zoneEvents(sim, p) {
  let w = sim.state, rules = w.mod?.funciones;
  if (!(!rules?.length || w.pitch))
    for (let i = 0; i < rules.length; i++) {
      let r = rules[i];
      if (!Object.hasOwn(meters, r.funcion) && !["suministro", "alarma", "traslado"].includes(r.funcion)) continue;
      let bit = 1 << i;
      if (!applies(w, p, r)) {
        p.insideMods & bit && (p.insideMods &= ~bit);
        continue;
      }
      if (!(p.insideMods & bit))
        if (p.insideMods = (p.insideMods || 0) | bit, r.funcion === "traslado") {
          if (p.riding || p.fair || (p.modWarp || 0) > w.tick) continue;
          let spot = w.mod.zonas.find((v2) => v2.nombre === r.destino);
          if (!spot) continue;
          let to = fromLocal(w.mod.mapa, spot);
          if (blocked(to.x, to.z, 0.36, w) || Object.values(w.players).some((o) => o !== p && o.online && distance(o, to) < 0.72)) {
            sim.emit("aviso", p, "Salida bloqueada");
            continue;
          }
          p.x = to.x, p.z = to.z, p.modWarp = w.tick + 90, p.jump = 0, p.slide = 0, sim.emit("aviso", p, "Destino \xB7 " + r.destino);
        } else if (Object.hasOwn(meters, r.funcion)) {
          let cooldown = p.modTimers ??= {};
          if ((cooldown[i] || 0) > w.tick) continue;
          cooldown[i] = r.espera ? w.tick + r.espera * 30 : Number.MAX_SAFE_INTEGER;
          let [key, title, sign] = meters[r.funcion], prev = p[key];
          p[key] = Math.max(0, Math.min(100, p[key] + sign * r.cantidad)), sim.emit("aviso", p, title + " \xB7 " + (sign > 0 ? "+" : "") + Math.round(p[key] - prev));
        } else if (r.funcion === "suministro") {
          if (p.modLoot & bit) continue;
          p.modLoot = (p.modLoot || 0) | bit;
          let to = r.objeto === "wood" ? p : p.inventory, prev = to[r.objeto] || 0, amount = Math.max(0, Math.min(r.cantidad, (r.objeto === "wood" ? 999 : 50) - prev));
          to[r.objeto] = prev + amount;
          let names = { water: "Agua", bandage: "Venda", wood: "Madera", echo: "Eco", food: "Comida" };
          sim.emit("aviso", p, names[r.objeto] + " \xB7 +" + amount);
        } else (!p.lastAlarm || w.tick - p.lastAlarm >= 90) && (p.lastAlarm = w.tick, sim.noise(p, r.radio, !0), sim.emit("alarma", p, "Alarma de proximidad"));
    }
}

// game/traction.js
var dt = 1 / 30, g = 9.81, angle = (x) => Math.atan2(Math.sin(x), Math.cos(x)), towards = (x, y, amount) => x + clamp2(y - x, -amount, amount), surfaces2 = [
  { name: "Asfalto", dry: 1.04, wet: 0.61, roll: 0.35 },
  { name: "Adoqu\xEDn", dry: 0.88, wet: 0.72, roll: 0.53 },
  { name: "Tierra", dry: 0.65, wet: 0.43, roll: 1.06 },
  { name: "Puente", dry: 0.86, wet: 0.51, roll: 0.46 }
];
function surfaceAt(b, w) {
  if (w?.mod?.mapa) {
    let map = w.mod.mapa, t = groundPaint(map, b.x, b.z - 8192);
    for (let o of map.piezas) {
      if (!["calle", "cruce", "giro", "acera"].includes(o.tipo)) continue;
      let x = b.x - o.x, z = b.z - o.z - 8192;
      if (Math.abs(x) > 9 || Math.abs(z) > 9) continue;
      let a = o.giro * Math.PI / 180, u = Math.cos(a) * x - Math.sin(a) * z, v2 = Math.sin(a) * x + Math.cos(a) * z;
      if (Math.abs(u) < (o.tipo === "acera" ? 1 : 3) * o.escala && Math.abs(v2) < 3 * o.escala) return o.tipo === "acera" ? 1 : 0;
    }
    return t === "asfalto" ? 0 : ["hormigon", "piedra"].includes(t) ? 1 : 2;
  }
  if (onBridge(b.x, b.z)) return 3;
  let side = outer(b) ? roadDistance(b.x, b.z) : Math.abs(b.x - Math.round(b.x / 30) * 30) - 4.5;
  return side <= 0 ? 0 : side < 1.84 ? 1 : 2;
}
function steadyVehicle(b) {
  b.steer = 0, b.course = b.yaw, b.lean = 0, b.slip = 0, b.load = 0, b.speed = 0, b.brake = !1;
}
function integrateBike(b, c, weather, surface2 = surfaceAt(b), grade = 0, consumption = 1, handling = "tour") {
  let wet = weather === "lluvia" || weather === "tormenta", road = surfaces2[surface2], heavy = b.kind !== "moto", grip = (wet ? road.wet : road.dry) * g, soft = handling === "tour" || handling === "safe", assisted = !heavy && handling !== "classic", forward = clamp2(c.z || 0, -1, 1), steering = clamp2(c.x || 0, -1, 1);
  b.surface = surface2, b.wet = wet, b.brake = !!(c.fire || c.stance || b.speed * forward < -0.25), b.course ??= b.yaw, b.steer = towards(b.steer || 0, steering, dt * (Math.abs(steering) < 0.1 ? 10 : 6.8));
  let top = heavy ? 7 : 15.5, motor = (b.fuel ? 1 : 0) * forward * (heavy ? 3.9 : 6.7) * clamp2(1.38 - Math.abs(b.speed) / top, 0.32, 1), drag = road.roll + 35e-4 * b.speed * b.speed, prev = b.speed, target = b.brake ? 0 : b.speed + dt * (motor - grade * g), force = b.brake ? towards(b.speed, 0, 9.3 * dt) : towards(target, 0, drag * dt), steeringEffort = Math.abs(b.steer) * clamp2(Math.abs(b.speed) / 5, 0, 1), reserve = assisted ? 1 - (soft ? 0.56 : 0.33) * steeringEffort : 1;
  b.speed = clamp2(towards(b.speed, force, grip * dt * reserve), -3.8, top);
  let forwardAccel = (b.speed - prev) / dt, capacity2 = Math.sqrt(Math.max(0, grip * grip - forwardAccel * forwardAccel)), speed = Math.abs(b.speed);
  b.fuel = Math.max(0, b.fuel - speed * 96e-5 * consumption);
  let turn = heavy ? 0.51 * b.steer * clamp2(b.speed / 2, -1, 1) : b.speed / 1.39 * Math.tan(0.55 * b.steer / (1 + Math.pow(speed / 6, 1.66)));
  if (assisted && speed > 1.4) {
    let exposure = clamp2((speed - (soft ? 10 : 7)) / (soft ? 4 : 5), 0, 1), corner = Math.pow(Math.abs(b.steer), soft ? 4 : 2), loss = (soft ? 0.54 : 0.97) * exposure * corner, maxRate = capacity2 / speed * 0.982 + loss * (wet ? 0.83 : 0.46);
    turn = clamp2(turn, -maxRate, maxRate);
    let oversteer = angle(b.yaw - b.course), correcting = turn * oversteer <= 0 || Math.abs(steering) < 0.68;
    if (correcting || handling === "safe" || speed < (soft ? 10 : 7)) {
      let recover2 = clamp2(oversteer * (correcting ? 3.8 : 1.5), -0.7, 0.7);
      turn -= recover2;
    }
  }
  b.yaw += turn * dt;
  let diff = angle(b.yaw - b.course), limit = capacity2 * dt / Math.max(0.05, speed);
  heavy || speed < 1.4 ? b.course = b.yaw : b.course += clamp2(diff, -limit, limit);
  let lateral = speed * turn;
  b.load = clamp2(Math.hypot(lateral, forwardAccel) / grip, 0, 2.4);
  let skid = angle(b.yaw - b.course), tolerance = assisted ? soft ? 0.59 : 0.42 : 0.28;
  b.slip = heavy ? 0 : clamp2(Math.abs(skid) * Math.min(1, speed / 6) / tolerance, 0, 1.2), b.slip > 0 && (b.speed = towards(b.speed, 0, b.slip * 1.3 * dt));
  let lean = heavy ? 0 : clamp2(-Math.atan2(lateral, g), -0.83, 0.83);
  return b.lean = (b.lean || 0) + (lean - (b.lean || 0)) * (1 - Math.exp(-dt * 7)), !heavy && handling !== "safe" && speed > (soft ? 10 : assisted ? 7 : 4.5) && b.slip >= 1;
}
function travelBike(w, b, c, weather) {
  let ahead = elevation(b.x + Math.sin(b.yaw) * 0.65, b.z - Math.cos(b.yaw) * 0.65, w), grade = clamp2((ahead - elevation(b.x, b.z, w)) / 0.65, -0.26, 0.26), handling = w.rules?.handling ?? "tour", crashSpeed = handling === "classic" ? 6.2 : handling === "sport" ? 8.5 : handling === "safe" ? 14 : 11, skid = integrateBike(b, c, weather, surfaceAt(b, w), grade, (w.rules?.consumption ?? 1) * (w.players?.[b.rider]?.role === "mechanic" ? 0.65 : 1), handling), heavy = b.kind !== "moto", impact = 0;
  for (let k = 0; k < 4; k++) {
    let dx = Math.sin(b.course) * b.speed / 120, dz = -Math.cos(b.course) * b.speed / 120, x = b.x + dx, z = b.z + dz, hit = (x2, z2) => blocked(x2, z2, heavy ? 0.95 : 0.455, w) || doorsBlock(x2, z2, w.doors);
    if (hit(x, z)) {
      let a = hit(x, b.z), d = hit(b.x, z);
      impact = a === d ? Math.abs(b.speed) : 120 * Math.abs(a ? dx : dz), !skid && (heavy || impact < crashSpeed) && (!heavy && handling !== "classic" && a !== d && impact < Math.abs(b.speed) * 0.53 ? (a ? b.z = z : b.x = x, b.speed *= 0.85, b.course = b.yaw = a ? Math.round(b.course / Math.PI) * Math.PI : Math.PI * 0.5 + Math.round((b.course - Math.PI * 0.5) / Math.PI) * Math.PI, b.slip = b.steer = 0) : steadyVehicle(b));
      break;
    }
    b.x = x, b.z = z;
  }
  return !heavy && (skid || impact >= crashSpeed) ? impact >= crashSpeed ? "impact" : "slip" : "";
}
function releaseBike(b, reason) {
  b.rider = null, b.skid = b.lean < 0 ? -1 : 1, b.spin = clamp2(angle(b.yaw - b.course) * 4, -1.3, 1.3), b.speed *= reason === "impact" ? 0.15 : 0.57, b.lean = b.steer = b.slip = b.load = 0;
}
function slideBike(w, b) {
  let wet = b.wet, v2 = towards(b.speed, 0, (wet ? 4.7 : 6.6) * dt), d = 0.5 * (b.speed + v2) * dt, course = b.course ?? b.yaw, x = b.x + Math.sin(course) * d, z = b.z - Math.cos(course) * d;
  if (blocked(x, z, 0.44, w) || doorsBlock(x, z, w.doors)) {
    b.speed = 0;
    return;
  }
  b.x = x, b.z = z, b.speed = v2, b.yaw += (b.spin || 0) * dt, b.spin = (b.spin || 0) * 0.94;
}

// game/expedition.js
var trees = obstacles.filter((o) => ["pino", "roble"].includes(o.kind)), fair = { x: -3, z: 51 }, tents = obstacles.filter((o) => o.kind === "carpa"), curtains = [
  { x: -4.8, z: -2.09, y: 1.55, shirt: !0 },
  { x: 4.15, z: 8.75, y: 1.63, shirt: !0 },
  { x: -3, z: 54.1, y: 2.55 },
  { x: 5, z: 61.5, y: 2.5 },
  { x: 31.08, z: 9.2, y: 1.55, shirt: !0 },
  ...rooms.map((r, i) => ({ x: r.x - 2.22, z: r.z + 5.33, y: i % 2 ? 2.36 : 2.66, shirt: i % 2 === 0 }))
], panes = rooms.flatMap((r) => [-1, 1].flatMap((sign) => [-1, 1].map((s) => ({ x: r.x + s * 4.3, z: r.z + sign * 5.172, y: 1.8 })))), windowsNear = localIndex(panes), fabricNear = localIndex(curtains), treesNear = localIndex(trees), pieces = [
  ["Suelo", 2, 2, 0.082, 2],
  ["Pared", 3, 2, 2.38, 0.13],
  ["Ventana", 3, 2, 2.38, 0.14],
  ["Puerta", 4, 2, 2.38, 0.15],
  ["Techo", 3, 2, 0.14, 2],
  ["Mesa", 2, 1.22, 0.84, 0.74],
  ["Silla", 1, 0.53, 0.89, 0.53],
  ["Cama", 4, 0.94, 0.59, 1.87],
  ["Arc\xF3n", 3, 1, 0.65, 0.61],
  ["Farol", 2, 0.35, 1.72, 0.35],
  ["Banco", 2, 1.57, 0.82, 0.54],
  ["Jardinera", 2, 0.88, 0.64, 0.59],
  ["Valla", 2, 2, 1.24, 0.13],
  ["Taller", 4, 1.47, 1.23, 0.72],
  ["Estante", 3, 1.19, 1.85, 0.49],
  ["Sof\xE1", 4, 1.7, 0.98, 0.79],
  ["Trampa de pulso", 3, 1.28, 0.05, 1.28],
  ["Sensor de alarma", 2, 0.53, 0.31, 0.53],
  ["Baliza se\xF1uelo", 3, 0.63, 0.36, 0.63],
  ["Placa de freno", 4, 1.36, 0.06, 1.36]
], poses = [[2.45, 10.05], [-1.95, -8], [8.3, 3.8], [63, -38], [-9.5, 50], [97, 2], [151, 15], ...westernBikes, ...townBikes], vehicle = (x, z, i, kind = "moto", yaw2 = 0) => ({ id: "m" + i, x, z, yaw: yaw2, kind, speed: 0, fuel: 100, skid: 0 });
function initExpedition(w) {
  w.cut ??= [], w.structures ??= [], w.structureId ??= 0, w.holes ??= {}, w.shattered ??= [], w.rags ??= [], w.harms ??= {}, w.fairUntil ??= 0, w.territoryVersion || (w.bikes ??= [], w.mode !== "practice" && !w.pitch && !w.mod?.mapa && poses.filter(([x, z]) => !blocked(x, z, 0.59)).forEach(([x, z], i) => {
    !w.bikes.some((b) => b.id === "m" + i || distance(b, { x, z }) < 1.4) && !blocked(x, z, 0.59, w) && w.bikes.push({ ...vehicle(x, z, i), fuel: 100 * (w.rules?.fuel ?? 1) });
  }), w.territoryVersion = 1);
  for (let p of Object.values(w.players))
    p.wood ??= 8, p.fuel ??= 1;
}
function localWeather(w, p, weather) {
  let custom = localRule(w, p, "clima");
  return custom ? custom.tiempo : !p || w.rules?.weather !== "variable" || !["lluvia", "tormenta"].includes(weather) || storms(w).some((q) => distance(q, p) < q.r) ? weather : "seco";
}
function storms(w) {
  let time = w.tick / 1160 + w.seed % 6 * 0.41;
  if (w.mod?.mapa) {
    let side = w.mod.mapa.lado;
    return [{ x: side * 0.31 * Math.sin(time), z: 8192 + side * 0.24 * Math.cos(0.8 * time), r: side * 0.46 }];
  }
  return [
    { x: 46 * Math.sin(time), z: 26 * Math.cos(0.8 * time), r: 39 },
    { x: 118 + 31 * Math.cos(time), z: -8 + 47 * Math.sin(time), r: 33 },
    { x: -79 + 12 * Math.sin(time), z: 44 * Math.cos(time), r: 29 },
    { x: -220 + 57 * Math.sin(0.63 * time), z: 126 * Math.sin(0.42 * time), r: 67 },
    { x: -357 + 58 * Math.cos(time * 0.7), z: -93 + 82 * Math.sin(time * 0.77), r: 82 },
    { x: -448 + 74 * Math.cos(time * 0.56), z: 66 + 94 * Math.sin(time * 0.7), r: 88 }
  ];
}
var planKeys = Object.keys(blueprints);
function plan(w, p, index, rot = 0, at = null, reach = 2.22) {
  if (!Number.isInteger(rot) || rot < 0 || rot > 3) return;
  let row = pieces[index];
  if (!row) return;
  let [, base, a, h, b] = row, cost = Math.ceil(base * (w.rules?.build ?? 1)), maxLife = Math.ceil((index <= 4 ? 9 : 5) * (w.rules?.reinforce || 1)), r = rot % 2, x = p.x + Math.sin(p.yaw) * reach, z = p.z - Math.cos(p.yaw) * reach;
  at ? (x = at.x, z = at.z) : [0, 4].includes(index) ? (x = Math.round(x / 2) * 2, z = Math.round(z / 2) * 2) : [1, 2, 3, 12].includes(index) ? (x = r ? Math.round((x - 1) / 2) * 2 + 1 : Math.round(x / 2) * 2, z = r ? Math.round(z / 2) * 2 : Math.round((z - 1) / 2) * 2 + 1) : (x = Math.round(x * 4) / 4, z = Math.round(z * 4) / 4);
  let o = { x, z, w: r ? b : a, d: r ? a : b, h, k: index, rot, life: maxLife, maxLife, cost }, why = "", bad = (text) => {
    why || (why = text);
  };
  w.structures.length >= 128 && bad("L\xEDmite de 128 piezas"), (!outer(o) || indoor(o) || onBridge(x, z) || roadDistance(x, z) < Math.max(a, b) * 0.51) && bad("Busca terreno libre fuera de la calzada"), Math.abs(elevation(x - 1, z - 1, w) - elevation(x + 1, z + 1, w)) > 0.32 && bad("Demasiada pendiente");
  for (let i of [-0.49, 0, 0.49]) for (let j of [-0.49, 0, 0.49]) blocked(x + o.w * i, z + o.d * j, 0.07, w, !0) && bad("Terreno ocupado");
  index !== 0 && index !== 4 && Object.values(w.players).some((q) => q.hp && Math.abs(q.x - x) < o.w / 2 + 0.38 && Math.abs(q.z - z) < o.d / 2 + 0.38) && bad("Apartaos un poco"), ![0, 4].includes(index) && w.enemies.some((e) => e.hp && Math.abs(e.x - x) < o.w * 0.5 + 0.38 && Math.abs(e.z - z) < o.d * 0.5 + 0.38) && bad("Hay un infectado en la zona"), ((w.mod?.mapa ? w.drops : loot).some((q) => distance(q, o) < 1.43) || w.bikes.some((q) => distance(q, o) < 1.2)) && bad("Acceso reservado");
  for (let v2 of w.structures)
    v2.k !== index && ([0, 4].includes(v2.k) || [0, 4].includes(index)) || Math.abs(x - v2.x) < (v2.w + o.w) / 2 - 0.09 && Math.abs(z - v2.z) < (v2.d + o.d) / 2 - 0.09 && bad("Otra pieza ocupa ese lugar");
  return w.mode !== "free" && p.wood < cost && bad("Falta madera"), { o, why };
}
function layoutPlan(w, p, id, rot = 0, range = 1) {
  let key = planKeys[id], recipe = blueprints[key];
  if (!recipe || !Number.isInteger(id) || !Number.isInteger(rot) || rot < 0 || rot > 3 || !Number.isInteger(range) || range < 0 || range > 3) return;
  let reach = 3.45 + range * 0.75, snap = (v2) => Math.round(v2 * 2) / 2, x = snap(p.x + Math.sin(p.yaw) * reach), z = snap(p.z - Math.cos(p.yaw) * reach), batch = assembly(key, x, z, rot).map((at) => plan(w, p, itemTags.indexOf(at.tipo), at.giro, at)), cost = batch.reduce((n, entry) => n + entry.o.cost, 0), heights2 = batch.map(({ o }) => elevation(o.x, o.z, w)), why = "";
  return w.structures.length + batch.length > 128 ? why = "L\xEDmite de 128 piezas" : Math.max(...heights2) - Math.min(...heights2) > 0.3 ? why = "Busca un suelo m\xE1s plano" : batch.some((v2) => v2.why && v2.why !== "Falta madera") ? why = batch.find((v2) => v2.why && v2.why !== "Falta madera").why : line(p, { x, z }, 0.05, w) ? w.mode !== "free" && p.wood < cost && (why = "Faltan " + (cost - p.wood) + " de madera") : why = "El centro del plano est\xE1 bloqueado", { key, title: recipe[0], x, z, batch, cost, why };
}
function buildPreview(w, p, c) {
  let range = c.buildRange ?? 1;
  if (!(!Number.isInteger(range) || range < 0 || range > 3)) {
    if (c.blueprint != null) return layoutPlan(w, p, c.blueprint, c.turn ?? 0, range);
    if (Number.isInteger(c.place)) return plan(w, p, c.place, c.turn ?? 0, null, 1.72 + range * 0.5);
  }
}
function worldAction(w, p) {
  if (!w.bikes || w.pitch || w.mode === "practice") return;
  if (p.fair) return { act: "stop", label: "Bajar de la noria" };
  if (p.riding) return { act: "park", label: "Bajar del veh\xEDculo" };
  if (distance(p, fair) < 3.41) return { act: "fair", label: w.fairUntil > w.tick ? "Noria en marcha" : "Activar y subir a la noria" };
  let bike = w.bikes.find((b) => distance(b, p) < 1.95 && !b.rider);
  if (bike) return { act: "ride", bike, label: bike.skid ? "Levantar moto" : bike.fuel < 1 ? "Repostar" : "Subir \xB7 " + (bike.kind === "moto" ? "Moto" : "Blindado") };
  let build = w.structures.filter((o) => distance(o, p) < 2.06 && [3, 7, 8, 9, 11, 13].includes(o.k)).sort((a, b) => distance(a, p) - distance(b, p))[0];
  if (build) return { act: "furniture", build, label: { 3: build.open ? "Cerrar puerta" : "Abrir puerta", 7: "Descansar", 8: build.wood ? "Recoger reserva" : "Guardar 4 maderas", 9: "Conmutar farol", 11: "Cosechar", 13: "Fabricar piezas" }[build.k] };
  if (w.mod?.mapa) {
    let piezas = w.mod.mapa.piezas;
    for (let i = 0; i < piezas.length; i++) {
      let item = piezas[i], tent2 = item.tipo === "carpa";
      if (!tent2 && !["pino", "seco", "roble"].includes(item.tipo)) continue;
      let ref = "isla:" + i, z = item.z + 8192;
      if (Math.hypot(item.x - p.x, z - p.z) > (tent2 ? 3.54 * item.escala : 2.1) || w.cut.includes(ref)) continue;
      let source = { ...item, z, ref };
      return tent2 ? { act: "tent", tent: source, label: "Desmontar carpa" } : { act: "tree", tree: source, label: "Talar \xE1rbol \xB7 +" + (p.role === "carpenter" ? 8 : 6) * w.rules.harvest };
    }
    return;
  }
  let tree = p.x < -654 ? wildTree(p.x, p.z, 1.52, w) : treesNear.at(p.x, p.z, 2.2, (v2) => distance(p, v2) < 2.15 && !w.cut.includes(v2.ref));
  if (tree) return { act: "tree", tree, label: "Talar \xE1rbol \xB7 +" + (p.role === "carpenter" ? 8 : 6) * w.rules.harvest };
  let rag = fabricNear.find(p.x, p.z, 1.81, (v2, i) => distance(p, v2) < 1.81 && !w.rags.includes(i));
  if (rag >= 0) return { act: "rag", rag, label: "Recuperar tela para vendas" };
  let pane = windowsNear.find(p.x, p.z, 1.7, (v2, i) => distance(p, v2) < 1.7 && !w.shattered.includes(i));
  if (pane >= 0) return { act: "pane", pane, label: "Romper ventana" };
  let tent = tents.find((o) => distance(o, p) < 3.69 && !w.cut.includes(o.ref));
  if (tent) return { act: "tent", tent, label: "Desmontar carpa" };
}
function act(sim, p, c) {
  let w = sim.state, say = (text) => sim.emit("aviso", p, text);
  if (!w.structures || w.pitch || w.mode === "practice") return !1;
  if ((c.place != null || c.blueprint != null) && !p.riding && !p.fair && !w.outbreak) {
    let spot = buildPreview(w, p, c);
    if (spot && !spot.why) {
      let list = spot.batch || [spot];
      for (let { o: o2 } of list)
        o2.id = ++w.structureId, o2.owner = p.id, w.structures.push(o2);
      w.mode !== "free" && (p.wood -= spot.cost ?? spot.o.cost), sim.noise(spot.batch ? spot : spot.o, spot.batch ? 23 : 12), sim.emit("golpe", p), say(spot.batch ? spot.title + " \xB7 " + list.length + " piezas" : pieces[spot.o.k][0] + " \xB7 construida");
    } else spot && say(spot.why);
  }
  if (c.remove || c.repair) {
    let o2 = nearestBuild(w, p);
    o2 ? c.remove && p.visitor && o2.owner !== p.id ? say("Solo puedes desmontar tus propias piezas") : c.remove ? (w.structures.splice(w.structures.indexOf(o2), 1), w.mode !== "free" && (p.wood += Math.ceil(o2.cost * (w.rules?.refund ?? 0.5))), sim.emit("rotura", o2), say("Materiales recuperados")) : p.wood && o2.life < (o2.maxLife || 9) ? (p.wood--, o2.life = o2.maxLife || 9, say("Reparaci\xF3n terminada")) : say("Necesitas una madera y una pieza da\xF1ada") : say("Mira hacia una pieza a menos de 3,6 m");
  }
  if (!c.use && !c.ride) return !1;
  let item = worldAction(w, p);
  if (!item) return !1;
  let { act: act3, bike, tree, rag, pane, tent, build: o } = item;
  if (act3 === "tree" || act3 === "tent") {
    let source = tree || tent;
    if (w.cut.includes(source.ref)) return !0;
    w.cut.push(source.ref), p.wood += tree ? (p.role === "carpenter" ? 8 : 6) * w.rules.harvest : 3, p.pickup = 0.55, sim.noise(source, 18), sim.emit("rotura", p), say("Madera \xB7 " + p.wood);
  } else if (act3 === "rag")
    w.rags.push(rag), p.inventory.bandage += 2, say("Dos vendas recuperadas");
  else if (act3 === "pane")
    w.shattered.push(pane), sim.noise(p, 23), sim.emit("rotura", p);
  else if (act3 === "fair")
    w.fairUntil <= w.tick ? (w.fairUntil = w.tick + 600, p.fair = w.tick || 1, p.origin = { x: p.x, z: p.z }, p.yaw = Math.PI, p.pitch = -0.17, p.stance = 0, p.aim = !1, sim.noise(fair, 49, !0), say("Noria \xB7 mira alrededor")) : say("Espera al siguiente giro");
  else if (act3 === "stop")
    w.tick - p.fair > 40 && w.fairUntil - w.tick > 42 ? say("Bajar\xE1s al llegar al and\xE9n") : finishFair(w, p);
  else if (act3 === "ride") {
    if (bike.skid)
      return bike.skid = 0, steadyVehicle(bike), say("Moto levantada"), !0;
    if (bike.fuel < 1)
      return p.fuel ? (p.fuel--, bike.fuel = 100, say("Dep\xF3sito lleno")) : say("Necesitas combustible"), !0;
    if (p.carried)
      return say("Suelta el objeto primero"), !0;
    steadyVehicle(bike), p.riding = bike.id, bike.rider = p.id, p.yaw = bike.yaw, p.pitch = -0.16, p.x = bike.x, p.z = bike.z, p.stance = 0, p.jump = 0, p.aim = !1;
  } else if (act3 === "park") {
    let b = w.bikes.find((b2) => b2.id === p.riding);
    if (!b || b.rider !== p.id)
      return p.riding = null, !0;
    b && Math.abs(b.speed) > 2.7 ? say("Frena antes de bajar") : (b && (b.rider = null, steadyVehicle(b)), p.riding = null);
  } else o && (o.k === 3 && (o.open && Object.values(w.players).some((q) => Math.abs(q.x - o.x) < o.w / 2 + 0.32 && Math.abs(q.z - o.z) < o.d / 2 + 0.32) ? say("Paso ocupado") : o.open = !o.open), o.k === 7 && (!o.rest || w.tick >= o.rest) && (p.energy = 100, p.fatigue = 0, p.stress = Math.max(0, p.stress - 45), o.rest = w.tick + 900, say("Has descansado")), o.k === 8 && (o.wood ? (p.wood += o.wood, o.wood = 0) : p.wood >= 4 ? (o.wood = 4, p.wood -= 4) : say("Necesitas cuatro maderas")), o.k === 9 && (o.on = !o.on), o.k === 11 && (!o.rest || o.rest < w.tick ? (p.inventory.food++, o.rest = w.tick + (w.rules?.growing || 2400), say("Una raci\xF3n")) : say("La cosecha est\xE1 creciendo")), o.k === 13 && (p.wood >= 3 ? (p.wood -= 3, p.inventory.kit++, say("Piezas fabricadas")) : say("Necesitas tres maderas")));
  return !0;
}
function nearestBuild(w, p) {
  let q = { x: p.x + Math.sin(p.yaw) * 2, z: p.z - Math.cos(p.yaw) * 2 };
  return w.structures.filter((o) => distance(o, p) < 3.6 && distance(o, q) < 2).sort((a, b) => distance(a, q) - distance(b, q))[0];
}
function finishFair(w, p) {
  Object.assign(p, p.origin), p.fair = 0, p.lift = 0, p.origin = null, p.pitch = 0;
}
function ride(sim, p, c, weather) {
  let w = sim.state;
  if (p.fall = Math.max(0, (p.fall || 0) - 1 / 30), p.fair) {
    if (!p.hp || w.tick >= w.fairUntil)
      finishFair(w, p), p.hp && !p.fairReward && (p.fairReward = !0, p.credits += 75, sim.emit("aviso", p, "Panor\xE1mica \xB7 +75 CR"));
    else {
      let a = wheelAngle(w);
      p.x = fair.x + 7.3 * Math.sin(a), p.z = fair.z, p.lift = 7.49 - 7.3 * Math.cos(a), c.use && act(sim, p, c);
    }
    return p.moving = p.running = !1, !0;
  }
  if (!p.riding) return !1;
  let b = w.bikes.find((b2) => b2.id === p.riding);
  if (!b || b.rider !== p.id || !p.hp)
    return p.riding = null, !1;
  if ((c.use || c.ride) && (act(sim, p, c), !p.riding))
    return !0;
  let fall = travelBike(w, b, c, weather);
  p.x = b.x, p.z = b.z, p.moving = !!b.speed, p.running = !1;
  let turn = Math.atan2(Math.sin(b.yaw - p.yaw), Math.cos(b.yaw - p.yaw));
  if (p.yaw += turn * (c.lookX ? 0.028 : 0.125), w.tick % 18 === 0 && Math.abs(b.speed) > 1 && sim.noise(b, b.kind !== "moto" ? 37 : 16 + Math.abs(b.speed)), fall) {
    let injury = Math.round((4 + 0.113 * b.speed * b.speed) * (w.rules?.falls ?? 1));
    p.fall = 1.18, p.hp = Math.max(1, p.hp - injury), p.riding = null, releaseBike(b, fall), sim.noise(p, 31, !0), sim.emit("caida", p, { speed: Math.abs(b.speed), reason: fall }), sim.emit("aviso", p, (fall === "impact" ? "Impacto" : "P\xE9rdida de agarre") + " \xB7 \u2212" + injury + " PV");
  }
  return !0;
}
function wheelAngle(w) {
  return w.fairUntil > w.tick ? (600 - (w.fairUntil - w.tick)) * Math.PI / 300 : 0;
}
function coastBikes(w) {
  for (let b of w.bikes) {
    let pilot = w.players[b.rider];
    b.rider && (!pilot?.hp || pilot.riding !== b.id || !pilot.online) && (pilot?.riding === b.id && (pilot.riding = null), b.rider = null, steadyVehicle(b)), !(!b.skid || !b.speed) && slideBike(w, b);
  }
}
function damageAt(sim, x, y, z, p) {
  let w = sim.state, o = obstacleAt(w, x, z, 0.08);
  if (o && y < o.h)
    return p?.visitor && p.id !== o.owner || (--o.life <= 0 ? (w.structures.splice(w.structures.indexOf(o), 1), sim.emit("rotura", o)) : sim.emit("golpe", o)), !0;
  let pane = windowsNear.find(x, z, 1.82, (v2, i) => !w.shattered.includes(i) && Math.abs(v2.z - z) < 0.11 && Math.abs(v2.x - x) < 1.82 && Math.abs(v2.y - y) < 0.65);
  if (pane >= 0)
    return w.shattered.push(pane), sim.emit("rotura", { x, z }), sim.noise({ x, z }, 20), !0;
  let rag = fabricNear.find(x, z, 1.07, (v2, i) => !w.rags.includes(i) && Math.abs(v2.z - z) < 0.16 && Math.abs(v2.x - x) < (v2.shirt ? 0.48 : 1.07) && y > v2.y - (v2.shirt ? 0.89 : 1.75) && y < v2.y);
  if (rag >= 0) {
    let v2 = curtains[rag], holes = w.holes[rag] ??= [];
    return holes.length < 20 && holes.push([Math.round((x - v2.x) * 100), Math.round((y - v2.y) * 100)]), holes.length >= 9 && w.rags.push(rag), sim.emit("golpe", { x, z }), !0;
  }
  for (let v2 of tents) if (!w.cut.includes(v2.ref) && Math.abs(v2.x - x) < 2.55 && Math.abs(v2.z - z) < 2.55 && y > 0.02 && y < 3.32) {
    let n = w.harms[v2.ref] = (w.harms[v2.ref] || 0) + 1;
    return n >= 4 && w.cut.push(v2.ref), sim.emit(n >= 4 ? "rotura" : "golpe", { x, z }), !0;
  }
  return !1;
}

// game/market.js
var series = [
  { name: "Sniper", line: "Vig\xEDa", cost: 290, shade: 3, optic: 2 },
  { name: "Vector", line: "Salinas", cost: 180, shade: 2, optic: 1 },
  { name: "Lince", line: "R\xEDo", cost: 235, shade: 4, optic: 0 },
  { name: "Atlas", line: "Astillero", cost: 355, shade: 5, optic: 1 },
  { name: "Cuervo", line: "Carbonera", cost: 265, shade: 2, optic: 1 },
  { name: "Mistral", line: "Puerto", cost: 215, shade: 3, optic: 0 },
  { name: "Basti\xF3n", line: "Muralla", cost: 340, shade: 1, optic: 2 }
], baseSlots = 7, canSelect = (p, i) => Number.isInteger(i) && i >= 0 && i < slots.length && (i < baseSlots || p.licenses.includes(i));
function spend(p, i) {
  let item = series[i - baseSlots];
  return !item || !Number.isInteger(i) || p.licenses.includes(i) || p.credits < item.cost ? !1 : (p.credits -= item.cost, p.licenses.push(i), p.config[i] = { paint: item.shade, optic: item.optic, brace: !1, auto: !0 }, !0);
}

// game/debris.js
var radius = 0.149, floorY = (o) => (indoor(o) ? 0.105 : 0.022) + (o.piece && o.piece !== "Head" ? 0.074 : radius);
function addPart(w, v2) {
  w.parts.length >= 16 && w.parts.shift(), w.parts.push(v2);
}
function breakAway(sim, p, e, piece = "Head") {
  let w = sim.state;
  if (piece === "Head") e.separated = !0;
  else {
    if (e.missing ??= [], e.missing.includes(piece)) return;
    e.missing.push(piece);
  }
  let side = w.partId % 2 === 0 ? 1 : -1, angle3 = p.yaw + side * (0.29 + 0.021 * (w.tick % 11));
  addPart(w, {
    id: "part" + w.partId++,
    kind: e.type,
    piece,
    x: e.x,
    z: e.z,
    y: piece.startsWith("Foot") ? 0.14 : e.crawl ? 0.48 : piece === "Head" ? 1.55 : 1.04,
    vx: 1.75 * Math.sin(angle3),
    vz: -1.75 * Math.cos(angle3),
    vy: piece === "Head" ? 2.33 : 1.16,
    spin: side * 8.6,
    yaw: e.heading,
    angle: 0,
    thrown: !1,
    asleep: !1,
    tick: w.tick
  });
}
function nearestPart(w, p) {
  if (p.carried) return null;
  let found = null, d = 2.1;
  for (let part of w.parts) {
    let next = distance(part, p);
    part.y < 1.38 && next < d && line(p, part, 0, w) && !crossing(p, part, w.doors) && (found = part, d = next);
  }
  return found;
}
function handlePart(sim, p) {
  let w = sim.state;
  if (!(p.pickup > 0 || p.toss > 0 || p.reload > 0 || p.swapping || p.consume))
    if (p.carried) {
      let a = p.yaw, velocity = 7.6 * Math.cos(p.pitch);
      addPart(w, {
        ...p.carried,
        x: p.x,
        z: p.z,
        y: Math.max(0.45, 1.39 - 0.47 * p.stance),
        vx: Math.sin(a) * velocity,
        vz: -Math.cos(a) * velocity,
        vy: 2.2 + 5.5 * Math.sin(p.pitch),
        spin: 8.1,
        yaw: a,
        angle: 0,
        thrown: !0,
        asleep: !1,
        tick: w.tick
      }), p.carried = null, p.toss = 0.82, sim.emit("lanzar", p);
    } else {
      let piece = nearestPart(w, p);
      if (!piece) return;
      p.carried = { id: piece.id, kind: piece.kind, piece: piece.piece }, w.parts.splice(w.parts.indexOf(piece), 1), p.pickup = 0.55, p.aim = !1, sim.emit("objeto", p, "pieza");
    }
}
function releasePart(w, p) {
  p?.carried && (addPart(w, {
    ...p.carried,
    x: p.x,
    z: p.z,
    y: 0.9,
    vx: 0,
    vz: 0,
    vy: 0,
    spin: 1.2,
    yaw: p.yaw,
    angle: 0,
    thrown: !1,
    asleep: !1,
    tick: w.tick
  }), p.carried = null);
}
function advanceParts(sim) {
  let w = sim.state;
  for (let o of w.parts) {
    if (o.asleep) continue;
    let floor = floorY(o), steps = Math.max(2, Math.ceil(Math.hypot(o.vx, o.vz) * 0.32)), dt4 = 1 / (30 * steps);
    for (let j = 0; j < steps; j++) {
      let lastHeight = heightOf(o, w), x = o.x + o.vx * dt4, z = o.z + o.vz * dt4;
      if (blocked(x, o.z, radius, w) || crossing(o, { x, z: o.z }, w.doors) ? o.vx *= -0.44 : o.x = x, blocked(o.x, z, radius, w) || crossing(o, { x: o.x, z }, w.doors) ? o.vz *= -0.44 : o.z = z, o.y += lastHeight - heightOf(o, w), o.vy -= 9.81 * dt4, o.y += o.vy * dt4, o.y > 3.32 && indoor(o) && (o.y = 3.32, o.vy = -Math.abs(o.vy) * 0.38), o.y <= floor)
        if (o.y = floor, o.vy < -0.82)
          o.thrown && (sim.noise(o, 14, !0), o.thrown = !1), o.vy < -1.6 && sim.emit("caida", o), o.vy = Math.abs(o.vy) * 0.34, o.vx *= 0.79, o.vz *= 0.79;
        else {
          o.vy = 0;
          let drag = Math.exp(-2.51 * dt4);
          o.vx *= drag, o.vz *= drag, o.spin = Math.hypot(o.vx, o.vz) / radius, o.spin < 0.26 && (o.asleep = !0, o.vx = o.vz = o.spin = 0);
        }
      o.angle = (o.angle + dt4 * o.spin) % (Math.PI * 2);
    }
  }
}

// game/creative/schema.js
var fail = (key, msg) => {
  throw Error(key + " \xB7 " + msg);
};
function record(o, k, keys) {
  (!o || Array.isArray(o) || typeof o != "object") && fail(k, "se necesita un objeto");
  let valid = keys.split(" ");
  for (let name2 of Object.keys(o))
    valid.includes(name2) || fail(k + "." + name2.slice(0, 30), "campo desconocido");
  return o;
}
function array(v2, max, k, fn) {
  return v2 === void 0 ? [] : ((!Array.isArray(v2) || v2.length > max) && fail(k, "se admite una lista de hasta " + max), v2.map((x, i) => fn(x, k + "[" + i + "]")));
}
function num(v2, lo, hi, k, d, whole = !1) {
  return v2 === void 0 && d !== void 0 ? d : ((!Number.isFinite(v2) || v2 < lo || v2 > hi || whole && !Number.isInteger(v2)) && fail(k, (whole ? "entero" : "n\xFAmero") + " entre " + lo + " y " + hi), Math.round(v2 * 1e3) / 1e3);
}
var int = (v2, lo, hi, k, d) => num(v2, lo, hi, k, d, !0), bool = (v2, k, d = !0) => v2 === void 0 ? d : typeof v2 == "boolean" ? v2 : fail(k, "usa true o false");
function pick(v2, valid, k, d) {
  return v2 === void 0 && d !== void 0 ? d : (valid.includes(v2) || fail(k, "elige " + valid.join(", ")), v2);
}
var label = (v2, k) => typeof v2 == "string" && v2.trim() && v2.length <= 32 && !/[<>\p{C}]/u.test(v2) ? v2.trim() : fail(k, "nombre de 1 a 32 caracteres");
function pos(v2, bound, k) {
  return { x: num(v2.x, -bound, bound, k + ".x"), z: num(v2.z, -bound, bound, k + ".z") };
}
var angle2 = (v2, k) => (num(v2, -360, 360, k, 0) % 360 + 360) % 360, brushNames = ["elevar", "descender", "alisar", "nivelar", "restaurar", "pintar"], activations = ["siempre", "dia", "noche"];
function normalizeModel(v2, k = "objeto") {
  record(v2, k, "nombre ancho alto fondo solido partes");
  let nombre = label(v2.nombre, k + ".nombre"), ancho = num(v2.ancho, 0.1, 18, k + ".ancho"), alto = num(v2.alto, 0.1, 18, k + ".alto"), fondo = num(v2.fondo, 0.1, 18, k + ".fondo"), partes = array(v2.partes, ceilings.partes, k + ".partes", (p, u) => {
    record(p, u, "forma x y z ancho alto fondo color material giro rx rz"), (typeof p.color != "string" || !/^#[0-9a-f]{6}$/i.test(p.color)) && fail(u + ".color", "se necesita #RRGGBB");
    let out = {
      forma: pick(p.forma, elementTypes, u + ".forma"),
      x: num(p.x, -ancho / 2, ancho / 2, u + ".x"),
      y: num(p.y, 0, alto, u + ".y"),
      z: num(p.z, -fondo / 2, fondo / 2, u + ".z"),
      ancho: num(p.ancho, 0.01, 18, u + ".ancho"),
      alto: num(p.alto, 0.01, 18, u + ".alto"),
      fondo: num(p.fondo, 0.01, 18, u + ".fondo"),
      color: p.color,
      material: pick(p.material, substances, u + ".material", "mate")
    };
    for (let a of ["giro", "rx", "rz"]) {
      let d = angle2(p[a], u + "." + a);
      d && (out[a] = d);
    }
    return Math.max(out.ancho, out.alto, out.fondo) > Math.max(ancho, alto, fondo) * 1.5 && fail(u, "la pieza excede la envolvente del objeto"), out;
  });
  return partes.length || fail(k + ".partes", "hace falta al menos una pieza"), { nombre, ancho, alto, fondo, solido: bool(v2.solido, k + ".solido"), partes };
}
function normalizeMap(raw, variants = 0) {
  record(
    raw,
    "mapa",
    "lado nivel piso hora clima ciclo inicio piezas focos botin modelos formas alturas tintes"
  );
  let lado = pick(raw.lado, terrains, "mapa.lado", 96), edge = lado / 2, m = {
    lado,
    nivel: num(raw.nivel, 1, 22, "mapa.nivel", 4),
    piso: pick(raw.piso, pigments, "mapa.piso", "prado"),
    hora: int(raw.hora, 0, 23, "mapa.hora", 16),
    clima: pick(raw.clima, weatherNames, "mapa.clima", "seco"),
    ciclo: bool(raw.ciclo, "mapa.ciclo")
  };
  m.nivel = Math.round(m.nivel * 10) / 10, record(raw.inicio, "mapa.inicio", "x z giro"), m.inicio = {
    ...pos(raw.inicio, edge - 0.5, "mapa.inicio"),
    giro: angle2(raw.inicio.giro, "mapa.inicio.giro")
  };
  for (let field of ["alturas", "tintes"])
    raw[field] !== void 0 && (typeof raw[field] != "string" && fail("mapa." + field, "malla no v\xE1lida"), m[field] = raw[field]);
  terrain(m), array(raw.formas, ceilings.formas, "mapa.formas", (v2, k) => {
    record(v2, k, "tipo x z radio metros altura superficie");
    let point4 = pos(v2, edge, k), tipo = pick(v2.tipo, brushNames, k + ".tipo");
    sculpt(
      m,
      point4.x,
      point4.z,
      num(v2.radio, 1, 48, k + ".radio", 6),
      tipo,
      num(v2.metros, 0.05, 30, k + ".metros", tipo === "nivelar" ? 22 : 3),
      num(v2.altura, 1, 22, k + ".altura", m.nivel),
      pick(v2.superficie, pigments, k + ".superficie", m.piso)
    );
  }).length && storeTerrain(m), m.modelos = array(raw.modelos, ceilings.modelos, "mapa.modelos", normalizeModel), new Set(m.modelos.map((o) => o.nombre.toLowerCase())).size !== m.modelos.length && fail("mapa.modelos", "nombres repetidos"), m.piezas = array(raw.piezas, ceilings.piezas, "mapa.piezas", (v2, k) => {
    record(v2, k, "x z tipo giro escala tono modelo y rx rz iman");
    let tipo = pick(v2.tipo, [...Object.keys(props), "propio"], k + ".tipo"), p = {
      tipo,
      ...pos(v2, edge, k),
      giro: angle2(v2.giro, k + ".giro"),
      escala: num(v2.escala, 0.5, 2, k + ".escala", 1),
      tono: int(v2.tono, 0, 7, k + ".tono", 0)
    };
    v2.iman !== void 0 && (p.iman = bool(v2.iman, k + ".iman"));
    for (let axis of ["rx", "rz"]) {
      let d2 = angle2(v2[axis], k + "." + axis);
      d2 && (p[axis] = d2);
    }
    if (tipo === "propio" ? (m.modelos.length || fail(k + ".modelo", "a\xF1ade un objeto en mapa.modelos"), p.modelo = int(v2.modelo, 0, m.modelos.length - 1, k + ".modelo")) : v2.modelo !== void 0 && fail(k + ".modelo", "solo para tipo propio"), v2.y !== void 0) {
      let y = num(v2.y, -0.5, 12, k + ".y");
      y && roads2.includes(tipo) && fail(k + ".y", "las calles siguen el suelo"), y && (p.y = y);
    }
    let [, w, d] = dimensions(m, p);
    return Math.max(w, d) * p.escala > lado * 0.51 && fail(k + ".escala", "demasiado grande para esta isla"), p;
  }), m.focos = array(raw.focos, ceilings.focos, "mapa.focos", (v2, k) => {
    record(v2, k, "x z base variante radio max intervalo alcance activacion demora");
    let f = {
      ...pos(v2, edge - 0.5, k),
      base: pick(v2.base, creatureNames, k + ".base", "errante"),
      radio: num(v2.radio, 1, 24, k + ".radio", 5),
      max: int(v2.max, 1, 12, k + ".max", 3),
      intervalo: int(v2.intervalo, 0, 600, k + ".intervalo", 45),
      alcance: num(v2.alcance, 0, 192, k + ".alcance", 0),
      activacion: pick(v2.activacion, activations, k + ".activacion", "siempre"),
      demora: int(v2.demora, 0, 600, k + ".demora", 0)
    };
    return v2.variante !== void 0 && (variants || fail(k + ".variante", "crea primero una variante en infectados"), f.variante = int(v2.variante, 0, variants - 1, k + ".variante")), f;
  }), m.botin = array(raw.botin, ceilings.botin, "mapa.botin", (v2, k) => (record(v2, k, "x z tipo"), { tipo: pick(v2.tipo, Object.keys(lootTypes), k + ".tipo"), ...pos(v2, edge - 0.4, k) })), m.focos.reduce((t, v2) => t + v2.max, 0) > ceilings.activos && fail("mapa.focos", "m\xE1ximo de " + ceilings.activos + " infectados simult\xE1neos"), costOf(m) > ceilings.coste && fail("mapa.piezas", "presupuesto de geometr\xEDa agotado \xB7 " + costOf(m) + " / " + ceilings.coste), localBlocked(m, m.inicio.x, m.inicio.z, 0.39) && fail("mapa.inicio", "mueve el punto de partida fuera del obst\xE1culo");
  for (let [i, l] of m.botin.entries())
    localBlocked(m, l.x, l.z, 0.1) && fail("mapa.botin[" + i + "]", "el bot\xEDn queda dentro de un obst\xE1culo");
  return m;
}

// game/creative/normalize.js
var modes = ["normal", "futbol", "caceria", "expedicion", "ruta", "infeccion"], number = (v2, min, max, d) => {
  if (v2 === void 0) return d;
  if (!Number.isFinite(v2) || v2 < min || v2 > max) throw Error("Valor fuera del intervalo " + min + " a " + max);
  return Math.round(v2 * 100) / 100;
};
function name(v2, size = 32) {
  if (typeof v2 != "string" || !v2.trim() || v2.length > size || /[<>\p{C}]/u.test(v2))
    throw Error("Texto no v\xE1lido");
  return v2.trim();
}
function normalizeMod(raw) {
  if (!raw) return null;
  if (raw.formato !== "zexio.mod.v1") throw Error("El formato debe ser zexio.mod.v1");
  for (let k of Object.keys(raw))
    if (![
      "mapa",
      "objetos",
      "zonas",
      "funciones",
      "formato",
      "nombre",
      "descripcion",
      "modo",
      "infectados",
      "objetivo",
      "gravedad",
      "rebote",
      "velocidad",
      "balon",
      "minutos"
    ].includes(k))
      throw Error("Campo desconocido \xB7 " + k.slice(0, 32));
  let mode = raw.modo ?? "normal";
  if (!modes.includes(mode)) throw Error("Modo desconocido");
  let list = raw.infectados ?? [];
  if (!Array.isArray(list) || list.length > 8) throw Error("M\xE1ximo de ocho variantes por paquete");
  let infected2 = list.map((row) => {
    if (!creatureNames.includes(row.base)) throw Error("Comportamiento no v\xE1lido");
    if (!/^#[a-fA-F0-9]{6}$/.test(row.color)) throw Error("Color #RRGGBB obligatorio");
    return {
      nombre: name(row.nombre, 24),
      base: row.base,
      color: row.color,
      vida: Math.round(number(row.vida, 1, 50, 5)),
      velocidad: number(row.velocidad, 0.45, 5, 2),
      vision: number(row.vision, 2, 24, 12),
      escala: number(row.escala, 0.68, 1.45, 1),
      peso: number(row.peso, 1, 100, 25)
    };
  }), mapa = raw.mapa !== void 0 ? normalizeMap(raw.mapa, infected2.length) : void 0;
  if (mode === "infeccion" && !mapa) throw Error("Infecci\xF3n requiere un mapa con punto de inicio");
  if (mapa && !["normal", "ruta", "caceria", "infeccion"].includes(mode))
    throw Error("mapa \xB7 elige normal, ruta, caceria o infeccion");
  let blocks = toolsMod(mapa ? { ...raw, mapa } : raw);
  if (mode === "ruta" && !blocks.zonas.length) throw Error("A\xF1ade al menos una zona para hacer el recorrido");
  return {
    ...blocks,
    ...mapa ? { mapa } : {},
    formato: "zexio.mod.v1",
    nombre: name(raw.nombre),
    descripcion: name(raw.descripcion || raw.nombre, 180),
    modo: mode,
    infectados: infected2,
    objetivo: mode === "ruta" ? blocks.zonas.length : Math.round(number(raw.objetivo, 1, 100, mode === "futbol" ? 3 : mode === "expedicion" ? 6 : 20)),
    gravedad: number(raw.gravedad, 0.4, 2, 1),
    rebote: number(raw.rebote, 0.1, 0.95, 0.58),
    velocidad: number(raw.velocidad, 0.7, 1.5, 1),
    balon: number(raw.balon, 0.6, 2, 1),
    minutos: Math.round(number(raw.minutos, 1, 40, 8))
  };
}

// game/creative/runtime.js
function initializeMap(w) {
  let m = w.mod.mapa;
  Object.assign(w, {
    mode: "survival",
    enemies: [],
    doors: [],
    structures: [],
    bikes: [],
    taken: [],
    territoryVersion: 1,
    structureId: 0,
    chapter: 0
  }), Object.assign(w.rules, {
    start: m.hora,
    time: m.ciclo ? w.rules.time || 1 : 0,
    weather: m.clima,
    region: 0,
    events: 0,
    travel: "off"
  }), w.drops = m.botin.map((l, i) => ({
    x: l.x,
    z: l.z + 8192,
    id: "map-" + i,
    kind: l.tipo,
    dropped: !0,
    label: lootTypes[l.tipo]
  })), w.nests = m.focos.map((f) => Array.from({ length: f.max }, () => ({ next: f.demora * 30, cycle: 0 })));
}
function spawnFoci(w, players, spawn2, env) {
  if (!players.length || !w.rules.density || w.tick % 10 !== 1) return;
  let m = w.mod.mapa, night = env.hour < 6 || env.hour >= 19;
  for (let j = 0; j < m.focos.length; j++) {
    let f = m.focos[j];
    if (f.activacion === "noche" && !night || f.activacion === "dia" && night || f.alcance > 0 && !players.some((p) => localDistance(m, f, p) <= f.alcance))
      continue;
    let cap = Math.min(f.max, Math.max(1, Math.round(f.max * w.rules.density)));
    for (let i = 0; i < cap; i++) {
      let slot = w.nests[j][i], e = w.enemies[slot.index];
      if (e?.hp || slot.next > w.tick || e && (f.intervalo === 0 || w.tick < (e.fell ?? w.tick) + f.intervalo * 30)) continue;
      let base = fromLocal(m, f), created = !1;
      for (let n = 0; n < 28; n++) {
        let a = i * 2.399963 + n * 2.399963 + slot.cycle * 1.1 + w.seed % 73 + j * 1.1, d = f.radio * Math.sqrt((n * 17 + i * 11) % 29 / 29), x = base.x + Math.sin(a) * d, z = base.z + Math.cos(a) * d;
        if (blocked(x, z, 0.35, w) || players.some((p) => (p.x - x) ** 2 + (p.z - z) ** 2 < 6.25) || w.enemies.some((b2) => b2.hp && (b2.x - x) ** 2 + (b2.z - z) ** 2 < 0.51))
          continue;
        let variant = w.mod.infectados[f.variante], b = spawn2(x, z, variant?.base || f.base, "f" + j + "-" + i + "-" + slot.cycle++);
        variant && Object.assign(b, { custom: f.variante, scale: variant.escala, hp: variant.vida }), b.hp = Math.max(1, Math.round(b.hp * w.rules.vitality)), b.heading = a, e || (slot.index = w.enemies.length), w.enemies[slot.index] = b, created = !0;
        break;
      }
      created || (slot.next = w.tick + 60);
    }
  }
}

// game/manifest.js
function adaptEnemy(w, e, index) {
  let list = w.mod?.infectados;
  if (!list?.length) return e;
  let weight = list.reduce((s, v2) => s + v2.peso, 0), n = (index * 43 + w.seed * 13) % 100 * Math.max(1, weight / 100), i = list.findIndex((v2) => (n -= v2.peso) < 0);
  if (i < 0) return e;
  let a = list[i];
  return Object.assign(e, {
    custom: i,
    type: a.base,
    hp: a.vida,
    crawl: a.base === "reptante",
    scale: a.escala
  }), e;
}
function applyMod(w, raw) {
  w.mod = normalizeMod(raw), w.mod && (w.mod.mapa && initializeMap(w), generateObjects(w, w.mod), w.enemies.forEach((v2, i) => adaptEnemy(w, v2, i)), w.mod.modo === "infeccion" && (w.outbreak = { roles: {}, round: 0, score: [0, 0], guns: [], finish: null }, w.drops = [], w.bikes = [], w.rules.exchange = !1, w.rules.construction = !1), w.mod.modo === "futbol" && (w.enemies = [], w.pitch = {
    score: [0, 0],
    ball: { x: 0, z: 0, y: 0.27, vx: 0, vz: 0, vy: 0, roll: 0 },
    until: 0,
    timer: 0
  }));
}

// game/residents.js
var variation = { runners: "corredor", walkers: "errante", stalkers: "acechador", mutants: "mutado", armoured: "blindado" };
function adaptWild(w, e, i) {
  let r = w.rules, type = variation[r.strain];
  return type && (i * 37 + w.seed) % 10 < 7 && (e.type = type, e.hp = kinds[type][0], e.crawl = !1), e.hp = Math.max(1, Math.round(e.hp * r.vitality)), e;
}
var plots2 = localIndex(farmsteads, 72), around = ["blindado", "durmiente", "mutado", "errante", "acechador", "reptante", "imitador", "silbador", "corredor", "errante", "febril", "rastreador"];
function residents(w, live, create) {
  if (w.pitch || w.mode === "practice" || w.mode === "free" || !w.rules.density || !live.length || w.tick % 15 !== 1 || !live.some((p) => p.x < -562) && !w.ruralActive) return;
  let existing = /* @__PURE__ */ new Set(), cleared = w.cleared ??= [], retained = [];
  for (let e of w.enemies) {
    if (e.resident == null) {
      retained.push(e);
      continue;
    }
    !e.hp && !cleared.includes(e.resident) && cleared.push(e.resident), !(!live.some((p) => (p.x - e.x) ** 2 + (p.z - e.z) ** 2 <= 110 ** 2) || !e.hp && w.tick - e.fell > 81) && (existing.add(e.resident), retained.push(e));
  }
  w.enemies = retained;
  let start = arrival(w.rules.region), density = w.rules.density, skip = new Set(cleared);
  function add(cx, cz, uid, indoor2) {
    if (existing.has(uid) || skip.has(uid)) return;
    let rng = seededStream(w.seed + uid * 271), which = Math.floor(rng() * around.length);
    for (let j = 0; j < 21; j++) {
      let a = rng() * Math.PI * 2, d = indoor2 && j === 0 ? 0 : 4 + rng() * 9, x = cx + Math.sin(a) * d, z = cz + Math.cos(a) * d, pos2 = { x, z };
      if (blocked(x, z, 0.46, w) || distance(pos2, start) < w.rules.safety || live.some((p) => distance(p, pos2) < (w.tick < 5 ? w.rules.safety : 19)) || w.enemies.some((e2) => e2.hp && Math.abs(e2.x - x) < 2 && distance(e2, pos2) < 1.9)) continue;
      let e = create(x, z, around[which], "r" + uid);
      e.resident = uid, e.heading = a, e.patrolAt = w.tick + 36 + Math.floor(rng() * 255), adaptEnemy(w, adaptWild(w, e, uid), uid), w.enemies.push(e), existing.add(uid);
      return;
    }
  }
  for (let p of live) {
    if (p.x > -562) continue;
    plots2.visit(p.x, p.z, 78, (v3, i) => {
      let count = density < 1 ? 1 : density === 1 ? 2 : density < 2 ? 3 : 4;
      for (let n = 0; n < count; n++) add(v3.x + 2.6, v3.z + n * 4 - 2, i * 4 + n, !0);
    });
    let u = Math.floor(p.x / 64), v2 = Math.floor(p.z / 64);
    for (let i = u - 1; i <= u + 1; i++) for (let j = v2 - 1; j <= v2 + 1; j++) {
      let uid = 1e4 + (i + 90) * 96 + j + 42;
      seededStream(uid + w.seed)() < 0.41 * density && add((i + 0.5) * 64, (j + 0.5) * 64, uid, !1);
    }
  }
  w.ruralActive = existing.size > 0;
}

// game/modes.js
function random(w) {
  return w.rng = Math.imul(w.rng ?? w.seed + 173, 1664525) + 1013904223 >>> 0, w.rng / 4294967296;
}
function resident(type, w) {
  return type === "survival" || type === "campaign" || type === "extreme";
}
function hidden(pos2, p, w) {
  let d = distance(pos2, p);
  return d < 14 ? !1 : !line(pos2, p, 0, w) || crossing(p, pos2, w.doors) ? !0 : d >= 21 && (pos2.x - p.x) * Math.sin(p.yaw) - (pos2.z - p.z) * Math.cos(p.yaw) < -0.33 * d;
}
function arrivals(sim, players, spawn2, env) {
  let w = sim.state;
  if (w.rules?.arrivals === 0 || w.rules?.density === 0 || !players.length || !resident(w.mode) || w.tick < w.nextArrival) return;
  let center = players[w.serial % players.length], tough = w.mode === "extreme", wild = w.mode === "survival", near = w.enemies.filter((e) => e.hp && distance(e, center) < 26).length, pressured = center.hp < 39 || center.stress > 76 || near > 4 || center.stock[0] + center.stock[1] < 5, recent = w.tick - w.lastFight < 225, budget = clamp2(
    4 + Number(wild) + Number(tough) * 2 + +(env.light < 0.24) + Math.floor(center.explored.length / 6) - (pressured ? 3 : 0),
    2,
    11
  );
  if (w.nextArrival = w.tick + Math.round(
    (70 + random(w) * 120) * (tough ? 0.69 : wild ? 0.84 : 1) * (pressured ? 1.82 : 1) / ((w.rules?.density || 1) * (w.rules?.arrivals || 1))
  ), near >= Math.round(budget * (w.rules?.density || 1)) || recent && pressured) return;
  let id = "roam" + w.serial % 32, current = w.enemies.find((e) => e.id === id);
  if (w.serial++, !(current && (current.hp && players.some((p) => distance(p, current) < 46) || w.tick - current.fell < 46)))
    for (let j = 0; j < 68; j++) {
      let a = random(w) * Math.PI * 2, r = 14 + random(w) * 15, pos2 = { x: center.x + Math.sin(a) * r, z: center.z + Math.cos(a) * r };
      if (blocked(pos2.x, pos2.z, 0.56, w) || doorsBlock(pos2.x, pos2.z, w.doors) || distance(pos2, shelter) < 9 || players.some((p) => !hidden(pos2, p, w)) || w.enemies.some((e2) => e2.hp && distance(e2, pos2) < 3.3))
        continue;
      let types = indoor(pos2) ? ["acechador", "durmiente", "imitador", "reptante", "acechador"] : [
        "errante",
        "errante",
        "corredor",
        "errante",
        "rastreador",
        "febril",
        "silbador",
        "reptante",
        "imitador",
        "gritador",
        "blindado",
        env.light < 0.24 || tough ? "mutado" : "corredor"
      ], kind = types[Math.floor(random(w) * types.length)], e = spawn2(pos2.x, pos2.z, kind, id);
      adaptEnemy(w, adaptWild(w, e, w.serial), w.serial), e.id = id, e.heading = a, e.patrolAt = w.tick + 20, current ? w.enemies[w.enemies.indexOf(current)] = e : w.enemies.push(e);
      return;
    }
}
function patrol(w, e, i) {
  if (!(e.type === "durmiente" || e.type === "acechador" || w.tick < (e.patrolAt ?? 120 + i * 17))) {
    e.patrolAt = w.tick + 240 + Math.floor(random(w) * 240);
    for (let j = 0; j < 6; j++) {
      let angle3 = random(w) * 6.283, d = 3 + random(w) * 7, v2 = { x: e.x + Math.sin(angle3) * d, z: e.z + Math.cos(angle3) * d };
      if (!blocked(v2.x, v2.z, 0.4, w) && !doorsBlock(v2.x, v2.z, w.doors) && line(e, v2, 0.32, w) && !crossing(e, v2, w.doors)) {
        e.target = e.way = v2, e.memory = 8, e.mode = "ronda";
        return;
      }
    }
  }
}
function hear(w, e, env) {
  let best = 0, heard;
  for (let n of w.sounds) {
    if (e.lastSound >= n.no) continue;
    let d = distance(n, e), sensitivity = (w.rules?.hearing ?? 1) * (e.type === "rastreador" ? 1.42 : e.type === "durmiente" ? 0.74 : 1);
    if (d > n.r * sensitivity * 1.15) continue;
    let attenuation = (line(n, e, 0, w) ? 1 : 0.46) * (crossing(n, e, w.doors) ? 0.57 : 1), score = n.r * sensitivity * attenuation * (env.weather === "tormenta" ? 0.72 : env.weather === "lluvia" ? 0.88 : 1) * (indoor(n) && indoor(e) ? 1.09 : 1) - d;
    score > best && (best = score, heard = n);
  }
  if (!heard) return;
  e.lastSound = heard.no;
  let loud = heard.priority || heard.r >= 20;
  !loud && (e.mode === "caza" && e.memory > 2.6 || e.rush) || (e.mode = "investiga", e.rush = !!loud, e.target = { x: heard.x, z: heard.z }, e.memory = (loud ? 19 : 6) * (w.rules?.persistence || 1), e.searchDuration = (loud ? 5.8 + (e.type === "rastreador" ? 3 : 0) : 2.6) * (w.rules?.persistence || 1));
}
function search2(w, e, step2) {
  return e.mode === "investiga" && e.target && distance(e, e.target) < 1.55 && line(e, e.target, 0, w) && !crossing(e, e.target, w.doors) && (e.mode = "busca", e.memory = e.searchDuration ?? 4, e.way = null, e.scan = e.heading), e.mode !== "busca" ? !1 : (e.heading = e.scan + Math.sin(e.memory * 1.66) * 1.63, !0);
}

// game/encounters.js
var kinds = {
  errante: [4, 1.51, 11],
  corredor: [3, 3.55, 13],
  acechador: [4, 2.95, 6],
  imitador: [5, 1.76, 13],
  gritador: [4, 1.32, 14],
  durmiente: [4, 2.3, 4],
  blindado: [10, 1.28, 12],
  mutado: [19, 2.28, 17],
  rastreador: [7, 2.65, 10],
  febril: [7, 2.4, 11],
  silbador: [4, 1.98, 15],
  reptante: [3, 1.1, 10]
}, sizeOf = (e) => e.scale ?? { mutado: 1.23, blindado: 1.1, corredor: 0.94, febril: 1.04, silbador: 1.09, rastreador: 0.92 }[e.type] ?? 1, posture = (e) => e.mode === "espera" && e.type === "durmiente" ? 0.62 : 1;
function surface(p, inside) {
  return inside ? "interior" : Math.abs(p.x - 60) < 6 || p.z < -34 && p.x > 39 || p.z > 50 && p.x < -30 ? "tierra" : Math.abs(p.x - 30) < 6 || p.x < -61 && p.z < -24 || p.x > 85 ? "metal" : "calle";
}
function footfall(p, inside) {
  let mat = surface(p, inside), radius2 = (p.running ? 13 : p.stance === 1 ? 1.65 : p.stance === 2 ? 0.8 : 5) * { metal: 1.48, tierra: 0.58, interior: 1.15, calle: 1 }[mat] * (p.gear.includes(4) ? 0.76 : 1);
  return { mat, radius: radius2 };
}
function throwEcho(sim, p) {
  let w = sim.state;
  if (p.toss > 0 || !p.inventory.echo && w.mode !== "practice" || w.throws.length >= 8) return;
  let from = { x: p.x, z: p.z }, end = { ...from };
  for (let i = 1; i <= 38; i++) {
    let x = p.x + Math.sin(p.yaw) * i * 0.5, z = p.z - Math.cos(p.yaw) * i * 0.5;
    if (blocked(x, z, 0.35, w) || crossing(from, { x, z }, w.doors)) break;
    end.x = x, end.z = z;
  }
  w.mode !== "practice" && p.inventory.echo--, p.toss = 0.82, w.throws.push({ id: p.id, from, ...end, start: w.tick, land: w.tick + 24 }), sim.emit("lanzar", p);
}
function echoes(sim) {
  let w = sim.state;
  for (let v2 of w.throws)
    w.tick === v2.land && (sim.noise(v2, 39, !0), sim.emit("estallido", v2, "Eco \xB7 se\xF1al ac\xFAstica"), w.effects.push({ kind: "echo", x: v2.x, z: v2.z, until: w.tick + 14 }), w.effects.length > 12 && w.effects.shift());
  w.throws = w.throws.filter((v2) => v2.land > w.tick);
}
function hitZone(e, y) {
  let height = y / sizeOf(e);
  if (e.crawl)
    return height < -0.11 || height > 0.76 ? null : height > 0.39 ? "cabeza" : "torso";
  let h = height / posture(e);
  return h < -0.1 || h > 2.01 ? null : h > 1.47 ? "cabeza" : h < 0.83 ? "piernas" : "torso";
}
function react(sim, p, e, zone, power, side = 1) {
  let w = sim.state, before = e.missing?.length || 0, dmg = Math.ceil(power * (zone === "cabeza" ? 1.95 : zone === "piernas" ? 0.38 : zone === "brazo" ? 0.49 : 1));
  e.hp = Math.max(0, e.hp - dmg), e.reaction = zone, e.stagger = e.crawl ? 0.13 : 0.24, e.hitSide = side > 0 ? 1 : -1, e.hurtAt = w.tick, e.hp && w.mode !== "practice" && (e.mode = "investiga", e.target = { x: p.x, z: p.z }, e.memory = 7, e.way = null, e.searchDuration = 3, e.heading = Math.atan2(p.x - e.x, p.z - e.z));
  let limb = side > 0 ? "_L" : "_R";
  if (zone === "brazo" && (e.armHits ??= {}, e.armHits[limb] = (e.armHits[limb] || 0) + 1, (e.armHits[limb] >= 2 || power >= 4) && breakAway(sim, p, e, "LowerArm" + limb)), zone === "piernas" && e.crawl && !e.missing?.includes("Foot" + limb) && breakAway(sim, p, e, "Foot" + limb), e.hp && zone === "piernas" && !e.crawl && (e.legHits = (e.legHits || 0) + 1, e.legHits >= 2 || power >= 4 ? (e.crawl = !0, e.dropAt = w.tick, breakAway(sim, p, e, "Foot" + limb), e.stagger = 0.72, sim.emit("caida", e)) : e.trip = 0.42), !e.hp && (p.kills++, e.fell = w.tick, zone === "cabeza" && breakAway(sim, p, e), !w.outbreak && w.mode !== "practice" && (p.kills % 2 === 0 && w.rules.loot >= 1 || random(w) < 0.27 * w.rules.loot))) {
    let kind = ["water", "food", "kit", "bandage", "echo", "supply", "lure", "serum"][Math.floor(random(w) * 8)];
    if (w.drops.length >= 32) {
      let index = w.drops.findIndex((b) => !b.personal);
      index >= 0 && w.drops.splice(index, 1);
    }
    w.drops.length < 32 && w.drops.push({
      x: e.x,
      z: e.z,
      id: "bolsa-" + ++w.dropSerial,
      label: "Registrar mochila",
      kind,
      dropped: !0
    });
  }
  sim.emit(e.hp ? "impacto" : "baja", e, {
    zone,
    dmg,
    crawl: !!e.crawl,
    source: p.id,
    free: !!e.separated,
    limb: (e.missing?.length || 0) > before ? e.missing.at(-1) : void 0,
    pitch: p.pitch || 0,
    side: e.hitSide,
    angle: p.yaw
  });
}
function migrate(w) {
  if (w.version === 2 && (w.version = 3, delete w.wave, delete w.respite, w.sounds = []), w.version !== 3) throw Error("Versi\xF3n de guardado incompatible");
  w.rules = normalizeRules(w.rules), initExpedition(w), w.serial ??= 0, w.nextArrival ??= w.tick + 120, w.throws ??= [], w.drops ??= [], w.parts ??= [], w.partId ??= 0, w.dropSerial ??= 0, w.soundId ??= 0, w.visited ??= [], w.relays ??= [], w.trade ??= 0;
  for (let p of Object.values(w.players))
    p.inventory.echo ??= 3, p.carried ??= null, p.toss ??= 0, p.noise ??= 0, p.journal ??= [], p.scans ??= [], p.config ??= {}, p.credits ??= 360, p.licenses ??= w.mode === "practice" ? [7, 8, 9, 10] : [], p.wheel ??= [0, 1, 2, 3], p.stock.length === 4 && (p.rounds.push(21, 12, 7), p.stock.push(30, 18, 12), p.condition.push(100, 100, 100)), p.stock.length === 7 && (p.rounds.push(6, 24, 11, 8), p.stock.push(18, 48, 22, 24), p.condition.push(100, 100, 100, 100)), extendKit(p, w.mode === "practice");
}

// game/kit.js
var slots = [
  {
    title: "Carabina",
    cap: 18,
    power: 2,
    delay: 0.17,
    duration: 1.75,
    reach: 27,
    noise: 24,
    kick: 0.65,
    mass: 3
  },
  {
    title: "Pistola",
    cap: 9,
    power: 2,
    delay: 0.29,
    duration: 1.32,
    reach: 19,
    noise: 15,
    kick: 0.8,
    mass: 1
  },
  {
    title: "Escopeta",
    cap: 5,
    power: 5,
    delay: 0.69,
    duration: 2.1,
    reach: 11,
    noise: 30,
    kick: 1.35,
    mass: 4
  },
  {
    title: "Porra",
    cap: 0,
    power: 3,
    delay: 0.48,
    duration: 0,
    reach: 2.45,
    noise: 5,
    kick: 1,
    mass: 1
  },
  {
    title: "Bruma",
    cap: 21,
    power: 1,
    delay: 0.1,
    duration: 1.55,
    reach: 21,
    noise: 16,
    kick: 0.5,
    mass: 2
  },
  {
    title: "D\xE1rsena",
    cap: 12,
    power: 3,
    delay: 0.32,
    duration: 1.8,
    reach: 25,
    noise: 27,
    kick: 0.96,
    mass: 3
  },
  {
    title: "Centinela",
    cap: 7,
    power: 4,
    delay: 0.52,
    duration: 2.4,
    reach: 31,
    noise: 29,
    kick: 1.18,
    mass: 4
  },
  {
    title: "Sniper",
    cap: 6,
    power: 6,
    delay: 0.91,
    duration: 2.26,
    reach: 32,
    noise: 32,
    kick: 1.26,
    mass: 4
  },
  {
    title: "Vector",
    cap: 24,
    power: 1,
    delay: 0.085,
    duration: 1.7,
    reach: 16,
    noise: 18,
    kick: 0.42,
    mass: 2
  },
  {
    title: "Lince",
    cap: 11,
    power: 3,
    delay: 0.36,
    duration: 1.55,
    reach: 19,
    noise: 20,
    kick: 0.77,
    mass: 2
  },
  {
    title: "Atlas",
    cap: 8,
    power: 4,
    delay: 0.49,
    duration: 2.22,
    reach: 23,
    noise: 27,
    kick: 1.1,
    mass: 3
  },
  { title: "Cuervo", cap: 14, power: 3, delay: 0.31, duration: 1.94, reach: 23, noise: 21, kick: 0.87, mass: 3 },
  { title: "Mistral", cap: 26, power: 1, delay: 0.112, duration: 1.45, reach: 18, noise: 12, kick: 0.42, mass: 2 },
  { title: "Basti\xF3n", cap: 9, power: 4, delay: 0.55, duration: 2.22, reach: 29, noise: 32, kick: 1.2, mass: 4 }
];
function extendKit(p, practice = !1) {
  if (!p.stock || p.stock.length !== 11) return;
  let rest = initKit(practice);
  for (let key of ["stock", "rounds", "condition"]) p[key].push(...rest[key].slice(11));
  practice && (p.licenses = rest.licenses);
}
var armor = [
  ["Casco", 8, 2],
  ["Chaleco", 19, 4],
  ["Mochila", 0, 2],
  ["Guantes", 2, 0],
  ["Botas", 3, 1],
  ["M\xE1scara", 3, 1],
  ["Auriculares", 1, 1],
  ["Cintur\xF3n", 2, 1]
], itemNames = {
  xen: "Xen",
  xenB: "Xen gris",
  rescate: "Botiqu\xEDn",
  water: "Agua",
  food: "Raciones",
  serum: "Ant\xEDdoto",
  kit: "Piezas",
  smoke: "Humo",
  lure: "Se\xF1uelo",
  echo: "Granada de sonido",
  flare: "Bengala",
  stun: "Destello",
  bandage: "Venda",
  shield: "Escudo"
};
function equipment(p) {
  let gear = p.gear.map((i) => armor[i]), mass = gear.reduce((a, g2) => a + g2[2], slots[p.slot].mass + (p.optic === 2 ? 1 : 0) + (p.brace ? 2 : 0)) + Object.values(p.inventory).reduce((a, b) => a + b, 0) * 0.35, capacity2 = p.gear.includes(2) ? 27 : 17;
  return {
    mass,
    capacity: capacity2,
    protection: gear.reduce((a, g2) => a + g2[1], 0),
    mobility: clamp2(1.09 - mass * 9e-3 - Math.max(0, mass - capacity2) * 0.035, 0.52, 1)
  };
}
function initKit(training) {
  let reserve = training ? 999 : 45;
  return {
    slot: 0,
    credits: 360,
    licenses: training ? slots.slice(7).map((_, i) => 7 + i) : [],
    rounds: slots.map((s) => s.cap),
    wheel: [0, 1, 2, 3],
    stock: [
      reserve,
      training ? 999 : 27,
      training ? 999 : 15,
      0,
      training ? 999 : 30,
      training ? 999 : 18,
      training ? 999 : 12,
      training ? 999 : 18,
      training ? 999 : 48,
      training ? 999 : 22,
      training ? 999 : 24,
      training ? 999 : 28,
      training ? 999 : 52,
      training ? 999 : 18
    ],
    cells: 18,
    condition: slots.map(() => 100),
    optic: 0,
    brace: !1,
    paint: 0,
    gear: [3, 4],
    owned: training ? [0, 1, 2, 3, 4, 5, 6, 7] : [2, 3, 4, 7],
    inventory: {
      xen: 1,
      xenB: 0,
      rescate: 1,
      bandage: 2,
      water: 1,
      food: 1,
      serum: 0,
      kit: 0,
      lure: 2,
      echo: 3,
      flare: 1,
      smoke: 1,
      stun: 1,
      shield: 1
    },
    reload: 0,
    cooldown: 0,
    duration: 0,
    swapping: 0,
    swapTo: 0,
    aim: !1,
    auto: !0,
    reloadMode: 0,
    beats: 0,
    stumble: 0,
    loadTime: 0,
    breath: 0,
    inspect: 0,
    shots: 0,
    hits: 0,
    kills: 0,
    best: 0,
    lastLoad: 0
  };
}
function combat(sim, p, c, dt4) {
  (p.carried || p.toss > 0) && (c = { ...c, aim: !1, fire: !1, reload: !1, inspect: !1 });
  let practice = sim.state.mode === "practice", emit = (type, detail) => sim.emit(type, p, detail), cat = slots[p.slot];
  for (let field of ["stumble", "inspect", "cooldown"]) p[field] = Math.max(0, p[field] - dt4);
  if (Number.isInteger(c.mode) && (p.reloadMode = clamp2(c.mode, 0, 2)), Number.isInteger(c.quick) && c.quick >= 0 && c.quick < 4) {
    let old = p.wheel.indexOf(p.slot);
    old !== -1 && (p.wheel[old] = p.wheel[c.quick]), p.wheel[c.quick] = p.slot, emit("aviso", "Rueda actualizada");
  }
  if (c.toggle && (p.auto = !p.auto), c.inspect && !p.reload && (p.inspect = p.inspect ? 0 : 1.65), Number.isInteger(c.buy) && !p.swapping && spend(p, c.buy) && (c = { ...c, select: c.buy }, emit("aviso", slots[c.buy].title + " \xB7 a\xF1adido al equipo")), canSelect(p, c.select) && c.select !== p.slot && !p.swapping && (p.swapping = p.swapDuration = 0.52 + 25e-4 * p.stress, p.swapTo = c.select, p.reload = p.inspect = 0, emit("cambio")), p.swapping) {
    p.swapping = Math.max(0, p.swapping - dt4), p.swapping < p.swapDuration * 0.5 && p.slot !== p.swapTo && (p.rounds[p.slot] = p.cells, p.config[p.slot] = { optic: p.optic, brace: p.brace, paint: p.paint, auto: p.auto }, p.slot = p.swapTo, Object.assign(p, p.config[p.slot] ?? { optic: 0, brace: !1, paint: 0, auto: !0 }), p.cells = p.rounds[p.slot]), p.aim = !1;
    return;
  }
  if (p.aim = !!(c.aim && !p.running && !p.reload && !p.consume && !p.inspect && cat.cap), p.breath = p.aim && c.focus && p.energy > 5 ? 1 : 0, p.breath && (p.energy = Math.max(0, p.energy - 22 * dt4)), p.reload) {
    if (c.cancel || p.running || p.consume) {
      p.reload = 0, emit("aviso", "Recarga interrumpida");
      return;
    }
    p.loadTime += dt4;
    let phase = 1 - p.reload / p.duration;
    if (c.reload && p.reloadMode && (phase > 0.16 && phase < 0.84 && p.beats < p.beatCount && !p.stumble ? (p.beats++, p.reload = Math.max(0.08, p.reload - 0.18 * p.duration), emit("ritmo")) : p.stress > 65 && !p.stumble && (p.stumble = 0.26, emit("aviso", "Recupera el ritmo"))), p.stumble || (p.reload = Math.max(0, p.reload - dt4)), !p.reload) {
      let count = Math.min(cat.cap - p.cells, p.stock[p.slot]);
      p.cells += count, p.rounds[p.slot] = p.cells, practice || (p.stock[p.slot] -= count), p.lastLoad = p.loadTime, p.best = p.best ? Math.min(p.best, p.lastLoad) : p.lastLoad, emit("carga");
    }
    return;
  }
  if (cat.cap && p.cells < cat.cap && (c.reload || !p.cells && !p.reloadMode && !p.running) && p.stock[p.slot] && !p.consume) {
    p.beats = 0, p.loadTime = 0, p.beatCount = p.reloadMode === 2 ? p.stress > 60 ? 3 : 2 : 1, p.duration = p.reload = cat.duration * (1 + p.stress * 4e-3 + (p.reloadMode === 2 ? 0.22 : 0) + (p.hp < 30 ? 0.16 : 0) - Math.min(0.13, p.kills * 6e-3)), p.inspect = 0, p.stress > 80 && (p.stumble = 0.3), emit("recarga");
    return;
  }
  if (c.reload && cat.cap && !p.stock[p.slot] && emit("aviso", "Sin reservas"), !(c.fire && (!cat.cap || p.cells > 0) && !p.cooldown && !p.consume && (p.auto || !p.held))) return;
  p.inspect = 0, cat.cap && (p.rounds[p.slot] = --p.cells), p.shots++, practice || (p.condition[p.slot] = Math.max(20, p.condition[p.slot] - 0.28 * (sim.state.rules?.wear ?? 1))), p.cooldown = cat.delay * (1 + (100 - p.condition[p.slot]) * 2e-3), sim.noise(p, cat.noise), emit("disparo", p.slot);
  let origin = eye(sim.state, p), incline = Math.tan(p.pitch), best = cat.reach, target, zone, side, sin = Math.sin(p.yaw), cos = Math.cos(p.yaw), error = (1 - p.energy / 100) * 8e-3 + p.stress * 12e-5 + (100 - p.hp) * 8e-5, assist = (p.aim ? 0.044 : 0.032) + (p.brace ? 7e-3 : 0) + (p.breath ? 6e-3 : 0) + (c.assist ? 0.02 : 0) - error;
  for (let e of sim.state.enemies) {
    if (e.hp <= 0 || sim.state.outbreak?.roles[p.id]?.z) continue;
    let x = e.x - origin.x, z = e.z - origin.z, ahead = x * sin - z * cos;
    if (ahead <= 0 || ahead >= best) continue;
    let lateral = Math.abs(x * cos + z * sin), allowance = Math.min(0.35, ahead * Math.max(0, assist));
    if (lateral > 0.44 + allowance) continue;
    let d = Math.hypot(x, z);
    if (d >= best) continue;
    let worldY = origin.y + incline * ahead, y = worldY - heightOf(e, sim.state), hit = hitZone(e, y);
    if (!(!hit || hit === "cabeza" && lateral > 0.19 + allowance * 0.68) && !crossing(e, origin, sim.state.doors) && line(origin, e, 0, sim.state) && overRidge(sim.state, origin, e, worldY)) {
      let offset = -(x * cos + z * sin);
      side = offset * Math.cos(e.heading + p.yaw) > 0 ? 1 : -1, zone = hit === "torso" && Math.abs(offset) > 0.245 && Math.abs(offset) < 0.456 && !e.crawl ? "brazo" : hit, target = e, best = d;
    }
  }
  if (!(sim.state.outbreak && hitOpponent(sim, p, cat, best, assist)))
    if (target)
      p.hits++, react(sim, p, target, zone, cat.power, side);
    else {
      p.stress = Math.min(100, p.stress + 1.35);
      let w = sim.state;
      for (let i = 1; i <= cat.reach * 8; i++) {
        let d = i * 0.125, x = origin.x + sin * d, z = origin.z - cos * d, y = origin.y + incline * d, base = elevation(x, z, w), h = y - base, gate = crossing(origin, { x, z }, w.doors);
        if (h >= 0 && damageAt(sim, x, h, z, p)) break;
        if (h < 0 || gate || blocked(x, z, 0.02, w)) {
          if (!w.mod?.mapa && !onLand(x, z) && !onBridge(x, z)) {
            if (y > -0.52) continue;
            markSurface(sim, p, origin, x, -0.52, z, !0);
            break;
          }
          h <= 3.32 && markSurface(sim, p, origin, x, y, z, h < 0, gate);
          break;
        }
      }
    }
}

// game/identity.js
var wardrobe = {
  face: ["Iria", "Bruno", "Alex", "Vera"],
  style: ["Degradado", "Corto", "Recogido", "Rapado", "Ondulado", "Cresta", "Media melena", "Trenza", "Rizos", "Flequillo lateral"],
  hair: ["Negro", "Casta\xF1o", "Miel", "Cobre", "Plata", "Granate", "Espresso", "Avellana", "Acero", "Caoba"],
  skin: ["Claro", "Oliva", "Moreno", "Oscuro"],
  jacket: ["Selva", "Pizarra", "Arena", "\xD3xido", "Oc\xE9ano", "Nieve"],
  pack: ["Carb\xF3n", "Verde", "Coyote", "Granate"]
};
function avatar(v2) {
  let out = {};
  for (let [k, list] of Object.entries(wardrobe)) {
    let n = v2?.[k];
    out[k] = Number.isInteger(n) && n >= 0 && n < list.length ? n : k === "face" ? 2 : 0;
  }
  return out;
}

// game/modzip.js
import { zipSync, inflateSync, strToU8, strFromU8 } from "fflate";
var fail2 = () => {
  throw Error(
    "ZIP no v\xE1lido. Solo se admite zexio.json en la ra\xEDz, sin cifrar. Hasta 12 KiB para reglas o 48 KiB para mapas."
  );
};
function crc(data) {
  let n = -1;
  for (let x of data) {
    n ^= x;
    for (let i = 0; i < 8; i++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
  }
  return ~n >>> 0;
}
function readZip(bytes) {
  (bytes.length > 24576 || bytes.length < 118) && fail2();
  let v2 = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), i = (p) => v2.getUint16(p, !0), u = (p) => v2.getUint32(p, !0), end = bytes.length - 22;
  (u(end) !== 101010256 || i(end + 20) !== 0 || i(end + 8) !== 1 || i(end + 10) !== 1 || u(end + 4) !== 0) && fail2();
  let o = u(end + 16);
  (o >= end - 45 || o + u(end + 12) !== end || u(o) !== 33639248 || u(o + 42) !== 0 || u(0) !== 67324752) && fail2();
  let size = u(o + 24), compressed = u(o + 20);
  (i(o + 8) & 1 || i(6) & 1 || ![0, 8].includes(i(o + 10)) || i(o + 10) !== i(8) || size > 49152 || i(6) & -2063 || i(6) !== i(o + 8) || size < 2 || compressed > 16384) && fail2(), (i(o + 28) !== 10 || i(26) !== 10 || 40 + i(28) + compressed > o || strFromU8(bytes.subarray(30, 40)) !== "zexio.json" || strFromU8(bytes.subarray(o + 46, o + 56)) !== "zexio.json") && fail2(), !(i(6) & 8) && (u(14) !== u(o + 16) || u(18) !== compressed || u(22) !== size) && fail2();
  let src = bytes.subarray(40 + i(28), 40 + i(28) + compressed), content = i(8) === 0 ? src : inflateSync(src, { out: new Uint8Array(size + 1) });
  (!content || content.length !== size || crc(content) !== u(o + 16)) && fail2();
  let mod = normalizeMod(JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(content)));
  return (!mod || !mod.mapa && size > 12288) && fail2(), mod;
}
function zipMod(mod) {
  let valid = normalizeMod(mod);
  valid || fail2();
  let content = strToU8(JSON.stringify(valid));
  if (content.length > (valid.mapa ? 49152 : 12288))
    throw Error("Reduce piezas o reglas \xB7 m\xE1ximo " + (valid.mapa ? "48" : "12") + " KiB de datos");
  let zip = zipSync({ "zexio.json": content }, { level: 7, mtime: new Date(2025, 0, 1) });
  if (zip.length > 16502) throw Error("Reduce el relieve o los objetos \xB7 m\xE1ximo 16 KiB comprimidos");
  return zip;
}
var packMod = (mod) => mod ? btoa(String.fromCharCode(...zipMod(mod))) : null;
function parseMod(raw) {
  if (typeof raw != "string" || raw.length > 33e3 || !raw)
    throw Error("Paquete de mod vac\xEDo o demasiado grande");
  return readZip(Uint8Array.from(atob(raw), (c) => c.charCodeAt(0)));
}

// game/archive.js
var records = [
  "Nave 12 \xB7 \xABPintamos una franja naranja en el \xFAltimo remolcador. Si la ves, avisa a Mara\xBB.",
  "Radio Costa \xB7 \xABEl repetidor funciona. Eva, estamos grabando a todos los que a\xFAn pueden decir su nombre\xBB.",
  "Guardabosques \xB7 \xABMi hija recuerda este pinar. He atado cintas a los troncos para que encuentre el camino\xBB.",
  "Faro \xB7 \xABLa luz no se averi\xF3. La apagu\xE9 yo cuando vi que tambi\xE9n ellos la segu\xEDan\xBB.",
  "Bombeo \xB7 \xABEl agua volvi\xF3 a las siete. Las tuber\xEDas llevan voces desde el otro lado del canal\xBB.",
  "Taquillas \xB7 \xABTengo dos entradas. Una es para mi hermano. La otra la guardo por si vuelve a ser \xE9l\xBB.",
  "Pensi\xF3n R\xEDo \xB7 \xABHab\xEDa trece hu\xE9spedes. Dejaron las llaves colgadas y la cena en la mesa\xBB.",
  "Aduana \xB7 \xABPuedo escuchar los nombres por la radio. Si conservas las cintas, todav\xEDa tenemos una ciudad\xBB."
], memories = (w) => w.taken.filter((id) => id.startsWith("voice-")).length, trader = { id: "mara", x: 35, z: 35.6, label: "Hablar con Mara", kind: "trader" }, outposts = [
  { x: -41.3, z: -39.4 },
  { x: 29.5, z: -50.6 },
  { x: -35.5, z: 37.4 },
  ...[0, 2, 5, 6, 8, 9, 10, 12, 14, 16].map((i) => ({ x: westernSites[i].x - 1.42, z: westernSites[i].z + 2.6 })),
  ...ruralHubs.map((r) => ({ x: r.x - 1.42, z: r.z + 2.6, zone: r.zone, name: r.name }))
], atBase = (p) => outposts.some((o) => distance(o, p) < 1.9 && line(p, o)), deals = [
  ["water", 1, 2],
  ["rescate", 2, 1],
  ["echo", 1, 2],
  ["serum", 2, 1]
];
function trade(sim, p, c) {
  let w = sim.state;
  if (!(w.mode === "practice" || distance(p, trader) >= 2.1 || !line(p, trader)) && (c.report && memories(w) === 8 && !w.reported && (w.reported = !0, p.inventory.serum += 2, p.inventory.rescate += 2, p.inventory.kit += 5, sim.emit(
    "historia",
    p,
    "Mara \xB7 \xABLos ocho mensajes est\xE1n en el aire. Escucha. La ciudad est\xE1 contestando\xBB. Recibes el acabado Costa y una reserva m\xE9dica."
  ), sim.emit("objeto", p, "report")), Number.isInteger(c.trade) && deals[c.trade] && w.trade < 6)) {
    let [key, cost, n] = deals[c.trade];
    if (p.inventory.kit < cost) return;
    p.inventory.kit -= cost, p.inventory[key] += n, w.trade++, sim.emit("aviso", p, "Mara \xB7 " + itemNames[key] + " \xD7" + n), sim.emit("objeto", p, "mara");
  }
}
function supply(sim, p, o) {
  let w = sim.state, list = o.kind === "locker" ? ["echo", "lure", "shield", "smoke", "flare", "stun"] : ["water", "bandage", "food", "rescate", "serum", "xenB"], index = Number(o.id.split("-").at(-1)) || 0, key = list[(index * 5 + w.seed) % list.length];
  p.inventory[key] += Math.round(2 * w.rules.loot), p.inventory.kit++;
  let bonus = (index + w.seed) % 5 === 0;
  bonus && (p.inventory.rescate++, p.inventory.echo++), p.stock = p.stock.map(
    (s, i) => s + Math.round(([9, 5, 3, 0, 9, 6, 4, 3, 12, 6, 4][i] || 0) * w.rules.loot)
  ), sim.emit(
    "aviso",
    p,
    (bonus ? "Alijo especial \xB7 botiqu\xEDn, granada de sonido y " : "") + itemNames[key] + " \xD7" + Math.round(2 * w.rules.loot) + " \xB7 pieza y reservas"
  );
}
function leaveBag(sim, p, key) {
  let w = sim.state;
  return !Object.hasOwn(itemNames, key) || !p.inventory[key] || w.drops.length >= 32 || w.mode === "practice" ? !1 : (p.inventory[key]--, w.drops.push({
    x: p.x,
    z: p.z,
    id: "bolsa-" + ++w.dropSerial,
    label: "Recuperar " + itemNames[key],
    kind: key,
    dropped: !0,
    personal: !0
  }), sim.noise(p, 3), sim.emit("objeto", p, key), !0);
}

// game/journey.js
var stations = [{ ...shelter, name: "Refugio del Distrito 06" }, ...outposts.map((o) => ({ ...o, name: o.name || roomAt(o)?.label || zones[district(o) + 2][0] }))];
function currentStation(p) {
  return distance(p, shelter) < 2.65 ? 0 : stations.findIndex((o, i) => i > 0 && Math.abs(o.x - p.x) < 1.9 && distance(o, p) < 1.9 && line(p, o));
}
function checkIn(w, p) {
  if (w.pitch || w.mode === "practice" || w.rules.travel === "off") return;
  let i = currentStation(p);
  p.camps ??= [0], i >= 0 && !p.camps.includes(i) && p.camps.push(i);
}
function transfer(w, p, key) {
  let target = stations[key];
  if (!target || w.pitch || w.mode === "practice" || w.rules.travel === "off" || p.riding || p.fair || p.carried || !p.hp) return "Viaje no disponible";
  let current = currentStation(p);
  if (current < 0 || !p.camps?.includes(key)) return "Registra primero el refugio";
  if (current === key) return "Ya est\xE1s aqu\xED";
  if ((p.nextTrip || 0) > w.tick) return "Descansa unos segundos antes de seguir";
  if (w.enemies.some((e) => e.hp > 0 && (distance(e, p) < 6 && line(e, p) || distance(e, target) < 3.3 && line(e, target)))) return "Ruta bloqueada por infectados";
  if (w.rules.travel === "ration" && !p.inventory.food) return "Necesitas una raci\xF3n";
  let slot = [[0, 0], [0.71, 0], [0.71, -0.73], [0, -0.73], [1.42, 0], [1.42, -0.73]].map(([x, z]) => ({ x: target.x + x, z: target.z + z })).find((o) => !blocked(o.x, o.z, 0.4, w) && !Object.values(w.players).some((q) => q.online && q !== p && distance(o, q) < 0.64));
  return slot ? (w.rules.travel === "ration" && p.inventory.food--, Object.assign(p, slot, { jump: 0, slide: 0, fall: 0, stance: 0, moving: !1, running: !1, yaw: key === 0 ? 0 : Math.PI, pitch: 0, nextTrip: w.tick + 90 }), p.pin && distance(p, p.pin) < 5 && (p.pin = null), "Llegada \xB7 " + target.name) : "Destino ocupado";
}

// game/rest.js
function sheltered(p) {
  return !!p.hp && !p.riding && !p.fair && (distance(p, shelter) < 2.65 || atBase(p));
}
function sleep(sim, players) {
  let w = sim.state;
  w.rest += 4, w.restVote = null;
  for (let p of players)
    p.energy = 100, p.fatigue = p.stress = 0, p.hp = Math.min(100, p.hp + (w.upgrades.includes("bed") ? 48 : 15)), p.charge = 100, p.hunger = Math.min(100, p.hunger + 3), p.thirst = Math.min(100, p.thirst + 5), sim.emit("aviso", p, "Descanso de cuatro horas");
}
function participants(w) {
  return Object.values(w.players).filter((p) => p.online);
}
function voteRest(sim, p) {
  let w = sim.state;
  if (!sheltered(p) || w.mode === "practice" || w.pitch || !p.online) return;
  if (!w.coop) return sleep(sim, [p]);
  let active = participants(w);
  if (active.some((q) => !q.hp)) return sim.emit("aviso", p, "Reanima al equipo antes de descansar");
  let vote = w.restVote ??= { until: w.tick + 900, yes: [], size: active.length };
  if (vote.yes.includes(p.id)) {
    vote.yes = vote.yes.filter((id) => id !== p.id), vote.yes.length || (w.restVote = null), sim.emit("aviso", p, "Voto retirado");
    return;
  }
  vote.yes.push(p.id);
  for (let q of active) vote.yes.includes(q.id) || sim.emit("aviso", q, "El equipo propone descansar. Vota en un refugio.");
}
function settleRest(sim) {
  let w = sim.state, vote = w.restVote;
  if (!vote) return;
  let active = participants(w);
  if (w.tick > vote.until || vote.size !== active.length || active.some((p) => !p.hp) || !active.length) {
    w.restVote = null;
    for (let p of active) sim.emit("aviso", p, "Descanso cancelado");
    return;
  }
  for (let id of vote.yes) {
    let player = w.players[id];
    if (!player?.online || !sheltered(player)) {
      w.restVote = null;
      for (let q of active) sim.emit("aviso", q, "Descanso cancelado al salir del refugio");
      return;
    }
  }
  active.every((p) => vote.yes.includes(p.id)) && sleep(sim, active);
}

// game/frequencies.js
var frequencies = [
  {
    hz: "83.6",
    name: "Teo",
    title: "La \xFAltima ambulancia",
    sector: "Distrito 06",
    destination: "Refugio 06",
    start: { x: 5.3, z: -4.6 },
    end: { x: 0, z: 13 },
    supply: "bandage",
    cost: "1 venda",
    payout: 95,
    gift: "rescate",
    benefit: "1 botiqu\xEDn",
    tone: 0,
    style: { face: 1, skin: 1, hair: 4, style: 1, jacket: 5, pack: 3 },
    call: "Soy Teo, el de la ambulancia. Me cort\xE9 con un cristal. Estoy junto a la farmacia, al norte del refugio.",
    answer: "Me desmay\xE9 con el golpe. Si me vendas la mano, podr\xE9 caminar. Tambi\xE9n puedo abrir el malet\xEDn de emergencia, pero sonar\xE1 la alarma.",
    finish: "Ya tengo luz en el puesto. Te he preparado un botiqu\xEDn. Gracias por volver a buscarme."
  },
  {
    hz: "91.2",
    name: "Sim\xF3n",
    title: "V\xEDa muerta",
    sector: "Estaci\xF3n Sur",
    destination: "Puesto del norte",
    start: { x: 30, z: -21 },
    end: { x: 29.5, z: -50.6 },
    supply: "water",
    cost: "1 agua",
    payout: 140,
    gift: "flare",
    benefit: "2 bengalas",
    count: 2,
    tone: 1,
    style: { face: 2, skin: 3, hair: 0, style: 8, jacket: 3, pack: 0 },
    call: "Aqu\xED Sim\xF3n. Sigo al norte del and\xE9n. No queda nadie en el tren. Tengo que llegar al puesto antes de que vuelvan.",
    answer: "Llevo dos d\xEDas sin agua. Hay una botella en el armario de seguridad. Si lo abro, nos van a o\xEDr desde el otro lado de las v\xEDas.",
    finish: "El puesto sigue en pie. Guard\xE9 dos bengalas por si volv\xEDa el tren. Qu\xE9datelas."
  },
  {
    hz: "104.8",
    name: "Jan",
    title: "Una luz en la torre",
    sector: "Las Torres",
    destination: "Casa del oeste",
    start: { x: -30, z: -12 },
    end: { x: -41.3, z: -39.4 },
    supply: "food",
    cost: "1 raci\xF3n",
    payout: 165,
    gift: "kit",
    benefit: "2 repuestos",
    count: 2,
    tone: 2,
    style: { face: 1, skin: 2, hair: 6, style: 0, jacket: 4, pack: 1 },
    call: "Me llamo Jan. La torre se ha quedado a oscuras. A\xFAn tengo las llaves de la casa del oeste. Por favor, contesta.",
    answer: "Me tiemblan las piernas del hambre. Dame algo de comer o activa la reserva de la estaci\xF3n. La sirena atraer\xE1 a los infectados.",
    finish: "Mi hermano encend\xEDa esta l\xE1mpara cada noche. La volver\xE9 a encender. Te dejo repuestos en la mesa."
  }
];

// game/rescue.js
var canTune = (w) => !w.mod?.mapa && !w.pitch && !w.outbreak && ["campaign", "survival", "free", "extreme"].includes(w.mode), reached = (w, a, b, r) => distance(a, b) <= r && !crossing(a, b, w.doors) && line(a, b, 0.02, w);
function rescueAt(w, p) {
  let m = w.distress;
  if (!m || m.phase === "alarm" || !reached(w, p, m, 1.94)) return;
  let talk = m.phase === "meet", v2 = frequencies[m.id];
  if (!(!talk && m.guide === p.id && m.phase === "walk" && !m.scared))
    return { id: "distress", label: (talk ? "Hablar con " : m.scared ? "Auxiliar a " : "Guiar a ") + v2.name };
}
function broadcast(sim, kind, detail) {
  for (let p of Object.values(sim.state.players)) p.online && p.hp && sim.emit(kind, p, detail);
}
function graduate(sim, p, m, v2) {
  let w = sim.state, record2 = w.rescues[m.id] = { quiet: m.quiet, at: w.tick }, payout = m.quiet ? v2.payout : v2.payout - 35;
  for (let q of Object.values(w.players))
    !q.hp || !q.online || distance(q, v2.end) > 16 || (q.credits += payout, q.inventory[v2.gift] = (q.inventory[v2.gift] || 0) + (v2.count || 1), q.stress = Math.max(0, q.stress - 12), sim.emit("objeto", q, v2.gift));
  record2.payout = payout, delete sim.trail, w.distress = null, broadcast(sim, "canal", { id: m.id, cue: "finish", payout });
}
function helpSignal(sim, p, request) {
  let w = sim.state, m = w.distress, say = (text) => sim.emit("aviso", p, text);
  if (!canTune(w) || !Number.isInteger(request) || request < 0 || request > 8) return;
  if (request <= 2) {
    if (m) return say("Hay un rescate en curso");
    let v3 = frequencies[request];
    if (w.rescues ??= {}, w.rescues[request]) return say(v3.name + " ya est\xE1 a salvo");
    if (blocked(v3.start.x, v3.start.z, 0.34, w) || doorsBlock(v3.start.x, v3.start.z, w.doors)) return say("Libera el punto de encuentro antes de responder");
    w.distress = { id: request, ...v3.start, phase: "meet", guide: p.id, yaw: 0, moving: !1 }, p.offAir = !1, p.pin = null, w.distress.lock = w.tick + 12, broadcast(sim, "canal", { id: request, cue: "call" });
    return;
  }
  if (!m) return;
  let v2 = frequencies[m.id], leader = w.players[m.guide];
  if (request === 7)
    return p.offAir = !p.offAir, p.offAir || (p.pin = null), say(p.offAir ? "Objetivo de radio oculto" : "Guiando al objetivo de radio");
  if (request === 6)
    return m.lock > w.tick ? say("Sintonizando la llamada") : m.guide !== p.id && leader?.online && leader.hp ? say("Solo puede cancelar quien acept\xF3 la llamada") : m.phase !== "meet" ? say("El rescate ya ha comenzado") : (w.distress = null, delete sim.trail, broadcast(sim, "aviso", "Se ha liberado la frecuencia"));
  if (request === 8 && m.guide === p.id && m.phase === "walk")
    return m.phase = "hold", m.moving = !1, broadcast(sim, "aviso", v2.name + " espera. Ac\xE9rcate para reanudar la escolta.");
  if (!reached(w, p, m, 2.1) || p.riding || p.fair) return say("Ac\xE9rcate a " + v2.name + " a pie");
  if ((request === 3 || request === 4) && m.phase === "meet") {
    if (request === 3) {
      if (!(p.inventory[v2.supply] > 0)) return say("Necesitas " + v2.cost);
      p.inventory[v2.supply]--, m.phase = "walk", m.quiet = !0, broadcast(sim, "aviso", v2.name + " te sigue. Destino \xB7 " + v2.destination);
    } else
      m.phase = "alarm", m.until = w.tick + 300, m.quiet = !1, sim.noise(m, 31, !0), sim.emit("alarma", p, "Reserva abierta \xB7 10 s"), w.effects.push({ kind: "flare", x: m.x, z: m.z, until: m.until });
    m.guide = p.id, p.pickup = 0.55, p.offAir = !1, p.pin = null;
  } else if (request === 5 && (m.phase === "walk" || m.phase === "hold")) {
    if (m.phase === "walk" && m.guide === p.id && !m.scared) return;
    m.scared && (m.nextThreat = w.tick + 195), m.phase = "walk", m.guide = p.id, m.scared = !1, p.offAir = !1, p.pin = null, delete sim.trail, broadcast(sim, "aviso", v2.name + " vuelve a moverse");
  }
}
function rescueStep(sim, live) {
  let w = sim.state, m = w.distress;
  if (!m || !live.length) return;
  let v2 = frequencies[m.id];
  if (m.phase === "alarm") {
    if (m.until > w.tick) {
      (m.until - w.tick) % 70 === 0 && sim.noise(m, 29, !0);
      return;
    }
    delete m.until, m.phase = "walk", broadcast(sim, "aviso", v2.name + " te sigue. Destino \xB7 " + v2.destination);
  }
  let p = w.players[m.guide];
  if (m.phase === "meet" || m.phase === "hold" || m.scared) {
    (w.tick & 7) === 0 && p?.hp && distance(p, m) < 8 && (m.yaw = Math.atan2(p.x - m.x, m.z - p.z));
    return;
  }
  if (!p?.online || !p.hp || p.fair || p.riding || distance(m, p) > 13.5)
    return m.phase = "hold", m.moving = !1, broadcast(sim, "aviso", v2.name + " espera. Vuelve a pie para retomar la escolta.");
  if (reached(w, p, v2.end, 2.4) && reached(w, m, v2.end, 2.45)) {
    graduate(sim, p, m, v2);
    return;
  }
  if (w.tick % 6 === 0 && w.tick >= (m.nextThreat || 0)) {
    for (let e of w.enemies)
      if (!(!e.hp || (e.x - m.x) ** 2 + (e.z - m.z) ** 2 > 1.17 ** 2 || !reached(w, e, m, 1.17))) {
        m.scared = !0, m.moving = !1, sim.noise(m, 12), broadcast(sim, "aviso", v2.name + " est\xE1 en peligro. Despeja la zona y ay\xFAdale.");
        return;
      }
  }
  let d = distance(p, m);
  if (d < 1.38 && reached(w, m, p, 1.38)) {
    m.moving = !1;
    return;
  }
  let guide = sim.trail;
  if (!guide || w.tick % 7 === 0 || distance(m, guide) < 0.29) {
    let toward = waypoint(m, p, w);
    if (!toward) {
      m.moving = !1;
      return;
    }
    sim.trail = guide = { x: toward.x, z: toward.z };
  }
  let len = distance(m, guide);
  if (len < 0.01) {
    m.moving = !1;
    return;
  }
  let oldX = m.x, oldZ = m.z, stride2 = Math.min(1, (d > 4.5 ? 4.7 : p.stance ? 2.16 : 3.3) / 30 / len);
  move(m, (guide.x - m.x) * stride2, (guide.z - m.z) * stride2, w.doors, w), m.moving = m.x !== oldX || m.z !== oldZ, m.running = d > 4.5, m.moving && (m.yaw = Math.atan2(m.x - oldX, oldZ - m.z), !p.stance && w.tick % (m.running ? 14 : 23) === 0 && sim.noise(m, m.running ? 8 : 3)), m.x = Math.round(m.x * 1e3) / 1e3, m.z = Math.round(m.z * 1e3) / 1e3, m.yaw = Math.round(m.yaw * 1e3) / 1e3;
}

// game/story.js
function daylight(state, p) {
  let hour = ((state.mod?.mapa?.hora ?? state.rules?.start ?? 16) + (state.rules?.time === 0 ? 0 : state.tick / (900 * (state.rules?.time || 1)) + state.rest)) % 24, light = clamp2(0.5 + 0.69 * Math.sin((hour - 6) * Math.PI / 12), state.rules?.moon ?? 0.09, 1), weather = state.rules?.weather && state.rules.weather !== "variable" ? state.rules.weather : ["seco", "lluvia", "niebla", "tormenta", "seco"][Math.floor(state.tick / (state.rules?.fronts || 2400) + state.seed % 3) % 5];
  return { hour, light, weather: localWeather(state, p, weather), regional: weather };
}
function nearby(state, p) {
  if (state.mode === "practice") return;
  let extra = worldAction(state, p);
  if (extra) return { id: extra.act, ...extra };
  let close = (o) => distance(p, o) < 1.88 && !crossing(o, p, state.doors) && line(o, p, 0, state), bag = state.drops.filter(close).sort((a, b) => distance(a, p) - distance(b, p))[0];
  if (bag && distance(bag, p) < 0.96) return bag;
  let aid = rescueAt(state, p);
  if (aid) return aid;
  if (close(trader)) return trader;
  if (distance(p, shelter) < 2.65)
    return state.chapter === 6 ? { id: "exit", label: "Emitir el archivo" } : { id: "home", label: "Gestionar refugio" };
  let gate = state.doors.find(
    (o) => Math.abs(o.z - p.z) < 3.15 && Math.abs(o.x - p.x) < 1.85 && !(o.glass && o.open)
  );
  if (gate)
    return {
      id: gate.id,
      label: gate.glass ? "Romper cristal" : gate.open ? "Cerrar persiana" : "Abrir persiana"
    };
  let found = lootNear.at(
    p.x,
    p.z,
    2.1,
    (o, i) => (i > 5 || i === state.chapter && state.mode !== "survival") && !state.taken.includes(o.id) && distance(o, p) < 2.1 && !crossing(o, p, state.doors) && line(o, p, 0, state)
  );
  if (found || bag) return found || bag;
  if (atBase(p)) return { id: "home", label: "Abrir puesto de descanso" };
}
function interact(sim, p, c) {
  let w = sim.state, practice = w.mode === "practice", emit = (type, detail) => sim.emit(type, p, detail), say = (msg) => emit("aviso", msg), inv = p.inventory, home = distance(p, shelter) < 2.65 || atBase(p);
  if (c.signal != null) return helpSignal(sim, p, c.signal);
  if (Number.isInteger(c.travel)) {
    say(w.mod?.mapa ? "El viaje no est\xE1 disponible en esta isla" : transfer(w, p, c.travel));
    return;
  }
  if ((c.trade !== void 0 || c.report) && trade(sim, p, c), c.leave) {
    leaveBag(sim, p, c.leave) || say("No se puede dejar el objeto aqu\xED");
    return;
  }
  if (c.item === "echo" || c.echo) {
    !p.inventory.echo && !practice ? say("Sin granadas de sonido") : throwEcho(sim, p);
    return;
  }
  if (c.pin === null && (p.tracking = !1), c.pin === null ? p.pin = null : c.pin && Number.isFinite(c.pin.x) && Number.isFinite(c.pin.z) && (p.pin = w.mod?.mapa ? mapBlocked(w.mod.mapa, c.pin.x, c.pin.z, 0.1) ? null : { x: c.pin.x, z: c.pin.z } : pinAt(c.pin.x, c.pin.z)), c.equip !== void 0 && p.owned.includes(c.equip) && (p.gear.includes(c.equip) ? p.gear = p.gear.filter((i) => i !== c.equip) : p.gear.push(c.equip), say(armor[c.equip][0] + " \xB7 equipo actualizado")), c.optic >= 0 && c.optic <= 2 && Number.isInteger(c.optic) && (p.optic = c.optic), c.paint >= 0 && c.paint <= (w.reported || practice ? 6 : 5) && Number.isInteger(c.paint) && (p.paint = c.paint), c.brace && (p.brace = !p.brace), c.rest && home && !practice && voteRest(sim, p), c.build && home && ["bed", "light", "bench", "store"].includes(c.build) && !w.upgrades.includes(c.build) && inv.kit && (inv.kit--, w.upgrades.push(c.build), say("Mejora instalada")), home && w.upgrades.includes("bench") && c.restore && inv.kit && (inv.kit--, p.condition.fill(100), say("Equipo renovado")), home && w.upgrades.includes("store") && Object.hasOwn(itemNames, c.store) && (c.withdraw && w.stash[c.store] ? (w.stash[c.store]--, inv[c.store]++) : !c.withdraw && inv[c.store] && (inv[c.store]--, w.stash[c.store] = (w.stash[c.store] || 0) + 1)), c.use) {
    let o = nearby(w, p), door = w.doors.find((d) => d.id === o?.id);
    if (door) {
      if (door.open && [...Object.values(w.players), ...w.enemies].some(
        (e) => e.hp > 0 && Math.abs(e.x - door.x) < 0.46 && Math.abs(e.z - door.z) < 3.18
      )) {
        say("El paso est\xE1 ocupado");
        return;
      }
      door.open = !door.open, p.pickup = 0.55, sim.noise(door, door.glass ? 24 : p.stance ? 5 : 13), emit(door.glass ? "rotura" : "golpe");
      return;
    }
    if (o?.id === "distress") {
      w.distress.phase === "meet" ? (emit("canal", { id: w.distress.id, cue: "answer" }), emit("panel", "signals")) : helpSignal(sim, p, 5);
      return;
    }
    if (o?.id === "mara") {
      emit("panel", "trade");
      return;
    }
    if (o?.id === "home") {
      emit("panel", "home");
      return;
    }
    if (o?.id === "eva" && !w.choice) {
      emit("panel", "eva");
      return;
    }
    if (o?.id === "exit") {
      emit("panel", "ending");
      return;
    }
    if (o) {
      if (p.pickup = 0.55, o.dropped ? w.drops.splice(w.drops.indexOf(o), 1) : (w.taken.push(o.id), p.credits += o.kind === "voice" ? 65 : o.kind === "supply" || o.kind === "locker" ? 35 : 15), p.pin && distance(p.pin, o) < 1.5 && (p.pin = null), o === loot[w.chapter] && w.chapter < 6) {
        let idx = w.chapter++;
        idx === 2 && (sim.noise(o, 35), w.blackout = 0), idx === 4 && (p.infection = Math.max(p.infection, 18)), idx === 5 && inv.serum++, inv.kit++, emit("historia", missions[idx][2]);
      } else {
        let k2 = o.kind;
        if (k2 === "supply" || k2 === "locker") supply(sim, p, o);
        else if (k2 === "voice") {
          let i = +o.id.split("-")[1];
          emit("historia", records[i] + " \xB7 " + memories(w) + "/8"), memories(w) === 8 && (p.pin = { x: trader.x, z: trader.z }), inv.kit++;
        } else if (k2 === "pack")
          p.stock = p.stock.map((s, i) => s + [18, 9, 5, 0, 12, 8, 6, 6, 20, 11, 8, 14, 24, 9][i]), inv.bandage++, inv.kit++, inv.lure++, inv[["water", "food", "xen"][w.seed % 3]]++, say("Suministros, venda, se\xF1uelo y piezas");
        else if (k2 === "coat")
          p.owned = [0, 1, 2, 3, 4, 5, 6, 7], say("Equipo de rescate disponible en la mochila");
        else if (k2 === "file")
          emit(
            "historia",
            "\xABSi escuchas a mi hermano repetir las mismas palabras, d\xE9jale terminar la frase. A veces recuerda mi nombre\xBB."
          );
        else {
          let id = o.id === "xenB" ? "xenB" : k2;
          inv[id] += k2 === "kit" && !o.dropped ? 2 : 1, say(itemNames[id] + " en la mochila");
        }
      }
      emit("objeto", o.id);
    }
  }
  c.choice && nearby(w, p)?.id === "eva" && !w.choice && ["give", "leave"].includes(c.choice) && (w.choice = c.choice, c.choice === "give" && inv.rescate ? (inv.rescate--, inv.xenB++, p.owned = [0, 1, 2, 3, 4, 5, 6, 7]) : w.choice = "leave", interact(sim, p, { use: !0 })), distance(p, shelter) < 2.65 && w.chapter === 6 && ["broadcast", "private"].includes(c.end) && (w.ending = c.end, w.won = !0, emit("final", c.end));
  let k = c.xen ? "xen" : c.heal ? "rescate" : c.item;
  if (Object.hasOwn(itemNames, k)) {
    if (!inv[k] && !practice) {
      say("Sin " + itemNames[k]);
      return;
    }
    if (k === "xen" || k === "xenB") {
      if (p.consume || p.relief) {
        say("Xen activo");
        return;
      }
      p.consume = 0.83, p.grey = k === "xenB", emit("xen");
    } else if (["rescate", "bandage"].includes(k)) {
      if (p.hp >= 100) {
        say("Salud completa");
        return;
      }
      p.hp = Math.min(100, p.hp + (k === "rescate" ? 44 : 18) * w.rules.medical * (p.role === "doctor" ? 1.25 : 1)), emit("cura");
    } else if (k === "serum") {
      if (!p.infection) {
        say("Sin infecci\xF3n");
        return;
      }
      p.infection = Math.max(0, p.infection - 50), say("La fiebre remite");
    } else if (k === "water" || k === "food") {
      let stat = k === "water" ? "thirst" : "hunger";
      if (!p[stat]) {
        say("Sin necesidad ahora");
        return;
      }
      p[stat] = Math.max(0, p[stat] - 55), p.pickup = 0.5, say(itemNames[k] + " consumida");
    } else if (k === "shield")
      p.shield = 12, say("Protecci\xF3n temporal");
    else if (["lure", "smoke", "flare", "stun"].includes(k)) {
      let v2 = { x: p.x, z: p.z, kind: k, until: w.tick + (k === "stun" ? 18 : 300) };
      for (let j = 1; j <= 16; j++) {
        let x = p.x + Math.sin(p.yaw) * j * 0.5, z = p.z - Math.cos(p.yaw) * j * 0.5;
        if (blocked(x, z, 0.2, w) || crossing(p, { x, z }, w.doors)) break;
        v2.x = x, v2.z = z;
      }
      if (w.effects.push(v2), w.effects.length > 12 && w.effects.shift(), k === "lure" && sim.noise(v2, 28), k === "stun")
        for (let e of w.enemies)
          distance(e, v2) < 6 && line(e, v2, 0, w) && !crossing(e, v2, w.doors) && (e.stagger = 3);
      emit("efecto", k), say(itemNames[k]);
    } else return;
    practice || inv[k]--;
  }
}
function survival(sim, p, dt4, env) {
  let w = sim.state, zone = w.mod?.mapa ? 0 : district(p);
  p.explored.includes(zone) || (p.explored.push(zone), p.credits += 30, sim.emit("aviso", p, zones[zone + 2][0])), p.consume > 0 && (p.consume = Math.max(0, p.consume - dt4), p.consume || (p.relief = ((p.grey ? 6 : 4) + w.tick % 21 * 0.05) * w.rules.xenTime, p.tolerance++, p.after = p.tolerance > 1 ? 12 : 0));
  for (let k of ["after", "shield", "panic", "pickup", "phantom"]) p[k] = Math.max(0, p[k] - dt4);
  let room = roomAt(p);
  if (room && !w.visited.includes(room.label) && (w.visited.push(room.label), sim.emit("aviso", p, room.label + " \xB7 " + w.visited.length + "/" + rooms.length + " interiores")), w.tick % 18 === 0)
    for (let e of w.enemies)
      e.hp && distance(p, e) < 12 && !p.scans.includes(e.type) && line(p, e, 0, w) && !crossing(p, e, w.doors) && p.scans.push(e.type);
  let home = distance(p, shelter) < 3 || atBase(p);
  home && checkIn(w, p);
  let indoorNow = indoor(p), wet = env.weather === "lluvia" || env.weather === "tormenta", near = w.enemies.filter((e) => e.hp > 0 && distance(e, p) < 8 && line(e, p, 0, w)).length, danger = near ? near * 3.9 + (p.hp < 55 ? 2 : 0) + (p.cells < 2 ? 2 : 0) : home ? -9 : -2.2, lit = p.light || w.effects.some((v2) => v2.kind === "flare" && distance(v2, p) < 9);
  !home && !lit && (env.light < 0.24 || w.blackout > w.tick) && (danger += 2.6), !home && p.infection > 30 && (danger += 1.3), p.energy < 18 && (danger += 1.2), p.breath && !near && (danger -= 3), p.relief > 0 && (danger -= (p.grey ? 12 : 17) / (1 + 0.24 * (p.tolerance - 1)), p.relief = Math.max(0, p.relief - dt4)), w.mode === "practice" && (p.hp = p.energy = 100, danger = -8), p.stress = clamp2(p.stress + dt4 * danger * (danger > 0 ? w.rules.stress : 1), 0, 100), p.stress >= 96 && !p.panic && (p.panic = 2.3, p.stress = 88, sim.emit("aviso", p, "P\xE1nico \xB7 busca un lugar tranquilo")), (p.stress > 75 || p.after > 0) && w.tick % 426 === 0 && (p.phantom = 2.3, w.tick % 852 === 0 && sim.emit("fantasma", {
    id: p.id,
    x: p.x + Math.sin(p.yaw + 1.9) * 3,
    z: p.z - Math.cos(p.yaw + 1.9) * 3
  }), sim.emit("eco", p, "\xABT\xFA ya has estado aqu\xED\u2026\xBB")), p.temperature += ((wet && !indoorNow && !home ? 12 : env.light * 6 + 18) - p.temperature) * dt4 * 0.022;
  let needs = (w.rules?.supplies ?? 1) * (p.role === "nomad" ? 0.7 : 1);
  p.hunger = clamp2(p.hunger + dt4 * 0.11 * needs, 0, 100), p.thirst = clamp2(p.thirst + dt4 * (p.running ? 0.29 : 0.16) * needs, 0, 100), p.fatigue = clamp2(p.fatigue + dt4 * (p.running ? 0.41 * w.rules.fatigue : home ? -0.75 : 0.07 * w.rules.fatigue), 0, 100), p.infection > 0 && (p.infection = Math.min(100, p.infection + dt4 * 0.032 * w.rules.infection)), p.infection > 68 && w.tick % 460 === 0 && (p.fatigue = Math.min(100, p.fatigue + 4), sim.noise(p, 7), sim.emit("tos", p, "La fiebre empeora")), p.hp > 1 && (p.hunger > 85 || p.thirst > 85) && (p.hp = Math.max(1, p.hp - dt4 * 0.3));
}

// game/movement.js
var dt2 = 1 / 30, num2 = (n) => Number.isFinite(n) ? clamp2(n, -1, 1) : 0, point = (p) => ({ x: p.x, z: p.z });
function movePlayer(world, p, c) {
  let stamina = (world.rules?.drain ?? 1) * (p.role === "courier" ? 0.68 : 1), x = num2(c.x), z = num2(c.z), norm = Math.hypot(x, z);
  c.run && c.runStart && !c.stance && !c.aim && (p.stance = 0, p.slide = 0), c.stance && (p.running && !p.jump && (p.slide = 0.46), p.stance = (p.stance + 1) % 3), c.jump && (p.jumpBuffer = 0.16), p.jumpBuffer > 0 && !p.jump && p.energy >= 14 * stamina && (p.jumpBuffer = 0, p.slide = 0, p.jump = 0.69, p.energy -= 14 * stamina, p.stance = 0), p.jumpBuffer = Math.max(0, (p.jumpBuffer || 0) - dt2), p.lean = num2(c.lean), p.jump = Math.max(0, p.jump - dt2), p.slide = Math.max(0, p.slide - dt2);
  let gear = equipment(p);
  p.energy <= 1 && (p.winded = !0), p.energy > 14 && (p.winded = !1);
  let run = p.running = !!(c.run && !p.winded && norm > 0.16 && !p.stance && !c.aim);
  p.moving = norm > 0.12;
  let speed = (p.slide ? 6.6 : run ? 5.4 : p.stance === 1 ? 1.88 : p.stance === 2 ? 1.1 : c.aim ? 2 : 2.9) * (p.hp < 30 ? 0.78 : 1) * gear.mobility * (world.rules?.stride || 1) * (world.mod?.velocidad || 1) * (localRule(world, p, "ritmo")?.factor || 1) * dt2 / Math.max(1, norm), sin = Math.sin(p.yaw), cos = Math.cos(p.yaw), old = point(p);
  move(p, (x * cos + z * sin) * speed, (x * sin - z * cos) * speed, world.doors, world), world.mode === "practice" && (p.x = clamp2(p.x, -6, 6), p.z = clamp2(p.z, -17.5, 16.5)), p.moving = distance(p, old) > 9e-3, p.moving || (p.running = !1);
  let drain = (p.fatigue > 75 ? 2 : 0) + (p.temperature < 15 ? 1 : 0) + (p.infection > 60 ? 3 : 0);
  return p.energy = clamp2(
    p.energy + (p.running ? (-16 - drain) * stamina : 9 * (world.rules?.recharge || 1) - drain) * dt2,
    0,
    Math.max(55, 100 - p.infection * 0.32)
  ), run;
}
function anticipate(w, p, c, bike) {
  if (!(!p.hp || w.pitch?.result || w.outbreak && locked(w, p.id))) {
    if (p.yaw += num2(c.lookX), p.pitch = clamp2(p.pitch + num2(c.lookY), w.pitch ? -1.22 : -1.2, w.pitch ? 1 : 1.2), p.riding && bike?.id === p.riding && !bike.pendingFall) {
      if (c.use || c.ride) return;
      bike.pendingFall = travelBike(w, bike, c, daylight(w, p).weather), p.x = bike.x, p.z = bike.z, p.moving = !!bike.speed, p.running = !1;
      let turn = Math.atan2(Math.sin(bike.yaw - p.yaw), Math.cos(bike.yaw - p.yaw));
      p.yaw += turn * (c.lookX ? 0.028 : 0.125);
    }
    if (!(p.riding || p.fair)) {
      if (!w.pitch) {
        let run = movePlayer(w, p, c);
        p.moving && !p.jump && (p.step = (p.step + (run ? 3.5 : p.stance ? 1.4 : 2.2) * dt2) % 1);
        return;
      }
      stepPitch(w, p, c, num2(c.x), num2(c.z));
    }
  }
}
function stepPitch(w, p, c, x, z, ai = !1) {
  if (w.pitch.result || w.tick < w.pitch.until)
    return p.moving = p.running = !1, !1;
  let norm = Math.hypot(x, z);
  p.moving = norm > 0.12, p.running = !!(p.moving && c.run && p.energy > 1), p.energy = clamp2((p.energy || 0) + dt2 * (p.running ? -12 : 8), 0, 100), p.jump = Math.max(0, p.jump - dt2), c.jump && !p.jump && (p.jump = 0.65), p.slide = Math.max(0, p.slide - dt2), c.stance && !p.slide && (p.slide = 0.4);
  let a = Math.sin(p.yaw), b = Math.cos(p.yaw), speed = (p.slide ? 8 : p.running ? 6.6 : ai ? 3.5 : 4.7) * (w.mod?.velocidad || 1) * dt2 / Math.max(1, norm);
  return p.x = clamp2(p.x + speed * (x * b + z * a), -11.52, 11.52), p.z = clamp2(p.z + speed * (x * a - z * b), -17.5, 17.5), !0;
}

// game/match.js
var step = 1 / 30;
function formation(p, index) {
  let team = index % 2;
  p.team = team, p.x = Math.floor(index / 2) * 3.2 * (index > 3 ? -1 : 1), p.z = team ? -6 : 6, p.yaw = team ? Math.PI : 0, p.pitch = -0.22, p.hp = 100, p.cooldown = p.kickBuffer = 0, p.passing = !1, p.running = p.moving = !1, p.energy = 100, delete p.kicked, p.stance = 0, p.slide = 0, p.jump = 0;
}
function lineUp(w, p, slot) {
  if (!w.pitch) return;
  let side = slot % 2;
  freeStart(p, side, Object.values(w.players).filter((q) => q.online && q !== p), Math.floor(slot / 2));
}
function freeStart(p, side, others, preferred = 0) {
  let z = side ? -6 : 6, places = [0, 3.2, -6.4, 6.4, -3.2, 9.6, -9.6];
  for (let k = 0; k < places.length; k++) {
    let x = places[(k + preferred) % places.length];
    if (!others.some((q) => Math.hypot(q.x - x, q.z - z) < 1.02)) {
      formation(p, side), p.x = x;
      return;
    }
  }
  formation(p, side);
}
function restart(w) {
  let match = w.pitch;
  match.score = [0, 0], match.timer = 0, match.started = !1, match.result = null, match.ball = { x: 0, z: 0, y: 0.27, vx: 0, vz: 0, vy: 0, roll: 0 }, match.until = w.tick + 36, match.control = null;
  let active = Object.values(w.players).filter((p) => p.online);
  active.forEach(formation), active.length === 1 ? (match.bot = { id: "portero", online: !0 }, formation(match.bot, 1)) : delete match.bot;
}
function football(sim, live) {
  let w = sim.state, m = w.pitch, b = m.ball, spec = w.mod;
  if (m.result) {
    for (let p of live) {
      let cmd = sim.commands.get(p.id);
      cmd?.seq != null && (p.seq = cmd.seq), p.moving = p.running = !1;
    }
    w.tick > m.until && restart(w);
    return;
  }
  let players = [...live];
  if (players.length > 1) {
    let teams = [[], []];
    players.forEach((p, i) => {
      p.team == null && formation(p, i), teams[p.team].push(p);
    });
    for (let side of [0, 1]) {
      let group = teams[side], other = teams[1 - side];
      for (; group.length > other.length + 1; ) {
        let p = group.pop();
        freeStart(p, 1 - side, players.filter((q) => q !== p)), other.push(p);
      }
    }
  }
  if (players.length === 1) {
    let team = players[0].team || 0;
    m.bot?.team !== 1 - team && (m.bot = { id: "portero", online: !0 }, formation(m.bot, 1 - team)), players.push(m.bot);
  } else delete m.bot;
  w.tick >= m.until && !m.started && (m.started = !!m.timer || Math.hypot(b.vx, b.vz) > 0.02 || live.some((p) => {
    let c = sim.commands.get(p.id);
    return c && (c.x || c.z || c.fire || c.echo || c.jump || c.use);
  })), m.started && w.tick >= m.until && m.timer++;
  for (let p of players) {
    let c = sim.commands.get(p.id) || {};
    c.seq != null && (p.seq = c.seq), p.team == null && formation(p, players.indexOf(p));
    let ai = p.id === "portero", dir = p.team ? 1 : -1, x = clamp2(c.x || 0, -1, 1), z = clamp2(c.z || 0, -1, 1);
    if (ai) {
      let own = -dir, attack = b.z * own > 1 || m.timer > 150 && Math.abs(b.z) < 7, targetZ = attack ? clamp2(b.z + b.vz * 0.135, -16.2, 16.2) : own * 9.5, targetX = attack ? clamp2(b.x + b.vx * 0.12, -11.1, 11.1) : b.x * 0.58;
      p.yaw = Math.atan2(targetX - p.x, p.z - targetZ), z = m.started && w.tick >= m.until ? clamp2(Math.hypot(targetX - p.x, targetZ - p.z) * 2, 0, 1) : 0;
    } else
      p.yaw += clamp2(c.lookX || 0, -1, 1), p.pitch = clamp2(p.pitch + (c.lookY || 0), -1.22, 1);
    if (!stepPitch(w, p, c, x, z, ai) || !m.started) continue;
    p.cooldown = Math.max(0, p.cooldown - step);
    let a = Math.sin(p.yaw), d = Math.cos(p.yaw);
    !ai && (c.fire || c.echo || c.use) ? (p.passing = !!c.echo, p.kickBuffer = 8, p.power = !!c.aim) : p.kickBuffer = Math.max(0, (p.kickBuffer || 0) - 1);
    let range = distance(p, b);
    if (!p.cooldown && range < (ai ? 1.18 : 1.75 + spec.balon * 0.14) && b.y < (p.jump ? 2.16 : 1.55) && (p.kickBuffer || ai)) {
      let pass = !ai && p.passing, power = ai ? 10.1 : pass ? 9.5 : p.power ? 20.5 : 15, yaw2 = ai ? Math.atan2(1.7 * Math.sin(w.tick * 0.17) - p.x, p.z - dir * 18) : p.yaw;
      if (pass) {
        let cost = 1 / 0;
        for (let peer of players) {
          if (peer === p || peer.team !== p.team) continue;
          let xp = peer.x - p.x, zp = peer.z - p.z, dist = Math.hypot(xp, zp), front = (xp * a - zp * d) / Math.max(1e-3, dist), value = (1 - front) * 12 + dist * 0.1;
          dist < 24 && front > 0.15 && value < cost && (yaw2 = Math.atan2(xp, -zp), cost = value);
        }
      }
      b.vx = Math.sin(yaw2) * power, b.vz = -Math.cos(yaw2) * power, b.vy = ai ? 2 : pass ? 1.05 : clamp2(2.6 + 5 * p.pitch + (p.jump ? 1.85 : 0), 1.25, 5.9), b.curve = ai || pass ? 0 : clamp2(c.x || 0, -1, 1) * 0.52, p.cooldown = ai ? 0.81 : 0.38, p.kickBuffer = 0, p.kicked = w.tick, b.last = p.id, b.lastTick = w.tick, m.control = null, sim.emit("balon", p);
    } else if (!ai && !p.cooldown && range < 1.17 && b.y < 0.82 && Math.hypot(b.vx, b.vz) < 8.7) {
      let offsetX = b.x - p.x, offsetZ = b.z - p.z;
      if (offsetX * a - offsetZ * d > -0.27 && p.moving) {
        let follow = p.running ? 1.06 : 0.91, carry = Math.max(0, z) * v / step;
        b.vx = a * carry + (a * follow - offsetX) * 10, b.vz = -d * carry + (-d * follow - offsetZ) * 10, b.curve = 0, m.control = p.id;
      } else if (range < 0.6) {
        let divisor = Math.max(1e-3, range);
        b.vx = offsetX / divisor * 2.7, b.vz = offsetZ / divisor * 2.7;
      }
    }
  }
  if (m.until > w.tick || !m.started) return;
  m.control && (!w.players[m.control] || distance(w.players[m.control], b) > 1.38) && (m.control = null);
  let radius2 = 0.24 * spec.balon;
  for (let k = 0; k < 3; k++) {
    let dt4 = step / 3;
    if (b.curve) {
      let da = b.curve * dt4, dx = b.vx;
      b.vx -= b.vz * da, b.vz += dx * da, b.curve *= 0.979;
    }
    b.x += b.vx * dt4, b.z += b.vz * dt4, b.y += b.vy * dt4, b.vy -= 9.81 * dt4 * spec.gravedad, b.roll += Math.hypot(b.vx, b.vz) * dt4 / radius2, b.y < radius2 && (b.y = radius2, b.vy = -b.vy * spec.rebote, b.vy < 0.2 && (b.vy = 0));
    let drag = Math.exp(-dt4 * (b.y <= radius2 ? 0.95 : 0.14));
    if (b.vx *= drag, b.vz *= drag, Math.abs(b.x) > 12 - radius2 && (b.x = Math.sign(b.x) * (12 - radius2), b.vx *= -0.75), Math.abs(b.z) >= 18 - radius2) {
      if (Math.abs(b.x) < 3.05 - radius2 && b.y < 2.6 - radius2) {
        let side = +(b.z > 0);
        m.score[side]++, m.until = w.tick + 69, sim.emit("gol", live[0] || b, side), Object.assign(b, { x: 0, z: 0, y: radius2, vx: 0, vz: 0, vy: 0 }), delete b.last, delete b.lastTick, b.curve = 0, m.control = null;
        let positions = [0, 0];
        players.forEach((p) => {
          let team = p.team;
          formation(p, 2 * positions[team]++ + team);
        });
        break;
      }
      b.z = Math.sign(b.z) * (18 - radius2), b.vz *= -0.74;
    }
  }
  (Math.max(...m.score) >= spec.objetivo || m.timer >= spec.minutos * 1800) && (m.result = m.score[0] === m.score[1] ? "Empate" : m.score[0] > m.score[1] ? "Gana Turquesa" : "Gana \xC1mbar", m.until = w.tick + 225);
}
function challenge(sim, players) {
  let w = sim.state;
  if (!w.mod || !["caceria", "expedicion", "ruta"].includes(w.mod.modo) || !players.length) return;
  let result = w.challenge ??= { progress: 0, districts: [], start: w.tick };
  if (result.end) return;
  let hunt = w.mod.modo === "caceria";
  if (w.mod.modo === "ruta") {
    let zone = w.mod.zonas[result.progress];
    if (zone && players.find((p) => localDistance(w.mod.mapa, zone, p) <= zone.radio)) {
      result.progress++;
      for (let player of players)
        sim.emit("aviso", player, zone.nombre + " \xB7 " + result.progress + "/" + w.mod.objetivo);
    }
  } else if (hunt) result.progress += sim.events.filter((e) => e.type === "baja").length;
  else
    for (let p of players) {
      let n = district(p);
      n && !result.districts.includes(n) && (result.districts.push(n), result.progress++);
    }
  if (result.progress >= w.mod.objetivo || w.tick - result.start > w.mod.minutos * 1800) {
    result.end = result.progress >= w.mod.objetivo ? "Superado" : "Tiempo agotado";
    for (let p of players)
      result.end === "Superado" && (p.credits += 180), sim.emit(
        "historia",
        p,
        w.mod.nombre + " \xB7 " + result.end + (result.end === "Superado" ? " \xB7 +180 CR" : "")
      );
  }
}

// net/server.js
import { createServer } from "node:http";
import { randomBytes as randomBytes3, randomInt } from "node:crypto";
import { WebSocketServer } from "ws";

// game/recon.js
var scanRadius = 12;
var deviceTypes = ["Sensor de movimiento", "C\xE1mara remota"];
function available(w) {
  return w.outbreak || w.pitch ? 0 : w.rules?.recon ?? 2;
}
function localUnit(w, p, kind) {
  return w.posts?.find((q) => q.owner === p.id && q.kind === kind);
}
function fieldOrder(sim, p, request) {
  let w = sim.state, say = (txt) => sim.emit("aviso", p, txt);
  if (!Number.isInteger(request) || request < 0 || request > 3) return;
  let kind = request % 2, name2 = deviceTypes[kind];
  if (available(w) <= kind) return say("Equipo desactivado para este mundo");
  if (p.riding || p.fair || p.jump || p.down || p.carried) return say("Despliega el equipo a pie");
  w.posts ??= [];
  let sensor = localUnit(w, p, kind);
  if (request >= 2)
    return sensor ? distance(p, sensor) > 2.7 || crossing(sensor, p, w.doors) || !line(sensor, p, 0, w) ? say("Ac\xE9rcate para recoger el equipo") : (w.posts.splice(w.posts.indexOf(sensor), 1), p.pickup = 0.49, say(name2 + " en la mochila")) : void 0;
  if (sensor && w.tick - sensor.at < 150) return say("Reubicaci\xF3n disponible en unos segundos");
  if (!sensor && w.posts.length >= 12) return say("La red de vigilancia est\xE1 completa");
  let x = Math.round((p.x + Math.sin(p.yaw) * 1.12) * 1e3) / 1e3, z = Math.round((p.z - Math.cos(p.yaw) * 1.12) * 1e3) / 1e3, at = { x, z };
  if (blocked(x, z, 0.27, w) || doorsBlock(x, z, w.doors) || !line(p, at, 0.16, w) || crossing(p, at, w.doors) || !w.mod?.mapa && !onLand(x, z) && !onBridge(x, z) || Math.abs(heightOf(at, w) - heightOf(p, w)) > 0.44 || w.posts.some((q2) => q2 !== sensor && distance(at, q2) < 0.58)) return say("Busca espacio libre a un metro de ti");
  if (sensor && distance(p, sensor) > 2.7 && w.mode !== "practice") {
    if (!(p.inventory.kit > 0)) return say("Recoge el equipo anterior o usa 1 pieza para reemplazarlo");
    p.inventory.kit--;
  }
  let q = { x, z, owner: p.id, kind, yaw: Math.round(p.yaw * 1e3) / 1e3, at: w.tick };
  sensor ? w.posts[w.posts.indexOf(sensor)] = q : w.posts.push(q), p.pickup = 0.55, sim.noise(q, 3.8), say(kind ? "C\xE1mara lista \xB7 abre Mochila y pulsa Ver c\xE1mara" : "Sensor activo \xB7 radio de " + scanRadius + " m");
}
function scan(w, s) {
  let nearest = 1 / 0, n = 0, dx = 0, dz = 0, y = heightOf(s, w) + 0.55;
  for (let e of w.enemies) {
    if (!e.hp || e.stagger || e.mode === "espera" || e.mode === "busca") continue;
    let d2 = (s.x - e.x) ** 2 + (s.z - e.z) ** 2;
    d2 > scanRadius * scanRadius || crossing(s, e, w.doors) || !line(s, e, 0, w) || overRidge(w, { x: s.x, z: s.z, y }, e, heightOf(e, w) + (e.crawl ? 0.33 : 1.04)) && (n++, d2 < nearest && (nearest = d2, dx = e.x - s.x, dz = e.z - s.z));
  }
  s.count = n, s.distance = n ? Math.max(1, Math.round(Math.sqrt(nearest))) : 0, s.bearing = n ? (Math.round(Math.atan2(dx, -dz) * 4 / Math.PI) + 8) % 8 : 0;
}
function sweep(sim) {
  let w = sim.state;
  for (let q of w.posts) {
    if (q.kind !== 0 || (w.tick - q.at) % 18 !== 0) continue;
    let old = q.count || 0;
    if (scan(w, q), q.count && (!old || q.count > old))
      for (let player of Object.values(w.players))
        player.online && player.hp && distance(player, q) <= 40 && sim.emit("radar", { ...q, id: player.id }, q.count);
  }
}

// game/infection/horde.js
var point2 = (p) => ({ x: p.x, z: p.z });
function direct(sim, p, c, spawn2) {
  let w = sim.state, o = w.outbreak, r = o.roles[p.id];
  if (c.summon && (r.next || 0) <= w.tick) {
    let existing = w.enemies.filter((e) => e.commander === p.id && e.hp), start = existing.length;
    for (let j = 0; j < 90 && existing.length < 4; j++) {
      let a = p.yaw + Math.PI + j * 2.399963, rad2 = 1.5 + j * 13 % 43 / 43 * 5.45, x = p.x + Math.sin(a) * rad2, z = p.z - Math.cos(a) * rad2, q = { x, z };
      if (blocked(x, z, 0.35, w) || !line(p, q, 0.32, w) || w.enemies.some((e) => e.hp && distance(e, q) < 0.9) || Object.values(w.players).some((h) => h.online && distance(h, q) < 1.44))
        continue;
      let v2 = spawn2(
        x,
        z,
        existing.length % 2 ? "corredor" : "errante",
        "m" + w.tick + "-" + p.id + "-" + existing.length
      );
      Object.assign(v2, {
        hp: existing.length % 2 ? 7 : 10,
        commander: p.id,
        tier: 0,
        lane: existing.length,
        mode: "caza",
        heading: Math.PI - p.yaw,
        cooldown: 0.6
      }), existing.push(v2), w.enemies.push(v2);
    }
    existing.length > start ? (r.next = w.tick + 690, r.order = "follow", sim.emit("aviso", p, "Manada reunida \xB7 " + existing.length + "/4")) : sim.emit("aviso", p, start === 4 ? "La manada est\xE1 completa" : "Necesitas m\xE1s espacio");
  }
  if (c.orderGo || c.orderHold || c.orderFollow) {
    if (r.order = c.orderGo ? "go" : c.orderHold ? "hold" : "follow", c.orderGo) {
      let target = point2(p), reach = Math.min(23, p.pitch < -0.075 ? 1.55 / -Math.tan(p.pitch) : 18);
      for (let i = 0.5; i < reach; i += 0.42) {
        let x = p.x + Math.sin(p.yaw) * i, z = p.z - Math.cos(p.yaw) * i;
        if (blocked(x, z, 0.39, w)) break;
        target = { x, z };
      }
      r.target = target;
    } else r.target = null;
    for (let e of w.enemies)
      e.commander === p.id && (e.guard = point2(e), e.route = null);
    sim.emit(
      "aviso",
      p,
      c.orderGo ? "Manada \xB7 Avanzar a la marca" : c.orderHold ? "Manada \xB7 Defender posici\xF3n" : "Manada \xB7 Seguir"
    );
  }
}
function march(sim, players) {
  let w = sim.state, o = w.outbreak, humans = players.filter((p) => !o.roles[p.id].z && exposed(w, p));
  for (let e of w.enemies) {
    if (!e.hp) continue;
    let leader = w.players[e.commander], r = o.roles[e.commander];
    if (!leader?.online || !r?.z) {
      e.hp = 0, e.fell = w.tick;
      continue;
    }
    if (e.cooldown = Math.max(0, e.cooldown - 1 / 30), e.stagger = Math.max(0, e.stagger - 1 / 30), e.stagger) continue;
    let hold = r.order === "hold", go = r.order === "go" && r.target, dir = leader.yaw + e.lane * Math.PI / 2 + 0.73, goal = hold ? e.guard || leader : go || leader, radius2 = hold ? 3.8 : go ? 7 : 13, best = radius2, target;
    for (let v2 of humans) {
      let d2 = distance(v2, e);
      d2 >= best || (go || hold) && distance(goal, v2) > radius2 || !line(e, v2, 0, w) || (target = v2, best = d2);
    }
    let dest = target || goal, d = distance(e, dest);
    if (target && best < (e.crawl ? 1.22 : 1.55)) {
      e.heading = Math.atan2(target.x - e.x, target.z - e.z), e.cooldown || (e.cooldown = 1.42, hurt(sim, target, e, e.crawl ? 5 : 9, e.crawl ? "piernas" : "torso")), e.mode = "ataca";
      continue;
    }
    if (!target && d < (hold ? 0.48 : go ? 1.75 : 2.55)) {
      e.mode = "espera";
      continue;
    }
    e.mode = "caza";
    let side = target ? Math.min(1, d * 0.22) : hold ? 0 : 1.06, flank = { x: dest.x + side * Math.sin(dir), z: dest.z - side * Math.cos(dir) };
    (!e.route || w.tick >= e.repath || distance(e, e.route) < 0.35) && (e.route = point2(waypoint(e, blocked(flank.x, flank.z, 0.32, w) ? dest : flank, w)), e.repath = w.tick + 9 + e.lane);
    let via = e.route || dest, dx = via.x - e.x, dz = via.z - e.z;
    for (let other of w.enemies)
      if (other !== e && other.hp) {
        let d2 = (other.x - e.x) ** 2 + (other.z - e.z) ** 2;
        if (d2 < 0.57) {
          let k = 0.12 / (d2 + 0.02);
          dx += (e.x - other.x) * k, dz += (e.z - other.z) * k;
        }
      }
    let rate = (e.crawl ? 0.95 : e.type === "corredor" ? 3.75 : 2.9) / 30 / Math.max(0.09, Math.hypot(dx, dz));
    e.heading = Math.atan2(dx, dz), move(e, dx * rate, dz * rate, w.doors, w);
  }
  w.enemies = w.enemies.filter((e) => e.hp || w.tick - e.fell < 50);
}

// game/infection/match.js
var bot = "patogeno", facing = (p, q) => Math.atan2(q.x - p.x, p.z - q.z), quota = (n) => Math.max(1, Math.round(n / 3));
function equip(p, i) {
  p.slot = i, p.cells = p.rounds[i] = slots[i].cap, p.stock[i] = slots[i].cap * 3, p.condition[i] = 100, p.swapping = p.reload = p.inspect = 0, p.aim = p.held = !1;
}
function birth(w, p, z, slot, first = !1) {
  let m = w.mod.mapa, o = w.outbreak, base = fromLocal(m, m.inicio), old = o.roles[p.id];
  delete p.route;
  let r = o.roles[p.id] = {
    z,
    born: w.tick,
    next: old?.next || 0,
    order: "follow",
    safe: first ? 0 : w.tick + 48,
    deaths: old?.deaths || 0,
    turns: old?.turns || 0
  }, a = m.inicio.giro * Math.PI / 180, lateral = (slot % 2 ? 1 : -1) * Math.ceil(slot / 2) * 1.46, depth = z ? Math.min(m.lado * 0.35, first ? 14 : 20) : 0, q = placeClear(
    w,
    base,
    base.x + depth * Math.sin(a) + lateral * Math.cos(a),
    base.z - depth * Math.cos(a) + lateral * Math.sin(a),
    Object.values(w.players).filter((v2) => v2 !== p && v2.online)
  );
  Object.assign(p, q, {
    hp: 100,
    energy: 100,
    stress: 0,
    stance: 0,
    jump: 0,
    slide: 0,
    lean: 0,
    infection: 0,
    shield: 0,
    down: 0,
    light: !1,
    cooldown: 0,
    aim: !1,
    running: !1,
    moving: !1,
    swapping: 0,
    yaw: a + (z ? Math.PI : 0),
    pitch: -0.045
  });
  let primary = slots[w.rules.primary]?.cap ? w.rules.primary : 0;
  p.wheel = z ? [3, 3, 3, 3] : [primary, 1, 2, 3];
  for (let i of p.wheel)
    p.rounds[i] = slots[i].cap, p.stock[i] = slots[i].cap * 3;
  equip(p, z ? 3 : primary), r.gun = !z;
}
function begin(w, players) {
  let o = w.outbreak;
  o.round++, o.start = w.tick, o.until = w.tick + w.mod.minutos * 1800, o.result = null, o.finish = null, o.roles = {}, o.guns = [], w.enemies = [], w.parts = [], w.drops = [], w.marks = [];
  let ip = quota(players.length), start = (players.length - ip + o.round - 1 + (w.coop && players[1].id !== bot ? w.seed : 0)) % players.length;
  for (let [i, p] of players.entries()) {
    let z = (i - start + players.length) % players.length < ip;
    birth(w, p, z, i, !0);
  }
  let m = w.mod.mapa, a = fromLocal(m, m.inicio), yaw2 = m.inicio.giro * Math.PI / 180;
  for (let [dx, dz, slot] of [
    [-1.6, 4, 2],
    [1.5, 9, 1],
    [-1.3, 14, 0],
    [0.9, 22, 6]
  ]) {
    let q = placeClear(
      w,
      a,
      a.x + dz * Math.sin(yaw2) + dx * Math.cos(yaw2),
      a.z - dz * Math.cos(yaw2) + dx * Math.sin(yaw2),
      [...o.guns, ...players]
    );
    o.guns.push({ ...q, slot, ready: 0 });
  }
}
function roster(sim) {
  let w = sim.state, o = w.outbreak, players = Object.values(w.players).filter((p) => p.online && p.id !== bot);
  if (!players.length) return [];
  let reserved = Object.values(w.players).filter((p) => p.id !== bot && !p.online && o.roles[p.id]), lacks = (z) => reserved.some((p) => o.roles[p.id].z === z) && !players.some((p) => o.roles[p.id]?.z === z), substitute = lacks(!0) ? !0 : lacks(!1) ? !1 : null;
  if (players.length === 1 || substitute !== null) {
    let ai = w.players[bot] || sim.join(bot);
    ai.nickname = "Simulador", ai.online = !0, players.push(ai);
  } else delete w.players[bot];
  let seen = new Set(players.map((p) => p.id)), f = o.finish;
  f && (!seen.has(f.attacker) || !seen.has(f.target)) && (o.finish = null);
  for (let id in o.roles) w.players[id] || delete o.roles[id];
  if (!o.round || !Object.keys(o.roles).length || o.result && w.tick >= o.next) begin(w, players);
  else if (!o.result) {
    substitute !== null && o.roles[bot]?.z !== substitute && birth(w, w.players[bot], substitute, players.length - 1);
    let count = players.filter((p) => o.roles[p.id]?.z).length;
    for (let [i, p] of players.entries())
      if (!o.roles[p.id]) {
        let z = count < quota(players.length);
        birth(w, p, z, i), z && count++;
      }
    count || birth(w, players.at(-1), !0, players.length - 1), players[1].id === bot && o.roles[players[0].id].z && o.roles[bot].z && o.roles[players[0].id].turns === 0 && birth(w, players[1], !1, 1);
  }
  return players;
}
function route(v2) {
  return { x: v2.x, z: v2.z };
}
function botInput(w, p, players) {
  let o = w.outbreak, r = o.roles[p.id], q = players.find((q2) => q2.id !== bot && o.roles[q2.id]?.z !== r.z && !locked(w, q2.id));
  if (!q) return {};
  (!p.route || w.tick % 11 === 0 || distance(p, p.route) < 0.45) && (p.route = route(waypoint(p, q, w)));
  let direct2 = line(p, q, 0, w), yaw2 = facing(p, direct2 ? q : p.route || q);
  p.yaw = yaw2, p.pitch = -0.048;
  let d = distance(p, q);
  if (r.z) {
    let ready = direct2 && w.tick >= (r.swingUntil || 0) && w.tick >= (o.roles[q.id].safe || 0) && !p.cooldown, bite = ready && d <= 1.55;
    return {
      z: !direct2 || d > 1.17 ? 1 : 0,
      fire: ready && !bite && d <= 1.84,
      infect: bite,
      summon: w.tick % 750 === 325
    };
  }
  return direct2 && (p.pitch = Math.max(-0.95, Math.min(0.94, Math.atan2(heightOf(q, w) - heightOf(p, w) - 0.28 - q.stance * 0.45, Math.max(d, 1))))), {
    z: !direct2 || d > 8 ? 1 : d < 2 ? -1 : 0,
    x: direct2 ? Math.sin(w.tick * 0.035) * 0.49 : 0,
    fire: w.tick % 26 === 0 && direct2,
    reload: !p.cells && !p.reload,
    finish: q.hp <= weak && d < 2
  };
}
function startFinish(w, p) {
  let o = w.outbreak, q = nearbyEnemy(w, p, 2.4, !0);
  if (o.finish || !q || p.swapping || p.reload) return !1;
  p.yaw = facing(p, q), q.yaw = p.yaw + Math.PI;
  for (let v2 of [p, q])
    v2.stance = v2.jump = v2.slide = v2.reload = v2.swapping = v2.lean = 0, v2.moving = v2.running = v2.held = v2.aim = !1;
  return o.finish = {
    attacker: p.id,
    target: q.id,
    start: w.tick,
    end: w.tick + duration,
    hit: w.tick + blow,
    slot: p.slot,
    yaw: p.yaw
  }, !0;
}
function act2(sim, p, c, players, spawn2) {
  let w = sim.state, o = w.outbreak, r = o.roles[p.id];
  if (c.seq != null && (p.seq = c.seq), r.revive && w.tick >= r.revive && birth(w, p, r.z, players.indexOf(p)), locked(w, p.id)) return;
  p.id === bot && (c = botInput(w, p, players));
  let role = o.roles[p.id];
  if (anticipate(w, p, c), c.light && (p.light = !p.light), c.claim && !nearGun(w, p) && sim.emit("aviso", p, "Ac\xE9rcate a un arma"), c.claim || c.use) {
    let g2 = nearGun(w, p);
    if (g2) {
      equip(p, g2.slot), g2.loose ? o.guns.splice(o.guns.indexOf(g2), 1) : g2.ready = w.tick + 540, role.gun = !0, sim.emit("aviso", p, slots[p.slot].title + (role.z ? " \xB7 Pulso inestable" : " \xB7 Equipada"));
      return;
    }
  }
  if (!role.z && (c.finish || c.use) && startFinish(w, p)) return;
  if (role.z) {
    if (direct(sim, p, c, spawn2), c.infect || c.fire && !role.gun) {
      if (p.cooldown = Math.max(0, p.cooldown - 1 / 30), (role.swingUntil || 0) > w.tick || p.cooldown) return;
      role.swing = w.tick, role.swingUntil = w.tick + (c.infect ? 32 : 21);
      let q = nearbyEnemy(w, p, c.infect ? 1.57 : 1.9);
      if (!q) return;
      if (c.infect)
        if (q.infection = clamp2(q.infection + 35, 0, 100), sim.emit("aviso", q, "Contagio \xB7 " + q.infection + " %"), sim.emit("aviso", p, "Mordisco \xB7 " + q.infection + " %"), q.infection >= 100) {
          role.turns++, dropGun(w, q);
          let pos2 = { x: q.x, z: q.z, yaw: q.yaw };
          birth(w, q, !0, players.indexOf(q)), Object.assign(q, pos2), sim.emit("aviso", q, "Te has unido a la manada");
        } else hurt(sim, q, p, 6);
      else hurt(sim, q, p, 26);
      return;
    }
    if (!role.gun) return;
    if (!p.cells && !p.stock[p.slot]) {
      equip(p, 3), role.gun = !1;
      return;
    }
  }
  let clean2 = { ...c, select: role.z ? void 0 : c.select, buy: void 0, quick: void 0 };
  combat(sim, p, clean2, 1 / 30), p.held = !!clean2.fire;
}
function infectionStep(sim, spawn2) {
  let w = sim.state, o = w.outbreak;
  w.sounds = w.sounds.filter((s) => s.until > w.tick), w.effects = w.effects.filter((s) => s.until > w.tick);
  let players = roster(sim);
  if (!players.length) return;
  if (o.result) {
    for (let p of players) p.seq = sim.commands.get(p.id)?.seq ?? p.seq;
    return;
  }
  let f = o.finish;
  if (f && w.tick === f.hit) {
    let target = w.players[f.target], p = w.players[f.attacker];
    sim.emit(f.slot === 3 ? "caida" : "disparo", p, f.slot), hurt(sim, target, p, 100, f.slot === 3 || f.slot === 1 ? "cabeza" : "torso", !0);
  }
  f && w.tick >= f.end && (o.finish = null);
  for (let p of players) act2(sim, p, sim.commands.get(p.id) || {}, players, spawn2);
  advanceParts(sim), march(sim, players);
  let lost = players.every((p) => o.roles[p.id].z);
  if (!o.finish && (lost || w.tick >= o.until)) {
    o.result = lost ? "infectados" : "humanos", o.next = w.tick + 138, o.score[Number(lost)]++;
    for (let p of players) p.moving = p.running = p.held = !1;
  }
}

// net/team.js
function canHelp(w, p, v2) {
  return p && p.hp > 0 && v2 && v2.hp === 0 && v2.online && v2.down > w.tick && distance(p, v2) <= 2.24 && line(p, v2, 0, w) && !crossing(p, v2, w.doors);
}
function marker(w, p, mode) {
  let o = { x: p.x, z: p.z };
  if (mode !== "help")
    for (let i = 1; i <= 38; i++) {
      let x = p.x + Math.sin(p.yaw) * i * 0.55, z = p.z - Math.cos(p.yaw) * i * 0.55;
      if (blocked(x, z, 0.25, w) || crossing(p, { x, z }, w.doors)) break;
      o.x = x, o.z = z;
    }
  return { ...o, id: p.id, mode, until: w.tick + 360 };
}
function recover(room) {
  let sim = room.sim, w = sim.state;
  for (let member of room.members.values()) {
    let p = w.players[member.id];
    if (!p.online || p.hp > 0) continue;
    if (p.riding) {
      let b = w.bikes?.find((b2) => b2.id === p.riding && b2.rider === p.id);
      b && (b.rider = null, steadyVehicle(b)), p.riding = null;
    }
    p.down || (p.down = w.tick + 30 * (w.rules?.recovery || 20), p.revive = 0, room.team.push(marker(w, p, "help")), sim.emit("auxilio", p));
    let saved = [...room.members.values()].some(
      (m) => m.id !== p.id && m.help && m.active && canHelp(w, w.players[m.id], p)
    );
    p.revive = saved ? (p.revive || 0) + 1 : 0;
    let required = 30 * (w.rules?.rescue || 2);
    if (p.revive >= required || p.down <= w.tick) {
      let rescue = p.revive >= required;
      rescue || Object.assign(p, {
        ...spawnPoint(w, member.slot, !0, p),
        pitch: 0,
        infection: 0,
        thirst: 9,
        hunger: 5,
        fatigue: 0,
        temperature: 22
      }), Object.assign(p, {
        hp: rescue ? 55 : 85,
        stress: 32,
        shield: 5,
        energy: 70,
        down: 0,
        revive: 0,
        consume: 0,
        reload: 0,
        swapping: 0,
        jump: 0,
        stance: 0,
        held: !1,
        panic: 0
      }), room.team = room.team.filter((a) => a.id !== p.id), sim.emit("vuelve", p, rescue ? "rescate" : "refugio");
    }
  }
  room.team = room.team.filter((a) => a.until > w.tick);
}
var parcels = { water: "Agua", food: "Raci\xF3n", bandage: "Venda", wood: "Madera" };
function canGive(w, p, q) {
  return !!(w.coop && !w.pitch && p && q && p.id !== q.id && p.hp && q.hp && p.online && q.online && !p.riding && !p.fair && !q.riding && !q.fair && distance(p, q) <= 3.2 && line(p, q, 0, w) && !crossing(p, q, w.doors));
}
function supplyTo(sim, p, c) {
  if (!Object.hasOwn(parcels, c.give)) return !1;
  let w = sim.state, q = w.players[c.recipient], notice = (text) => sim.emit("aviso", p, text);
  if (!canGive(w, p, q))
    return notice("Ac\xE9rcate a tu compa\xF1ero para entregar el objeto."), !1;
  let item = c.give, src = item === "wood" ? p : p.inventory, dst = item === "wood" ? q : q.inventory;
  return src[item] >= 1 ? (dst[item] || 0) >= (item === "wood" ? 999 : 50) ? (notice("Tu compa\xF1ero no tiene espacio."), !1) : (src[item]--, dst[item] = (dst[item] || 0) + 1, p.pickup = q.pickup = 0.4, notice("Entregado \xB7 " + parcels[item]), sim.emit("aviso", q, "Has recibido \xB7 " + parcels[item]), !0) : (notice("Ya no queda " + parcels[item].toLowerCase()), !1);
}

// game/hunt.js
function veiled(e, p, effects) {
  let x = p.x - e.x, z = p.z - e.z, length = x * x + z * z;
  if (length < 3.24) return !1;
  for (let cloud of effects) {
    if (cloud.kind !== "smoke") continue;
    let a = cloud.x - e.x, b = cloud.z - e.z, k = clamp2((a * x + b * z) / length, 0, 1);
    if ((a - k * x) ** 2 + (b - k * z) ** 2 < 4.2 ** 2) return !0;
  }
  return !1;
}
function sightTarget(w, e, live, sight, env) {
  let tracking = e.mode === "caza", dusk = env.light < 0.24, sky = env.weather === "niebla" ? 0.65 : env.weather === "tormenta" ? 0.76 : env.weather === "lluvia" ? 0.88 : 1, base = (tracking ? Math.max(sight, 17) : sight) * w.rules.vision * sky, stalk = e.type === "acechador" || e.type === "rastreador", sn = Math.sin(e.heading), cs = Math.cos(e.heading), best = 1 / 0, seen;
  for (let p of live) {
    if (!p.hp || p.fair) continue;
    let dx = p.x - e.x, dz = p.z - e.z, d2 = dx * dx + dz * dz;
    if (d2 >= best || d2 > base * base * 2.9) continue;
    let d = Math.sqrt(d2);
    if (!tracking && d > 2.45 && dx * sn + dz * cs < d * 0.14) continue;
    let dazzled = p.light && -dx * Math.sin(p.yaw) + dz * Math.cos(p.yaw) > d * 0.83, pose = p.running ? 1.12 : 1 - (p.stance || 0) * 0.18, light = dazzled ? 1.48 : p.light ? 1.06 : dusk ? stalk ? 0.94 : 0.68 : 1;
    d > base * pose * light || d > 2.08 && veiled(e, p, w.effects) || crossing(e, p, w.doors) || !line(e, p, 0, w) || (w.mod?.mapa || p.x > 116 || e.x > 116 || p.x < -119 || e.x < -119) && !overRidge(w, { x: e.x, z: e.z, y: heightOf(e, w) + (e.crawl ? 0.5 : 1.55) }, p, heightOf(p, w) + 1.4 - (p.stance || 0) * 0.45) || (best = d2, seen = p);
  }
  return seen;
}
var windupTicks = (e) => e.crawl ? 15 : e.type === "corredor" ? 8 : e.type === "blindado" ? 17 : e.type === "mutado" ? 16 : e.type === "febril" ? 10 : 12, attackReach = (e) => e.crawl ? 1.03 : e.type === "mutado" ? 1.43 : 1.17;
function accessible(w, e, v2, range) {
  return !!v2.hp && !v2.fair && (v2.x - e.x) ** 2 + (v2.z - e.z) ** 2 <= range * range && !crossing(e, v2, w.doors) && line(e, v2, 0, w);
}
function windup(sim, e, live) {
  let w = sim.state, reach = attackReach(e);
  if (e.windup) {
    if (w.tick < e.windup) return !0;
    let v2 = live.find((q) => q.id === e.attackId);
    if (e.windup = 0, e.attackId = null, v2 && accessible(w, e, v2, reach + 0.17)) {
      let dx = v2.x - e.x, dz = v2.z - e.z;
      if (dx * Math.sin(e.heading) + dz * Math.cos(e.heading) >= Math.hypot(dx, dz) * 0.33) return v2;
    }
    return e.cooldown = 0.62, !0;
  }
  if (e.cooldown) return !1;
  let best = 1 / 0, near;
  for (let p of live) {
    let d2 = (p.x - e.x) ** 2 + (p.z - e.z) ** 2;
    d2 < best && accessible(w, e, p, reach) && (best = d2, near = p);
  }
  return near ? (e.heading = Math.atan2(near.x - e.x, near.z - e.z), e.windup = w.tick + windupTicks(e), e.attackId = near.id, e.memory = Math.max(1.13, e.memory || 0), sim.emit("amago", e, e.type), !0) : !1;
}
function breakAttack(e) {
  e.windup && (e.windup = 0, e.attackId = null, e.cooldown = Math.max(0.31, e.cooldown || 0));
}

// game/herd.js
function herd(sim, e, players, i, step2) {
  let w = sim.state, smart = ["mutado", "rastreador", "acechador"].includes(e.type);
  for (let o of w.structures || []) {
    if (o.k < 16 || o.k > 19 || o.ready > w.tick) continue;
    let area = [2.46, 4.8, 8, 2.46][o.k - 16];
    if (Math.abs(o.x - e.x) > area || Math.abs(o.z - e.z) > area) continue;
    let d = distance(o, e);
    if (o.k === 17 || o.k === 18) {
      if (d > area || !line(o, e, 0, w)) continue;
      let alert = o.k === 17;
      if (o.ready = w.tick + (alert ? 300 : 510), alert)
        for (let p2 of players) {
          let dx = o.x - p2.x, dz = o.z - p2.z, dir = ["N", "NE", "E", "SE", "S", "SO", "O", "NO"][(Math.round(Math.atan2(dx, -dz) * 4 / Math.PI) + 8) % 8];
          sim.emit("alarma", p2, "Sensor \xB7 " + dir + " \xB7 " + Math.round(distance(o, p2)) + " m");
        }
      else {
        sim.noise(o, 32, !0), w.effects.push({ kind: "lure", x: o.x, z: o.z, until: w.tick + 186 });
        let owner = players.find((p2) => p2.id === o.owner);
        owner && sim.emit("aviso", owner, "Baliza activa \xB7 6 s");
      }
      --o.life <= 0 && w.structures.splice(w.structures.indexOf(o), 1);
      continue;
    }
    if (d < 0.76 && o.k === 19)
      return e.slowUntil = w.tick + 145, e.trip = 0.52, o.ready = w.tick + 135, --o.life <= 0 && w.structures.splice(w.structures.indexOf(o), 1), sim.emit("golpe", o), w.effects.push({ kind: "stun", x: o.x, z: o.z, until: w.tick + 7 }), !0;
    if (d < 0.76) {
      if (e.hp = Math.max(0, e.hp - 9), e.stagger = 1.16, e.hurtAt = w.tick, !e.hp) {
        e.fell = w.tick;
        let p2 = players.find((p3) => p3.id === o.owner);
        p2 && (p2.kills++, sim.emit("baja", p2, "Pulso defensivo"));
      }
      return o.ready = w.tick + 210, --o.life <= 0 && w.structures.splice(w.structures.indexOf(o), 1), sim.noise(o, 14, !0), sim.emit("estallido", o, "Pulso de defensa"), w.effects.push({ kind: "stun", ...o, until: w.tick + 16 }), !0;
    }
    if (smart && d < 2.39 && e.way && distance(e.way, o) < distance(e.way, e)) {
      let a = Math.atan2(e.x - o.x, e.z - o.z);
      for (let s of [i % 2 ? 1 : -1, i % 2 ? -1 : 1]) {
        let v2 = { x: o.x + 1.91 * Math.sin(a + s * 0.81), z: o.z + 1.91 * Math.cos(a + s * 0.81) };
        if (!(blocked(v2.x, v2.z, 0.34, w) || !line(e, v2, 0.31, w)))
          return e.heading = Math.atan2(v2.x - e.x, v2.z - e.z), move(e, Math.sin(e.heading) * step2 * 2.2, Math.cos(e.heading) * step2 * 2.2, w.doors, w), e.avoidAt = w.tick, !0;
      }
      return e.mode = "busca", e.scan = e.heading, e.memory = 0.7, !0;
    }
  }
  if (!e.way) return !1;
  if ((w.tick + i) % 12 === 0) {
    let barrier = obstacleAt(w, e.x + 0.48 * Math.sin(e.heading), e.z + 0.48 * Math.cos(e.heading), 0.32);
    barrier && (!e.bash || e.bash < w.tick) && (e.bash = w.tick + 48, barrier.life -= e.type === "mutado" ? 3 : 1, sim.emit("golpe", barrier), barrier.life <= 0 && (w.structures.splice(w.structures.indexOf(barrier), 1), sim.emit("rotura", barrier)));
  }
  if (w.rules?.hive === 0 || (w.tick + i) % (w.rules?.hive === 2 ? 6 : 10) !== 0 || e.mode !== "caza") return !1;
  let p = players.find((q) => q.hp && distance(q, e) < 12 && line(q, e, 0.02, w));
  if (e.flank = null, !p || distance(e, p) < 2.21 || i % 3 === 0 || w.enemies.filter((o) => o.hp && o.mode === "caza" && distance(o, p) < 10).length < 2) return !1;
  let sign = i % 3 === 1 ? 1 : -1;
  for (let a of [1.32, 2.1, 0.84]) {
    let v2 = { x: p.x + Math.sin(p.yaw + a * sign) * 1.69, z: p.z - Math.cos(p.yaw + a * sign) * 1.69 };
    if (!blocked(v2.x, v2.z, 0.34, w) && line(e, v2, 0.26, w)) {
      e.flank = v2;
      break;
    }
  }
  return !1;
}

// game/population.js
var bands = [
  [-87, -45, "astillero"],
  [-74, -24, "astillero"],
  [-89, 13, "astillero"],
  [-60, -36, "bosque"],
  [17, -63, "bosque"],
  [0, -33, "bosque"],
  [70, -36, "bosque"],
  [87, -56, "bosque"],
  [93, -17, "bosque"],
  [122, 14, "roca"],
  [154, 8, "roca"],
  [186, 18, "roca"],
  [69, 31, "astillero"],
  [55, 62, "bosque"],
  [26, 54, "feria"],
  [-13, 47, "feria"],
  [-21, 76, "feria"],
  [-55, 39, "bosque"],
  [-97, 35, "astillero"],
  ...rooms.slice(8, 12).map((o) => [o.x + 1.6, o.z - 2.9, "interior"]),
  ...caves.map((o) => [o.x, o.z, "roca"]),
  ...westernRooms.filter((r, i) => r.main || i % 3 !== 0).map((o) => [o.x + 1.6, o.z - 2.9, "interior"]),
  ...westernSites.map((o, i) => [o.x, o.z + 9, ["astillero", "bosque", "feria", "roca"][i % 4]])
], pools = {
  astillero: ["errante", "blindado", "silbador", "reptante"],
  bosque: ["rastreador", "corredor", "errante", "acechador"],
  feria: ["gritador", "errante", "imitador", "febril"],
  interior: ["acechador", "durmiente", "imitador", "reptante"],
  roca: ["durmiente", "reptante", "mutado", "errante"]
};
function populate(w, spawn2) {
  if (["practice", "free"].includes(w.mode)) return;
  let density = w.rules.density;
  if (density === 0) {
    w.enemies = [];
    return;
  }
  let rng = w.seed + 721, rnd = () => (rng = Math.imul(rng, 1664525) + 1013904223 >>> 0) / 4294967296, valid = (x, z) => !blocked(x, z, 0.44) && !doorsBlock(x, z, w.doors) && distance({ x, z }, shelter) > 8.2 && !w.enemies.some((e) => Math.hypot(e.x - x, e.z - z) < 1.76), place = (e, center, close = !1) => {
    for (let n = 0; n < 28; n++) {
      let a = 6.283 * rnd(), r = close && n === 0 ? 0 : 1.9 + rnd() * (n < 12 ? 2.45 : 5.7), x = center.x + Math.sin(a) * r, z = center.z + Math.cos(a) * r;
      if (valid(x, z))
        return e.x = x, e.z = z, close || (e.heading = rnd() * Math.PI * 2), w.enemies.push(e), !0;
    }
    return !1;
  }, old = w.enemies;
  w.enemies = [];
  for (let i = 0; i < old.length; i++) {
    let e = old[i];
    density < 1 && i > 0 && i % 2 === 1 || place(e, e, !0);
  }
  for (let [i, [x, z, group]] of bands.entries()) {
    let count = density < 1 ? 1 : (i % 4 === 0 ? 1 : 2) + (density > 1 ? 1 : 0);
    for (let j = 0; j < count; j++) {
      let k = pools[group][(i + j + Math.floor(rnd() * 3)) % 4];
      place(spawn2(x, z, k, "b" + i + "-" + j), { x, z }, j === 0);
    }
  }
  if (density > 1)
    for (let i = 1; i < old.length; i += density > 1.6 ? 1 : 2)
      place(spawn2(old[i].x, old[i].z, i % 2 ? "errante" : "reptante", "d" + i), old[i]);
}
function warnNeighbors(w, e, last) {
  if (w.rules.hive === 0 || e.alertAt != null && w.tick - e.alertAt < 210) return;
  e.alertAt = w.tick;
  let count = 0;
  for (let other of w.enemies)
    if (!(e === other || !other.hp || other.type === "durmiente" || !["espera", "ronda"].includes(other.mode) || distance(e, other) > 6.3 * (w.rules.hive || 1) || !line(e, other, 0, w) || crossing(e, other, w.doors)) && (other.mode = "investiga", other.way = null, other.target = { x: last.x, z: last.z }, other.memory = 5.5, other.searchDuration = 3.4, other.alertAt = w.tick, other.rush = other.type === "corredor", ++count === 2 * (w.rules.hive || 1)))
      break;
}

// game/simulation.js
var HZ = 30, dt3 = 1 / HZ, point3 = (p) => ({ x: p.x, z: p.z });
function spawn(x, z, type, id) {
  return {
    id: "i" + id,
    x,
    z,
    type,
    hp: kinds[type][0],
    heading: 0,
    crawl: type === "reptante",
    mode: "espera",
    memory: 0,
    target: null,
    cooldown: 0,
    stagger: 0,
    call: 0,
    tier: 4
  };
}
function newWorld(mode = "campaign", seed = 0, rules) {
  let practice = mode === "practice", spawns = practice ? [
    [0, 3, "errante"],
    [-2, -3, "blindado"],
    [2, -8, "corredor"]
  ] : [
    [0, 1, "errante"],
    [4, -14, "corredor"],
    [-5, -7, "errante"],
    [-1.5, -16, "errante"],
    [11, 1, "acechador"],
    [22, -14, "durmiente"],
    [28, -8, "errante"],
    [31, 0, "gritador"],
    [30, 9, "imitador"],
    [39, 0.5, "durmiente"],
    [46, -14, "corredor"],
    [59, 2, "acechador"],
    [61, 10, "errante"],
    [60, -10, "blindado"],
    [57, -15, "gritador"],
    [-10, -15, "corredor"],
    [-17, 2, "acechador"],
    [-27, 6, "imitador"],
    [-29, -3, "blindado"],
    [-32, -11, "errante"],
    [-34, 11, "durmiente"],
    [-41, 1, "acechador"],
    [-49, -14, "gritador"],
    [-60, 13, "corredor"],
    [-60, 5, "errante"],
    [-62, -5, "blindado"],
    [-60, -12, "mutado"],
    [-58, -15, "corredor"]
  ];
  if (!practice && mode !== "free")
    for (let [i, s] of sites.entries())
      spawns.push([
        s.x - 2.7,
        s.z + 2.7,
        [
          "reptante",
          "acechador",
          "durmiente",
          "rastreador",
          "febril",
          "corredor",
          "imitador",
          "acechador"
        ][i]
      ]), spawns.push([
        s.x,
        s.z - 7.5,
        ["silbador", "rastreador", "febril", "silbador", "blindado", "gritador", "reptante", "errante"][i]
      ]);
  let w = {
    version: 3,
    rules: normalizeRules(rules),
    seed,
    mode,
    chapter: 0,
    tick: 0,
    players: {},
    taken: [],
    sounds: [],
    effects: [],
    doors: barriers(),
    marks: [],
    won: !1,
    choice: null,
    ending: null,
    rest: 0,
    upgrades: [],
    stash: {},
    blackout: 0,
    lastFight: 0,
    nextEvent: 960 + seed % 380,
    eventIndex: 0,
    enemies: (mode === "free" ? [] : spawns).map(([x, z, k], i) => spawn(x, z, k, i))
  };
  if (migrate(w), populate(w, spawn), !practice) {
    let origin = arrival(w.rules.region);
    w.rules.events && (w.nextEvent = Math.round(w.nextEvent / w.rules.events)), w.enemies = w.enemies.filter((e) => distance(e, origin) > w.rules.safety), w.enemies.forEach((e, i) => adaptWild(w, e, i));
  }
  return w;
}
var Authority = class {
  constructor(state = newWorld()) {
    if (!state.players || !Array.isArray(state.enemies)) throw Error("Versi\xF3n de guardado incompatible");
    migrate(state), this.state = state, this.commands = /* @__PURE__ */ new Map(), this.events = [];
  }
  join(id) {
    let players = this.state.players;
    if (!/^[a-z][a-z0-9-]{0,20}$/.test(id) || id in Object.prototype) throw Error("ID inv\xE1lido");
    if (!players[id]) {
      if (Object.keys(players).length >= 8) throw Error("Partida llena");
      players[id] = {
        id,
        x: Object.keys(players).length * 0.65,
        z: 13,
        yaw: 0,
        pitch: 0,
        hp: 100,
        energy: 100,
        stress: 15,
        seq: -1,
        tolerance: 0,
        relief: 0,
        consume: 0,
        light: !1,
        charge: 100,
        step: 0,
        moving: !1,
        stance: 0,
        jump: 0,
        slide: 0,
        lean: 0,
        hunger: 5,
        thirst: 9,
        fatigue: 0,
        infection: 0,
        temperature: 22,
        panic: 0,
        after: 0,
        shield: 0,
        phantom: 0,
        pickup: 0,
        carried: null,
        wood: 8,
        fuel: 1,
        explored: [0],
        toss: 0,
        noise: 0,
        journal: [],
        scans: [],
        config: {},
        ...initKit(this.state.mode === "practice")
      }, startPlayer(this.state, players[id], Object.keys(players).length - 1);
    }
    return players[id].team == null && lineUp(this.state, players[id], Object.keys(players).indexOf(id)), players[id].online = !0, players[id];
  }
  leave(id) {
    this.state.players[id].online = !1, this.commands.delete(id);
  }
  input(id, cmd) {
    let p = this.state.players[id];
    return !p?.online || !Number.isSafeInteger(cmd.seq) || cmd.seq <= (this.commands.get(id)?.seq ?? p.seq) ? !1 : (this.commands.set(id, cmd), !0);
  }
  snapshot() {
    return JSON.stringify(this.state);
  }
  relevant(id, radius2 = 32) {
    let p = this.state.players[id];
    return [...Object.values(this.state.players), ...this.state.enemies].filter((e) => e.hp > 0 && distance(e, p) < radius2).map((e) => e.id);
  }
  emit(type, source, detail = "") {
    this.events.push({
      type,
      id: source.id,
      ...point3(source),
      detail,
      tick: this.state.tick,
      index: this.events.length
    });
  }
  noise(p, r, priority = !1) {
    let w = this.state;
    w.sounds.push({ ...point3(p), r, priority, no: ++w.soundId, until: w.tick + 36 }), p.inventory && (p.noise = Math.max(p.noise, r)), w.sounds.length > 18 && w.sounds.shift(), r >= 15 && (w.lastFight = w.tick);
  }
  nearby(p) {
    return nearby(this.state, p);
  }
  step() {
    let w = this.state;
    if (this.events = [], w.won) return this.events;
    w.tick++;
    let live = Object.values(w.players).filter((p) => p.online && p.hp > 0);
    if (w.outbreak)
      return infectionStep(this, spawn), this.commands.clear(), this.events;
    if (w.pitch)
      return football(this, live), this.commands.clear(), this.events;
    if (w.sounds = w.sounds.filter((v2) => v2.until > w.tick), w.effects = w.effects.filter((v2) => v2.until > w.tick), w.tick % 40 === 0) for (let v2 of w.effects) v2.kind === "lure" && this.noise(v2, 28);
    advanceParts(this), coastBikes(w), echoes(this);
    let env = daylight(w);
    for (let p of live)
      this.player(p, this.commands.get(p.id) || {}, { ...env, weather: localWeather(w, p, env.weather) });
    if (this.commands.clear(), w.restVote && settleRest(this), w.distress && rescueStep(this, live), w.posts?.length && sweep(this), challenge(this, live), w.won) return this.events;
    let practice = w.mode === "practice";
    if (w.mod?.mapa ? spawnFoci(w, live, spawn, env) : (residents(w, live, spawn), arrivals(this, live, spawn, env)), this.buckets = null, w.enemies.length > 40) {
      let grid = this.buckets = /* @__PURE__ */ new Map();
      for (let e of w.enemies)
        if (e.hp && live.some((p) => Math.abs(p.x - e.x) < 18 && Math.abs(p.z - e.z) < 18)) {
          let key = Math.floor(e.x) * 8192 + Math.floor(e.z);
          grid.has(key) || grid.set(key, []), grid.get(key).push(e);
        }
    }
    for (let [i, e] of w.enemies.entries()) {
      if (!e.hp) {
        practice && w.tick - e.fell >= 60 && Object.assign(e, {
          hp: kinds[e.type][0],
          crawl: !1,
          separated: !1,
          missing: [],
          armHits: {},
          stagger: 0,
          legHits: 0,
          trip: 0,
          windup: 0,
          attackId: null,
          dropAt: null
        });
        continue;
      }
      practice || this.enemy(e, live, i, env);
    }
    if (!practice && w.rules.events && w.mode !== "free" && w.tick >= w.nextEvent && live.length) {
      let p = live[w.eventIndex % live.length], danger = p.stress > 65 || p.hp < 40 || w.tick - w.lastFight < 390 || w.enemies.filter((e) => e.hp > 0 && distance(e, p) < 10).length > 2, type = danger ? 0 : (w.seed + w.eventIndex) % 4;
      if (type === 1)
        w.blackout = w.tick + 260, this.emit("aviso", p, "Corte el\xE9ctrico \xB7 usa la linterna");
      else if (type === 2)
        this.emit("alarma", p, "Se ha activado una alarma"), this.noise(p, 26);
      else if (type === 3) {
        for (let e of w.enemies)
          e.hp > 0 && distance(e, p) > 19 && distance(e, p) < 34 && (e.target = point3(p), e.memory = 9, e.mode = "investiga");
        this.emit("aviso", p, "Se oyen pasos en las calles cercanas");
      } else
        this.emit(
          "aviso",
          p,
          w.choice === "give" ? "Eva \xB7 \xABA\xFAn te escucho. Sigue conmigo\xBB." : "Canal 06 \xB7 \xABMant\xE9n la frecuencia abierta\xBB."
        );
      w.eventIndex++, w.nextEvent = w.tick + Math.round(((danger ? 1200 : w.mode === "extreme" ? 660 : 960) + w.tick % 171) / w.rules.events);
    }
    return this.events;
  }
  player(p, c, env) {
    let num3 = (n) => Number.isFinite(n) ? clamp2(n, -1, 1) : 0;
    if (p.noise = Math.max(0, p.noise - dt3 * 7), p.toss = Math.max(0, p.toss - dt3), c.seq != null && (p.seq = c.seq), p.yaw += num3(c.lookX), p.pitch = clamp2(p.pitch + num3(c.lookY), -1.2, 1.2), zoneEvents(this, p), localRule(this.state, p, "desarmar") && (c = { ...c, fire: !1, echo: !1 }), ride(this, p, c, env.weather)) {
      survival(this, p, dt3, env);
      return;
    }
    let run = movePlayer(this.state, p, c);
    if (p.moving && !p.jump && (p.step += run ? 3.5 * dt3 : p.stance ? 1.4 * dt3 : 2.2 * dt3, p.step >= 1)) {
      p.step--;
      let { mat, radius: radius2 } = footfall(p, indoor(p));
      this.emit("paso", p, mat), this.noise(p, radius2 * (localRule(this.state, p, "sigilo")?.factor ?? 1) * this.state.rules.footstep * (p.role === "ranger" ? 0.6 : 1));
    }
    c.light && p.charge > 0 && (p.light = !p.light), p.light && (p.charge = Math.max(0, p.charge - dt3 * 0.42), p.charge || (p.light = !1)), c.give && supplyTo(this, p, c), c.carry && handlePart(this, p), c.gadget != null ? fieldOrder(this, p, c.gadget) : act(this, p, c) || interact(this, p, c), survival(this, p, dt3, env), (c.fire || c.echo) && localRule(this.state, p, "desarmar") && (c = { ...c, fire: !1, echo: !1 }), combat(this, p, c, dt3), p.held = !!c.fire;
  }
  enemy(e, live, i, env) {
    let w = this.state, nearest = 1 / 0;
    for (let p of live) nearest = Math.min(nearest, (p.x - e.x) ** 2 + (p.z - e.z) ** 2);
    if (nearest >= 1849) {
      e.tier = 4, breakAttack(e);
      return;
    }
    let dist = Math.sqrt(nearest);
    if (w.rules.weather === "variable" && env.regional !== void 0 && (env = { ...env, weather: localWeather(w, e, env.regional) }), e.tier = dist < 15 ? 1 : dist < 26 ? 2 : dist < 43 ? 3 : 4, e.tier === 4) return;
    let rate = [0, 1, 2, 6][e.tier];
    if ((w.tick + i) % rate) return;
    let step2 = dt3 * rate;
    if (e.cooldown = Math.max(0, e.cooldown - step2), e.call = Math.max(0, e.call - step2), e.stagger > 0) {
      breakAttack(e), e.stagger = Math.max(0, e.stagger - step2);
      return;
    }
    if (herd(this, e, live, i, step2)) {
      breakAttack(e);
      return;
    }
    let variant = w.mod?.infectados[e.custom], base = variant?.velocidad ?? kinds[e.type][1], sight = variant?.vision ?? kinds[e.type][2];
    e.trip = Math.max(0, (e.trip || 0) - step2);
    let speed = e.crawl ? Math.min(1.13, variant?.velocidad ?? 0.86) * (e.missing?.some((q) => q.startsWith("LowerArm")) ? 0.65 : 1) : e.trip ? 0.41 : base, dark = env.light < 0.24;
    if (!e.windup && (w.tick + i) % (5 * rate) === 0) {
      let seen = sightTarget(w, e, live, sight, env);
      seen ? (e.mode !== "caza" && (this.emit("alerta", e), warnNeighbors(w, e, seen)), e.mode = "caza", e.target = e.flank || point3(seen), e.memory = 4 * w.rules.persistence, e.rush = !1, !e.call && ["gritador", "imitador", "silbador"].includes(e.type) && (this.noise(e, e.type === "gritador" ? 33 : e.type === "silbador" ? 26 : 16), this.emit(
        e.type === "silbador" ? "silbido" : "grito",
        e,
        e.type === "imitador" ? "\xABAqu\xED\u2026 aqu\xED\u2026\xBB" : "Un grito recorre la calle"
      ), e.call = 9)) : (e.mode === "caza" && e.target && (e.mode = "investiga", e.memory = 7.6, e.searchDuration = e.type === "rastreador" ? 9.6 : 5.1, e.way = null), hear(w, e, env)), e.target && e.mode !== "busca" && (!e.way || distance(e, e.way) < 0.25 || e.mode === "caza" || !e.planned || distance(e.planned, e.target) > 0.4) && (e.way = waypoint(e, e.target, w), e.planned = point3(e.target));
    }
    if (e.memory -= step2, e.memory <= 0 && !e.windup) {
      e.mode = "espera", e.target = e.way = null, e.rush = !1, patrol(w, e, i);
      return;
    }
    if (!e.windup && search2(w, e, step2)) return;
    let victim = windup(this, e, live);
    if (victim !== !0) {
      if (victim) {
        if (!e.cooldown) {
          let amount = (w.mode === "extreme" ? 19 : 12) * (w.rules?.damage || 1) * (1 - (e.missing?.filter((q) => q.startsWith("LowerArm")).length || 0) * 0.24) * (victim.shield ? 0.3 : 1) * (1 - equipment(victim).protection / 100);
          victim.hp = Math.max(0, victim.hp - amount), victim.stress = Math.min(100, victim.stress + 8 * w.rules.stress), ((w.tick + i) % 3 === 0 || e.type === "mutado") && (victim.infection = clamp2(victim.infection + (victim.gear.includes(5) ? 6 : 16) * w.rules.infection, 0, 100)), victim.hp || releasePart(w, victim), this.emit("herida", victim), w.lastFight = w.tick, e.cooldown = e.crawl ? 1.37 : e.type === "corredor" ? 0.93 : 1.04;
        }
      } else if (e.way && distance(e, e.way) > (e.cooldown ? 0.89 : 0.07)) {
        e.heading = Math.atan2(e.way.x - e.x, e.way.z - e.z);
        let stride2 = Math.min(
          distance(e, e.way),
          step2 * (e.rush && !e.crawl ? Math.max(3.35, speed) : speed) * (e.mode === "caza" || e.rush ? 1 : e.mode === "ronda" ? 0.44 : 0.68) * (e.type === "febril" && !e.crawl ? (w.tick + i * 8) % 96 < 39 ? 1.89 : 0.69 : 1) * (dark ? w.rules.rush : 1) * w.rules.pace * (e.slowUntil > w.tick ? 0.3 : 1) * (e.type === "mutado" && !e.crawl && w.tick % 120 < 31 ? 1.76 : 1)
        ), x = Math.sin(e.heading) * stride2, z = Math.cos(e.heading) * stride2, neighbors = w.enemies;
        if (e.tier === 1 && this.buckets) {
          neighbors = [];
          let key = Math.floor(e.x) * 8192 + Math.floor(e.z);
          for (let j = -1; j <= 1; j++)
            for (let k = -1; k <= 1; k++) {
              let list = this.buckets.get(key + j * 8192 + k);
              list && neighbors.push(...list);
            }
        }
        if (e.tier === 1)
          for (let other of neighbors) {
            if (e === other || !other.hp || Math.abs(other.x - e.x) > 0.64 || Math.abs(other.z - e.z) > 0.64)
              continue;
            let d = distance(e, other);
            d < 0.64 && d > 1e-3 && (x += (e.x - other.x) * (0.64 - d) * 0.13 / d, z += (e.z - other.z) * (0.64 - d) * 0.13 / d);
          }
        e.mode === "ronda" && distance(e, e.target) < 0.22 && (e.memory = 0);
        let gate = crossing(e, e.way, w.doors);
        gate && Math.abs(e.x - gate.x) < 0.72 && !e.call && (e.call = 1.6, gate.hits++, this.noise(e, 12), this.emit("golpe", e), gate.hits >= 3 && (gate.open = !0, this.emit("rotura", e))), move(e, clamp2(x, -0.29, 0.29), clamp2(z, -0.29, 0.29), w.doors, w);
      }
    }
  }
};

// net/protocol.js
var version = 1, alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ", validCode = (value) => String(value || "").toUpperCase().replace(/[-\s]/g, "").slice(0, 12);
var voiceSize = 245, wideSize = 167, continuous = ["run", "aim", "fire", "focus", "assist"], single = [
  "use",
  "jump",
  "stance",
  "runStart",
  "summon",
  "finish",
  "infect",
  "claim",
  "orderHold",
  "orderGo",
  "orderFollow",
  "reload",
  "echo",
  "heal",
  "xen",
  "light",
  "inspect",
  "toggle",
  "cancel",
  "carry",
  "report",
  "withdraw",
  "brace",
  "rest",
  "restore",
  "ride",
  "remove",
  "repair"
], axes = ["x", "z", "lookX", "lookY", "lean"], items = ["item", "store", "leave"], numbers2 = {
  travel: 61,
  signal: 8,
  gadget: 3,
  place: 19,
  blueprint: 5,
  buildRange: 3,
  turn: 3,
  mode: 2,
  quick: 3,
  trade: 3,
  optic: 2,
  paint: 6,
  equip: 7,
  select: 15,
  buy: 13
};
function readCommand(cmd, after, map) {
  if (!cmd || !Number.isSafeInteger(cmd.seq) || cmd.seq <= after || cmd.seq > 2147483647) return;
  let c = { seq: cmd.seq };
  ["water", "food", "bandage", "wood"].includes(cmd.give) && typeof cmd.recipient == "string" && /^u[a-z0-9]{1,10}$/.test(cmd.recipient) && (c.give = cmd.give, c.recipient = cmd.recipient);
  for (let k of axes) Number.isFinite(cmd[k]) && cmd[k] !== 0 && (c[k] = clamp2(cmd[k], -1, 1));
  for (let k of continuous) cmd[k] === !0 && (c[k] = !0);
  for (let k of single) cmd[k] === !0 && (c[k] = !0);
  for (let k in numbers2)
    Number.isInteger(cmd[k]) && cmd[k] >= 0 && cmd[k] <= numbers2[k] && (c[k] = cmd[k]);
  for (let k of items)
    typeof cmd[k] == "string" && (Object.hasOwn(itemNames, cmd[k]) || cmd[k] === "echo") && (c[k] = cmd[k]);
  return ["bed", "store", "bench", "light"].includes(cmd.build) && (c.build = cmd.build), cmd.pin === null ? c.pin = null : Number.isFinite(cmd.pin?.x) && Number.isFinite(cmd.pin?.z) && (c.pin = { x: clamp2(cmd.pin.x, continentBounds.left, continentBounds.right), z: map ? clamp2(cmd.pin.z, 8192 - map.lado / 2, 8192 + map.lado / 2) : clamp2(cmd.pin.z, continentBounds.top, continentBounds.bottom) }), c;
}
function heldInput(c) {
  let o = { x: c.x, z: c.z, lean: c.lean };
  for (let k of continuous) o[k] = c[k];
  return o;
}
function fold(a, b) {
  let out = { ...a, ...b, ...heldInput(b) };
  for (let k of ["lookX", "lookY"]) out[k] = clamp2((a[k] || 0) + (b[k] || 0), -1, 1);
  return out;
}
var shared = "version mode seed rules pitch challenge chapter rest restVote blackout upgrades stash doors taken marks choice ending visited relays reported trade drops throws effects parts bikes structures structureId cut holes rags shattered harms fairUntil bridges incidents rescued generators outbreak distress rescues posts".split(
  " "
), remote = "id x z yaw pitch hp moving running jump stance slide aim slot light kills online down revive carried riding paint team lift fair avatar nickname kicked gear lean".split(
  " "
), infected = "id type x z hp heading mode crawl trip rush cooldown stagger hurtAt reaction hitSide fell dropAt separated tier alertAt windup custom scale missing commander".split(
  " "
);
function tuple(obj, keys) {
  let a = keys.map((k) => round(obj[k]) ?? null);
  for (; a.at(-1) == null && a.length; ) a.pop();
  return a;
}
var round = (v2) => typeof v2 == "number" ? Math.round(v2 * 1e3) / 1e3 : v2, movable = "id x z yaw kind speed fuel skid lean slip rider surface wet course load steer brake".split(" "), fixed = shared.filter((k) => k !== "bikes");
function changedRows(objects, keys, before) {
  let active = /* @__PURE__ */ new Set(), updates = [];
  for (let item of objects) {
    let id = item.id;
    active.add(id);
    let previous = before.get(id), row = previous || [], bits = 0, values = [];
    for (let i = 1; i < keys.length; i++) {
      let v2 = round(item[keys[i]]) ?? null, cmp = v2 !== null && typeof v2 == "object" ? JSON.stringify(v2) : v2;
      if (row[i] === cmp || !previous && cmp === null) {
        row[i] = cmp;
        continue;
      }
      row[i] = cmp, bits |= 1 << i - 1, values.push(v2);
    }
    previous || before.set(id, row), (bits || !previous) && updates.push([id, bits, ...values]);
  }
  for (let id of before.keys())
    active.has(id) || (updates.push([id]), before.delete(id));
  return updates.length ? updates : void 0;
}
function snapshot(w, p, cache2, sparse = !1) {
  let packet = { t: w.tick };
  function group(k, source, keys) {
    let prev = cache2[k] ??= {}, changes = {}, any = !1;
    for (let field of keys) {
      let value = round(source[field]), raw2 = typeof value == "object" ? JSON.stringify(value) : value;
      prev[field] !== raw2 && (prev[field] = raw2, changes[field] = value ?? null, any = !0);
    }
    any && (packet[k] = changes);
  }
  if (group("w", w, sparse ? fixed : shared), group("p", p, Object.keys(p)), sparse) {
    let visible2 = w.enemies.filter(
      (e) => (e.hp || !(w.tick - e.fell > 36)) && (e.x - p.x) ** 2 + (e.z - p.z) ** 2 <= 2704
    ), others2 = Object.values(w.players).filter((peer) => peer !== p && peer.online);
    return packet.a = changedRows(visible2, infected, cache2.actors ??= /* @__PURE__ */ new Map()), packet.h = changedRows(others2, remote, cache2.humans ??= /* @__PURE__ */ new Map()), packet.v = changedRows(w.bikes || [], movable, cache2.vehicles ??= /* @__PURE__ */ new Map()), packet.d = 1, packet;
  }
  let others = Object.values(w.players).filter((v2) => v2 !== p && v2.online).map((v2) => tuple(v2, remote)), raw = JSON.stringify(others);
  cache2.o !== raw && (packet.o = others, cache2.o = raw);
  let visible = /* @__PURE__ */ new Set(), delta = [], before = cache2.e ??= /* @__PURE__ */ new Map();
  for (let e of w.enemies) {
    if (!e.hp && w.tick - e.fell > 36 || distance(e, p) > 52) continue;
    visible.add(e.id);
    let desc = tuple(e, infected), raw2 = JSON.stringify(desc);
    before.get(e.id) !== raw2 && (delta.push(desc), before.set(e.id, raw2));
  }
  for (let id of before.keys())
    visible.has(id) || (delta.push([id]), before.delete(id));
  return delta.length && (packet.e = delta), packet;
}

// net/server.js
var invite = () => Array.from({ length: 8 }, () => alphabet[randomInt(alphabet.length)]).join(""), sessionKey = () => randomBytes3(24).toString("base64url"), clean = (v2, n) => typeof v2 == "string" ? Array.from(
  v2.normalize("NFKC").replace(/[\p{Cc}\p{Cf}<>]/gu, " ").replace(/\s+/gu, " ").trim()
).slice(0, n).join("") : "", channels = ["help", "here", "danger", "loot"], hearable = new Set(
  "amago disparo material paso golpe rotura alerta silbido grito estallido tos lanzar caida impacto baja vidrio ruido auxilio vuelve herida".split(
    " "
  )
), originAllowed = (origin) => !origin || origin === "null" || origin === "https://appassets.androidplatform.net" || origin === "https://zexio-the-last-dose.actual-enter-6848.chatgpt.site" || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
function service({ now = Date.now, maxRooms = 4, manual = !1, lookup: lookup2 = registry() } = {}) {
  let latest = /* @__PURE__ */ new Map(), revoked = /* @__PURE__ */ new Set(), rooms4 = /* @__PURE__ */ new Map(), tokens = /* @__PURE__ */ new Map(), limits = /* @__PURE__ */ new Map(), wss = new WebSocketServer({ noServer: !0, maxPayload: 98304, perMessageDeflate: !1 }), counter = 0, egress = 0, day = Math.floor(now() / 864e5), maxBytes = 16e8;
  function throttle(address, cost = 1) {
    let t = now(), pair = limits.get(address) || { time: t, n: 0 };
    return pair.n = Math.max(0, pair.n - (t - pair.time) / 12) + cost, pair.time = t, (limits.size < 1024 || limits.has(address)) && limits.set(address, pair), pair.n <= 210;
  }
  function send(socket, data) {
    if (!socket || socket.readyState !== 1 || socket.bufferedAmount > 18e4) return !1;
    let raw = Buffer.isBuffer(data) ? data : JSON.stringify(data);
    return egress >= maxBytes ? (socket.close(1013, "Limite diario"), !1) : (egress += Buffer.byteLength(raw), socket.send(raw), !0);
  }
  function queue(m, item) {
    m.active && (m.notifications.length >= 48 && m.notifications.shift(), m.notifications.push(item));
  }
  let info = (room, viewer) => ({
    ...viewer.visitor ? { visitor: !0 } : { code: room.code, uuid: room.uuid },
    listing: room.listing || null,
    policy: policy(room.sim.state.rules),
    wide: [...room.members.values()].every((m) => !m.active || !m.voice || m.wide),
    canSave: canCopy(viewer),
    edition,
    title: room.title,
    mode: room.sim.state.mod?.modo || "normal",
    region: roomRegion(room.sim.state),
    mod: room.sim.state.mod?.nombre,
    owner: [...room.members.values()].find((m) => m.profile === room.owner)?.id || null,
    host: room.host,
    limit: room.sim.state.rules?.seats || 6,
    voiceRange: room.sim.state.rules?.voiceRange || 19,
    running: room.running,
    team: room.team,
    members: [...room.members.values()].map((m) => ({
      id: m.id,
      name: m.name,
      slot: m.slot,
      avatar: room.sim.state.players[m.id]?.avatar,
      kit: (room.sim.state.players[m.id]?.gear || []).filter((n) => n === 0 || n === 1 || n === 2),
      active: m.active,
      voice: m.voice,
      ready: !!m.ready,
      visitor: !!m.visitor
    }))
  });
  function backup(r) {
    let result = archive(r);
    latest.delete(r.uuid), latest.set(r.uuid, result), latest.size > 120 && latest.delete(latest.keys().next().value);
    for (let m of r.members.values())
      delete m.deferredSave, m.active && canCopy(m) && (m.backup = result);
    r.lastBackup = now();
  }
  function roomState(m, full = !1) {
    let r = m.room, base = info(r, m), raw = JSON.stringify(base), msg = { op: "state", n: ++m.serial };
    if (full && r.pack && (msg.mod = r.pack), (full || m.last !== raw) && (msg.room = base, m.last = raw), m.notifications.length && (msg.notes = m.notifications.splice(0)), r.running) {
      let reset = full || !m.cache;
      reset && (m.cache = {}), msg.game = snapshot(r.sim.state, r.sim.state.players[m.id], m.cache, m.sparse), reset && (msg.game.reset = !0), m.backup && canCopy(m) && (msg.backup = m.backup, m.backup = null), m.events.length && (msg.events = m.events.splice(0));
    }
    return !m.ws && m.audio.length && (msg.audio = m.audio.splice(0)), m.stamp != null && (msg.stamp = m.stamp, delete m.stamp), msg;
  }
  function announce(room, m) {
    m.ws && send(m.ws, { ...roomState(m, !0), op: "welcome", version, id: m.id, token: m.token });
    for (let v2 of room.members.values()) v2 !== m && v2.active && v2.ws && send(v2.ws, roomState(v2));
  }
  function disconnect(m, leaving = !1) {
    let r = m.room;
    if (!r.members.has(m.id)) return;
    if (leaving && r.running && !r.deleted && backup(r), m.active = m.voice = m.global = m.help = m.ready = !1, m.ws = null, m.cache = null, m.audio = [], m.pending = [], m.held = {}, r.sim.leave(m.id), m.deadline = now() + 6e4, leaving) {
      let w = r.sim.state;
      releasePart(w, w.players[m.id]);
      for (let b of w.bikes || []) b.rider === m.id && (b.rider = null);
      (!m.visitor || m.accepted) && park(r, m), m.profile === r.owner && setVisibility(r, !1), r.members.delete(m.id), tokens.delete(m.token), w.posts && (w.posts = w.posts.filter((q) => q.owner !== m.id)), w.distress?.guide === m.id && (w.distress.guide = null), delete w.players[m.id], r.team = r.team.filter((a) => a.id !== m.id);
    }
    if (!r.members.size) {
      rooms4.delete(r.code);
      return;
    }
    let trusted = [...r.members.values()].filter((v2) => !v2.visitor);
    if (!trusted.length && !r.closing) {
      r.closing = !0;
      for (let v2 of [...r.members.values()]) {
        let ws = v2.ws;
        send(ws, { op: "error", error: "ended" }), disconnect(v2, !0), ws?.close(1e3);
      }
      return;
    }
    r.members.get(r.host)?.active || (r.host = trusted.find((v2) => v2.active)?.id || trusted[0]?.id);
    for (let v2 of r.members.values()) v2.active && v2.ws && send(v2.ws, roomState(v2));
  }
  async function rememberWorld(obj) {
    if (!lookup2 || obj.op !== "create" || !obj.save) return null;
    let save = restore(obj.save);
    if (!save) return "save";
    if (revoked.has(save.uuid)) return "deleted";
    try {
      return await lookup2(save.uuid) ? "deleted" : null;
    } catch {
      return "registry";
    }
  }
  function connect(obj, socket) {
    if (obj.version !== version) return { error: "version" };
    if (egress >= maxBytes) return { error: "capacity" };
    let r, m, visitor = !1;
    if (obj.op === "resume") {
      if (m = tokens.get(obj.token), !m || !m.visitor && m.room.code !== validCode(obj.code) || !m.active && m.deadline <= now())
        return { error: "expired" };
      r = m.room;
      let old = m.ws;
      m.ws = null, old?.close(1e3, "Cambio de enlace"), tokens.delete(m.token), m.audio = [], m.events = [], m.pending = [], m.notifications = [], m.held = {}, m.help = !1, m.voice = !1, m.global = !1, r.sim.join(m.id), m.seq = r.sim.state.players[m.id].seq;
    } else {
      let name2 = clean(obj.name, 16);
      if (!name2) return { error: "name" };
      let save = obj.op === "create" && obj.save ? restore(obj.save) : null;
      if (obj.op === "create" && obj.save && !save) return { error: "save" };
      if (save && revoked.has(save.uuid)) return { error: "deleted" };
      save && latest.get(save.uuid)?.tick >= save.state.tick && (save = restore(latest.get(save.uuid).blob) || save);
      let existing = save && [...rooms4.values()].find((r2) => r2.uuid === save.uuid);
      if (existing && (obj = { ...obj, op: "join", code: existing.code }), obj.op === "visit" || obj.op === "quick") {
        let pick2 = discover(rooms4, now(), obj);
        if (pick2.error) return pick2;
        r = pick2.room, visitor = !0;
      } else if (obj.op === "create") {
        if (obj.public === !0 && obj.edition !== edition) return { error: "version" };
        if (rooms4.size >= maxRooms) return { error: "capacity" };
        let code = invite();
        for (; rooms4.has(code); ) code = invite();
        let w = save?.state || newWorld("survival", chooseSeed(obj.seed, randomInt(1e6)), obj.rules);
        if (!save && obj.mod)
          try {
            applyMod(w, parseMod(obj.mod));
          } catch {
            return { error: "mod" };
          }
        if (currentArena(w) && obj.arena !== 1 || w.mod?.mapa && obj.media !== 2) return { error: "version" };
        w.coop = !0, r = {
          code,
          title: save?.title || clean(obj.title, 30) || "Costa abierta",
          owner: save?.owner,
          uuid: save?.uuid || expedition(),
          returning: new Map(save?.profiles || []),
          sim: new Authority(w),
          pack: packMod(w.mod),
          members: /* @__PURE__ */ new Map(),
          banned: /* @__PURE__ */ new Set(),
          running: !1,
          team: [],
          created: now(),
          action: now()
        }, setVisibility(r, !save && obj.public === !0), rooms4.set(code, r);
      } else {
        if (obj.op !== "join") return { error: "action" };
        if (r = rooms4.get(validCode(obj.code)), !r) return { error: "code" };
        if (!existing && r.running && r.sim.state.rules.late === !1) return { error: "locked" };
        if (r.members.size >= (r.sim.state.rules.seats || 6)) return { error: "full" };
      }
      if (currentArena(r.sim.state) && obj.arena !== 1 || r.sim.state.mod?.mapa && obj.media !== 2) return { error: "version" };
      let slot = 0;
      for (; [...r.members.values()].some((v2) => v2.slot === slot); ) slot++;
      let id = "u" + (++counter).toString(36);
      if (m = {
        id,
        slot,
        visitor,
        room: r,
        name: name2,
        seq: -1,
        pending: [],
        held: {},
        audio: [],
        events: [],
        notifications: [],
        voice: !1,
        global: !1,
        serial: 0,
        mute: /* @__PURE__ */ new Set(),
        sent: [],
        frames: []
      }, m.profile = profile(r, obj.profile), r.banned.has(m.profile)) return { error: "expelled" };
      visitor && (m.admission = m.profile), visitor || (r.owner ??= m.profile), [...r.members.values()].some((v2) => v2.profile === m.profile) && (m.profile = profile(r, null));
      let p = r.sim.join(id);
      Object.assign(p, spawnPoint(r.sim.state, slot, !0, p)), lineUp(r.sim.state, p, slot), !visitor && r.returning.has(m.profile) && (Object.assign(p, r.returning.get(m.profile), { id, online: !0, seq: -1, revive: 0 }), extendKit(p), unpackGear(r.sim.state, p), r.returning.delete(m.profile)), visitor ? p.visitor = !0 : delete p.visitor, p.avatar = avatar(obj.avatar ?? p.avatar), r.members.set(id, m);
    }
    return m.sparse = obj.sync === 2, m.wide = obj.media === 2, m.token = sessionKey(), tokens.set(m.token, m), m.ws = socket, m.active = !0, m.seen = now(), m.deadline = 0, m.cache = null, !m.visitor && (!r.members.get(r.host)?.active || m.profile === r.owner) && (r.host = m.id), announce(r, m), { member: m };
  }
  function chat(m, o) {
    let r = m.room, t = now();
    if (m.sent = m.sent.filter((v2) => t - v2 < 1e4), m.sent.length >= 5 || t - m.sent.at(-1) < 380) {
      queue(m, { kind: "limit" });
      return;
    }
    let rules = r.sim.state.rules;
    if (rules.chat === "off") return;
    let preset = typeof o.quick == "string" && Object.hasOwn(quickText, o.quick);
    if (!preset && rules.chat !== "free") return;
    let global = !preset && o.channel === "global", text = preset ? quickText[o.quick] : clean(o.text, 160);
    if (!text || global && (!m.global || !globalAllowed(rules))) return;
    if (global) {
      text = text.replace(/https?:\/\/\S+|www\.\S+/gi, "[enlace omitido]");
      for (let row of rooms4.values())
        if (text.toUpperCase().replace(/[^A-Z0-9]/g, "").includes(row.code)) {
          queue(m, { kind: "private" });
          return;
        }
    }
    m.sent.push(t);
    let msg = { kind: "chat", channel: global ? "global" : "room", name: m.name, id: m.id, text };
    for (let v2 of tokens.values())
      (global ? v2.global && globalAllowed(v2.room.sim.state.rules) : v2.room === r) && !v2.mute.has(m.id) && queue(v2, msg);
  }
  function audioFrame(m, frame) {
    let wide = frame.length === wideSize;
    if ((wide ? !m.wide : frame.length !== voiceSize) || frame[2] > 88 || !m.voice || m.room.sim.state.rules.voice === "off" || !m.active || !m.room.running && !m.wide || egress >= maxBytes)
      return;
    let time = now();
    m.frames = m.frames.filter((f) => time - f.time < 1e3);
    let duration2 = wide ? 20 : 40;
    if (m.frames.reduce((n, f) => n + f.duration, 0) + duration2 > 1160) return;
    m.frames.push({ time, duration: duration2 });
    let r = m.room, w = r.sim.state, p = w.players[m.id];
    for (let v2 of r.members.values()) {
      if (v2 === m || !v2.active || !v2.voice || wide && !v2.wide || v2.mute.has(m.id)) continue;
      let q = w.players[v2.id], d = r.running ? distance(p, q) : 0, range = w.rules.voiceRange || 19;
      if (d >= range && w.rules.voice !== "squad") continue;
      let attenuation = !r.running || w.rules.voice === "squad" ? 1 : (line(p, q, 0, w) && !crossing(p, q, w.doors) ? 1 : 0.23) * Math.min(1, (range - d) / (range - 4)) ** 1.55, buf = Buffer.from(frame);
      buf[0] = m.slot, buf[1] = Math.round(attenuation * 255), v2.ws ? v2.ws.bufferedAmount < 16384 && send(v2.ws, buf) : (v2.audio.length >= (wide ? 14 : 10) && v2.audio.shift(), v2.audio.push(buf.toString("base64")));
    }
  }
  function update(m, o) {
    if (!o || Array.isArray(o) || typeof o != "object") return;
    let r = m.room, t = now();
    if (m.seen = t, Number.isSafeInteger(o.stamp) && (m.stamp = o.stamp), o.op === "leave") {
      let socket = m.ws;
      disconnect(m, !0), socket?.close(1e3, "Salida");
      return;
    }
    if (o.op === "visibility" && !m.visitor && m.profile === r.owner && typeof o.public == "boolean" && o.edition === edition) {
      setVisibility(r, o.public), r.action = t;
      for (let v2 of r.members.values()) v2.active && v2.ws && send(v2.ws, roomState(v2));
      return;
    }
    let rules = r.sim.state.rules;
    if (o.op === "policy" && o.edition === edition && !m.visitor && m.profile === r.owner && Object.hasOwn(preferences, o.key) && preferences[o.key][1].includes(o.value)) {
      if (rules[o.key] === o.value) return;
      rules[o.key] = o.value;
      for (let v2 of r.members.values())
        globalAllowed(rules) || (v2.global = !1), rules.voice === "off" && (v2.voice = !1, v2.audio = [], v2.frames = []), rules.copies !== "all" && (v2.accepted = !1), canCopy(v2) || (v2.backup = null, delete v2.deferredSave), (o.key === "chat" || o.key === "globalChat") && (v2.notifications = v2.notifications.filter((n) => n.kind !== "chat"));
      for (let v2 of r.members.values()) v2.active && v2.ws && send(v2.ws, roomState(v2));
      r.action = t;
      return;
    }
    if (o.op === "acceptCopy" && m.visitor && rules.copies === "all" && o.accept === !0 && !m.accepted) {
      m.accepted = !0, r.running && backup(r);
      return;
    }
    if (o.op === "start" && !r.running && !m.visitor && r.host === m.id) {
      if (rules.ready === "all" && [...r.members.values()].some((v2) => v2.active && v2 !== m && !v2.ready)) return;
      r.running = !0, backup(r), r.action = t;
      for (let v2 of r.members.values()) v2.ws && v2.active && send(v2.ws, roomState(v2, !0));
    }
    if (o.op === "ready" && !r.running && typeof o.ready == "boolean" && o.ready !== !!m.ready) {
      m.ready = o.ready, r.action = t;
      for (let v2 of r.members.values()) v2.active && v2.ws && send(v2.ws, roomState(v2));
    }
    if (o.op === "comm") {
      if (typeof o.voice == "boolean") {
        let previous2 = m.voice;
        if (m.voice = o.voice && rules.voice !== "off", m.voice || (m.audio.length = 0), m.voice !== previous2 && !r.running)
          for (let v2 of r.members.values()) v2.active && v2.ws && send(v2.ws, roomState(v2));
      }
      typeof o.global == "boolean" && (m.global = o.global && globalAllowed(rules)), typeof o.mute == "string" && /^u[a-z0-9]{1,10}$/.test(o.mute) && (o.off ? m.mute.delete(o.mute) : m.mute.size < 120 && (m.mute.add(o.mute), m.audio.length = 0));
    }
    if (o.op === "chat" && chat(m, o), o.op === "kick" && !m.visitor && (r.host === m.id || m.profile === r.owner) && o.id !== m.id && r.members.get(o.id)?.profile !== r.owner) {
      let v2 = r.members.get(o.id);
      if (v2) {
        let ws = v2.ws;
        v2.visitor && (r.banned.add(v2.admission), r.banned.size > 64 && r.banned.delete(r.banned.values().next().value)), disconnect(v2, !0), send(ws, { op: "error", error: "expelled" }), ws?.close(1e3);
      }
    }
    if (r.running && (o.op === "save" && canCopy(m) && (t - m.saved < 2e3 ? latest.get(r.uuid)?.tick === r.sim.state.tick ? m.backup = latest.get(r.uuid) : m.deferredSave = m.saved + 2e3 : (backup(r), m.saved = t)), o.op === "ping" && channels.includes(o.mode) && !(t - m.signal < 1500) && (r.team = r.team.filter((v2) => v2.id !== m.id), r.team.push(marker(r.sim.state, r.sim.state.players[m.id], o.mode)), m.signal = t), o.op === "input")) {
      if (Array.isArray(o.cmd))
        for (let raw of o.cmd.slice(-9)) {
          let c = readCommand(raw, m.seq, r.sim.state.mod?.mapa);
          if (c) {
            if (m.visitor && c.withdraw && (delete c.store, delete c.withdraw), m.visitor && rules.construction === "off" && (delete c.place, delete c.blueprint, delete c.remove, delete c.repair, delete c.build), rules.exchange || (delete c.give, delete c.recipient), m.seq = c.seq, m.pending.length >= 10) {
              let latest2 = m.pending.shift();
              m.pending[0] = fold(latest2, m.pending[0]);
            }
            m.pending.push(c), m.lastCommand = t, (c.x || c.z || c.lookX || c.lookY || c.use || c.fire || c.echo || c.jump) && (r.action = t);
          }
        }
      m.help = o.help === !0;
    }
  }
  function tick() {
    let t = now();
    day !== Math.floor(t / 864e5) && (day = Math.floor(t / 864e5), egress = 0);
    for (let r of rooms4.values()) {
      if (t - r.action > 15 * 6e4 || t - r.created > 3 * 36e5) {
        for (let m of r.members.values()) {
          let ws = m.ws;
          disconnect(m, !0), send(ws, { op: "error", error: "expired" }), ws?.close(1e3);
        }
        continue;
      }
      for (let m of r.members.values()) {
        if (m.active && t - m.seen > 18e3) {
          let ws = m.ws;
          disconnect(m), ws?.terminate();
        }
        !m.active && m.deadline <= t && disconnect(m, !0);
      }
      if (!r.running || ![...r.members.values()].some((m) => m.active)) continue;
      let sim = r.sim;
      for (let v2 of r.members.values()) {
        if (!v2.active) continue;
        t - v2.lastCommand > 380 && (v2.help = !1, v2.held = {}, v2.pending = []);
        let c = v2.pending.shift();
        if (c) {
          for (; v2.pending.length > 4; ) c = fold(c, v2.pending.shift());
          v2.held = heldInput(c), sim.input(v2.id, c);
        } else sim.commands.set(v2.id, v2.held);
      }
      let events = sim.step();
      recover(r), (t - r.lastBackup >= 25e3 || [...r.members.values()].some((m) => m.deferredSave <= t)) && backup(r);
      for (let v2 of r.members.values()) {
        if (!v2.active) continue;
        let p = sim.state.players[v2.id];
        for (let e of events)
          (e.id === v2.id || e.detail?.source === v2.id || hearable.has(e.type) && (distance(e, p) <= 38 || ["auxilio", "vuelve"].includes(e.type))) && (v2.events.length >= 64 && v2.events.shift(), v2.events.push(e));
      }
    }
  }
  let step2 = 0;
  function dispatch() {
    step2++;
    for (let m of tokens.values())
      !m.active || !m.ws || m.ws.bufferedAmount > 4e4 || (m.room.running && step2 % 3 === 0 || !m.room.running && (m.notifications.length || step2 % 30 === 0)) && (send(m.ws, roomState(m)) || (m.cache = null));
    if (step2 % 600 === 0) for (let [k, v2] of limits) now() - v2.time > 6e4 && limits.delete(k);
  }
  let server = createServer(async (req, res) => {
    res.setHeader("Cache-Control", "no-store"), res.setHeader("X-Content-Type-Options", "nosniff");
    let origin = req.headers.origin;
    function reply(obj, status = 200) {
      let body = JSON.stringify(obj);
      req.method === "POST" && (egress += Buffer.byteLength(body)), res.writeHead(status, { "content-type": "application/json; charset=utf-8" }), res.end(body);
    }
    if (!originAllowed(origin)) return reply({ error: "origin" }, 403);
    if (origin && res.setHeader("Access-Control-Allow-Origin", origin), res.setHeader("Vary", "Origin"), (req.method === "GET" || req.method === "HEAD") && ["/", "/healthz"].includes(req.url))
      return reply({ service: "zexio-salas", protocol: version, edition, ok: !0 });
    if (req.url !== "/v1") return reply({ error: "path" }, 404);
    if (req.method === "OPTIONS") {
      res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS"), res.setHeader("Access-Control-Allow-Headers", "Content-Type"), res.writeHead(204), res.end();
      return;
    }
    if (req.method !== "POST" || !req.headers["content-type"]?.startsWith("application/json"))
      return reply({ error: "type" }, 400);
    if (egress >= maxBytes) return reply({ error: "capacity" }, 503);
    try {
      let chunks = [], size = 0;
      for await (let buf of req) {
        if (size += buf.length, size > 98304) return reply({ error: "size" }, 413);
        chunks.push(buf);
      }
      let obj = JSON.parse(Buffer.concat(chunks).toString());
      if (!obj || typeof obj != "object") return reply({ error: "action" }, 400);
      if (!throttle(req.socket.remoteAddress, obj.op === "poll" ? 1 : 7))
        return reply({ error: "rate" }, 429);
      if (obj.op === "browse")
        return obj.version !== version ? reply({ op: "error", error: "version" }) : reply(discover(rooms4, now(), obj));
      if (obj.op === "erase") {
        let save = restore(obj.save);
        if (!save || !save.owner || save.owner !== profile(save, obj.profile))
          return reply({ error: "owner" }, 403);
        if (lookup2)
          try {
            await lookup2(save.uuid, !0);
          } catch {
            return reply({ error: "registry" }, 503);
          }
        let r = [...rooms4.values()].find((r2) => r2.uuid === save.uuid);
        if (r) {
          r.deleted = !0;
          for (let v2 of [...r.members.values()]) {
            let ws = v2.ws;
            send(ws, { op: "error", error: "deleted", uuid: r.uuid }), disconnect(v2, !0), ws?.close(1e3);
          }
        }
        return latest.delete(save.uuid), revoked.add(save.uuid), revoked.size > 5e3 && revoked.delete(revoked.values().next().value), reply({ op: "erased", uuid: save.uuid });
      }
      if (obj.op !== "poll") {
        let failure = await rememberWorld(obj);
        if (failure) return reply({ op: "error", error: failure });
        let { error, member: m2 } = connect(obj, null);
        return reply(error ? { op: "error", error } : { ...roomState(m2, !0), op: "welcome", version, id: m2.id, token: m2.token });
      }
      let m = tokens.get(obj.token);
      if (!m || !m.active || m.ws) return reply({ op: "error", error: "expired" });
      if (m.seen = now(), Array.isArray(obj.messages)) {
        for (let v2 of obj.messages.slice(0, 16))
          if (update(m, v2), !m.active) return reply({ op: "bye" });
      }
      if (Array.isArray(obj.audio))
        for (let f of obj.audio.slice(0, 10))
          typeof f == "string" && f.length < 360 && audioFrame(m, Buffer.from(f, "base64"));
      return reply(roomState(m, obj.ack !== m.serial));
    } catch {
      res.headersSent || reply({ error: "body" }, 400);
    }
  });
  server.headersTimeout = 8e3, server.requestTimeout = 11e3, server.on("upgrade", (req, socket, head) => {
    if (req.url !== "/v1" || !originAllowed(req.headers.origin) || wss.clients.size >= 40 || !throttle(req.socket.remoteAddress, 6))
      return socket.destroy();
    wss.handleUpgrade(req, socket, head, (ws) => {
      let member = null, opening = !1, n = 0, epoch = now(), deadline = setTimeout(() => {
        member || ws.terminate();
      }, 9e3);
      deadline.unref(), ws.on("message", async (data, binary) => {
        try {
          if (now() - epoch >= 1e3 && (n = 0, epoch = now()), ++n > (member?.wide ? 116 : 90)) return ws.close(1008, "Frecuencia");
          if (binary) {
            member?.ws === ws && audioFrame(member, data);
            return;
          }
          if (member && data.length > 12e3) return ws.close(1009);
          let o = JSON.parse(data.toString("utf8"));
          if (!o || typeof o != "object") return ws.close(1008);
          if (member)
            member.ws === ws && update(member, o);
          else {
            if (opening) return ws.close(1008, "Espera la entrada");
            opening = !0;
            let failure = await rememberWorld(o);
            if (ws.readyState !== 1) return;
            let result = failure ? { error: failure } : connect(o, ws);
            if (result.error) {
              send(ws, { op: "error", error: result.error }), ws.close(1e3);
              return;
            }
            member = result.member, clearTimeout(deadline);
          }
        } catch {
          ws.close(1008, "Formato");
        }
      }), ws.on("error", () => ws.terminate()), ws.on("close", () => {
        clearTimeout(deadline), member?.ws === ws && disconnect(member);
      });
    });
  });
  let previous = performance.now(), acc = 0, interval = manual ? null : setInterval(() => {
    let ms = performance.now();
    for (acc = Math.min(170, acc + ms - previous), previous = ms; acc >= 1e3 / 30; )
      tick(), dispatch(), acc -= 1e3 / 30;
  }, 12);
  function close() {
    clearInterval(interval);
    for (let ws of wss.clients) ws.terminate();
    return wss.close(), server.closeAllConnections(), new Promise((ok) => server.close(ok));
  }
  return { rooms: rooms4, tokens, server, tick, dispatch, close };
}

// net/start.js
var app = service();
app.server.listen(
  Number(process.env.PORT) || 1e4,
  "0.0.0.0",
  () => console.info("ZEXIO salas v1 listo")
);
process.once("SIGTERM", async () => {
  await app.close(), process.exit(0);
});
