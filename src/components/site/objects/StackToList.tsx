import React from "react";
import { Box, CheckGlyph, Ground, MailGlyph, ObjectStage } from "./clay";

/**
 * Hero (6:5): een los, scheef liggend rijtje taak- en mailkaartjes op een grijs bord, dat één keer
 * rechttrekt tot een geordende lijst met vinkjes en daarna zo blijft staan.
 * - De rommelige begintoestand vult het bord al (geen lege plek met een stapel), dus ook de eerste paint oogt af.
 * - Bij reduced motion staat direct de geordende lijst.
 */
const cards: { kind: "mail" | "task"; dx: number; dy: number; r: number; lines: [number, number] }[] = [
  { kind: "mail", dx: 3.5, dy: 2, r: -4, lines: [24, 15] },
  { kind: "task", dx: -4.5, dy: 0.8, r: 3, lines: [20, 26] },
  { kind: "mail", dx: 4.5, dy: -0.6, r: 4.5, lines: [27, 12] },
  { kind: "task", dx: -3, dy: -1.4, r: -5, lines: [18, 22] },
  { kind: "mail", dx: 2.5, dy: -2.2, r: 2.5, lines: [25, 17] },
];

const BOARD = { x: 12, y: 4, w: 76, h: 74 };
const CARD = { x: 19, w: 62, h: 10.4, top: 16.4, step: 12 };

export function StackToList() {
  return (
    <ObjectStage>
      <Ground x={14} y={BOARD.y + BOARD.h - 2.5} w={72} h={5} />
      {/* Grijs bord, zodat de witte kaartjes er duidelijk op liggen */}
      <Box x={BOARD.x} y={BOARD.y} w={BOARD.w} h={BOARD.h} r={5} className="obj-tray" />
      <Box x={19} y={9.2} w={3.4} h={3.4} r="50%" className="obj-ink" />
      <Box x={25} y={10.1} w={18} h={1.6} className="obj-line-dark" />
      <Box x={66} y={9.2} w={15} h={3.4} r={1.7} className="obj-well" />

      {cards.map((c, i) => (
        <Box
          key={i}
          x={CARD.x}
          y={CARD.top + i * CARD.step}
          w={CARD.w}
          h={CARD.h}
          r={3}
          className="obj-card obj-sort"
          style={{ "--dx": `${c.dx}cqw`, "--dy": `${c.dy}cqw`, "--r": `${c.r}deg`, "--delay": `${0.35 + i * 0.09}s`, zIndex: 10 - i } as React.CSSProperties}
        >
          <Box x={2.2} y={2} w={6.4} h={6.4} r={c.kind === "mail" ? 1.8 : "50%"} className="obj-well">
            {c.kind === "mail" ? <MailGlyph /> : <Box x={2.1} y={2.1} w={2.2} h={2.2} r={0.6} className="obj-line-dark" />}
          </Box>
          <Box x={11.5} y={2.9} w={c.lines[0]} h={1.6} className="obj-line-dark" />
          <Box x={11.5} y={5.9} w={c.lines[1]} h={1.4} className="obj-line" />
          <Box x={52.6} y={2.4} w={5.6} h={5.6} r="50%" className="obj-well" />
          <Box
            x={52.6} y={2.4} w={5.6} h={5.6} r="50%"
            className={i === 0 ? "obj-lime obj-done" : "obj-ink obj-done"}
            style={{ "--delay": `${1.25 + i * 0.12}s` } as React.CSSProperties}
          >
            <CheckGlyph color={i === 0 ? "#111414" : "#fff"} />
          </Box>
        </Box>
      ))}
    </ObjectStage>
  );
}
