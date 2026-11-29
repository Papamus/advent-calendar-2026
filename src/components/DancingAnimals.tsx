"use client";

/* eslint-disable @next/next/no-img-element -- decorative PNGs are requested as plain img elements. */
import type { CSSProperties } from "react";

type AnimalKind = "capybara" | "bat" | "opossum";
type AnimalSide = "left" | "right";

interface AnimalDecoration {
  id: string;
  kind: AnimalKind;
  side: AnimalSide;
  top: string;
  edge: string;
  mobileEdge: string;
  size: number;
  mobileSize: number;
  duration: number;
  delay: number;
}

type AnimalStyle = CSSProperties & {
  "--animal-edge": string;
  "--animal-size": string;
  "--animal-mobile-size": string;
  "--animal-mobile-edge": string;
  "--animal-duration": string;
  "--animal-delay": string;
};

const animalImages: Record<AnimalKind, string> = {
  capybara: "/animals/capybara.png",
  bat: "/animals/bat.png",
  opossum: "/animals/opossum.png",
};

const decorations: AnimalDecoration[] = [
  {
    id: "left-capybara-1",
    kind: "capybara",
    side: "left",
    top: "4%",
    edge: "2%",
    mobileEdge: "1%",
    size: 54,
    mobileSize: 34,
    duration: 4.6,
    delay: -1.2,
  },
  {
    id: "left-bat-1",
    kind: "bat",
    side: "left",
    top: "14%",
    edge: "8%",
    mobileEdge: "2.5%",
    size: 46,
    mobileSize: 30,
    duration: 3.2,
    delay: -0.7,
  },
  {
    id: "left-opossum-1",
    kind: "opossum",
    side: "left",
    top: "25%",
    edge: "3%",
    mobileEdge: "0.5%",
    size: 52,
    mobileSize: 32,
    duration: 5.1,
    delay: -2.1,
  },
  {
    id: "left-capybara-2",
    kind: "capybara",
    side: "left",
    top: "35%",
    edge: "10%",
    mobileEdge: "3%",
    size: 42,
    mobileSize: 29,
    duration: 4,
    delay: -0.2,
  },
  {
    id: "left-bat-2",
    kind: "bat",
    side: "left",
    top: "46%",
    edge: "1.5%",
    mobileEdge: "0.5%",
    size: 56,
    mobileSize: 34,
    duration: 5.4,
    delay: -3.1,
  },
  {
    id: "left-opossum-2",
    kind: "opossum",
    side: "left",
    top: "57%",
    edge: "7%",
    mobileEdge: "2%",
    size: 48,
    mobileSize: 31,
    duration: 3.6,
    delay: -1.6,
  },
  {
    id: "left-capybara-3",
    kind: "capybara",
    side: "left",
    top: "69%",
    edge: "4%",
    mobileEdge: "1.5%",
    size: 50,
    mobileSize: 32,
    duration: 4.8,
    delay: -0.9,
  },
  {
    id: "left-bat-3",
    kind: "bat",
    side: "left",
    top: "80%",
    edge: "11%",
    mobileEdge: "3%",
    size: 44,
    mobileSize: 28,
    duration: 3.4,
    delay: -2.4,
  },
  {
    id: "left-opossum-3",
    kind: "opossum",
    side: "left",
    top: "92%",
    edge: "2.5%",
    mobileEdge: "1%",
    size: 53,
    mobileSize: 33,
    duration: 4.2,
    delay: -0.4,
  },
  {
    id: "right-capybara-1",
    kind: "capybara",
    side: "right",
    top: "7%",
    edge: "6%",
    mobileEdge: "2%",
    size: 47,
    mobileSize: 31,
    duration: 3.8,
    delay: -2.5,
  },
  {
    id: "right-bat-1",
    kind: "bat",
    side: "right",
    top: "17%",
    edge: "1.5%",
    mobileEdge: "0.5%",
    size: 55,
    mobileSize: 34,
    duration: 5.2,
    delay: -1.1,
  },
  {
    id: "right-opossum-1",
    kind: "opossum",
    side: "right",
    top: "28%",
    edge: "9%",
    mobileEdge: "3%",
    size: 43,
    mobileSize: 29,
    duration: 4.4,
    delay: -3.4,
  },
  {
    id: "right-capybara-2",
    kind: "capybara",
    side: "right",
    top: "38%",
    edge: "3%",
    mobileEdge: "1%",
    size: 51,
    mobileSize: 33,
    duration: 3.3,
    delay: -0.5,
  },
  {
    id: "right-bat-2",
    kind: "bat",
    side: "right",
    top: "49%",
    edge: "11%",
    mobileEdge: "3%",
    size: 45,
    mobileSize: 30,
    duration: 4.9,
    delay: -2,
  },
  {
    id: "right-opossum-2",
    kind: "opossum",
    side: "right",
    top: "60%",
    edge: "2%",
    mobileEdge: "0.5%",
    size: 56,
    mobileSize: 34,
    duration: 3.5,
    delay: -1.4,
  },
  {
    id: "right-capybara-3",
    kind: "capybara",
    side: "right",
    top: "71%",
    edge: "7%",
    mobileEdge: "2.5%",
    size: 44,
    mobileSize: 30,
    duration: 5.4,
    delay: -2.9,
  },
  {
    id: "right-bat-3",
    kind: "bat",
    side: "right",
    top: "82%",
    edge: "4%",
    mobileEdge: "1.5%",
    size: 50,
    mobileSize: 32,
    duration: 4.1,
    delay: -0.8,
  },
  {
    id: "right-opossum-3",
    kind: "opossum",
    side: "right",
    top: "92%",
    edge: "1.5%",
    mobileEdge: "0.5%",
    size: 48,
    mobileSize: 31,
    duration: 3.7,
    delay: -1.8,
  },
];

export function DancingAnimals() {
  return (
    <div className="dancing-animals" aria-hidden="true">
      {decorations.map((animal) => {
        const style: AnimalStyle = {
          top: animal.top,
          "--animal-edge": animal.edge,
          "--animal-size": `${animal.size}px`,
          "--animal-mobile-size": `${animal.mobileSize}px`,
          "--animal-mobile-edge": animal.mobileEdge,
          "--animal-duration": `${animal.duration}s`,
          "--animal-delay": `${animal.delay}s`,
        };

        return (
          <span
            className={`dancing-animal dancing-animal--${animal.side}`}
            key={animal.id}
            style={style}
          >
            <img
              alt=""
              aria-hidden="true"
              className="dancing-animal-image object-contain"
              draggable={false}
              src={animalImages[animal.kind]}
            />
          </span>
        );
      })}
    </div>
  );
}
