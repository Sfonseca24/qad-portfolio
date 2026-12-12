"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, ContactShadows, Environment, Lightformer, useGLTF } from "@react-three/drei";
import * as THREE from "three";

const MODEL = "/models/iphone-17-pro.glb";
const DRACO = "/draco/"; // decodificador servido desde el propio sitio
const LIFT = 0.9; // sube el modelo para dejar espacio al texto del panel

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

const START_ANGLE = Math.PI * 0.85;
const IDLE_SPEED = 0.35; // radianes por segundo cuando nadie interactúa
const REDUCED_FACTOR = 0.4; // velocidad relativa si el sistema pide "reducir movimiento" (0 = quieto)
const MOUSE_TURN = 1.2; // cuánto gira al mover el mouse de un borde al otro
const MOUSE_TILT = 0.35; // cuánto se inclina al mover el mouse arriba/abajo

/**
 * interacting = el cursor está sobre el panel.
 * - Sin interacción: gira solo.
 * - Con interacción: deja de girar y el mouse controla el giro y la inclinación.
 * - Al salir: retoma el giro desde el ángulo donde quedó (sin saltos).
 */
function Phone({ interacting, reduced }: { interacting: boolean; reduced: boolean }) {
  const { scene } = useGLTF(MODEL, DRACO);
  const ref = useRef<THREE.Group>(null);
  const idleAngle = useRef(START_ANGLE); // ángulo del giro automático
  const grabAngle = useRef(0); // ángulo del modelo al entrar el cursor
  const grabPointerX = useRef(0); // posición del cursor al entrar
  const wasInteracting = useRef(false);

  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;

    // Detectar el momento en que empieza o termina la interacción
    if (interacting && !wasInteracting.current) {
      grabAngle.current = g.rotation.y;
      grabPointerX.current = state.pointer.x;
    }
    if (!interacting && wasInteracting.current) {
      idleAngle.current = g.rotation.y;
    }
    wasInteracting.current = interacting;

    if (interacting) {
      const targetY = grabAngle.current + (state.pointer.x - grabPointerX.current) * MOUSE_TURN;
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 6, delta);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, state.pointer.y * -MOUSE_TILT, 6, delta);
    } else {
      // Con "reducir movimiento" activo en el sistema, gira más lento en vez de detenerse
      idleAngle.current += delta * IDLE_SPEED * (reduced ? REDUCED_FACTOR : 1);
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, idleAngle.current, 3, delta);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0, 3, delta);
    }

    // Flota suavemente
    if (!reduced) g.position.y = LIFT + Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
  });

  return (
    <group ref={ref} scale={0.64} position={[0, LIFT, 0]} rotation={[0, START_ANGLE, 0]}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

export default function PhoneScene({ active }: { active: boolean }) {
  const reduced = usePrefersReducedMotion();

  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 13], fov: 32 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 6]} intensity={1.8} />
      {/* Luz de borde con el café de QAD */}
      <pointLight position={[-5, 1, -3]} intensity={60} color="#C19B7A" />

      <Suspense fallback={null}>
        <Phone interacting={active} reduced={reduced} />
        {/* Reflejos generados localmente, sin descargar HDRIs */}
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2.5} position={[0, 4, 6]} scale={[12, 2, 1]} />
          <Lightformer intensity={2} color="#C19B7A" position={[-6, 0, -1]} rotation-y={Math.PI / 2} scale={[3, 10, 1]} />
          <Lightformer intensity={0.8} color="#5B9BC4" position={[6, 0, -1]} rotation-y={-Math.PI / 2} scale={[3, 10, 1]} />
        </Environment>
      </Suspense>

      <ContactShadows position={[0, -1.4, 0]} opacity={0.55} blur={2.6} far={4} scale={10} />
    </Canvas>
  );
}

useGLTF.preload(MODEL, DRACO);
