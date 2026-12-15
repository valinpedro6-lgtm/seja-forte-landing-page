import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Reveal } from "@/components/reveal";

const TITLE = "Seja Forte — força pra seguir em movimento";
const DESCRIPTION =
  "Uma ideia simples, uma escolha de cada vez. Conheça Seja Forte: coragem, constância e movimento para o que vem pela frente.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function HeroSculpture() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = mountRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      host.classList.add("scene-fallback");
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 7.8);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const sculpture = new THREE.Group();
    scene.add(sculpture);
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.02, 0.235, 220, 28, 2, 5),
      new THREE.MeshPhysicalMaterial({
        color: "#73d9ff",
        metalness: 0.78,
        roughness: 0.18,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        emissive: "#0b78bb",
        emissiveIntensity: 0.25,
      }),
    );
    knot.rotation.set(0.3, 0.15, -0.24);
    sculpture.add(knot);

    const orbitA = new THREE.Mesh(
      new THREE.TorusGeometry(1.74, 0.018, 10, 180),
      new THREE.MeshPhysicalMaterial({
        color: "#d7f5ff",
        metalness: 0.86,
        roughness: 0.24,
        clearcoat: 0.8,
      }),
    );
    orbitA.rotation.set(1.08, 0.16, 0.34);
    sculpture.add(orbitA);
    const orbitB = new THREE.Mesh(
      new THREE.TorusGeometry(1.96, 0.012, 8, 180),
      new THREE.MeshStandardMaterial({ color: "#55bdff", metalness: 0.72, roughness: 0.32 }),
    );
    orbitB.rotation.set(0.2, 1.07, -0.2);
    sculpture.add(orbitB);
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.27, 40, 40),
      new THREE.MeshPhysicalMaterial({
        color: "#effbff",
        emissive: "#168fff",
        emissiveIntensity: 1.35,
        roughness: 0.12,
        metalness: 0.22,
      }),
    );
    sculpture.add(core);

    const starsGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(210 * 3);
    for (let i = 0; i < 210; i++) {
      const radius = 2.25 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    starsGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(
      starsGeometry,
      new THREE.PointsMaterial({ color: "#b8eaff", size: 0.018, transparent: true, opacity: 0.64 }),
    );
    scene.add(stars);

    scene.add(new THREE.AmbientLight("#d9f5ff", 1.35));
    const key = new THREE.PointLight("#8fdcff", 88, 16);
    key.position.set(-3.3, 3.2, 4.4);
    scene.add(key);
    const blue = new THREE.PointLight("#147dff", 115, 14);
    blue.position.set(3.6, -2.5, 2.1);
    scene.add(blue);
    const rim = new THREE.PointLight("#d3f5ff", 48, 12);
    rim.position.set(0.5, 3.8, -3.2);
    scene.add(rim);

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let inView = true;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      camera.aspect = width / height;
      camera.position.z = width < 600 ? 9.2 : width < 900 ? 8.5 : 7.8;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const pointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.64;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.42;
    };
    const pointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !reducedMotion) draw();
    });
    visibility.observe(host);
    host.addEventListener("pointermove", pointerMove);
    host.addEventListener("pointerleave", pointerLeave);

    const draw = () => {
      if (!inView && !reducedMotion) return;
      pointerX += (targetX - pointerX) * 0.035;
      pointerY += (targetY - pointerY) * 0.035;
      if (!reducedMotion) {
        sculpture.rotation.y += 0.0035 + pointerX * 0.012;
        sculpture.rotation.x = Math.sin(performance.now() * 0.00022) * 0.055 + pointerY;
        stars.rotation.y -= 0.00045;
        core.scale.setScalar(1 + Math.sin(performance.now() * 0.0016) * 0.035);
      }
      renderer.render(scene, camera);
      if (!reducedMotion) frame = window.requestAnimationFrame(draw);
    };
    resize();
    draw();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      host.removeEventListener("pointermove", pointerMove);
      host.removeEventListener("pointerleave", pointerLeave);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="hero-sculpture"
      role="img"
      aria-label="Escultura abstrata 3D azul em movimento, símbolo de força e transformação"
    />
  );
}

const VALUES = [
  {
    number: "01",
    name: "Coragem",
    line: "Dar o primeiro passo, mesmo sem ter todas as respostas.",
  },
  { number: "02", name: "Constância", line: "Seguir em frente também conta nos dias silenciosos." },
  { number: "03", name: "Movimento", line: "Pequenas escolhas podem mudar a direção de tudo." },
];
const WORDS = ["CORAGEM", "PRESENÇA", "CONSTÂNCIA", "MOVIMENTO", "ESCOLHA"];

function Index() {
  return (
    <main id="inicio" className="site-shell">
      <header className="site-header">
        <a className="brand-lockup" href="#inicio" aria-label="Seja Forte, início">
          <span className="brand-mark" aria-hidden="true">
            <span>SF</span>
          </span>
          <span className="brand-name">
            SEJA<span>FORTE</span>
          </span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#essencia">Essência</a>
          <a href="#valores">O que move</a>
          <a className="nav-cta" href="#proximo">
            Vamos conversar <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> UM LEMBRETE PRA VOCÊ
          </div>
          <h1 id="hero-title">
            SEJA
            <br />
            <span>FORTE</span>
            <i>.</i>
          </h1>
          <div className="hero-bottom">
            <p>
              Força não é não sentir.
              <br />É escolher seguir em movimento.
            </p>
            <a className="primary-button" href="#essencia">
              Sinta a ideia <ArrowRight size={18} />
            </a>
          </div>
          <div className="hero-index">
            <span>01 / 03</span>
            <span>UMA ESCOLHA DE CADA VEZ</span>
          </div>
        </div>
        <div className="hero-art">
          <HeroSculpture />
          <div className="art-orbit-label art-label-top">
            <span>01</span> FORÇA EM MOVIMENTO
          </div>
          <div className="art-orbit-label art-label-bottom">
            DESLIZE PARA DESCOBRIR <ArrowDown size={14} />
          </div>
          <div className="art-caption">
            <span className="caption-line" /> FORÇA É UMA ESCOLHA DIÁRIA
          </div>
        </div>
        <div className="hero-side-note" aria-hidden="true">
          CORAGEM · PRESENÇA · CAMINHO
        </div>
      </section>

      <div className="ticker" aria-label="Coragem, presença, constância, movimento e escolha">
        <div className="ticker-track" aria-hidden="true">
          {[...WORDS, ...WORDS].map((word, i) => (
            <span key={`${word}-${i}`}>
              {word}
              <b>✳</b>
            </span>
          ))}
        </div>
      </div>

      <section id="essencia" className="manifesto-section">
        <Reveal className="manifesto-kicker">
          <span>01</span> A ESSÊNCIA
        </Reveal>
        <div className="manifesto-layout">
          <Reveal className="manifesto-heading">
            <p className="section-overline">NÃO É SOBRE NUNCA CAIR.</p>
            <h2>
              É sobre
              <br />o que vem
              <br />
              <em>depois.</em>
            </h2>
          </Reveal>
          <Reveal className="manifesto-note">
            <span className="note-star">✳</span>
            <p>
              Tem dias de acelerar. Tem dias de respirar. O que importa é lembrar que cada novo
              passo também é uma forma de força.
            </p>
            <a className="text-link" href="#valores">
              Descubra o que nos move <ArrowDown size={15} />
            </a>
          </Reveal>
        </div>
        <div className="manifesto-foot">
          <span>SEJA FORTE, NO SEU TEMPO.</span>
          <span>02 — 03</span>
        </div>
      </section>

      <section id="valores" className="values-section">
        <div className="values-head">
          <Reveal>
            <p className="section-overline">
              <span className="overline-rule" /> UM CAMINHO, MUITAS FORMAS DE FORÇA
            </p>
            <h2>
              O que move
              <br />
              <em>a gente.</em>
            </h2>
          </Reveal>
          <Reveal className="values-intro">
            <p>
              Não existe fórmula pronta. Existe o seu caminho — feito de escolhas reais, no seu
              próprio ritmo.
            </p>
            <span>
              DESLIZE PARA SENTIR <ArrowDown size={14} />
            </span>
          </Reveal>
        </div>
        <div className="values-grid">
          {VALUES.map((value, index) => (
            <Reveal
              key={value.number}
              className={`value-card value-card-${index + 1}`}
              style={{ "--card-index": index } as React.CSSProperties}
            >
              <div className="value-top">
                <span>{value.number}</span>
                <MoveUpRight size={18} />
              </div>
              <div className="value-symbol" aria-hidden="true">
                <span>{index === 0 ? "✳" : index === 1 ? "∞" : "↗"}</span>
              </div>
              <h3>
                {value.name}
                <i>.</i>
              </h3>
              <p>{value.line}</p>
            </Reveal>
          ))}
        </div>
        <p className="values-footnote">
          <span className="tiny-dot" /> SEM PRESSA. SEM COMPARAÇÃO. UM PASSO DE CADA VEZ.
        </p>
      </section>

      <section id="proximo" className="closing-section">
        <div className="closing-glow" aria-hidden="true" />
        <Reveal className="closing-card">
          <div className="closing-stamp">
            <span>SF</span>
            <span>
              DESDE O<br />
              PRÓXIMO PASSO
            </span>
          </div>
          <p className="section-overline">03 — 03 &nbsp; / &nbsp; O PRÓXIMO CAPÍTULO</p>
          <h2>
            O seu próximo
            <br />
            <em>passo começa</em>
            <br />
            com você.
          </h2>
          <a className="primary-button closing-button" href="#inicio">
            Comece por aqui <ArrowUpRight size={18} />
          </a>
          <span className="closing-note">NÃO PRECISA SER PERFEITO. SÓ PRECISA SER SEU.</span>
        </Reveal>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#inicio">
          SEJA<span>FORTE</span>
          <i>®</i>
        </a>
        <span className="footer-signoff">FORÇA PRA SEGUIR. CORAGEM PRA COMEÇAR.</span>
        <a className="back-top" href="#inicio">
          VOLTAR AO TOPO <ArrowUpRight size={14} />
        </a>
        <span className="copyright">© {new Date().getFullYear()} SEJA FORTE</span>
      </footer>
    </main>
  );
}
