import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

export const alt = "Superteam Thailand: Accelerating Solana in Thailand";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const asset = async (name: string) =>
  `data:image/png;base64,${await readFile(join(process.cwd(), "assets/og", name), "base64")}`;

const [logoSrc, heroBgSrc, headlineSrc] = await Promise.all([
  asset("logo.png"),
  asset("hero-bg.png"),
  asset("hero-headline.png"),
]);

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundImage: "linear-gradient(180deg, #045cec 0%, #0a2a80 45%, #081330 100%)",
        }}
      >
        <img
          src={heroBgSrc}
          width={1200}
          height={599}
          alt=""
          style={{ position: "absolute", left: 0, top: 70 }}
        />
        <img src={logoSrc} width={274} height={32} alt="" style={{ position: "absolute", left: 48, top: 40 }} />
        <img
          src={headlineSrc}
          width={940}
          height={271}
          alt=""
          style={{ position: "absolute", left: 130, top: 150 }}
        />
      </div>
    ),
    size,
  );
}
