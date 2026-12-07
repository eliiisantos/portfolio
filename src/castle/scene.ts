import * as THREE from "three";

export type Castle = { dispose: () => void };

const pi = Math.PI;

function paint(draw: (x: CanvasRenderingContext2D) => void, repeat?: [number, number]) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const x = c.getContext("2d");
  if (x) draw(x);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  if (repeat) t.repeat.set(repeat[0], repeat[1]);
  return t;
}

function roofGeometry(a: number, b: number, h: number) {
  const g = new THREE.PlaneGeometry(2 * a, 2 * b, 18, 18);
  g.rotateX(-pi / 2);
  const P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const u = P.getX(i) / a;
    const v = P.getZ(i) / b;
    const s = Math.max(Math.abs(u), Math.abs(v));
    const s2 = Math.max(0, s - 0.2) / 0.8;
    P.setY(i, h * Math.pow(1 - s2, 1.7) + 0.6 * Math.pow(Math.abs(u * v), 2.2));
  }
  g.computeVertexNormals();
  return g;
}

export function createCastle(
  canvas: HTMLCanvasElement,
  onFloor: (floor: string) => void
): Castle {
  const light = window.innerWidth < 800;
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const R = new THREE.WebGLRenderer({ canvas, antialias: !light });
  R.setPixelRatio(Math.min(window.devicePixelRatio, light ? 1.25 : 2));
  const S = new THREE.Scene();
  const C = new THREE.PerspectiveCamera(62, 1, 0.1, 700);

  const fit = () => {
    R.setSize(window.innerWidth, window.innerHeight, false);
    C.aspect = window.innerWidth / window.innerHeight;
    C.updateProjectionMatrix();
  };
  fit();

  let mx = 0;
  let my = 0;
  let tp = 0;
  let p = 0;
  let lastFloor = "";
  const onMove = (e: PointerEvent) => {
    mx = e.clientX / window.innerWidth - 0.5;
    my = e.clientY / window.innerHeight - 0.5;
  };
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    tp = h > 0 ? window.scrollY / h : 0;
  };
  window.addEventListener("resize", fit);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("scroll", onScroll);
  onScroll();

  const M = (c: number, o: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
  const B = (c: number) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide });

  S.background = new THREE.Color(0x0b0504);
  S.fog = new THREE.FogExp2(0x1c0705, 0.0085);
  S.add(new THREE.HemisphereLight(0x9a6244, 0x0b0504, 0.6));
  const lights = [0, 1, 2].map(() => {
    const l = new THREE.PointLight(0xff7a2e, 2.6, 76);
    S.add(l);
    return l;
  });

  const glowTex = paint((x) => {
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(255,240,200,1)");
    g.addColorStop(0.18, "rgba(255,160,60,.85)");
    g.addColorStop(0.5, "rgba(255,80,20,.28)");
    g.addColorStop(1, "rgba(255,60,10,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
  });
  const shojiTex = paint((x) => {
    x.fillStyle = "#F6E9CF";
    x.fillRect(0, 0, 256, 256);
    x.strokeStyle = "#3E2412";
    x.lineWidth = 8;
    for (let i = 0; i <= 256; i += 64) {
      x.beginPath();
      x.moveTo(i, 0);
      x.lineTo(i, 256);
      x.moveTo(0, i);
      x.lineTo(256, i);
      x.stroke();
    }
  });
  const roofTex = paint((x) => {
    x.fillStyle = "#17202A";
    x.fillRect(0, 0, 256, 256);
    x.lineWidth = 3;
    for (let r = 0; r < 16; r++) {
      for (let q = -1; q < 9; q++) {
        const cx = q * 32 + (r % 2 ? 16 : 0);
        const cy = r * 16 + 16;
        x.strokeStyle = "#05080C";
        x.beginPath();
        x.arc(cx, cy, 16, 0, pi);
        x.stroke();
        x.strokeStyle = "#3A4E63";
        x.beginPath();
        x.arc(cx, cy - 2, 14, 0.2, pi - 0.2);
        x.stroke();
      }
    }
  }, [5, 3]);
  const woodTex = paint((x) => {
    x.fillStyle = "#3E2414";
    x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 110; i++) {
      x.fillStyle = "rgba(0,0,0," + Math.random() * 0.3 + ")";
      x.fillRect(Math.random() * 256, 0, 1 + Math.random() * 2.5, 256);
    }
  });

  const shojiM = new THREE.MeshBasicMaterial({ map: shojiTex, color: 0xffb27a });
  const roofM = M(0xffffff, { map: roofTex, roughness: 0.55, side: THREE.DoubleSide });
  const wood = M(0xffffff, { map: woodTex, roughness: 0.8 });
  const stone = M(0x2b2a30, { roughness: 0.9 });
  const lanM = B(0xff5a2a);
  const tor = M(0xb22a14, { emissive: 0x4a0f06, roughness: 0.5 });

  const lanterns: THREE.Mesh[] = [];
  const house = (floors: number, w: number, d: number) => {
    const G = new THREE.Group();
    const fh = 2.6;
    for (let i = 0; i < floors; i++) {
      const s = 1 - i * 0.13;
      const ww = w * s;
      const dd = d * s;
      const y = i * (fh + 0.95);
      if (i === 0) {
        const bs = new THREE.Mesh(new THREE.BoxGeometry(ww + 0.9, 0.8, dd + 0.9), stone);
        bs.position.y = -0.6;
        G.add(bs);
      }
      const wl = new THREE.Mesh(new THREE.BoxGeometry(ww, fh, dd), shojiM);
      wl.position.y = y + fh / 2;
      G.add(wl);
      const pl = new THREE.Mesh(new THREE.BoxGeometry(ww + 1.3, 0.2, dd + 1.3), wood);
      pl.position.y = y - 0.1;
      G.add(pl);
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.3, fh + 0.1, 0.3), wood);
        post.position.set((a * ww) / 2, y + fh / 2, (b * dd) / 2);
        G.add(post);
      }
      const roof = new THREE.Mesh(roofGeometry(ww * 0.66, dd * 0.66, 1.55), roofM);
      roof.position.y = y + fh;
      G.add(roof);
      for (const a of [-1, 1]) {
        const l = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), lanM);
        l.scale.y = 1.35;
        l.position.set(a * ww * 0.52, y + fh - 0.3, dd * 0.58);
        G.add(l);
        lanterns.push(l);
      }
    }
    const top = new THREE.Mesh(new THREE.ConeGeometry(0.25, 1.5, 6), wood);
    top.position.y = (floors - 1) * (fh + 0.95) + fh + 1.7;
    G.add(top);
    return G;
  };

  const lp: number[] = [];
  const v = new THREE.Vector3();
  const houses = light ? 12 : 24;
  for (let i = 0; i < houses; i++) {
    const th = Math.random() * pi * 2;
    const r = 11 + Math.random() * 20;
    const H = house(2 + Math.floor(Math.random() * 3), 7 + Math.random() * 4, 6 + Math.random() * 3);
    const o = new THREE.Group();
    H.rotation.y = Math.random() * pi * 2;
    o.add(H);
    o.position.set(Math.cos(th) * r, Math.sin(th) * r, 30 - i * (light ? 28 : 14) - Math.random() * 8);
    o.rotation.z = th + pi / 2 + (Math.random() < 0.25 ? pi : 0);
    o.rotation.x = (Math.random() - 0.5) * 0.5;
    S.add(o);
    o.updateMatrixWorld(true);
    lanterns.splice(0).forEach((m) => {
      m.getWorldPosition(v);
      lp.push(v.x, v.y, v.z);
    });
  }
  const lg = new THREE.BufferGeometry();
  lg.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
  S.add(
    new THREE.Points(
      lg,
      new THREE.PointsMaterial({
        map: glowTex,
        size: 4.8,
        color: 0xff8a4a,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    )
  );

  for (let i = 0; i < 22; i++) {
    const g = new THREE.Group();
    const len = 26 + Math.random() * 16;
    const a = Math.random() * pi * 2;
    const q = 6 + Math.random() * 7;
    g.add(new THREE.Mesh(new THREE.BoxGeometry(len, 0.25, 2.6), wood));
    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.12, 0.12), wood);
      rail.position.set(0, 1, s * 1.25);
      g.add(rail);
    }
    g.position.set(Math.cos(a) * q, Math.sin(a) * q, 28 - i * 13);
    g.rotation.z = a + pi / 2;
    g.rotation.y = (Math.random() - 0.5) * 0.5;
    S.add(g);
  }

  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group();
    for (let s = 0; s < 16; s++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(3, 0.22, 0.8), wood);
      step.position.set(0, s * 0.34, s * 0.8);
      g.add(step);
    }
    const a = Math.random() * pi * 2;
    const q = 9 + Math.random() * 7;
    g.position.set(Math.cos(a) * q, Math.sin(a) * q, 24 - i * 40);
    g.rotation.set((Math.random() - 0.5) * pi, Math.random() * pi * 2, (Math.random() - 0.5) * pi);
    S.add(g);
  }

  for (let i = 0; i < 9; i++) {
    const g = new THREE.Group();
    const part = (geo: THREE.BufferGeometry, x: number, y: number) => {
      const e = new THREE.Mesh(geo, tor);
      e.position.set(x, y, 0);
      g.add(e);
    };
    part(new THREE.CylinderGeometry(0.55, 0.65, 15, 12), -7, 0);
    part(new THREE.CylinderGeometry(0.55, 0.65, 15, 12), 7, 0);
    part(new THREE.BoxGeometry(18, 0.8, 1.3), 0, 7.6);
    part(new THREE.BoxGeometry(14, 0.5, 0.7), 0, 5.4);
    g.position.z = 16 - i * 36;
    S.add(g);
  }

  const NL = light ? 120 : 300;
  const fp = new Float32Array(NL * 3);
  for (let i = 0; i < NL; i++) {
    const a = Math.random() * pi * 2;
    const r = 3 + Math.random() * 24;
    fp[i * 3] = Math.cos(a) * r;
    fp[i * 3 + 1] = Math.sin(a) * r;
    fp[i * 3 + 2] = 30 - Math.random() * 330;
  }
  const fg = new THREE.BufferGeometry();
  fg.setAttribute("position", new THREE.BufferAttribute(fp, 3));
  S.add(
    new THREE.Points(
      fg,
      new THREE.PointsMaterial({
        map: glowTex,
        size: 3.4,
        color: 0xff7a3a,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    ),
    new THREE.Points(
      fg,
      new THREE.PointsMaterial({
        size: 0.5,
        color: 0xffd7a0,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    )
  );

  const moon = new THREE.Mesh(
    new THREE.CircleGeometry(40, 64),
    new THREE.MeshBasicMaterial({ color: 0xc2321f, fog: false })
  );
  moon.position.set(80, 48, -322);
  S.add(moon);
  const sun = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    })
  );
  sun.scale.set(300, 300, 1);
  sun.position.set(0, 0, -338);
  S.add(sun);

  const NE = light ? 300 : 800;
  const ep = new Float32Array(NE * 3);
  for (let i = 0; i < NE; i++) {
    ep[i * 3] = (Math.random() - 0.5) * 34;
    ep[i * 3 + 1] = (Math.random() - 0.5) * 34;
    ep[i * 3 + 2] = 30 - Math.random() * 320;
  }
  const eg = new THREE.BufferGeometry();
  const epAttr = new THREE.BufferAttribute(ep, 3);
  eg.setAttribute("position", epAttr);
  S.add(
    new THREE.Points(
      eg,
      new THREE.PointsMaterial({
        color: 0xff9a55,
        size: 0.3,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    )
  );

  const clock = new THREE.Clock();
  let raf = 0;
  const tick = () => {
    raf = requestAnimationFrame(tick);
    if (document.hidden) return;
    const t = RM ? 0 : clock.getElapsedTime();
    p += (tp - p) * (RM ? 1 : 0.06);
    const z = 26 - p * 268;
    C.fov = 62 + Math.sin(p * pi) * 9;
    C.updateProjectionMatrix();
    C.position.set(mx * 3.5, -my * 2.5, z);
    C.lookAt(mx * 7, -my * 5, z - 45);
    C.rotateZ(p * pi * 1.35 + Math.sin(t * 0.3) * 0.03 + mx * 0.12);
    lights.forEach((l, i) =>
      l.position.set(C.position.x + (i - 1) * 4, C.position.y + (i % 2 ? 3 : -3), z - 6 - i * 12)
    );
    if (!RM) {
      for (let i = 0; i < NE; i++) {
        let y = ep[i * 3 + 1] + 0.035 + (i % 5) * 0.008;
        if (y > 17) y = -17;
        ep[i * 3 + 1] = y;
      }
      epAttr.needsUpdate = true;
    }
    const f = String(1 + Math.round(p * 98)).padStart(2, "0");
    if (f !== lastFloor) {
      lastFloor = f;
      onFloor(f);
    }
    R.render(S, C);
  };
  tick();

  return {
    dispose() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fit);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      S.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material;
        if (mat) {
          (Array.isArray(mat) ? mat : [mat]).forEach((x) => {
            (x as THREE.MeshBasicMaterial).map?.dispose();
            x.dispose();
          });
        }
      });
      R.dispose();
    },
  };
}