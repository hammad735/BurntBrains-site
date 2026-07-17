"use client";

import dynamic from "next/dynamic";

// WebGL/canvas APIs don't exist server-side, so the scene itself must never render on the server.
const CosmicDustScene = dynamic(() => import("./CosmicDustScene"), { ssr: false });

export default CosmicDustScene;
