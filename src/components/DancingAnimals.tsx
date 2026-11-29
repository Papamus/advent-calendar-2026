"use client";

/* eslint-disable @next/next/no-img-element -- decorative PNGs are requested as plain img elements. */
import type { CSSProperties } from "react";

type AnimalKind = "capybara" | "bat" | "opossum";
type AnimalSide = "left" | "right";

interface AnimalPosition {
  top: string;
  edge: string;
  mobileEdge: string;
}

interface LooseAnimal extends AnimalPosition {
  id: string;
  kind: AnimalKind;
  side: AnimalSide;
  size: number;
  mobileSize: number;
  duration: number;
  delay: number;
}

interface SpruceDecoration {
  id: string;
  kind: AnimalKind;
  side: AnimalSide;
  shift: string;
  mobileShift: string;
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
}

type LooseAnimalStyle = CSSProperties & {
  "--animal-edge": string;
  "--animal-mobile-edge": string;
  "--animal-top": string;
  "--animal-size": string;
  "--animal-mobile-size": string;
  "--animal-duration": string;
  "--animal-delay": string;
};

type SpruceStyle = CSSProperties & {
  "--spruce-shift": string;
  "--spruce-mobile-shift": string;
  "--spruce-bottom": string;
  "--spruce-width": string;
  "--spruce-height": string;
  "--spruce-mobile-width": string;
  "--spruce-mobile-height": string;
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

const kinds: AnimalKind[] = [
  "capybara",
  "bat",
  "opossum",
  "capybara",
  "bat",
  "opossum",
  "capybara",
  "bat",
  "opossum",
];

const leftPositions: AnimalPosition[] = [
  { top: "4%", edge: "2%", mobileEdge: "1%" },
  { top: "14%", edge: "8%", mobileEdge: "2.5%" },
  { top: "25%", edge: "3%", mobileEdge: "0.5%" },
  { top: "35%", edge: "10%", mobileEdge: "3%" },
  { top: "46%", edge: "1.5%", mobileEdge: "0.5%" },
  { top: "57%", edge: "7%", mobileEdge: "2%" },
  { top: "69%", edge: "4%", mobileEdge: "1.5%" },
  { top: "80%", edge: "11%", mobileEdge: "3%" },
  { top: "92%", edge: "2.5%", mobileEdge: "1%" },
];

const rightPositions: AnimalPosition[] = [
  { top: "7%", edge: "6%", mobileEdge: "2%" },
  { top: "17%", edge: "1.5%", mobileEdge: "0.5%" },
  { top: "28%", edge: "9%", mobileEdge: "3%" },
  { top: "38%", edge: "3%", mobileEdge: "1%" },
  { top: "49%", edge: "11%", mobileEdge: "3%" },
  { top: "60%", edge: "2%", mobileEdge: "0.5%" },
  { top: "71%", edge: "7%", mobileEdge: "2.5%" },
  { top: "82%", edge: "4%", mobileEdge: "1.5%" },
  { top: "92%", edge: "1.5%", mobileEdge: "0.5%" },
];

const sizes = [54, 46, 52, 42, 56, 48, 50, 44, 53];
const mobileSizes = [34, 30, 32, 29, 34, 31, 32, 28, 33];
const durations = [3.2, 4, 5.1, 3.8, 5.4, 4.4, 4.6, 3.4, 4.8];
const delays = [-1.2, -0.7, -2.1, -0.2, -3.1, -1.6, -0.9, -2.4, -0.4];

function createLooseAnimals(
  side: AnimalSide,
  positions: AnimalPosition[],
  phase: number,
): LooseAnimal[] {
  return positions.map((position, index) => {
    const variationIndex = (index + phase) % kinds.length;

    return {
      id: `${side}-${index + 1}`,
      kind: kinds[index],
      side,
      ...position,
      size: sizes[variationIndex],
      mobileSize: mobileSizes[variationIndex],
      duration: durations[variationIndex],
      delay: delays[variationIndex],
    };
  });
}

const looseAnimals = [
  ...createLooseAnimals("left", leftPositions, 0),
  ...createLooseAnimals("right", rightPositions, 3),
];

const spruces: SpruceDecoration[] = [
  {
    id: "left-spruce-capybara",
    kind: "capybara",
    side: "left",
    shift: "0px",
    mobileShift: "0px",
    bottom: "-1%",
    width: "clamp(7.5rem, 11vw, 12rem)",
    height: "clamp(25rem, 76vh, 52rem)",
    mobileWidth: "64px",
    mobileHeight: "43vh",
    animalLeft: "42%",
    animalTop: "51%",
    animalSize: 46,
    mobileAnimalSize: 30,
    duration: 3.5,
    delay: -0.5,
  },
  {
    id: "left-spruce-bat",
    kind: "bat",
    side: "left",
    shift: "64px",
    mobileShift: "16px",
    bottom: "5%",
    width: "clamp(7rem, 9.5vw, 10rem)",
    height: "clamp(21rem, 64vh, 42rem)",
    mobileWidth: "52px",
    mobileHeight: "37vh",
    animalLeft: "39%",
    animalTop: "44%",
    animalSize: 42,
    mobileAnimalSize: 28,
    duration: 4.1,
    delay: -1.7,
  },
  {
    id: "right-spruce-opossum",
    kind: "opossum",
    side: "right",
    shift: "0px",
    mobileShift: "0px",
    bottom: "-1%",
    width: "clamp(7.5rem, 10.5vw, 11rem)",
    height: "clamp(24rem, 70vh, 48rem)",
    mobileWidth: "60px",
    mobileHeight: "41vh",
    animalLeft: "43%",
    animalTop: "57%",
    animalSize: 45,
    mobileAnimalSize: 30,
    duration: 4.8,
    delay: -2.6,
  },
  {
    id: "right-spruce-capybara",
    kind: "capybara",
    side: "right",
    shift: "64px",
    mobileShift: "16px",
    bottom: "5%",
    width: "clamp(7rem, 9.3vw, 10rem)",
    height: "clamp(21rem, 62vh, 41rem)",
    mobileWidth: "52px",
    mobileHeight: "36vh",
    animalLeft: "41%",
    animalTop: "45%",
    animalSize: 42,
    mobileAnimalSize: 28,
    duration: 5.2,
    delay: -0.9,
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
      <path d="m90 16 31 68h-16L90 63 75 84H59z" fill="#28624F" />
      <path d="m90 58 47 79h-22l-25-22-25 22H43z" fill="#205542" />
      <path d="m90 101 64 94h-27l-37-29-37 29H26z" fill="#194A3C" />
      <path d="m90 148 84 116h-39l-45-35-45 35H6z" fill="#123E33" />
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
          "--spruce-shift": spruce.shift,
          "--spruce-mobile-shift": spruce.mobileShift,
          "--spruce-bottom": spruce.bottom,
          "--spruce-width": spruce.width,
          "--spruce-height": spruce.height,
          "--spruce-mobile-width": spruce.mobileWidth,
          "--spruce-mobile-height": spruce.mobileHeight,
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
      {looseAnimals.map((animal) => {
        const style: LooseAnimalStyle = {
          "--animal-edge": animal.edge,
          "--animal-mobile-edge": animal.mobileEdge,
          "--animal-top": animal.top,
          "--animal-size": `${animal.size}px`,
          "--animal-mobile-size": `${animal.mobileSize}px`,
          "--animal-duration": `${animal.duration}s`,
          "--animal-delay": `${animal.delay}s`,
        };

        return (
          <span
            className={`loose-animal loose-animal--${animal.side}`}
            data-animal={animal.kind}
            key={animal.id}
            style={style}
          >
            <img
              alt=""
              aria-hidden="true"
              className="loose-animal-image object-contain"
              draggable={false}
              src={animalImages[animal.kind]}
            />
          </span>
        );
      })}
    </div>
  );
}
