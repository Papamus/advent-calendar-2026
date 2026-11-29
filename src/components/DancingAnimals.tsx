"use client";

/* eslint-disable @next/next/no-img-element -- decorative PNGs are requested as plain img elements. */
import type { CSSProperties } from "react";

type AnimalKind = "capybara" | "bat" | "opossum";
type AnimalSide = "left" | "right";

interface SpruceDecoration {
  id: string;
  kind: AnimalKind;
  side: AnimalSide;
  edge: string;
  bottom: string;
  width: string;
  height: string;
  mobileWidth: string;
  mobileHeight: string;
  animalLeft: string;
  animalTop: string;
  animalSize: number;
  mobileAnimalSize: number;
  duration: number;
  delay: number;
  depth: number;
}

type SpruceStyle = CSSProperties & {
  "--spruce-edge": string;
  "--spruce-bottom": string;
  "--spruce-width": string;
  "--spruce-height": string;
  "--spruce-mobile-width": string;
  "--spruce-mobile-height": string;
  "--spruce-depth": number;
  "--animal-left": string;
  "--animal-top": string;
  "--animal-size": string;
  "--animal-mobile-size": string;
  "--animal-duration": string;
  "--animal-delay": string;
};

const animalImages: Record<AnimalKind, string> = {
  capybara: "/animals/capybara.png",
  bat: "/animals/bat.png",
  opossum: "/animals/opossum.png",
};

const spruces: SpruceDecoration[] = [
  {
    id: "left-spruce-capybara",
    kind: "capybara",
    side: "left",
    edge: "0%",
    bottom: "-2%",
    width: "clamp(7.5rem, 13vw, 14rem)",
    height: "clamp(28rem, 82vh, 58rem)",
    mobileWidth: "78px",
    mobileHeight: "46vh",
    animalLeft: "42%",
    animalTop: "51%",
    animalSize: 50,
    mobileAnimalSize: 32,
    duration: 3.5,
    delay: -0.5,
    depth: 0,
  },
  {
    id: "left-spruce-bat",
    kind: "bat",
    side: "left",
    edge: "7%",
    bottom: "1%",
    width: "clamp(7rem, 10vw, 11rem)",
    height: "clamp(23rem, 64vh, 42rem)",
    mobileWidth: "62px",
    mobileHeight: "38vh",
    animalLeft: "39%",
    animalTop: "43%",
    animalSize: 44,
    mobileAnimalSize: 28,
    duration: 4.1,
    delay: -1.7,
    depth: 2,
  },
  {
    id: "left-spruce-opossum",
    kind: "opossum",
    side: "left",
    edge: "2%",
    bottom: "-1%",
    width: "clamp(8rem, 11vw, 12rem)",
    height: "clamp(26rem, 72vh, 48rem)",
    mobileWidth: "68px",
    mobileHeight: "42vh",
    animalLeft: "43%",
    animalTop: "59%",
    animalSize: 48,
    mobileAnimalSize: 31,
    duration: 4.8,
    delay: -2.6,
    depth: 1,
  },
  {
    id: "right-spruce-capybara",
    kind: "capybara",
    side: "right",
    edge: "0%",
    bottom: "-2%",
    width: "clamp(7.5rem, 13vw, 14rem)",
    height: "clamp(28rem, 82vh, 58rem)",
    mobileWidth: "78px",
    mobileHeight: "46vh",
    animalLeft: "41%",
    animalTop: "52%",
    animalSize: 50,
    mobileAnimalSize: 32,
    duration: 3.8,
    delay: -3.1,
    depth: 0,
  },
  {
    id: "right-spruce-bat",
    kind: "bat",
    side: "right",
    edge: "7%",
    bottom: "1%",
    width: "clamp(7rem, 10vw, 11rem)",
    height: "clamp(23rem, 64vh, 42rem)",
    mobileWidth: "62px",
    mobileHeight: "38vh",
    animalLeft: "40%",
    animalTop: "44%",
    animalSize: 44,
    mobileAnimalSize: 28,
    duration: 5.2,
    delay: -0.9,
    depth: 2,
  },
  {
    id: "right-spruce-opossum",
    kind: "opossum",
    side: "right",
    edge: "2%",
    bottom: "-1%",
    width: "clamp(8rem, 11vw, 12rem)",
    height: "clamp(26rem, 72vh, 48rem)",
    mobileWidth: "68px",
    mobileHeight: "42vh",
    animalLeft: "42%",
    animalTop: "60%",
    animalSize: 48,
    mobileAnimalSize: 31,
    duration: 4.3,
    delay: -2.2,
    depth: 1,
  },
];

function SnowySpruce() {
  return (
    <svg
      aria-hidden="true"
      className="spruce-svg"
      preserveAspectRatio="none"
      viewBox="0 0 180 400"
    >
      <path d="M75 260h30v125H75z" fill="#79543C" />
      <path
        d="m90 16 31 68h-16L90 63 75 84H59z"
        fill="#28624F"
      />
      <path
        d="m90 58 47 79h-22l-25-22-25 22H43z"
        fill="#205542"
      />
      <path
        d="m90 101 64 94h-27l-37-29-37 29H26z"
        fill="#194A3C"
      />
      <path
        d="m90 148 84 116h-39l-45-35-45 35H6z"
        fill="#123E33"
      />
      <g
        fill="none"
        stroke="#FFF9FD"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m62 78 13 5 15-20 15 20 13-5" strokeWidth="7" />
        <path d="m46 129 19 5 25-23 25 23 19-5" strokeWidth="8" />
        <path d="m29 185 24 6 37-29 37 29 24-6" strokeWidth="9" />
        <path d="m10 253 35 8 45-35 45 35 35-8" strokeWidth="10" />
      </g>
      <g fill="#FFF9FD" opacity=".82">
        <circle cx="70" cy="106" r="2.5" />
        <circle cx="117" cy="160" r="2" />
        <circle cx="57" cy="219" r="2.5" />
        <circle cx="128" cy="236" r="2" />
        <circle cx="81" cy="286" r="2.5" />
      </g>
    </svg>
  );
}

export function DancingAnimals() {
  return (
    <div className="dancing-animals" aria-hidden="true">
      {spruces.map((spruce) => {
        const style: SpruceStyle = {
          "--spruce-edge": spruce.edge,
          "--spruce-bottom": spruce.bottom,
          "--spruce-width": spruce.width,
          "--spruce-height": spruce.height,
          "--spruce-mobile-width": spruce.mobileWidth,
          "--spruce-mobile-height": spruce.mobileHeight,
          "--spruce-depth": spruce.depth,
          "--animal-left": spruce.animalLeft,
          "--animal-top": spruce.animalTop,
          "--animal-size": `${spruce.animalSize}px`,
          "--animal-mobile-size": `${spruce.mobileAnimalSize}px`,
          "--animal-duration": `${spruce.duration}s`,
          "--animal-delay": `${spruce.delay}s`,
        };

        return (
          <div
            className={`spruce spruce-side--${spruce.side}`}
            data-spruce-side={spruce.side}
            key={spruce.id}
            style={style}
          >
            <SnowySpruce />
            <img
              alt=""
              aria-hidden="true"
              className="spruce-animal"
              data-animal={spruce.kind}
              draggable={false}
              src={animalImages[spruce.kind]}
            />
          </div>
        );
      })}
    </div>
  );
}
