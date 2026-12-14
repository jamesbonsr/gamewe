// game/coast.js
var coast = [
  [-119, -12],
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
  [-110, 16],
  [-121, 6]
], caves = [
  { x: 156, z: -9, name: "Gruta del Salitre", zone: 11 },
  { x: 188, z: -7, name: "Cantera del Este", zone: 12 }
], bridges = [
  { x: 138.5, z: 15, w: 23 },
  { x: 171.5, z: 15, w: 15.5 }
], caveAt = (p) => caves.find((v) => Math.abs(p.x - v.x) < 4 && Math.abs(p.z - v.z) < 9), onBridge = (x, z) => Math.abs(z - 15) < 4 && bridges.some((v) => Math.abs(x - v.x) < v.w / 2), smooth01 = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
function elevation(x, z) {
  return x <= 120 ? 0 : smooth01((x - 120) / 36) * 1.32 + smooth01((x - 149) / 36) * 0.95 + smooth01((8 - z) / 22) * smooth01((x - 140) / 14) * 1.4 + 0.39 * Math.sin(x * 0.17 + z * 0.087) * smooth01((x - 173) / 20);
}
var heightOf = (p) => elevation(p.x, p.z), coastEdges = coast.map(([x, z], i) => {
  let [bx, bz] = coast[(i + 1) % coast.length], dx = bx - x, dz = bz - z;
  return { x, z, bx, bz, dx, dz, length: Math.hypot(dx, dz) };
});
function onLand(x, z) {
  let yes = !1;
  for (let e of coastEdges) e.z > z != e.bz > z && x < e.x + (z - e.z) * e.dx / e.dz && (yes = !yes);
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
].map(([name2, label, x, z, color], i) => ({ name: name2, label, x, z, color, zone: i + 3 })), rooms = [
  ...sites,
  ...[
    ["Cafeter\xEDa", -40, -42],
    ["Cl\xEDnica", 28, -48],
    ["Librer\xEDa", 37, 38],
    ["Correos", -37, 40]
  ].map(([label, x, z], i) => ({
    label,
    x,
    z,
    zone: [4, 5, 7, 9][i],
    color: [11696963, 4818816, 9590855, 5269378][i]
  }))
], roomAt = (p) => rooms.find((r) => Math.abs(p.x - r.x) < 7 && Math.abs(p.z - r.z) < 5), outer = (p) => Math.abs(p.x) > 75 || p.z < -22 || p.z > 21;
function coastZone(p) {
  if (p.x > 133) return p.x < 172 ? 11 : 12;
  let best = 1 / 0, zone = 0;
  for (let s of sites) {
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
  for (let r of rooms) {
    let add = (dx, dz, w, d, kind) => box2(r.x + dx, r.z + dz, w, d, kind, r.zone);
    for (let s of [-1, 1]) {
      add(6.88 * s, 0, 0.24, 10, "muro");
      for (let v of [-1, 1]) add(4.05 * v, 4.88 * s, 5.9, 0.24, "muro");
      add(6.1 * s, -2 * s, 1.05, 3.8, "armario");
    }
    add(0, 0.15, 4, 0.22, "tabique"), add(-3.9, -2.5, 2.1, 1.1, "mesa"), add(3.9, 2.7, 2.2, 1.15, "mesa");
  }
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
      !onLand(x, z) || caveAt({ x, z }) || caves.some((c) => Math.abs(c.x - x) < 5.5 && Math.abs(c.z - z) < 9.7) || x > 143 && Math.abs(x - 156) < 2 && z < 15 || roads.some((path) => path.some(([u, v]) => Math.hypot(u - x, v - z) < 3.05)) || rooms.some((r) => Math.abs(x - r.x) < 9 && Math.abs(z - r.z) < 7) || trees2.some((t) => Math.hypot(t.x - x, t.z - z) < 2.6) || (trees2.push({ x, z }), box2(x, z, 0.72, 0.72, rand() < 0.52 ? "pino" : "roble", coastZone({ x, z })));
    }
  }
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
  ]
].map(smooth), widthAt = (i) => i === 0 ? 5.25 : i === 1 ? 4.6 : i === 11 ? 4.2 : i > 11 ? 3.5 : 4.22;
function roadDistance(x, z, ignore = -1) {
  let closest = 1 / 0;
  for (let [k, path] of roads.entries())
    if (k !== ignore)
      for (let i = 1; i < path.length; i++) {
        let a = path[i - 1], b = path[i];
        if (Math.abs(x - a[0]) > 12 || Math.abs(z - a[1]) > 12) continue;
        let u = b[0] - a[0], v = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v || 1))), dist = Math.sqrt((x - a[0] - t * u) ** 2 + (z - a[1] - t * v) ** 2) - widthAt(k) * 0.5;
        closest = Math.min(closest, dist);
      }
  return closest;
}

// game/world.js
var shelter = { x: 0, z: 13 }, clamp = (n, min, max) => Math.max(min, Math.min(max, n)), distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), zones = [
  ["Instituto Arce", "ARCHIVO XEN", "MUELLE  17", "BIOBANCO", "ENTRADA  B"],
  ["Las Torres", "CONSULTORIO", "VIVIENDAS", "BOTICA", "TALLER"],
  ["Distrito 06", "\u271A   U R G E N C I A S", "REFUGIO   /   06", "FARMACIA    +", "MERCADO  24"],
  ["Estaci\xF3n Sur", "AND\xC9N   06", "CERCAN\xCDAS", "TAQUILLAS", "CAF\xC9  SOL"],
  ["Parque del Este", "SUBESTACI\xD3N", "JARD\xCDN BOT\xC1NICO", "VIVEROS", "INVERNADERO"]
];
zones.push(...sites.map((s) => [s.name, s.label]));
zones.push(...caves.map((c) => [c.name, c.name]));
var district = (p) => outer(p) ? coastZone(p) : clamp(Math.floor((p.x + 15) / 30), -2, 2), districts = [-2, -1, 0, 1, 2], obstacles = [], box = (x, z, w, d, kind, zone) => obstacles.push({ x, z, w, d, kind, zone });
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
].map(([id, x, z, label, kind]) => ({ id, x, z, label, kind })), missions = [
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
      if (cb(i * 100 + j)) return !0;
  return !1;
}
for (let o of obstacles)
  query(o.x, o.z, o.w / 2, o.d / 2, (key) => {
    cells.has(key) || cells.set(key, []), cells.get(key).push(o);
  });
var edges = /* @__PURE__ */ new Map(), terrain = /* @__PURE__ */ new Map();
for (let e of coastEdges)
  query((e.x + e.bx) / 2, (e.z + e.bz) / 2, Math.abs(e.dx) / 2 + 1, Math.abs(e.dz) / 2 + 1, (k) => {
    edges.has(k) || edges.set(k, []), edges.get(k).push(e);
  });
function obstacleAt(w, x, z, r = 0.32) {
  return w?.structures?.find((o) => ![0, 4, 16].includes(o.k) && !o.open && Math.abs(x - o.x) < o.w * 0.5 + r && Math.abs(z - o.z) < o.d * 0.5 + r);
}
function blocked(x, z, r = 0.32, state, ignoreBuild = !1) {
  if (!ignoreBuild && obstacleAt(state, x, z, r) || !Number.isFinite(x + z) || x < -122 || x > 201 || Math.abs(z) > 91) return !0;
  let key = Math.floor(x / 8) * 100 + Math.floor(z / 8), border = edges.get(key);
  if (border) {
    if (!onLand(x, z)) return !0;
    for (let e of border) {
      let t = clamp(((x - e.x) * e.dx + (z - e.z) * e.dz) / e.length ** 2, 0, 1);
      if ((x - e.x - e.dx * t) ** 2 + (z - e.z - e.dz * t) ** 2 < r * r) return !0;
    }
  } else if (terrain.has(key) || terrain.set(key, onLand(x, z)), !terrain.get(key)) return !0;
  return query(
    x,
    z,
    r,
    r,
    (k) => cells.get(k)?.some((o) => !state?.cut?.includes(o.ref) && Math.abs(x - o.x) < o.w / 2 + r && Math.abs(z - o.z) < o.d / 2 + r)
  );
}
function move(p, x, z, doors, state) {
  !blocked(p.x + x, p.z, 0.32, state) && !doorsBlock(p.x + x, p.z, doors) && (p.x += x), !blocked(p.x, p.z + z, 0.32, state) && !doorsBlock(p.x, p.z + z, doors) && (p.z += z);
}
function line(a, b, r = 0, state) {
  let dx = b.x - a.x, dz = b.z - a.z;
  return state?.structures?.some((o) => {
    if (![1, 2, 3, 14].includes(o.k) || o.open) return !1;
    let x = o.x - a.x, z = o.z - a.z, w = o.w / 2 + r, d = o.d / 2 + r;
    return Math.abs(x - dx / 2) <= w + Math.abs(dx) / 2 && Math.abs(z - dz / 2) <= d + Math.abs(dz) / 2 && Math.abs(x * dz - z * dx) <= w * Math.abs(dz) + d * Math.abs(dx);
  }) ? !1 : !query(
    (a.x + b.x) * 0.5,
    (a.z + b.z) * 0.5,
    Math.abs(dx) / 2 + r,
    Math.abs(dz) / 2 + r,
    (k) => {
      let coast2 = edges.get(k);
      if (coast2)
        for (let edge of coast2) {
          let { x, z, dx: u, dz: v, length } = edge, l = Math.hypot(dx, dz), sa = (x - a.x) * dz - (z - a.z) * dx, sb = sa + u * dz - v * dx, da = (a.x - x) * v - (a.z - z) * u, db = da + dx * v - dz * u;
          if (Math.min(sa, sb) <= r * l && Math.max(sa, sb) >= -r * l && Math.min(da, db) <= r * length && Math.max(da, db) >= -r * length && Math.max(a.x, b.x) + r >= Math.min(x, x + u) && Math.min(a.x, b.x) - r <= Math.max(x, x + u) && Math.max(a.z, b.z) + r >= Math.min(z, z + v) && Math.min(a.z, b.z) - r <= Math.max(z, z + v))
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
  p.links = [];
  let k = Math.floor(p.x / 12) * 100 + Math.floor(p.z / 12);
  net.has(k) || net.set(k, []), net.get(k).push(p), corners.push(p);
}
for (let o of obstacles)
  for (let i of [-1, 1])
    for (let j of [-1, 1]) addCorner({ x: o.x + i * (o.w / 2 + 0.56), z: o.z + j * (o.d / 2 + 0.56) });
for (let x = -120; x <= 200; x += 10) for (let z = -85; z <= 86; z += 10) addCorner({ x, z });
for (let e of coastEdges)
  for (let t of [0.2, 0.5, 0.8])
    addCorner({
      x: e.x + e.dx * t - e.dz * 1.1 / e.length,
      z: e.z + e.dz * t + e.dx * 1.1 / e.length
    });
function adjacent(a, visit) {
  let key = Math.floor(a.x / 12) * 100 + Math.floor(a.z / 12);
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++) {
      let list = net.get(key + i * 100 + j);
      if (list) for (let v of list) visit(v);
    }
}
for (let a of corners)
  adjacent(a, (b) => {
    if (a.x < b.x || a.x === b.x && a.z <= b.z) return;
    let d = distance(a, b);
    d < 15 && line(a, b, 0.334) && (a.links.push({ b, d }), b.links.push({ b: a, d }));
  });
function pinAt(x, z) {
  if (!blocked(x, z, 0.4) && !doorsBlock(x, z, barriers())) return { x, z };
  let best = 1 / 0, point3 = shelter;
  for (let a of corners) {
    let d = (x - a.x) ** 2 + (z - a.z) ** 2;
    d < best && !doorsBlock(a.x, a.z, barriers()) && (best = d, point3 = a);
  }
  return { x: point3.x, z: point3.z };
}
var search = 0;
function waypoint(a, b) {
  if (line(a, b, 0.319)) return b;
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
  for (adjacent(a, (v) => {
    let d = distance(v, a);
    d > 0.082 && line(a, v, 0.319) && enqueue(v, d, v);
  }); q.length; ) {
    let { n, cost } = q.pop();
    if (!(n.cost < cost)) {
      if (Math.abs(b.x - n.x) < 19 && Math.abs(b.z - n.z) < 19 && line(n, b, 0.319))
        return { x: n.first.x, z: n.first.z };
      for (let e of n.links) enqueue(e.b, cost + e.d, n.first);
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
    let k = clamp((o.x - a.x) / (b.x - a.x || 1e-5), 0, 1);
    if (Math.abs(a.z + (b.z - a.z) * k - o.z) < 3.15) return o;
  }
}
function doorsBlock(x, z, doors = []) {
  return doors.some((o) => !o.open && Math.abs(o.x - x) < 0.4 && Math.abs(o.z - z) < 3.18);
}
function materialAt(x, z, doors) {
  if (doorsBlock(x, z, doors)) return "cristal";
  let o = obstacles.find(
    (o2) => Math.abs(x - o2.x) < o2.w * 0.5 + 0.09 && Math.abs(z - o2.z) < o2.d * 0.5 + 0.09
  );
  return o?.kind === "auto" || o?.kind === "tren" ? "metal" : o?.kind === "caja" || o?.kind === "estante" ? "madera" : o?.kind === "arbol" ? "hojas" : "piedra";
}

// game/modtools.js
var objectNames = [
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
  "moto",
  "tanque"
], buttons = {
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
  let num2 = (v, a, b, d) => {
    if (v === void 0 && d !== void 0) return d;
    if (!Number.isFinite(v) || v < a || v > b) throw Error("Valor de mod fuera del rango");
    return v;
  }, pick = (v, list2) => {
    if (!list2.includes(v)) throw Error("Opci\xF3n de bloque no v\xE1lida");
    return v;
  }, label = (v) => {
    if (typeof v != "string" || !v.trim() || v.length > 42 || /[<>\p{C}]/u.test(v))
      throw Error("Texto de bloque inv\xE1lido");
    return v.trim();
  }, list = (v, n) => {
    if (v === void 0) return [];
    if (!Array.isArray(v) || v.length > n) throw Error("Demasiados bloques");
    return v;
  }, pos = (v) => ({ x: num2(v.x, -118, 199), z: num2(v.z, -87, 86) }), zonas = list(raw.zonas, 8).map((v) => ({
    nombre: label(v.nombre),
    ...pos(v),
    radio: num2(v.radio, 1, 65, 6)
  })), objetos = list(raw.objetos, 32).map((v) => ({
    tipo: pick(v.tipo, objectNames),
    ...pos(v),
    giro: pick(v.giro ?? 0, [0, 1, 2, 3])
  }));
  if (objetos.filter((v) => ["tanque", "moto"].includes(v.tipo)).length > 8)
    throw Error("M\xE1ximo ocho veh\xEDculos adicionales");
  let funciones = list(raw.funciones, 16).map((v) => {
    let funcion = pick(v.funcion, [
      "ocultar",
      "renombrar",
      "crearBoton",
      "camara",
      "alEntrar",
      "suministro",
      "alarma",
      "clima",
      "ritmo"
    ]), b = {
      funcion,
      cuando: pick(v.cuando ?? "siempre", [
        "siempre",
        "estadio",
        "refugio",
        ...zonas.map((o) => o.nombre)
      ])
    };
    return ["renombrar", "ocultar"].includes(funcion) && (b.boton = pick(v.boton, Object.keys(buttons))), ["renombrar", "crearBoton", "alEntrar"].includes(funcion) && (b.texto = label(v.texto)), funcion === "crearBoton" && (b.accion = pick(v.accion, ["saltar", "luz", "chutar", "eco", "usar", "postura"])), funcion === "suministro" && (b.objeto = pick(v.objeto, ["water", "food", "bandage", "echo", "wood"]), b.cantidad = pick(v.cantidad ?? 1, [1, 2, 3, 4, 5])), funcion === "alarma" && (b.radio = num2(v.radio, 3, 42, 18)), funcion === "clima" && (b.tiempo = pick(v.tiempo, ["seco", "lluvia", "niebla", "tormenta"])), funcion === "ritmo" && (b.factor = num2(v.factor, 0.55, 1.35, 1)), funcion === "camara" && Object.assign(b, {
      vista: pick(v.vista, ["primera", "tercera", "cenital"]),
      distancia: num2(v.distancia, 1, 9, 3.8),
      altura: num2(v.altura, 0, 5, 1.3),
      lateral: num2(v.lateral, -2, 2, 0.4),
      fov: num2(v.fov, 55, 98, 73)
    }), b;
  });
  if (funciones.filter((v) => v.funcion === "crearBoton").length > 3)
    throw Error("M\xE1ximo tres botones nuevos");
  if (new Set(zonas.map((v) => v.nombre)).size !== zonas.length || zonas.some((v) => ["siempre", "estadio", "refugio"].includes(v.nombre)))
    throw Error("Usa nombres de zona \xFAnicos y no reservados");
  return { objetos, zonas, funciones };
}
function generateObjects(w, m) {
  for (let [i, o] of m.objetos.entries()) {
    let k = objectNames.indexOf(o.tipo);
    if (blocked(o.x, o.z, 0.23) || distance(o, { x: 0, z: 13 }) < 1.6) continue;
    if (k >= 17) {
      w.bikes.push(vehicle(o.x, o.z, "mod" + i, o.tipo, o.giro * Math.PI / 2));
      continue;
    }
    let [, cost, a, h, b] = pieces[k];
    w.structures.push({
      id: ++w.structureId,
      x: o.x,
      z: o.z,
      k,
      cost,
      rot: o.giro,
      w: o.giro % 2 ? b : a,
      d: o.giro % 2 ? a : b,
      h,
      life: 8,
      on: !0
    });
  }
}
function applies(w, p, v) {
  return v.cuando === "siempre" || v.cuando === "estadio" && w.pitch || v.cuando === "refugio" && distance(p, { x: 0, z: 13 }) < 5 || w.mod.zonas.some((z) => z.nombre === v.cuando && distance(z, p) <= z.radio);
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
      if (!["suministro", "alarma"].includes(r.funcion)) continue;
      let bit = 1 << i;
      if (!applies(w, p, r)) {
        p.insideMods & bit && (p.insideMods &= ~bit);
        continue;
      }
      if (!(p.insideMods & bit))
        if (p.insideMods = (p.insideMods || 0) | bit, r.funcion === "suministro") {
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
var dt = 1 / 30, g = 9.81, angle = (x) => Math.atan2(Math.sin(x), Math.cos(x)), towards = (x, y, amount) => x + clamp(y - x, -amount, amount), surfaces = [
  { name: "Asfalto", dry: 1.04, wet: 0.61, roll: 0.35 },
  { name: "Adoqu\xEDn", dry: 0.88, wet: 0.72, roll: 0.53 },
  { name: "Tierra", dry: 0.65, wet: 0.43, roll: 1.06 },
  { name: "Puente", dry: 0.86, wet: 0.51, roll: 0.46 }
];
function surfaceAt(b) {
  if (onBridge(b.x, b.z)) return 3;
  let side = outer(b) ? roadDistance(b.x, b.z) : Math.abs(b.x - Math.round(b.x / 30) * 30) - 4.5;
  return side <= 0 ? 0 : side < 1.84 ? 1 : 2;
}
function steadyVehicle(b) {
  b.steer = 0, b.course = b.yaw, b.lean = 0, b.slip = 0, b.load = 0, b.speed = 0, b.brake = !1;
}
function integrateBike(b, c, weather, surface2 = surfaceAt(b), grade = 0) {
  let wet = weather === "lluvia" || weather === "tormenta", road = surfaces[surface2], heavy = b.kind !== "moto", grip = (wet ? road.wet : road.dry) * g, forward = clamp(c.z || 0, -1, 1), steering = clamp(c.x || 0, -1, 1);
  b.surface = surface2, b.wet = wet, b.brake = !!(c.fire || c.stance || b.speed * forward < -0.25), b.course ??= b.yaw, b.steer = towards(b.steer || 0, steering, dt * (Math.abs(steering) < 0.1 ? 10 : 6.8));
  let top = heavy ? 7 : 15.5, motor = (b.fuel ? 1 : 0) * forward * (heavy ? 3.9 : 6.7) * clamp(1.38 - Math.abs(b.speed) / top, 0.32, 1), drag = road.roll + 35e-4 * b.speed * b.speed, prev = b.speed, target = b.brake ? 0 : b.speed + dt * (motor - grade * g), force = b.brake ? towards(b.speed, 0, 9.3 * dt) : towards(target, 0, drag * dt);
  b.speed = clamp(towards(b.speed, force, grip * dt), -3.8, top);
  let forwardAccel = (b.speed - prev) / dt, capacity = Math.sqrt(Math.max(0, grip * grip - forwardAccel * forwardAccel)), speed = Math.abs(b.speed);
  b.fuel = Math.max(0, b.fuel - speed * 96e-5);
  let turn = heavy ? 0.51 * b.steer * clamp(b.speed / 2, -1, 1) : b.speed / 1.39 * Math.tan(0.55 * b.steer / (1 + Math.pow(speed / 6, 1.66)));
  b.yaw += turn * dt;
  let diff = angle(b.yaw - b.course), limit = capacity * dt / Math.max(0.05, speed);
  heavy || speed < 1.4 ? b.course = b.yaw : b.course += clamp(diff, -limit, limit);
  let lateral = speed * turn;
  b.load = clamp(Math.hypot(lateral, forwardAccel) / grip, 0, 2.4);
  let skid = angle(b.yaw - b.course);
  b.slip = heavy ? 0 : clamp(Math.abs(skid) * Math.min(1, speed / 6) / 0.28, 0, 1.2), b.slip > 0 && (b.speed = towards(b.speed, 0, b.slip * 1.3 * dt));
  let lean = heavy ? 0 : clamp(-Math.atan2(lateral, g), -0.83, 0.83);
  return b.lean = (b.lean || 0) + (lean - (b.lean || 0)) * (1 - Math.exp(-dt * 7)), !heavy && speed > 4.5 && b.slip >= 1;
}
function travelBike(w, b, c, weather) {
  let ahead = elevation(b.x + Math.sin(b.yaw) * 0.65, b.z - Math.cos(b.yaw) * 0.65), grade = clamp((ahead - elevation(b.x, b.z)) / 0.65, -0.26, 0.26), skid = integrateBike(b, c, weather, surfaceAt(b), grade), heavy = b.kind !== "moto", impact = 0;
  for (let k = 0; k < 4; k++) {
    let dx = Math.sin(b.course) * b.speed / 120, dz = -Math.cos(b.course) * b.speed / 120, x = b.x + dx, z = b.z + dz, hit = (x2, z2) => blocked(x2, z2, heavy ? 0.95 : 0.455, w) || doorsBlock(x2, z2, w.doors);
    if (hit(x, z)) {
      let a = hit(x, b.z), d = hit(b.x, z);
      impact = a === d ? Math.abs(b.speed) : 120 * Math.abs(a ? dx : dz), !skid && (heavy || impact < 6.2) && steadyVehicle(b);
      break;
    }
    b.x = x, b.z = z;
  }
  return !heavy && (skid || impact >= 6.2) ? impact >= 6.2 ? "impact" : "slip" : "";
}
function releaseBike(b, reason) {
  b.rider = null, b.skid = b.lean < 0 ? -1 : 1, b.spin = clamp(angle(b.yaw - b.course) * 4, -1.3, 1.3), b.speed *= reason === "impact" ? 0.15 : 0.57, b.lean = b.steer = b.slip = b.load = 0;
}
function slideBike(w, b) {
  let wet = b.wet, v = towards(b.speed, 0, (wet ? 4.7 : 6.6) * dt), d = 0.5 * (b.speed + v) * dt, course = b.course ?? b.yaw, x = b.x + Math.sin(course) * d, z = b.z - Math.cos(course) * d;
  if (blocked(x, z, 0.44, w) || doorsBlock(x, z, w.doors)) {
    b.speed = 0;
    return;
  }
  b.x = x, b.z = z, b.speed = v, b.yaw += (b.spin || 0) * dt, b.spin = (b.spin || 0) * 0.94;
}

// game/expedition.js
var trees = obstacles.filter((o) => ["pino", "roble"].includes(o.kind)), fair = { x: -3, z: 51 }, tents = obstacles.filter((o) => o.kind === "carpa"), curtains = [
  { x: -4.8, z: -2.09, y: 1.55, shirt: !0 },
  { x: 4.15, z: 8.75, y: 1.63, shirt: !0 },
  { x: -3, z: 54.1, y: 2.55 },
  { x: 5, z: 61.5, y: 2.5 },
  { x: 31.08, z: 9.2, y: 1.55, shirt: !0 },
  ...rooms.map((r, i) => ({ x: r.x - 2.22, z: r.z + 5.33, y: i % 2 ? 2.36 : 2.66, shirt: i % 2 === 0 }))
], panes = rooms.flatMap((r) => [-1, 1].flatMap((sign) => [-1, 1].map((s) => ({ x: r.x + s * 4.3, z: r.z + sign * 5.172, y: 1.8 })))), pieces = [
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
  ["Trampa de pulso", 3, 1.28, 0.05, 1.28]
], poses = [[2.45, 10.05], [-1.95, -8], [8.3, 3.8], [63, -38], [-9.5, 50], [97, 2], [151, 15]], vehicle = (x, z, i, kind = "moto", yaw = 0) => ({ id: "m" + i, x, z, yaw, kind, speed: 0, fuel: 100, skid: 0 });
function initExpedition(w) {
  w.cut ??= [], w.structures ??= [], w.structureId ??= 0, w.holes ??= {}, w.shattered ??= [], w.rags ??= [], w.harms ??= {}, w.fairUntil ??= 0, w.bikes ??= w.mode === "practice" ? [] : poses.filter(([x, z]) => !blocked(x, z, 0.59)).map(([x, z], i) => vehicle(x, z, i));
  for (let p of Object.values(w.players))
    p.wood ??= 8, p.fuel ??= 1;
}
function localWeather(w, p, weather) {
  let custom = localRule(w, p, "clima");
  return custom ? custom.tiempo : !p || w.rules?.weather !== "variable" || !["lluvia", "tormenta"].includes(weather) || storms(w).some((q) => distance(q, p) < q.r) ? weather : "seco";
}
function storms(w) {
  let time = w.tick / 1160 + w.seed % 6 * 0.41;
  return [{ x: 46 * Math.sin(time), z: 26 * Math.cos(0.8 * time), r: 39 }, { x: 118 + 31 * Math.cos(time), z: -8 + 47 * Math.sin(time), r: 33 }, { x: -79 + 12 * Math.sin(time), z: 44 * Math.cos(time), r: 29 }];
}
function plan(w, p, index, rot = 0) {
  let row = pieces[index];
  if (!row) return;
  let [, cost, a, h, b] = row, r = rot % 2, x = p.x + Math.sin(p.yaw) * 2.22, z = p.z - Math.cos(p.yaw) * 2.22;
  [0, 4].includes(index) ? (x = Math.round(x / 2) * 2, z = Math.round(z / 2) * 2) : [1, 2, 3, 12].includes(index) ? (x = r ? Math.round((x - 1) / 2) * 2 + 1 : Math.round(x / 2) * 2, z = r ? Math.round(z / 2) * 2 : Math.round((z - 1) / 2) * 2 + 1) : (x = Math.round(x * 4) / 4, z = Math.round(z * 4) / 4);
  let o = { x, z, w: r ? b : a, d: r ? a : b, h, k: index, rot, life: index <= 4 ? 9 : 5, cost }, why = "", bad = (text) => {
    why || (why = text);
  };
  w.structures.length >= 128 && bad("L\xEDmite de 128 piezas"), (!outer(o) || indoor(o) || onBridge(x, z) || roadDistance(x, z) < Math.max(a, b) * 0.51) && bad("Busca terreno libre fuera de la calzada"), Math.abs(elevation(x - 1, z - 1) - elevation(x + 1, z + 1)) > 0.32 && bad("Demasiada pendiente");
  for (let i of [-0.49, 0, 0.49]) for (let j of [-0.49, 0, 0.49]) blocked(x + o.w * i, z + o.d * j, 0.07, w, !0) && bad("Terreno ocupado");
  index !== 0 && index !== 4 && Object.values(w.players).some((q) => q.hp && Math.abs(q.x - x) < o.w / 2 + 0.38 && Math.abs(q.z - z) < o.d / 2 + 0.38) && bad("Apartaos un poco"), ![0, 4].includes(index) && w.enemies.some((e) => e.hp && Math.abs(e.x - x) < o.w * 0.5 + 0.38 && Math.abs(e.z - z) < o.d * 0.5 + 0.38) && bad("Hay un infectado en la zona"), (loot.some((q) => distance(q, o) < 1.43) || w.bikes.some((q) => distance(q, o) < 1.2)) && bad("Acceso reservado");
  for (let v of w.structures)
    v.k !== index && ([0, 4].includes(v.k) || [0, 4].includes(index)) || Math.abs(x - v.x) < (v.w + o.w) / 2 - 0.09 && Math.abs(z - v.z) < (v.d + o.d) / 2 - 0.09 && bad("Otra pieza ocupa ese lugar");
  return w.mode !== "free" && p.wood < cost && bad("Falta madera"), { o, why };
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
  let tree = trees.find((v) => Math.abs(p.x - v.x) < 2.2 && distance(p, v) < 2.15 && !w.cut.includes(v.ref));
  if (tree) return { act: "tree", tree, label: "Talar \xE1rbol \xB7 +" + 6 * w.rules.harvest };
  let rag = curtains.findIndex((v, i) => distance(p, v) < 1.81 && !w.rags.includes(i));
  if (rag >= 0) return { act: "rag", rag, label: "Recuperar tela para vendas" };
  let pane = panes.findIndex((v, i) => distance(p, v) < 1.7 && !w.shattered.includes(i));
  if (pane >= 0) return { act: "pane", pane, label: "Romper ventana" };
  let tent = tents.find((o) => distance(o, p) < 3.69 && !w.cut.includes(o.ref));
  if (tent) return { act: "tent", tent, label: "Desmontar carpa" };
}
function act(sim, p, c) {
  let w = sim.state, say = (text) => sim.emit("aviso", p, text);
  if (!w.structures || w.pitch || w.mode === "practice") return !1;
  if (c.place != null && Number.isInteger(c.place) && !p.riding && !p.fair) {
    let spot = plan(w, p, c.place, c.turn || 0);
    if (spot && !spot.why) {
      let o2 = spot.o;
      o2.id = ++w.structureId, o2.owner = p.id, w.mode !== "free" && (p.wood -= o2.cost), w.structures.push(o2), sim.noise(o2, 12), sim.emit("golpe", p), say(pieces[o2.k][0] + " \xB7 construida");
    } else spot && say(spot.why);
  }
  if (c.remove || c.repair) {
    let o2 = nearestBuild(w, p);
    o2 ? c.remove ? (w.structures.splice(w.structures.indexOf(o2), 1), w.mode !== "free" && (p.wood += Math.ceil(o2.cost * 0.5)), sim.emit("rotura", o2), say("Materiales recuperados")) : p.wood && o2.life < 9 ? (p.wood--, o2.life = 9, say("Reparaci\xF3n terminada")) : say("Necesitas una madera y una pieza da\xF1ada") : say("Mira hacia una pieza a menos de 3,6 m");
  }
  if (!c.use && !c.ride) return !1;
  let item = worldAction(w, p);
  if (!item) return !1;
  let { act: act2, bike, tree, rag, pane, tent, build: o } = item;
  if (act2 === "tree" || act2 === "tent") {
    let source = tree || tent;
    if (w.cut.includes(source.ref)) return !0;
    w.cut.push(source.ref), p.wood += tree ? 6 * w.rules.harvest : 3, p.pickup = 0.55, sim.noise(source, 18), sim.emit("rotura", p), say("Madera \xB7 " + p.wood);
  } else if (act2 === "rag")
    w.rags.push(rag), p.inventory.bandage += 2, say("Dos vendas recuperadas");
  else if (act2 === "pane")
    w.shattered.push(pane), sim.noise(p, 23), sim.emit("rotura", p);
  else if (act2 === "fair")
    w.fairUntil <= w.tick ? (w.fairUntil = w.tick + 600, p.fair = w.tick || 1, p.origin = { x: p.x, z: p.z }, p.yaw = Math.PI, p.pitch = -0.17, p.stance = 0, p.aim = !1, sim.noise(fair, 49, !0), say("Noria \xB7 mira alrededor")) : say("Espera al siguiente giro");
  else if (act2 === "stop")
    w.tick - p.fair > 40 && w.fairUntil - w.tick > 42 ? say("Bajar\xE1s al llegar al and\xE9n") : finishFair(w, p);
  else if (act2 === "ride") {
    if (bike.skid)
      return bike.skid = 0, steadyVehicle(bike), say("Moto levantada"), !0;
    if (bike.fuel < 1)
      return p.fuel ? (p.fuel--, bike.fuel = 100, say("Dep\xF3sito lleno")) : say("Necesitas combustible"), !0;
    if (p.carried)
      return say("Suelta el objeto primero"), !0;
    steadyVehicle(bike), p.riding = bike.id, bike.rider = p.id, p.yaw = bike.yaw, p.pitch = -0.16, p.x = bike.x, p.z = bike.z, p.stance = 0, p.jump = 0, p.aim = !1;
  } else if (act2 === "park") {
    let b = w.bikes.find((b2) => b2.id === p.riding);
    if (!b || b.rider !== p.id)
      return p.riding = null, !0;
    b && Math.abs(b.speed) > 2.7 ? say("Frena antes de bajar") : (b && (b.rider = null, steadyVehicle(b)), p.riding = null);
  } else o && (o.k === 3 && (o.open && Object.values(w.players).some((q) => Math.abs(q.x - o.x) < o.w / 2 + 0.32 && Math.abs(q.z - o.z) < o.d / 2 + 0.32) ? say("Paso ocupado") : o.open = !o.open), o.k === 7 && (!o.rest || w.tick >= o.rest) && (p.energy = 100, p.fatigue = 0, p.stress = Math.max(0, p.stress - 45), o.rest = w.tick + 900, say("Has descansado")), o.k === 8 && (o.wood ? (p.wood += o.wood, o.wood = 0) : p.wood >= 4 ? (o.wood = 4, p.wood -= 4) : say("Necesitas cuatro maderas")), o.k === 9 && (o.on = !o.on), o.k === 11 && (!o.rest || o.rest < w.tick ? (p.inventory.food++, o.rest = w.tick + 2400, say("Una raci\xF3n")) : say("La cosecha est\xE1 creciendo")), o.k === 13 && (p.wood >= 3 ? (p.wood -= 3, p.inventory.kit++, say("Piezas fabricadas")) : say("Necesitas tres maderas")));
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
    let injury = Math.round(4 + 0.113 * b.speed * b.speed);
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
function damageAt(sim, x, y, z) {
  let w = sim.state, o = obstacleAt(w, x, z, 0.08);
  if (o && y < o.h)
    return --o.life <= 0 ? (w.structures.splice(w.structures.indexOf(o), 1), sim.emit("rotura", o)) : sim.emit("golpe", o), !0;
  let pane = panes.findIndex((v, i) => !w.shattered.includes(i) && Math.abs(v.z - z) < 0.11 && Math.abs(v.x - x) < 1.82 && Math.abs(v.y - y) < 0.65);
  if (pane >= 0)
    return w.shattered.push(pane), sim.emit("rotura", { x, z }), sim.noise({ x, z }, 20), !0;
  let rag = curtains.findIndex((v, i) => !w.rags.includes(i) && Math.abs(v.z - z) < 0.16 && Math.abs(v.x - x) < (v.shirt ? 0.48 : 1.07) && y > v.y - (v.shirt ? 0.89 : 1.75) && y < v.y);
  if (rag >= 0) {
    let v = curtains[rag], holes = w.holes[rag] ??= [];
    return holes.length < 20 && holes.push([Math.round((x - v.x) * 100), Math.round((y - v.y) * 100)]), holes.length >= 9 && w.rags.push(rag), sim.emit("golpe", { x, z }), !0;
  }
  for (let v of tents) if (!w.cut.includes(v.ref) && Math.abs(v.x - x) < 2.55 && Math.abs(v.z - z) < 2.55 && y > 0.02 && y < 3.32) {
    let n = w.harms[v.ref] = (w.harms[v.ref] || 0) + 1;
    return n >= 4 && w.cut.push(v.ref), sim.emit(n >= 4 ? "rotura" : "golpe", { x, z }), !0;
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

// game/rules.js
var choices = {
  damage: ["Da\xF1o recibido", [0.6, 1, 1.45], ["Suave", "Normal", "Cr\xEDtico"]],
  density: [
    "Cantidad de zombis",
    [0, 0.55, 1, 1.6, 2],
    ["Ninguno", "Pocos", "Normal", "Muchos", "Extrema"]
  ],
  loot: ["Bot\xEDn", [0.6, 1, 1.75], ["Escaso", "Normal", "Abundante"]],
  time: ["Ciclo de 24 horas", [0.5, 1, 2], ["6 min", "12 min", "24 min"]],
  supplies: ["Hambre y sed", [0, 1, 1.6], ["Desactivadas", "Normales", "Intensas"]],
  weather: [
    "Clima",
    ["seco", "variable", "lluvia", "niebla", "tormenta"],
    ["Despejado", "Variable", "Lluvia", "Niebla", "Tormenta"]
  ],
  start: ["Hora de inicio", [7, 16, 22], ["Amanecer", "Tarde", "Noche"]],
  harvest: ["Materiales de tala", [1, 2, 4], ["Normal", "Doble", "Cu\xE1druple"]],
  recovery: ["Reaparici\xF3n", [10, 20, 45], ["10 segundos", "20 segundos", "45 segundos"]]
};
function normalizeRules(raw) {
  let out = {};
  for (let [key, [, list]] of Object.entries(choices))
    out[key] = list.includes(raw?.[key]) ? raw[key] : ["harvest", "density"].includes(key) ? 1 : list[1];
  return out;
}

// game/debris.js
var radius = 0.149, floorY = (o) => (indoor(o) ? 0.105 : 0.022) + (o.piece && o.piece !== "Head" ? 0.074 : radius);
function addPart(w, v) {
  w.parts.length >= 16 && w.parts.shift(), w.parts.push(v);
}
function breakAway(sim, p, e, piece = "Head") {
  let w = sim.state;
  if (piece === "Head") e.separated = !0;
  else {
    if (e.missing ??= [], e.missing.includes(piece)) return;
    e.missing.push(piece);
  }
  let side = w.partId % 2 === 0 ? 1 : -1, angle2 = p.yaw + side * (0.29 + 0.021 * (w.tick % 11));
  addPart(w, {
    id: "part" + w.partId++,
    kind: e.type,
    piece,
    x: e.x,
    z: e.z,
    y: piece.startsWith("Foot") ? 0.14 : e.crawl ? 0.48 : piece === "Head" ? 1.55 : 1.04,
    vx: 1.75 * Math.sin(angle2),
    vz: -1.75 * Math.cos(angle2),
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
    part.y < 1.38 && next < d && line(p, part) && !crossing(p, part, w.doors) && (found = part, d = next);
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
      let x = o.x + o.vx * dt4, z = o.z + o.vz * dt4;
      if (blocked(x, o.z, radius) || crossing(o, { x, z: o.z }, w.doors) ? o.vx *= -0.44 : o.x = x, blocked(o.x, z, radius) || crossing(o, { x: o.x, z }, w.doors) ? o.vz *= -0.44 : o.z = z, o.vy -= 9.81 * dt4, o.y += o.vy * dt4, o.y > 3.32 && indoor(o) && (o.y = 3.32, o.vy = -Math.abs(o.vy) * 0.38), o.y <= floor)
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

// game/manifest.js
var bases = [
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
], modes = ["normal", "futbol", "caceria", "expedicion", "ruta"], number = (v, min, max, d) => {
  if (v === void 0) return d;
  if (!Number.isFinite(v) || v < min || v > max)
    throw Error("Valor fuera del intervalo " + min + " a " + max);
  return Math.round(v * 100) / 100;
};
function name(v, size = 32) {
  if (typeof v != "string" || !v.trim() || v.length > size || /[<>\p{C}]/u.test(v))
    throw Error("Texto no v\xE1lido");
  return v.trim();
}
function normalizeMod(raw) {
  if (!raw) return null;
  if (raw.formato !== "zexio.mod.v1") throw Error("El formato debe ser zexio.mod.v1");
  for (let k of Object.keys(raw))
    if (![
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
    if (!bases.includes(row.base)) throw Error("Comportamiento no v\xE1lido");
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
  }), blocks = toolsMod(raw);
  if (mode === "ruta" && !blocks.zonas.length)
    throw Error("A\xF1ade al menos una zona para hacer el recorrido");
  return {
    ...blocks,
    formato: "zexio.mod.v1",
    nombre: name(raw.nombre),
    descripcion: name(raw.descripcion || raw.nombre, 180),
    modo: mode,
    infectados: infected2,
    objetivo: mode === "ruta" ? blocks.zonas.length : Math.round(
      number(raw.objetivo, 1, 100, mode === "futbol" ? 3 : mode === "expedicion" ? 6 : 20)
    ),
    gravedad: number(raw.gravedad, 0.4, 2, 1),
    rebote: number(raw.rebote, 0.1, 0.95, 0.58),
    velocidad: number(raw.velocidad, 0.7, 1.5, 1),
    balon: number(raw.balon, 0.6, 2, 1),
    minutos: Math.round(number(raw.minutos, 1, 40, 8))
  };
}
function adaptEnemy(w, e, index) {
  let list = w.mod?.infectados;
  if (!list?.length) return e;
  let weight = list.reduce((s, v) => s + v.peso, 0), n = (index * 43 + w.seed * 13) % 100 * Math.max(1, weight / 100), i = list.findIndex((v) => (n -= v.peso) < 0);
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
  w.mod = normalizeMod(raw), w.mod && (generateObjects(w, w.mod), w.enemies.forEach((v, i) => adaptEnemy(w, v, i)), w.mod.modo === "futbol" && (w.enemies = [], w.pitch = {
    score: [0, 0],
    ball: { x: 0, z: 0, y: 0.27, vx: 0, vz: 0, vy: 0, roll: 0 },
    until: 0,
    timer: 0
  }));
}

// game/modes.js
function random(w) {
  return w.rng = Math.imul(w.rng ?? w.seed + 173, 1664525) + 1013904223 >>> 0, w.rng / 4294967296;
}
function resident(type, w) {
  return type === "survival" || type === "campaign" || type === "extreme";
}
function hidden(pos, p, w) {
  let d = distance(pos, p);
  return d < 14 ? !1 : !line(pos, p, 0, w) || crossing(p, pos, w.doors) ? !0 : d >= 21 && (pos.x - p.x) * Math.sin(p.yaw) - (pos.z - p.z) * Math.cos(p.yaw) < -0.33 * d;
}
function arrivals(sim, players, spawn2, env) {
  let w = sim.state;
  if (w.rules?.density === 0 || !players.length || !resident(w.mode) || w.tick < w.nextArrival) return;
  let center = players[w.serial % players.length], tough = w.mode === "extreme", wild = w.mode === "survival", near = w.enemies.filter((e) => e.hp && distance(e, center) < 26).length, pressured = center.hp < 39 || center.stress > 76 || near > 4 || center.stock[0] + center.stock[1] < 5, recent = w.tick - w.lastFight < 225, budget = clamp(
    4 + Number(wild) + Number(tough) * 2 + +(env.light < 0.24) + Math.floor(center.explored.length / 6) - (pressured ? 3 : 0),
    2,
    11
  );
  if (w.nextArrival = w.tick + Math.round(
    (70 + random(w) * 120) * (tough ? 0.69 : wild ? 0.84 : 1) * (pressured ? 1.82 : 1) / (w.rules?.density || 1)
  ), near >= Math.round(budget * (w.rules?.density || 1)) || recent && pressured) return;
  let id = "roam" + w.serial % 32, current = w.enemies.find((e) => e.id === id);
  if (w.serial++, !(current && (current.hp && players.some((p) => distance(p, current) < 46) || w.tick - current.fell < 46)))
    for (let j = 0; j < 68; j++) {
      let a = random(w) * Math.PI * 2, r = 14 + random(w) * 15, pos = { x: center.x + Math.sin(a) * r, z: center.z + Math.cos(a) * r };
      if (blocked(pos.x, pos.z, 0.56, w) || doorsBlock(pos.x, pos.z, w.doors) || distance(pos, shelter) < 9 || players.some((p) => !hidden(pos, p, w)) || w.enemies.some((e2) => e2.hp && distance(e2, pos) < 3.3))
        continue;
      let types = indoor(pos) ? ["acechador", "durmiente", "imitador", "reptante", "acechador"] : [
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
      ], kind = types[Math.floor(random(w) * types.length)], e = spawn2(pos.x, pos.z, kind, id);
      adaptEnemy(w, e, w.serial), e.id = id, e.heading = a, e.patrolAt = w.tick + 20, current ? w.enemies[w.enemies.indexOf(current)] = e : w.enemies.push(e);
      return;
    }
}
function patrol(w, e, i) {
  if (!(e.type === "durmiente" || e.type === "acechador" || w.tick < (e.patrolAt ?? 120 + i * 17))) {
    e.patrolAt = w.tick + 240 + Math.floor(random(w) * 240);
    for (let j = 0; j < 6; j++) {
      let angle2 = random(w) * 6.283, d = 3 + random(w) * 7, v = { x: e.x + Math.sin(angle2) * d, z: e.z + Math.cos(angle2) * d };
      if (!blocked(v.x, v.z, 0.4, w) && !doorsBlock(v.x, v.z, w.doors) && line(e, v, 0.32, w) && !crossing(e, v, w.doors)) {
        e.target = e.way = v, e.memory = 8, e.mode = "ronda";
        return;
      }
    }
  }
}
function hear(w, e, env) {
  let best = 0, heard;
  for (let n of w.sounds) {
    if (e.lastSound >= n.no) continue;
    let d = distance(n, e), sensitivity = e.type === "rastreador" ? 1.42 : e.type === "durmiente" ? 0.74 : 1;
    if (d > n.r * sensitivity * 1.15) continue;
    let attenuation = (line(n, e, 0, w) ? 1 : 0.46) * (crossing(n, e, w.doors) ? 0.57 : 1), score = n.r * sensitivity * attenuation * (env.weather === "tormenta" ? 0.72 : env.weather === "lluvia" ? 0.88 : 1) * (indoor(n) && indoor(e) ? 1.09 : 1) - d;
    score > best && (best = score, heard = n);
  }
  if (!heard) return;
  e.lastSound = heard.no;
  let loud = heard.priority || heard.r >= 20;
  !loud && (e.mode === "caza" && e.memory > 2.6 || e.rush) || (e.mode = "investiga", e.rush = !!loud, e.target = { x: heard.x, z: heard.z }, e.memory = loud ? 19 : 6, e.searchDuration = loud ? 5.8 + (e.type === "rastreador" ? 3 : 0) : 2.6);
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
  for (let v of w.throws)
    w.tick === v.land && (sim.noise(v, 39, !0), sim.emit("estallido", v, "Eco \xB7 se\xF1al ac\xFAstica"), w.effects.push({ kind: "echo", x: v.x, z: v.z, until: w.tick + 14 }), w.effects.length > 12 && w.effects.shift());
  w.throws = w.throws.filter((v) => v.land > w.tick);
}
function hitZone(e, y) {
  let height = y / sizeOf(e);
  if (e.crawl)
    return height < -0.11 || height > 0.76 ? null : height > 0.39 ? "cabeza" : "torso";
  let h = height / posture(e);
  return h < -0.1 || h > 2.01 ? null : h > 1.47 ? "cabeza" : h < 0.83 ? "piernas" : "torso";
}
function react(sim, p, e, zone, power, side = 1) {
  let w = sim.state, dmg = Math.ceil(power * (zone === "cabeza" ? 1.95 : zone === "piernas" ? 0.38 : zone === "brazo" ? 0.49 : 1));
  e.hp = Math.max(0, e.hp - dmg), e.reaction = zone, e.stagger = e.crawl ? 0.13 : 0.24, e.hitSide = side > 0 ? 1 : -1, e.hurtAt = w.tick, e.hp && w.mode !== "practice" && (e.mode = "investiga", e.target = { x: p.x, z: p.z }, e.memory = 7, e.way = null, e.searchDuration = 3, e.heading = Math.atan2(p.x - e.x, p.z - e.z));
  let limb = side > 0 ? "_L" : "_R";
  if (zone === "brazo" && (e.armHits ??= {}, e.armHits[limb] = (e.armHits[limb] || 0) + 1, (e.armHits[limb] >= 2 || power >= 4) && breakAway(sim, p, e, "LowerArm" + limb)), zone === "piernas" && e.crawl && !e.missing?.includes("Foot" + limb) && breakAway(sim, p, e, "Foot" + limb), e.hp && zone === "piernas" && !e.crawl && (e.legHits = (e.legHits || 0) + 1, e.legHits >= 2 || power >= 4 ? (e.crawl = !0, e.dropAt = w.tick, breakAway(sim, p, e, "Foot" + limb), e.stagger = 0.72, sim.emit("caida", e)) : e.trip = 0.42), !e.hp && (p.kills++, e.fell = w.tick, zone === "cabeza" && breakAway(sim, p, e), w.mode !== "practice" && (p.kills % 2 === 0 && w.rules.loot >= 1 || random(w) < 0.27 * w.rules.loot))) {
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
  let gear = p.gear.map((i) => armor[i]), mass = gear.reduce((a, g2) => a + g2[2], slots[p.slot].mass + (p.optic === 2 ? 1 : 0) + (p.brace ? 2 : 0)) + Object.values(p.inventory).reduce((a, b) => a + b, 0) * 0.35, capacity = p.gear.includes(2) ? 27 : 17;
  return {
    mass,
    capacity,
    protection: gear.reduce((a, g2) => a + g2[1], 0),
    mobility: clamp(1.09 - mass * 9e-3 - Math.max(0, mass - capacity) * 0.035, 0.52, 1)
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
  if (Number.isInteger(c.mode) && (p.reloadMode = clamp(c.mode, 0, 2)), Number.isInteger(c.quick) && c.quick >= 0 && c.quick < 4) {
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
  p.inspect = 0, cat.cap && (p.rounds[p.slot] = --p.cells), p.shots++, practice || (p.condition[p.slot] = Math.max(20, p.condition[p.slot] - 0.28)), p.cooldown = cat.delay * (1 + (100 - p.condition[p.slot]) * 2e-3), sim.noise(p, cat.noise), emit("disparo", p.slot);
  let best = cat.reach, target, zone, side, sin = Math.sin(p.yaw), cos = Math.cos(p.yaw), error = (1 - p.energy / 100) * 8e-3 + p.stress * 12e-5 + (100 - p.hp) * 8e-5, assist = (p.aim ? 0.044 : 0.032) + (p.brace ? 7e-3 : 0) + (p.breath ? 6e-3 : 0) + (c.assist ? 0.02 : 0) - error;
  for (let e of sim.state.enemies) {
    if (e.hp <= 0) continue;
    let d = distance(e, p), x = e.x - p.x, z = e.z - p.z, y = heightOf(p) - heightOf(e) + 1.61 - p.stance * 0.48 + Math.tan(p.pitch) * d, hit = hitZone(e, y);
    if (d < best && x * sin - z * cos > 0 && Math.abs(x * cos + z * sin) < 0.54 + d * assist && hit && !crossing(e, p, sim.state.doors) && line(e, p, 0, sim.state)) {
      let offset = -(x * cos + z * sin);
      side = offset * Math.cos(e.heading + p.yaw) > 0 ? 1 : -1, zone = hit === "torso" && Math.abs(offset) > 0.245 && Math.abs(offset) < 0.456 && !e.crawl ? "brazo" : hit, target = e, best = d;
    }
  }
  if (target)
    p.hits++, react(sim, p, target, zone, cat.power, side);
  else {
    p.stress = Math.min(100, p.stress + 1.35);
    let w = sim.state;
    for (let i = 1; i <= cat.reach * 8; i++) {
      let x = p.x + sin * i / 8, z = p.z - cos * i / 8, gate = crossing(p, { x, z }, w.doors), y = 1.61 - p.stance * 0.48 + Math.tan(p.pitch) * i / 8;
      if (damageAt(sim, x, y, z)) break;
      if (y < 0 || gate || blocked(x, z, 0.02, w)) {
        if (y > 3.32) break;
        let mat = y < 0 ? "piedra" : gate ? gate.glass ? "cristal" : "metal" : materialAt(x, z, w.doors), mark = { x: x - sin * 0.105, y: Math.max(0.024, y), z: z + cos * 0.105, mat, tick: w.tick };
        w.marks.push(mark), w.marks.length > 28 && w.marks.shift(), gate?.glass && y > 0 && (gate.open = !0, sim.emit("rotura", p)), sim.emit("material", p, mat);
        break;
      }
    }
  }
}

// game/identity.js
var wardrobe = {
  style: ["Degradado", "Corto", "Recogido", "Rapado", "Ondulado", "Cresta"],
  hair: ["Negro", "Casta\xF1o", "Miel", "Cobre", "Plata", "Granate"],
  skin: ["Claro", "Oliva", "Moreno", "Oscuro"],
  jacket: ["Selva", "Pizarra", "Arena", "\xD3xido", "Oc\xE9ano", "Nieve"],
  pack: ["Carb\xF3n", "Verde", "Coyote", "Granate"]
};
function avatar(v) {
  let out = {};
  for (let [k, list] of Object.entries(wardrobe)) {
    let n = v?.[k];
    out[k] = Number.isInteger(n) && n >= 0 && n < list.length ? n : 0;
  }
  return out;
}

// game/modzip.js
import { zipSync, unzipSync, strToU8, strFromU8 } from "fflate";
var fail = () => {
  throw Error("ZIP no v\xE1lido. Solo se admite zexio.json en la ra\xEDz, sin cifrar y de hasta 12 KiB.");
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
  (bytes.length > 24576 || bytes.length < 118) && fail();
  let v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), i = (p) => v.getUint16(p, !0), u = (p) => v.getUint32(p, !0), end = bytes.length - 22;
  (u(end) !== 101010256 || i(end + 20) !== 0 || i(end + 8) !== 1 || i(end + 10) !== 1 || u(end + 4) !== 0) && fail();
  let o = u(end + 16);
  (o >= end - 45 || o + u(end + 12) !== end || u(o) !== 33639248 || u(o + 42) !== 0 || u(0) !== 67324752) && fail();
  let size = u(o + 24), compressed = u(o + 20);
  (i(o + 8) & 1 || i(6) & 1 || ![0, 8].includes(i(o + 10)) || i(o + 10) !== i(8) || size > 12288 || size < 2 || compressed > 16384) && fail(), (i(o + 28) !== 10 || i(26) !== 10 || 40 + i(28) + compressed > o || strFromU8(bytes.subarray(30, 40)) !== "zexio.json" || strFromU8(bytes.subarray(o + 46, o + 56)) !== "zexio.json") && fail();
  let content = unzipSync(bytes)["zexio.json"];
  (!content || content.length !== size || crc(content) !== u(o + 16)) && fail();
  let mod = normalizeMod(JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(content)));
  return mod || fail(), mod;
}
function zipMod(mod) {
  return zipSync(
    { "zexio.json": strToU8(JSON.stringify(normalizeMod(mod), null, 2)) },
    { level: 6, mtime: new Date(2025, 0, 1) }
  );
}
var packMod = (mod) => mod ? btoa(String.fromCharCode(...zipMod(mod))) : null;
function parseMod(raw) {
  if (typeof raw != "string" || raw.length > 33e3 || !raw)
    throw Error("Paquete de mod vac\xEDo o demasiado grande");
  return readZip(Uint8Array.from(atob(raw), (c) => c.charCodeAt(0)));
}

// game/match.js
var step = 1 / 30;
function formation(p, index) {
  let team = index % 2;
  p.team = team, p.x = Math.floor(index / 2) * 3.2 * (index > 3 ? -1 : 1), p.z = team ? -6 : 6, p.yaw = team ? Math.PI : 0, p.pitch = -0.22, p.hp = 100, p.cooldown = p.kickBuffer = 0, p.passing = !1, p.stance = 0, p.slide = 0, p.jump = 0;
}
function lineUp(w, p, slot) {
  w.pitch && formation(p, slot);
}
function restart(w) {
  let match = w.pitch;
  match.score = [0, 0], match.timer = 0, match.started = !1, match.result = null, match.ball = { x: 0, z: 0, y: 0.27, vx: 0, vz: 0, vy: 0, roll: 0 }, match.until = w.tick + 36, Object.values(w.players).forEach(formation);
}
function football(sim, live) {
  let w = sim.state, m = w.pitch, b = m.ball, spec = w.mod;
  if (m.result) {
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
        formation(p, 2 * other.length + 1 - side), other.push(p);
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
    let ai = p.id === "portero", dir = p.team ? 1 : -1, x = clamp(c.x || 0, -1, 1), z = clamp(c.z || 0, -1, 1);
    if (ai) {
      let own = -dir, attack = b.z * own > 1 || m.timer > 150 && Math.abs(b.z) < 7, targetZ = attack ? clamp(b.z + b.vz * 0.135, -16.2, 16.2) : own * 9.5, targetX = attack ? clamp(b.x + b.vx * 0.12, -11.1, 11.1) : b.x * 0.58;
      p.yaw = Math.atan2(targetX - p.x, p.z - targetZ), z = m.started && w.tick >= m.until ? clamp(Math.hypot(targetX - p.x, targetZ - p.z) * 2, 0, 1) : 0;
    } else
      p.yaw += clamp(c.lookX || 0, -1, 1), p.pitch = clamp(p.pitch + (c.lookY || 0), -1.22, 1);
    let l = Math.max(1, Math.hypot(x, z));
    p.moving = Math.hypot(x, z) > 0.12, p.running = !!(p.moving && c.run && p.energy > 1), p.energy = clamp((p.energy || 0) + step * (p.running ? -12 : 8), 0, 100), p.jump = Math.max(0, p.jump - step), c.jump && !p.jump && (p.jump = 0.65), p.slide = Math.max(0, p.slide - step), c.stance && !p.slide && (p.slide = 0.4), p.cooldown = Math.max(0, p.cooldown - step);
    let v = (p.slide ? 8 : p.running ? 6.6 : ai ? 3.5 : 4.7) * spec.velocidad * step / l, a = Math.sin(p.yaw), d = Math.cos(p.yaw);
    if (p.x = clamp(p.x + v * (x * d + z * a), -11.52, 11.52), p.z = clamp(p.z + v * (x * a - z * d), -17.5, 17.5), m.until > w.tick || !m.started) continue;
    !ai && (c.fire || c.echo || c.use) ? (p.passing = !!c.echo, p.kickBuffer = 8, p.power = !!c.aim) : p.kickBuffer = Math.max(0, (p.kickBuffer || 0) - 1);
    let range = distance(p, b);
    if (!p.cooldown && range < (ai ? 1.18 : 1.75 + spec.balon * 0.14) && b.y < (p.jump ? 2.16 : 1.55) && (p.kickBuffer || ai)) {
      let pass = !ai && p.passing, power = ai ? 10.1 : pass ? 9.5 : p.power ? 20.5 : 15, yaw = ai ? Math.atan2(1.7 * Math.sin(w.tick * 0.17) - p.x, p.z - dir * 18) : p.yaw;
      if (pass) {
        let cost = 1 / 0;
        for (let peer of players) {
          if (peer === p || peer.team !== p.team) continue;
          let xp = peer.x - p.x, zp = peer.z - p.z, dist = Math.hypot(xp, zp), front = (xp * a - zp * d) / Math.max(1e-3, dist), value = (1 - front) * 12 + dist * 0.1;
          dist < 24 && front > 0.15 && value < cost && (yaw = Math.atan2(xp, -zp), cost = value);
        }
      }
      b.vx = Math.sin(yaw) * power, b.vz = -Math.cos(yaw) * power, b.vy = ai ? 2 : pass ? 1.05 : clamp(2.6 + 5 * p.pitch + (p.jump ? 1.85 : 0), 1.25, 5.9), b.curve = ai || pass ? 0 : clamp(c.x || 0, -1, 1) * 0.52, p.cooldown = ai ? 0.81 : 0.38, p.kickBuffer = 0, p.kicked = w.tick, b.last = p.id, b.lastTick = w.tick, m.control = null, sim.emit("balon", p);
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
    if (zone && players.find((p) => distance(zone, p) <= zone.radio)) {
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

// net/vault.js
import { randomBytes, createCipheriv, createDecipheriv, createHmac } from "node:crypto";
import { deflateRawSync, inflateRawSync } from "node:zlib";
var secret = /^[0-9a-f]{64}$/i.test(process.env.ZEXIO_SAVE_KEY || "") ? Buffer.from(process.env.ZEXIO_SAVE_KEY, "hex") : randomBytes(32), expedition = () => randomBytes(9).toString("base64url"), profile = (room, value) => createHmac("sha256", secret).update(
  room.uuid + "|" + (typeof value == "string" && /^[a-zA-Z0-9_-]{20,60}$/.test(value) ? value : expedition())
).digest("base64url");
function park(room, m) {
  let p = room.sim.state.players[m.id];
  p && (room.returning.delete(m.profile), room.returning.set(m.profile, { ...p, online: !1, held: !1, seq: -1, riding: null }), room.returning.size > 12 && room.returning.delete(room.returning.keys().next().value));
}
function archive(room) {
  let w = room.sim.state, returning = new Map(room.returning);
  for (let m of room.members.values()) {
    let p = w.players[m.id];
    returning.set(m.profile, { ...p, id: "", online: !1, held: !1, riding: null, seq: -1 });
  }
  let state = {
    ...w,
    players: {},
    restVote: null,
    bikes: w.bikes?.map((b) => ({ ...b, rider: null, speed: 0 })),
    sounds: [],
    effects: [],
    throws: [],
    marks: []
  }, data = Buffer.from(
    JSON.stringify(
      {
        version: 1,
        uuid: room.uuid,
        owner: room.owner,
        title: room.title,
        state,
        profiles: [...returning].slice(-12)
      },
      (_, v) => typeof v == "number" && !Number.isInteger(v) ? Math.round(v * 1e5) / 1e5 : v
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

// net/server.js
import { createServer } from "node:http";
import { randomBytes as randomBytes2, randomInt } from "node:crypto";
import { WebSocketServer } from "ws";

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
  { x: -35.5, z: 37.4 }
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
    (bonus ? "Alijo especial \xB7 botiqu\xEDn, granada de sonido y " : "") + itemNames[key] + " \xD72 \xB7 pieza y reservas"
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

// net/team.js
function canHelp(w, p, v) {
  return p && p.hp > 0 && v && v.hp === 0 && v.online && v.down > w.tick && distance(p, v) <= 2.24 && line(p, v, 0, w) && !crossing(p, v, w.doors);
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
    if (p.revive = saved ? (p.revive || 0) + 1 : 0, p.revive >= 60 || p.down <= w.tick) {
      let rescue = p.revive >= 60;
      rescue || Object.assign(p, {
        x: (member.slot - 2.5) * 0.62,
        z: 13,
        yaw: 0,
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

// game/story.js
function daylight(state, p) {
  let hour = ((state.rules?.start ?? 16) + state.tick / (900 * (state.rules?.time || 1)) + state.rest) % 24, light = clamp(0.5 + 0.69 * Math.sin((hour - 6) * Math.PI / 12), 0.09, 1), weather = state.rules?.weather && state.rules.weather !== "variable" ? state.rules.weather : ["seco", "lluvia", "niebla", "tormenta", "seco"][Math.floor(state.tick / 2400 + state.seed % 3) % 5];
  return { hour, light, weather: localWeather(state, p, weather), regional: weather };
}
function nearby(state, p) {
  if (state.mode === "practice") return;
  let extra = worldAction(state, p);
  if (extra) return { id: extra.act, ...extra };
  let close = (o) => distance(p, o) < 1.88 && !crossing(o, p, state.doors) && line(o, p, 0, state), bag = state.drops.filter(close).sort((a, b) => distance(a, p) - distance(b, p))[0];
  if (bag && distance(bag, p) < 0.96) return bag;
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
  let found = loot.find(
    (o, i) => (i > 5 || i === state.chapter && state.mode !== "survival") && !state.taken.includes(o.id) && distance(o, p) < 2.1 && !crossing(o, p, state.doors) && line(o, p, 0, state)
  );
  if (found || bag) return found || bag;
  if (atBase(p)) return { id: "home", label: "Abrir puesto de descanso" };
}
function interact(sim, p, c) {
  let w = sim.state, practice = w.mode === "practice", emit = (type, detail) => sim.emit(type, p, detail), say = (msg) => emit("aviso", msg), inv = p.inventory, home = distance(p, shelter) < 2.65 || atBase(p);
  if ((c.trade !== void 0 || c.report) && trade(sim, p, c), c.leave) {
    leaveBag(sim, p, c.leave) || say("No se puede dejar el objeto aqu\xED");
    return;
  }
  if (c.item === "echo" || c.echo) {
    !p.inventory.echo && !practice ? say("Sin granadas de sonido") : throwEcho(sim, p);
    return;
  }
  if (c.pin === null && (p.tracking = !1), c.pin === null ? p.pin = null : c.pin && Number.isFinite(c.pin.x) && Number.isFinite(c.pin.z) && (p.pin = pinAt(c.pin.x, c.pin.z)), c.equip !== void 0 && p.owned.includes(c.equip) && (p.gear.includes(c.equip) ? p.gear = p.gear.filter((i) => i !== c.equip) : p.gear.push(c.equip), say(armor[c.equip][0] + " \xB7 equipo actualizado")), c.optic >= 0 && c.optic <= 2 && Number.isInteger(c.optic) && (p.optic = c.optic), c.paint >= 0 && c.paint <= (w.reported || practice ? 6 : 5) && Number.isInteger(c.paint) && (p.paint = c.paint), c.brace && (p.brace = !p.brace), c.rest && home && !practice && voteRest(sim, p), c.build && home && ["bed", "light", "bench", "store"].includes(c.build) && !w.upgrades.includes(c.build) && inv.kit && (inv.kit--, w.upgrades.push(c.build), say("Mejora instalada")), home && w.upgrades.includes("bench") && c.restore && inv.kit && (inv.kit--, p.condition.fill(100), say("Equipo renovado")), home && w.upgrades.includes("store") && Object.hasOwn(itemNames, c.store) && (c.withdraw && w.stash[c.store] ? (w.stash[c.store]--, inv[c.store]++) : !c.withdraw && inv[c.store] && (inv[c.store]--, w.stash[c.store] = (w.stash[c.store] || 0) + 1)), c.use) {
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
          p.stock = p.stock.map((s, i) => s + [18, 9, 5, 0, 12, 8, 6, 6, 20, 11, 8][i]), inv.bandage++, inv.kit++, inv.lure++, inv[["water", "food", "xen"][w.seed % 3]]++, say("Suministros, venda, se\xF1uelo y piezas");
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
      p.hp = Math.min(100, p.hp + (k === "rescate" ? 44 : 18)), emit("cura");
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
      let v = { x: p.x, z: p.z, kind: k, until: w.tick + (k === "stun" ? 18 : 300) };
      for (let j = 1; j <= 16; j++) {
        let x = p.x + Math.sin(p.yaw) * j * 0.5, z = p.z - Math.cos(p.yaw) * j * 0.5;
        if (blocked(x, z, 0.2, w) || crossing(p, { x, z }, w.doors)) break;
        v.x = x, v.z = z;
      }
      if (w.effects.push(v), w.effects.length > 12 && w.effects.shift(), k === "lure" && sim.noise(v, 28), k === "stun")
        for (let e of w.enemies)
          distance(e, v) < 6 && line(e, v, 0, w) && !crossing(e, v, w.doors) && (e.stagger = 3);
      emit("efecto", k), say(itemNames[k]);
    } else return;
    practice || inv[k]--;
  }
}
function survival(sim, p, dt4, env) {
  let w = sim.state, zone = district(p);
  p.explored.includes(zone) || (p.explored.push(zone), p.credits += 30, sim.emit("aviso", p, zones[zone + 2][0])), p.consume > 0 && (p.consume = Math.max(0, p.consume - dt4), p.consume || (p.relief = (p.grey ? 6 : 4) + w.tick % 21 * 0.05, p.tolerance++, p.after = p.tolerance > 1 ? 12 : 0));
  for (let k of ["after", "shield", "panic", "pickup", "phantom"]) p[k] = Math.max(0, p[k] - dt4);
  let room = roomAt(p);
  if (room && !w.visited.includes(room.label) && (w.visited.push(room.label), sim.emit("aviso", p, room.label + " \xB7 " + w.visited.length + "/12 interiores")), w.tick % 18 === 0)
    for (let e of w.enemies)
      e.hp && distance(p, e) < 12 && !p.scans.includes(e.type) && line(p, e, 0, w) && !crossing(p, e, w.doors) && p.scans.push(e.type);
  let home = distance(p, shelter) < 3 || atBase(p), indoorNow = indoor(p), wet = env.weather === "lluvia" || env.weather === "tormenta", near = w.enemies.filter((e) => e.hp > 0 && distance(e, p) < 8 && line(e, p, 0, w)).length, danger = near ? near * 3.9 + (p.hp < 55 ? 2 : 0) + (p.cells < 2 ? 2 : 0) : home ? -9 : -2.2, lit = p.light || w.effects.some((v) => v.kind === "flare" && distance(v, p) < 9);
  !home && !lit && (env.light < 0.24 || w.blackout > w.tick) && (danger += 2.6), !home && p.infection > 30 && (danger += 1.3), p.energy < 18 && (danger += 1.2), p.breath && !near && (danger -= 3), p.relief > 0 && (danger -= (p.grey ? 12 : 17) / (1 + 0.24 * (p.tolerance - 1)), p.relief = Math.max(0, p.relief - dt4)), w.mode === "practice" && (p.hp = p.energy = 100, danger = -8), p.stress = clamp(p.stress + dt4 * danger, 0, 100), p.stress >= 96 && !p.panic && (p.panic = 2.3, p.stress = 88, sim.emit("aviso", p, "P\xE1nico \xB7 busca un lugar tranquilo")), (p.stress > 75 || p.after > 0) && w.tick % 426 === 0 && (p.phantom = 2.3, w.tick % 852 === 0 && sim.emit("fantasma", {
    id: p.id,
    x: p.x + Math.sin(p.yaw + 1.9) * 3,
    z: p.z - Math.cos(p.yaw + 1.9) * 3
  }), sim.emit("eco", p, "\xABT\xFA ya has estado aqu\xED\u2026\xBB")), p.temperature += ((wet && !indoorNow && !home ? 12 : env.light * 6 + 18) - p.temperature) * dt4 * 0.022;
  let needs = w.rules?.supplies ?? 1;
  p.hunger = clamp(p.hunger + dt4 * 0.11 * needs, 0, 100), p.thirst = clamp(p.thirst + dt4 * (p.running ? 0.29 : 0.16) * needs, 0, 100), p.fatigue = clamp(p.fatigue + dt4 * (p.running ? 0.41 : home ? -0.75 : 0.07), 0, 100), p.infection > 0 && (p.infection = Math.min(100, p.infection + dt4 * 0.032)), p.infection > 68 && w.tick % 460 === 0 && (p.fatigue = Math.min(100, p.fatigue + 4), sim.noise(p, 7), sim.emit("tos", p, "La fiebre empeora")), p.hp > 1 && (p.hunger > 85 || p.thirst > 85) && (p.hp = Math.max(1, p.hp - dt4 * 0.3));
}

// game/movement.js
var dt2 = 1 / 30, num = (n) => Number.isFinite(n) ? clamp(n, -1, 1) : 0, point = (p) => ({ x: p.x, z: p.z });
function movePlayer(world, p, c) {
  let x = num(c.x), z = num(c.z), norm = Math.hypot(x, z);
  c.run && c.runStart && !c.stance && !c.aim && (p.stance = 0, p.slide = 0), c.stance && (p.running && !p.jump && (p.slide = 0.46), p.stance = (p.stance + 1) % 3), c.jump && (p.jumpBuffer = 0.16), p.jumpBuffer > 0 && !p.jump && p.energy >= 14 && (p.jumpBuffer = 0, p.slide = 0, p.jump = 0.69, p.energy -= 14, p.stance = 0), p.jumpBuffer = Math.max(0, (p.jumpBuffer || 0) - dt2), p.lean = num(c.lean), p.jump = Math.max(0, p.jump - dt2), p.slide = Math.max(0, p.slide - dt2);
  let gear = equipment(p);
  p.energy <= 1 && (p.winded = !0), p.energy > 14 && (p.winded = !1);
  let run = p.running = !!(c.run && !p.winded && norm > 0.16 && !p.stance && !c.aim);
  p.moving = norm > 0.12;
  let speed = (p.slide ? 6.6 : run ? 5.4 : p.stance === 1 ? 1.88 : p.stance === 2 ? 1.1 : c.aim ? 2 : 2.9) * (p.hp < 30 ? 0.78 : 1) * gear.mobility * (world.mod?.velocidad || 1) * (localRule(world, p, "ritmo")?.factor || 1) * dt2 / Math.max(1, norm), sin = Math.sin(p.yaw), cos = Math.cos(p.yaw), old = point(p);
  move(p, (x * cos + z * sin) * speed, (x * sin - z * cos) * speed, world.doors, world), world.mode === "practice" && (p.x = clamp(p.x, -6, 6), p.z = clamp(p.z, -17.5, 16.5)), p.moving = distance(p, old) > 9e-3, p.moving || (p.running = !1);
  let drain = (p.fatigue > 75 ? 2 : 0) + (p.temperature < 15 ? 1 : 0) + (p.infection > 60 ? 3 : 0);
  return p.energy = clamp(
    p.energy + (p.running ? -16 - drain : 9 - drain) * dt2,
    0,
    Math.max(55, 100 - p.infection * 0.32)
  ), run;
}

// game/herd.js
function herd(sim, e, players, i, step2) {
  let w = sim.state, smart = ["mutado", "rastreador", "acechador"].includes(e.type);
  for (let o of w.structures || []) {
    if (o.k !== 16 || o.ready > w.tick || Math.abs(o.x - e.x) > 2.46 || Math.abs(o.z - e.z) > 2.46) continue;
    let d = distance(o, e);
    if (d < 0.76) {
      if (e.hp = Math.max(0, e.hp - 9), e.stagger = 1.16, e.hurtAt = w.tick, !e.hp) {
        e.fell = w.tick;
        let p2 = players.find((p3) => p3.id === o.owner);
        p2 && p2.kills++;
      }
      return o.ready = w.tick + 210, --o.life <= 0 && w.structures.splice(w.structures.indexOf(o), 1), sim.noise(o, 14, !0), sim.emit("estallido", o, "Pulso de defensa"), w.effects.push({ kind: "stun", ...o, until: w.tick + 16 }), !0;
    }
    if (smart && d < 2.39 && e.way && distance(e.way, o) < distance(e.way, e)) {
      let a = Math.atan2(e.x - o.x, e.z - o.z);
      for (let s of [i % 2 ? 1 : -1, i % 2 ? -1 : 1]) {
        let v = { x: o.x + 1.91 * Math.sin(a + s * 0.81), z: o.z + 1.91 * Math.cos(a + s * 0.81) };
        if (!(blocked(v.x, v.z, 0.34, w) || !line(e, v, 0.31, w)))
          return e.heading = Math.atan2(v.x - e.x, v.z - e.z), move(e, Math.sin(e.heading) * step2 * 2.2, Math.cos(e.heading) * step2 * 2.2, w.doors, w), e.avoidAt = w.tick, !0;
      }
      return e.mode = "busca", e.scan = e.heading, e.memory = 0.7, !0;
    }
  }
  if (!e.way) return !1;
  if ((w.tick + i) % 12 === 0) {
    let barrier = obstacleAt(w, e.x + 0.48 * Math.sin(e.heading), e.z + 0.48 * Math.cos(e.heading), 0.32);
    barrier && (!e.bash || e.bash < w.tick) && (e.bash = w.tick + 48, barrier.life -= e.type === "mutado" ? 3 : 1, sim.emit("golpe", barrier), barrier.life <= 0 && (w.structures.splice(w.structures.indexOf(barrier), 1), sim.emit("rotura", barrier)));
  }
  if ((w.tick + i) % 10 !== 0 || e.mode !== "caza") return !1;
  let p = players.find((q) => q.hp && distance(q, e) < 12 && line(q, e, 0.02, w));
  if (e.flank = null, !p || distance(e, p) < 2.21 || i % 3 === 0 || w.enemies.filter((o) => o.hp && o.mode === "caza" && distance(o, p) < 10).length < 2) return !1;
  let sign = i % 3 === 1 ? 1 : -1;
  for (let a of [1.32, 2.1, 0.84]) {
    let v = { x: p.x + Math.sin(p.yaw + a * sign) * 1.69, z: p.z - Math.cos(p.yaw + a * sign) * 1.69 };
    if (!blocked(v.x, v.z, 0.34, w) && line(e, v, 0.26, w)) {
      e.flank = v;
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
  ...rooms.slice(8).map((o) => [o.x + 1.6, o.z - 2.9, "interior"]),
  ...caves.map((o) => [o.x, o.z, "roca"])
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
  if (e.alertAt != null && w.tick - e.alertAt < 210) return;
  e.alertAt = w.tick;
  let count = 0;
  for (let other of w.enemies)
    if (!(e === other || !other.hp || other.type === "durmiente" || !["espera", "ronda"].includes(other.mode) || distance(e, other) > 6.3 || !line(e, other) || crossing(e, other, w.doors)) && (other.mode = "investiga", other.way = null, other.target = { x: last.x, z: last.z }, other.memory = 5.5, other.searchDuration = 3.4, other.alertAt = w.tick, other.rush = other.type === "corredor", ++count === 2))
      break;
}

// game/simulation.js
var HZ = 30, dt3 = 1 / HZ, point2 = (p) => ({ x: p.x, z: p.z });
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
  return migrate(w), populate(w, spawn), w;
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
      };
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
      ...point2(source),
      detail,
      tick: this.state.tick,
      index: this.events.length
    });
  }
  noise(p, r, priority = !1) {
    let w = this.state;
    w.sounds.push({ ...point2(p), r, priority, no: ++w.soundId, until: w.tick + 36 }), p.inventory && (p.noise = Math.max(p.noise, r)), w.sounds.length > 18 && w.sounds.shift(), r >= 15 && (w.lastFight = w.tick);
  }
  nearby(p) {
    return nearby(this.state, p);
  }
  step() {
    let w = this.state;
    if (this.events = [], w.won) return this.events;
    w.tick++;
    let live = Object.values(w.players).filter((p) => p.online && p.hp > 0);
    if (w.pitch)
      return football(this, live), this.commands.clear(), this.events;
    if (w.sounds = w.sounds.filter((v) => v.until > w.tick), w.effects = w.effects.filter((v) => v.until > w.tick), w.tick % 40 === 0) for (let v of w.effects) v.kind === "lure" && this.noise(v, 28);
    advanceParts(this), coastBikes(w), echoes(this);
    let env = daylight(w);
    for (let p of live)
      this.player(p, this.commands.get(p.id) || {}, { ...env, weather: localWeather(w, p, env.weather) });
    if (this.commands.clear(), w.restVote && settleRest(this), challenge(this, live), w.won) return this.events;
    let practice = w.mode === "practice";
    if (arrivals(this, live, spawn, env), this.buckets = null, w.enemies.length > 40) {
      let grid = this.buckets = /* @__PURE__ */ new Map();
      for (let e of w.enemies)
        if (e.hp) {
          let key = Math.floor(e.x) * 100 + Math.floor(e.z);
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
          dropAt: null
        });
        continue;
      }
      practice || this.enemy(e, live, i, env);
    }
    if (!practice && w.mode !== "free" && w.tick >= w.nextEvent && live.length) {
      let p = live[w.eventIndex % live.length], danger = p.stress > 65 || p.hp < 40 || w.tick - w.lastFight < 390 || w.enemies.filter((e) => e.hp > 0 && distance(e, p) < 10).length > 2, type = danger ? 0 : (w.seed + w.eventIndex) % 4;
      if (type === 1)
        w.blackout = w.tick + 260, this.emit("aviso", p, "Corte el\xE9ctrico \xB7 usa la linterna");
      else if (type === 2)
        this.emit("alarma", p, "Se ha activado una alarma"), this.noise(p, 26);
      else if (type === 3) {
        for (let e of w.enemies)
          e.hp > 0 && distance(e, p) > 19 && distance(e, p) < 34 && (e.target = point2(p), e.memory = 9, e.mode = "investiga");
        this.emit("aviso", p, "Se oyen pasos en las calles cercanas");
      } else
        this.emit(
          "aviso",
          p,
          w.choice === "give" ? "Eva \xB7 \xABA\xFAn te escucho. Sigue conmigo\xBB." : "Canal 06 \xB7 \xABMant\xE9n la frecuencia abierta\xBB."
        );
      w.eventIndex++, w.nextEvent = w.tick + (danger ? 1200 : w.mode === "extreme" ? 660 : 960) + w.tick % 171;
    }
    return this.events;
  }
  player(p, c, env) {
    let num2 = (n) => Number.isFinite(n) ? clamp(n, -1, 1) : 0;
    if (p.noise = Math.max(0, p.noise - dt3 * 7), p.toss = Math.max(0, p.toss - dt3), c.seq != null && (p.seq = c.seq), p.yaw += num2(c.lookX), p.pitch = clamp(p.pitch + num2(c.lookY), -1.2, 1.2), zoneEvents(this, p), ride(this, p, c, env.weather)) {
      survival(this, p, dt3, env);
      return;
    }
    let run = movePlayer(this.state, p, c);
    if (p.moving && !p.jump && (p.step += run ? 3.5 * dt3 : p.stance ? 1.4 * dt3 : 2.2 * dt3, p.step >= 1)) {
      p.step--;
      let { mat, radius: radius2 } = footfall(p, indoor(p));
      this.emit("paso", p, mat), this.noise(p, radius2);
    }
    c.light && p.charge > 0 && (p.light = !p.light), p.light && (p.charge = Math.max(0, p.charge - dt3 * 0.42), p.charge || (p.light = !1)), c.give && supplyTo(this, p, c), c.carry && handlePart(this, p), act(this, p, c) || interact(this, p, c), survival(this, p, dt3, env), combat(this, p, c, dt3), p.held = !!c.fire;
  }
  enemy(e, live, i, env) {
    let w = this.state, dist = Math.min(...live.map((p) => distance(e, p)));
    if (e.tier = dist < 15 ? 1 : dist < 26 ? 2 : dist < 43 ? 3 : 4, e.tier === 4) return;
    let rate = [0, 1, 2, 6][e.tier];
    if ((w.tick + i) % rate) return;
    let step2 = dt3 * rate;
    if (e.cooldown = Math.max(0, e.cooldown - step2), e.call = Math.max(0, e.call - step2), e.stagger > 0) {
      e.stagger = Math.max(0, e.stagger - step2);
      return;
    }
    if (herd(this, e, live, i, step2)) return;
    let variant = w.mod?.infectados[e.custom], base = variant?.velocidad ?? kinds[e.type][1], sight = variant?.vision ?? kinds[e.type][2];
    e.trip = Math.max(0, (e.trip || 0) - step2);
    let speed = e.crawl ? Math.min(1.13, variant?.velocidad ?? 0.86) * (e.missing?.some((q) => q.startsWith("LowerArm")) ? 0.65 : 1) : e.trip ? 0.41 : base, dark = env.light < 0.24;
    if ((w.tick + i) % (5 * rate) === 0) {
      let fog = env.weather === "niebla" ? 0.65 : 1, smoke = w.effects.some((v) => v.kind === "smoke" && distance(v, e) < 5), seen = live.filter(
        (p) => distance(p, e) < (e.mode === "caza" ? 17 : sight) * fog * (smoke ? 0.16 : p.light ? 1.3 : 1 - p.stance * 0.18) && (e.mode === "caza" || distance(p, e) < 2.45 || (p.x - e.x) * Math.sin(e.heading) + (p.z - e.z) * Math.cos(e.heading) > distance(e, p) * 0.14) && !crossing(e, p, w.doors) && !p.fair && line(e, p, 0, w)
      ).sort((a, b) => distance(a, e) - distance(b, e))[0];
      seen ? (e.mode !== "caza" && (this.emit("alerta", e), warnNeighbors(w, e, seen)), e.mode = "caza", e.target = e.flank || point2(seen), e.memory = 4, e.rush = !1, !e.call && ["gritador", "imitador", "silbador"].includes(e.type) && (this.noise(e, e.type === "gritador" ? 33 : e.type === "silbador" ? 26 : 16), this.emit(
        e.type === "silbador" ? "silbido" : "grito",
        e,
        e.type === "imitador" ? "\xABAqu\xED\u2026 aqu\xED\u2026\xBB" : "Un grito recorre la calle"
      ), e.call = 9)) : (e.mode === "caza" && e.target && (e.mode = "investiga", e.memory = 7.6, e.searchDuration = e.type === "rastreador" ? 9.6 : 5.1, e.way = null), hear(w, e, env)), e.target && e.mode !== "busca" && (!e.way || distance(e, e.way) < 0.25 || e.mode === "caza" || !e.planned || distance(e.planned, e.target) > 0.4) && (e.way = waypoint(e, e.target), e.planned = point2(e.target));
    }
    if (e.memory -= step2, e.memory <= 0) {
      e.mode = "espera", e.target = e.way = null, e.rush = !1, patrol(w, e, i);
      return;
    }
    if (search2(w, e, step2)) return;
    let victim = live.find(
      (p) => p.hp && !p.fair && distance(e, p) < 1.17 && !crossing(e, p, w.doors) && line(e, p, 0, w)
    );
    if (victim) {
      if (e.heading = Math.atan2(victim.x - e.x, victim.z - e.z), !e.cooldown) {
        let amount = (w.mode === "extreme" ? 19 : 12) * (w.rules?.damage || 1) * (1 - (e.missing?.filter((q) => q.startsWith("LowerArm")).length || 0) * 0.24) * (victim.shield ? 0.3 : 1) * (1 - equipment(victim).protection / 100);
        victim.hp = Math.max(0, victim.hp - amount), victim.stress = Math.min(100, victim.stress + 8), ((w.tick + i) % 3 === 0 || e.type === "mutado") && (victim.infection = clamp(victim.infection + (victim.gear.includes(5) ? 6 : 16), 0, 100)), victim.hp || releasePart(w, victim), this.emit("herida", victim), w.lastFight = w.tick, e.cooldown = 1.25;
      }
    } else if (e.way && distance(e, e.way) > 0.07) {
      e.heading = Math.atan2(e.way.x - e.x, e.way.z - e.z);
      let stride = Math.min(
        distance(e, e.way),
        step2 * (e.rush && !e.crawl ? Math.max(3.35, speed) : speed) * (e.mode === "caza" || e.rush ? 1 : e.mode === "ronda" ? 0.44 : 0.68) * (e.type === "febril" && !e.crawl ? (w.tick + i * 8) % 96 < 39 ? 1.89 : 0.69 : 1) * (dark ? 1.16 : 1) * (e.type === "mutado" && !e.crawl && w.tick % 120 < 31 ? 1.76 : 1)
      ), x = Math.sin(e.heading) * stride, z = Math.cos(e.heading) * stride, neighbors = w.enemies;
      if (e.tier === 1 && this.buckets) {
        neighbors = [];
        let key = Math.floor(e.x) * 100 + Math.floor(e.z);
        for (let j = -1; j <= 1; j++)
          for (let k = -1; k <= 1; k++) {
            let list = this.buckets.get(key + j * 100 + k);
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
      gate && Math.abs(e.x - gate.x) < 0.72 && !e.call && (e.call = 1.6, gate.hits++, this.noise(e, 12), this.emit("golpe", e), gate.hits >= 3 && (gate.open = !0, this.emit("rotura", e))), move(e, clamp(x, -0.29, 0.29), clamp(z, -0.29, 0.29), w.doors, w);
    }
  }
};

// net/protocol.js
var version = 1, alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ", validCode = (value) => String(value || "").toUpperCase().replace(/[-\s]/g, "").slice(0, 12);
var voiceSize = 245, continuous = ["run", "aim", "fire", "focus", "assist"], single = [
  "use",
  "jump",
  "stance",
  "runStart",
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
], axes = ["x", "z", "lookX", "lookY", "lean"], items = ["item", "store", "leave"], numbers = {
  place: 16,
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
function readCommand(cmd, after) {
  if (!cmd || !Number.isSafeInteger(cmd.seq) || cmd.seq <= after || cmd.seq > 2147483647) return;
  let c = { seq: cmd.seq };
  ["water", "food", "bandage", "wood"].includes(cmd.give) && typeof cmd.recipient == "string" && /^u[a-z0-9]{1,10}$/.test(cmd.recipient) && (c.give = cmd.give, c.recipient = cmd.recipient);
  for (let k of axes) Number.isFinite(cmd[k]) && cmd[k] !== 0 && (c[k] = clamp(cmd[k], -1, 1));
  for (let k of continuous) cmd[k] === !0 && (c[k] = !0);
  for (let k of single) cmd[k] === !0 && (c[k] = !0);
  for (let k in numbers)
    Number.isInteger(cmd[k]) && cmd[k] >= 0 && cmd[k] <= numbers[k] && (c[k] = cmd[k]);
  for (let k of items)
    typeof cmd[k] == "string" && (Object.hasOwn(itemNames, cmd[k]) || cmd[k] === "echo") && (c[k] = cmd[k]);
  return ["bed", "store", "bench", "light"].includes(cmd.build) && (c.build = cmd.build), cmd.pin === null ? c.pin = null : Number.isFinite(cmd.pin?.x) && Number.isFinite(cmd.pin?.z) && (c.pin = { x: clamp(cmd.pin.x, -220, 220), z: clamp(cmd.pin.z, -160, 160) }), c;
}
function heldInput(c) {
  let o = { x: c.x, z: c.z, lean: c.lean };
  for (let k of continuous) o[k] = c[k];
  return o;
}
function fold(a, b) {
  let out = { ...a, ...b, ...heldInput(b) };
  for (let k of ["lookX", "lookY"]) out[k] = clamp((a[k] || 0) + (b[k] || 0), -1, 1);
  return out;
}
var shared = "version mode seed rules pitch challenge chapter rest restVote blackout upgrades stash doors taken marks choice ending visited relays reported trade drops throws effects parts bikes structures structureId cut holes rags shattered harms fairUntil bridges incidents rescued generators".split(
  " "
), remote = "id x z yaw pitch hp moving running jump stance slide aim slot light kills online down revive carried riding paint team lift fair avatar nickname kicked gear".split(
  " "
), infected = "id type x z hp heading mode crawl trip rush cooldown stagger hurtAt reaction hitSide fell dropAt separated tier alertAt windup custom scale missing".split(
  " "
);
function tuple(obj, keys) {
  let a = keys.map((k) => round(obj[k]) ?? null);
  for (; a.at(-1) == null && a.length; ) a.pop();
  return a;
}
var round = (v) => typeof v == "number" ? Math.round(v * 1e3) / 1e3 : v, movable = "id x z yaw kind speed fuel skid lean slip rider surface wet course load steer brake".split(" "), fixed = shared.filter((k) => k !== "bikes");
function changedRows(objects, keys, before) {
  let active = /* @__PURE__ */ new Set(), updates = [];
  for (let item of objects) {
    let id = item.id;
    active.add(id);
    let previous = before.get(id), row = previous || [], bits = 0, values = [];
    for (let i = 1; i < keys.length; i++) {
      let v = round(item[keys[i]]) ?? null, cmp = v !== null && typeof v == "object" ? JSON.stringify(v) : v;
      if (row[i] === cmp || !previous && cmp === null) {
        row[i] = cmp;
        continue;
      }
      row[i] = cmp, bits |= 1 << i - 1, values.push(v);
    }
    previous || before.set(id, row), (bits || !previous) && updates.push([id, bits, ...values]);
  }
  for (let id of before.keys())
    active.has(id) || (updates.push([id]), before.delete(id));
  return updates.length ? updates : void 0;
}
function snapshot(w, p, cache, sparse = !1) {
  let packet = { t: w.tick };
  function group(k, source, keys) {
    let prev = cache[k] ??= {}, changes = {}, any = !1;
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
    return packet.a = changedRows(visible2, infected, cache.actors ??= /* @__PURE__ */ new Map()), packet.h = changedRows(others2, remote, cache.humans ??= /* @__PURE__ */ new Map()), packet.v = changedRows(w.bikes || [], movable, cache.vehicles ??= /* @__PURE__ */ new Map()), packet.d = 1, packet;
  }
  let others = Object.values(w.players).filter((v) => v !== p && v.online).map((v) => tuple(v, remote)), raw = JSON.stringify(others);
  cache.o !== raw && (packet.o = others, cache.o = raw);
  let visible = /* @__PURE__ */ new Set(), delta = [], before = cache.e ??= /* @__PURE__ */ new Map();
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
var invite = () => Array.from({ length: 8 }, () => alphabet[randomInt(alphabet.length)]).join(""), sessionKey = () => randomBytes2(24).toString("base64url"), clean = (v, n) => typeof v == "string" ? Array.from(
  v.normalize("NFKC").replace(/[\p{Cc}\p{Cf}<>]/gu, " ").replace(/\s+/gu, " ").trim()
).slice(0, n).join("") : "", channels = ["help", "here", "danger", "loot"], hearable = new Set(
  "disparo paso golpe rotura alerta silbido grito estallido tos lanzar caida impacto baja vidrio ruido auxilio vuelve herida".split(
    " "
  )
), originAllowed = (origin) => !origin || origin === "null" || origin === "https://appassets.androidplatform.net" || origin === "https://zexio-the-last-dose.actual-enter-6848.chatgpt.site" || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
function service({ now = Date.now, maxRooms = 4, manual = !1 } = {}) {
  let latest = /* @__PURE__ */ new Map(), revoked = /* @__PURE__ */ new Set(), rooms3 = /* @__PURE__ */ new Map(), tokens = /* @__PURE__ */ new Map(), limits = /* @__PURE__ */ new Map(), wss = new WebSocketServer({ noServer: !0, maxPayload: 98304, perMessageDeflate: !1 }), counter = 0, egress = 0, day = Math.floor(now() / 864e5), maxBytes = 16e8;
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
  let info = (room) => ({
    code: room.code,
    uuid: room.uuid,
    title: room.title,
    mod: room.sim.state.mod?.nombre,
    owner: [...room.members.values()].find((m) => m.profile === room.owner)?.id || null,
    host: room.host,
    running: room.running,
    team: room.team,
    members: [...room.members.values()].map((m) => ({
      id: m.id,
      name: m.name,
      slot: m.slot,
      active: m.active,
      voice: m.voice,
      ready: !!m.ready
    }))
  });
  function backup(r) {
    let result = archive(r);
    latest.delete(r.uuid), latest.set(r.uuid, result), latest.size > 120 && latest.delete(latest.keys().next().value);
    for (let m of r.members.values())
      delete m.deferredSave, m.active && (m.backup = result);
    r.lastBackup = now();
  }
  function roomState(m, full = !1) {
    let r = m.room, base = info(r), raw = JSON.stringify(base), msg = { op: "state", n: ++m.serial };
    if (full && r.pack && (msg.mod = r.pack), (full || m.last !== raw) && (msg.room = base, m.last = raw), m.notifications.length && (msg.notes = m.notifications.splice(0)), r.running) {
      let reset = full || !m.cache;
      reset && (m.cache = {}), msg.game = snapshot(r.sim.state, r.sim.state.players[m.id], m.cache, m.sparse), reset && (msg.game.reset = !0), m.backup && (msg.backup = m.backup, m.backup = null), m.events.length && (msg.events = m.events.splice(0));
    }
    return !m.ws && m.audio.length && (msg.audio = m.audio.splice(0)), m.stamp != null && (msg.stamp = m.stamp, delete m.stamp), msg;
  }
  function announce(room, m) {
    m.ws && send(m.ws, { ...roomState(m, !0), op: "welcome", version, id: m.id, token: m.token });
    for (let v of room.members.values()) v !== m && v.active && v.ws && send(v.ws, roomState(v));
  }
  function disconnect(m, leaving = !1) {
    let r = m.room;
    if (r.members.has(m.id)) {
      if (leaving && r.running && !r.deleted && backup(r), m.active = m.voice = m.global = m.help = m.ready = !1, m.ws = null, m.cache = null, m.audio = [], m.pending = [], m.held = {}, r.sim.leave(m.id), m.deadline = now() + 6e4, leaving) {
        let w = r.sim.state;
        releasePart(w, w.players[m.id]);
        for (let b of w.bikes || []) b.rider === m.id && (b.rider = null);
        park(r, m), r.members.delete(m.id), tokens.delete(m.token), delete w.players[m.id], r.team = r.team.filter((a) => a.id !== m.id);
      }
      if (!r.members.size) {
        rooms3.delete(r.code);
        return;
      }
      r.members.get(r.host)?.active || (r.host = [...r.members.values()].find((x) => x.active)?.id || r.members.keys().next().value);
      for (let v of r.members.values()) v.active && v.ws && send(v.ws, roomState(v));
    }
  }
  function connect(obj, socket) {
    if (obj.version !== version) return { error: "version" };
    if (egress >= maxBytes) return { error: "capacity" };
    let r, m;
    if (obj.op === "resume") {
      if (m = tokens.get(obj.token), !m || m.room.code !== validCode(obj.code) || !m.active && m.deadline <= now())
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
      let existing = save && [...rooms3.values()].find((r2) => r2.uuid === save.uuid);
      if (existing && (obj = { ...obj, op: "join", code: existing.code }), obj.op === "create") {
        if (rooms3.size >= maxRooms) return { error: "capacity" };
        let code = invite();
        for (; rooms3.has(code); ) code = invite();
        let w = save?.state || newWorld("survival", randomInt(8192), obj.rules);
        if (!save && obj.mod)
          try {
            applyMod(w, parseMod(obj.mod));
          } catch {
            return { error: "mod" };
          }
        w.coop = !0, r = {
          code,
          title: save?.title || clean(obj.title, 30) || "Costa abierta",
          owner: save?.owner,
          uuid: save?.uuid || expedition(),
          returning: new Map(save?.profiles || []),
          sim: new Authority(w),
          pack: packMod(w.mod),
          members: /* @__PURE__ */ new Map(),
          running: !1,
          team: [],
          created: now(),
          action: now()
        }, rooms3.set(code, r);
      } else {
        if (obj.op !== "join") return { error: "action" };
        if (r = rooms3.get(validCode(obj.code)), !r) return { error: "code" };
        if (r.members.size >= 6) return { error: "full" };
      }
      let slot = 0;
      for (; [...r.members.values()].some((v) => v.slot === slot); ) slot++;
      let id = "u" + (++counter).toString(36);
      m = {
        id,
        slot,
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
      }, m.profile = profile(r, obj.profile), r.owner ??= m.profile, [...r.members.values()].some((v) => v.profile === m.profile) && (m.profile = profile(r, null));
      let p = r.sim.join(id);
      p.x = (slot - 2.5) * 0.62, lineUp(r.sim.state, p, slot), r.returning.has(m.profile) && (Object.assign(p, r.returning.get(m.profile), { id, online: !0, seq: -1, revive: 0 }), extendKit(p), r.returning.delete(m.profile)), p.avatar = avatar(obj.avatar ?? p.avatar), r.members.set(id, m);
    }
    return m.sparse = obj.sync === 2, m.token = sessionKey(), tokens.set(m.token, m), m.ws = socket, m.active = !0, m.seen = now(), m.deadline = 0, m.cache = null, (!r.members.get(r.host)?.active || m.profile === r.owner) && (r.host = m.id), announce(r, m), { member: m };
  }
  function chat(m, o) {
    let r = m.room, t = now();
    if (m.sent = m.sent.filter((v) => t - v < 1e4), m.sent.length >= 5 || t - m.sent.at(-1) < 380) {
      queue(m, { kind: "limit" });
      return;
    }
    let global = o.channel === "global", text = clean(o.text, 160);
    if (!text || global && !m.global) return;
    if (global) {
      text = text.replace(/https?:\/\/\S+|www\.\S+/gi, "[enlace omitido]");
      for (let row of rooms3.values())
        if (text.toUpperCase().replace(/[^A-Z0-9]/g, "").includes(row.code)) {
          queue(m, { kind: "private" });
          return;
        }
    }
    m.sent.push(t);
    let msg = { kind: "chat", channel: global ? "global" : "room", name: m.name, id: m.id, text };
    for (let v of tokens.values())
      (global ? v.global : v.room === r) && !v.mute.has(m.id) && queue(v, msg);
  }
  function audioFrame(m, frame) {
    if (frame.length !== voiceSize || frame[2] > 88 || !m.voice || !m.active || !m.room.running || egress >= maxBytes)
      return;
    let time = now();
    if (m.frames = m.frames.filter((t) => time - t < 1e3), m.frames.length >= 29) return;
    m.frames.push(time);
    let r = m.room, w = r.sim.state, p = w.players[m.id];
    for (let v of r.members.values()) {
      if (v === m || !v.active || !v.voice || v.mute.has(m.id)) continue;
      let q = w.players[v.id], d = distance(p, q);
      if (d >= 19) continue;
      let attenuation = (line(p, q, 0, w) && !crossing(p, q, w.doors) ? 1 : 0.23) * Math.min(1, (19 - d) / 15) ** 1.55, buf = Buffer.from(frame);
      buf[0] = m.slot, buf[1] = Math.round(attenuation * 255), v.ws ? send(v.ws, buf) : (v.audio.length >= 24 && v.audio.shift(), v.audio.push(buf.toString("base64")));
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
    if (o.op === "start" && !r.running && r.host === m.id) {
      r.running = !0, backup(r), r.action = t;
      for (let v of r.members.values()) v.ws && v.active && send(v.ws, roomState(v, !0));
    }
    if (o.op === "ready" && !r.running && typeof o.ready == "boolean" && o.ready !== !!m.ready) {
      m.ready = o.ready, r.action = t;
      for (let v of r.members.values()) v.active && v.ws && send(v.ws, roomState(v));
    }
    if (o.op === "comm" && (typeof o.voice == "boolean" && (m.voice = o.voice, m.voice || (m.audio.length = 0)), typeof o.global == "boolean" && (m.global = o.global), typeof o.mute == "string" && /^u[a-z0-9]{1,10}$/.test(o.mute) && (o.off ? m.mute.delete(o.mute) : m.mute.size < 120 && (m.mute.add(o.mute), m.audio.length = 0))), o.op === "chat" && chat(m, o), o.op === "kick" && (r.host === m.id || m.profile === r.owner) && o.id !== m.id && r.members.get(o.id)?.profile !== r.owner) {
      let v = r.members.get(o.id);
      if (v) {
        let ws = v.ws;
        disconnect(v, !0), send(ws, { op: "error", error: "expelled" }), ws?.close(1e3);
      }
    }
    if (r.running && (o.op === "save" && (t - m.saved < 2e3 ? latest.get(r.uuid)?.tick === r.sim.state.tick ? m.backup = latest.get(r.uuid) : m.deferredSave = m.saved + 2e3 : (backup(r), m.saved = t)), o.op === "ping" && channels.includes(o.mode) && !(t - m.signal < 1500) && (r.team = r.team.filter((v) => v.id !== m.id), r.team.push(marker(r.sim.state, r.sim.state.players[m.id], o.mode)), m.signal = t), o.op === "input")) {
      if (Array.isArray(o.cmd))
        for (let raw of o.cmd.slice(-9)) {
          let c = readCommand(raw, m.seq);
          if (c) {
            if (m.seq = c.seq, m.pending.length >= 10) {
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
    for (let r of rooms3.values()) {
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
      for (let v of r.members.values()) {
        if (!v.active) continue;
        t - v.lastCommand > 380 && (v.help = !1, v.held = {}, v.pending = []);
        let c = v.pending.shift();
        if (c) {
          for (; v.pending.length > 4; ) c = fold(c, v.pending.shift());
          v.held = heldInput(c), sim.input(v.id, c);
        } else sim.commands.set(v.id, v.held);
      }
      let events = sim.step();
      recover(r), (t - r.lastBackup >= 25e3 || [...r.members.values()].some((m) => m.deferredSave <= t)) && backup(r);
      for (let v of r.members.values()) {
        if (!v.active) continue;
        let p = sim.state.players[v.id];
        for (let e of events)
          (e.id === v.id || e.detail?.source === v.id || hearable.has(e.type) && (distance(e, p) <= 38 || ["auxilio", "vuelve"].includes(e.type))) && (v.events.length >= 64 && v.events.shift(), v.events.push(e));
      }
    }
  }
  let step2 = 0;
  function dispatch() {
    step2++;
    for (let m of tokens.values())
      !m.active || !m.ws || m.ws.bufferedAmount > 4e4 || (m.room.running && step2 % 3 === 0 || !m.room.running && (m.notifications.length || step2 % 30 === 0)) && (send(m.ws, roomState(m)) || (m.cache = null));
    if (step2 % 600 === 0) for (let [k, v] of limits) now() - v.time > 6e4 && limits.delete(k);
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
      return reply({ service: "zexio-salas", protocol: version, ok: !0 });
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
      if (obj.op === "erase") {
        let save = restore(obj.save);
        if (!save || !save.owner || save.owner !== profile(save, obj.profile))
          return reply({ error: "owner" }, 403);
        let r = [...rooms3.values()].find((r2) => r2.uuid === save.uuid);
        if (r) {
          r.deleted = !0;
          for (let v of [...r.members.values()]) {
            let ws = v.ws;
            send(ws, { op: "error", error: "deleted", uuid: r.uuid }), disconnect(v, !0), ws?.close(1e3);
          }
        }
        return latest.delete(save.uuid), revoked.add(save.uuid), revoked.size > 5e3 && revoked.delete(revoked.values().next().value), reply({ op: "erased", uuid: save.uuid });
      }
      if (obj.op !== "poll") {
        let { error, member: m2 } = connect(obj, null);
        return reply(error ? { op: "error", error } : { ...roomState(m2, !0), op: "welcome", version, id: m2.id, token: m2.token });
      }
      let m = tokens.get(obj.token);
      if (!m || !m.active || m.ws) return reply({ op: "error", error: "expired" });
      if (m.seen = now(), Array.isArray(obj.messages)) {
        for (let v of obj.messages.slice(0, 16))
          if (update(m, v), !m.active) return reply({ op: "bye" });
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
      let member = null, n = 0, epoch = now(), deadline = setTimeout(() => {
        member || ws.terminate();
      }, 9e3);
      deadline.unref(), ws.on("message", (data, binary) => {
        try {
          if (now() - epoch >= 1e3 && (n = 0, epoch = now()), ++n > 90) return ws.close(1008, "Frecuencia");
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
            let result = connect(o, ws);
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
  return { rooms: rooms3, tokens, server, tick, dispatch, close };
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
