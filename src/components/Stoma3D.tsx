import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * A living stoma: two guard cells that open towards the cursor,
 * with particles streaming through the pore and a bed of epidermal cells
 * that rise as the pointer passes over them.
 */
export default function Stoma3D() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    el.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, 11);

    scene.add(new THREE.HemisphereLight(0xfff1d6, 0x2f6b3a, 1.15));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(3, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xff4d2e, 2.2);
    rim.position.set(-5, -3, -2);
    scene.add(rim);

    const rig = new THREE.Group();
    rig.position.x = 0.7; // nudge right so it doesn't crowd the headline
    scene.add(rig);

    // ---- guard cells -------------------------------------------------------
    const R = 1.5, TUBE = 0.62, ARC = Math.PI * 0.92;
    const torusGeo = new THREE.TorusGeometry(R, TUBE, 48, 160, ARC);
    const capGeo = new THREE.SphereGeometry(TUBE, 32, 24);
    const cellMat = new THREE.MeshPhysicalMaterial({
      color: 0x3f8a4c,
      roughness: 0.3,
      clearcoat: 1,
      clearcoatRoughness: 0.18,
      sheen: 1,
      sheenColor: new THREE.Color(0xd7eba0),
    });

    const makeCell = (flip: boolean) => {
      const outer = new THREE.Group();
      const scaled = new THREE.Group();
      scaled.scale.set(1.3, 1, 1);
      const inner = new THREE.Group();
      inner.rotation.z = Math.PI / 2 - ARC / 2 + (flip ? Math.PI : 0);
      inner.add(new THREE.Mesh(torusGeo, cellMat));
      for (const a of [0, ARC]) {
        const cap = new THREE.Mesh(capGeo, cellMat);
        cap.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
        inner.add(cap);
      }
      scaled.add(inner);
      outer.add(scaled);
      return outer;
    };
    const top = makeCell(false);
    const bottom = makeCell(true);
    rig.add(top, bottom);

    // ---- epidermal cell bed ----------------------------------------------
    const hexGeo = new THREE.CylinderGeometry(0.58, 0.58, 0.4, 6);
    hexGeo.rotateX(Math.PI / 2);
    hexGeo.rotateZ(Math.PI / 6);
    const hexMat = new THREE.MeshStandardMaterial({ color: 0xd9d8bd, roughness: 0.9 });
    const spots: { x: number; y: number; seed: number }[] = [];
    const step = 1.08;
    for (let row = -7; row <= 7; row++) {
      for (let col = -9; col <= 9; col++) {
        const x = col * step * 1.0 + (row % 2 ? step / 2 : 0);
        const y = row * step * 0.9;
        if (Math.hypot(x / 1.35, y) < 2.9) continue; // clear the stoma
        if (Math.hypot(x / 9, y / 6.2) > 1) continue; // soft oval bed
        spots.push({ x, y, seed: Math.random() });
      }
    }
    const bed = new THREE.InstancedMesh(hexGeo, hexMat, spots.length);
    bed.position.z = -1.1;
    rig.add(bed);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();

    // ---- particles --------------------------------------------------------
    const N = 900;
    const pos = new Float32Array(N * 3);
    const seeds = Array.from({ length: N }, () => ({
      a: Math.random() * Math.PI * 2,
      r: Math.sqrt(Math.random()),
      z: -5 + Math.random() * 10,
      v: 0.5 + Math.random() * 0.9,
    }));
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dots = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0xff4d2e, size: 0.075, sizeAttenuation: true, transparent: true, opacity: 0.95 }),
    );
    rig.add(dots);

    // ---- interaction ------------------------------------------------------
    const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      ptr.tx = ((e.clientX - b.left) / b.width) * 2 - 1;
      ptr.ty = -(((e.clientY - b.top) / b.height) * 2 - 1);
    };
    addEventListener("pointermove", onMove);

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      // keep the whole stoma in frame at any aspect ratio
      camera.position.z = Math.max(11, 15.5 / camera.aspect);
      rig.position.x = camera.aspect > 1.3 ? 0.7 : 0;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let open = 0.2, visible = true, raf = 0, last = performance.now();
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) { last = now; return; }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now / 1000;

      ptr.x += (ptr.tx - ptr.x) * 0.06;
      ptr.y += (ptr.ty - ptr.y) * 0.06;
      const near = Math.max(0, 1 - Math.hypot(ptr.x, ptr.y) / 1.1);
      const target = 0.16 + 0.1 * Math.sin(t * 0.9) + near * 0.5;
      open += (target - open) * 0.07;

      rig.rotation.y = ptr.x * 0.55 + Math.sin(t * 0.3) * 0.08;
      rig.rotation.x = -ptr.y * 0.4 + Math.cos(t * 0.25) * 0.05;
      top.position.y = 0.12 + open;
      bottom.position.y = -(0.12 + open);

      // cell bed rises near pointer
      const px = ptr.x * 7, py = ptr.y * 5;
      for (let i = 0; i < spots.length; i++) {
        const sp = spots[i];
        const d = Math.hypot(sp.x - px, sp.y - py);
        const lift = Math.max(0, 1 - d / 3.2);
        const bob = Math.sin(t * 0.8 + sp.seed * 6.28) * 0.04;
        p.set(sp.x, sp.y, lift * 0.55 + bob);
        const sc = 0.9 + lift * 0.1;
        s.set(sc, sc, 1 + lift * 0.9);
        m.compose(p, q, s);
        bed.setMatrixAt(i, m);
      }
      bed.instanceMatrix.needsUpdate = true;

      // particles flow through the pore
      for (let i = 0; i < N; i++) {
        const d = seeds[i];
        d.z += dt * d.v * (0.6 + open * 3);
        if (d.z > 5) d.z = -5;
        const funnel = 0.1 + Math.pow(Math.abs(d.z) / 5, 2) * 2.2;
        const wob = Math.sin(t * 2 + i) * 0.03;
        pos[i * 3] = Math.cos(d.a) * d.r * funnel * 1.5 + wob;
        pos[i * 3 + 1] = Math.sin(d.a) * d.r * funnel * (0.25 + open * 1.6);
        pos[i * 3 + 2] = d.z;
      }
      pGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    if (reduce) { frame(performance.now()); cancelAnimationFrame(raf); }
    else raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      [torusGeo, capGeo, hexGeo, pGeo, cellMat, hexMat].forEach((o) => o.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="h-full w-full" aria-hidden />;
}
