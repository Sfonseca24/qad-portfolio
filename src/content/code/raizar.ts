/**
 * CÓDIGO DE EJEMPLO para el caso RaizAR.
 * Reemplaza cada bloque por tu código real y luego quita `draft: true` en projects.ts
 * (así desaparece la etiqueta "Código de ejemplo" en la página).
 */

export const arViewer = `// Visor 3D / AR del proceso del viche (Ionic + React + <model-viewer>)
import { useState } from "react";
import { IonSegment, IonSegmentButton, IonLabel } from "@ionic/react";
import "@google/model-viewer";

type Mode = "ar" | "object";

export function ArViewer({ src, alt }: { src: string; alt: string }) {
  const [mode, setMode] = useState<Mode>("object");

  return (
    <section className="ar-viewer">
      <IonSegment value={mode} onIonChange={(e) => setMode(e.detail.value as Mode)}>
        <IonSegmentButton value="ar"><IonLabel>AR</IonLabel></IonSegmentButton>
        <IonSegmentButton value="object"><IonLabel>Objeto</IonLabel></IonSegmentButton>
      </IonSegment>

      <model-viewer
        src={src}
        alt={alt}
        camera-controls
        auto-rotate={mode === "object"}
        ar={mode === "ar"}
        ar-modes="webxr scene-viewer quick-look"
      />
    </section>
  );
}
`;

export const pwaConfig = `// Configuración de la PWA: instalable y con contenido disponible sin conexión
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "RaizAR",
        short_name: "RaizAR",
        theme_color: "#8A2A0A",
        background_color: "#F7F2EC",
        display: "standalone",
        icons: [{ src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" }],
      },
      workbox: {
        // Los modelos 3D se guardan en caché para verlos sin internet
        runtimeCaching: [
          { urlPattern: /\\.glb$/, handler: "CacheFirst", options: { cacheName: "models" } },
        ],
      },
    }),
  ],
});
`;

export const progressApi = `// API de progreso del usuario (Node.js + Express + Oracle), desplegada en Railway
import { Router } from "express";
import oracledb from "oracledb";
import { requireAuth } from "../middleware/auth";

export const progress = Router();

progress.get("/progress", requireAuth, async (req, res) => {
  const conn = await oracledb.getConnection();
  try {
    const { rows } = await conn.execute(
      "SELECT step_id, completed_at FROM user_progress WHERE user_id = :id",
      { id: req.user.id },
      { outFormat: oracledb.OUT_FORMAT_OBJECT },
    );
    res.json(rows);
  } finally {
    await conn.close();
  }
});

progress.post("/progress/:stepId", requireAuth, async (req, res) => {
  const conn = await oracledb.getConnection();
  try {
    await conn.execute(
      "INSERT INTO user_progress (user_id, step_id) VALUES (:id, :step)",
      { id: req.user.id, step: req.params.stepId },
      { autoCommit: true },
    );
    res.status(201).end();
  } finally {
    await conn.close();
  }
});
`;
