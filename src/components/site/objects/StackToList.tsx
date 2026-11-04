import React from "react";
import { Box, CheckGlyph, MailGlyph, ObjectStage } from "./clay";

/**
 * Hero (6:5): een rommelige stapel taak- en mailkaartjes die rustig in een geordende lijst schuift.
 * Geordend is de rusttoestand; bij reduced motion blijft de lijst staan.
 */
const cards: { kind: "mail" | "task"; dx: number; dy: number; r: number; lines: [number, number] }[] = [
  { kind: "mail", dx: 3, dy: 27, r: -8, lines: [24, 15] },
  { kind: "task", dx: -4, dy: 15, r: 6, lines: [20, 26] },
  { kind: "mail", dx: 5, dy: 3, r: -4, lines: [27, 12] },
  { kind: "task", dx: -3, dy: -9, r: 9, lines: [18, 22] },
  { kind: "mail", dx: 3, dy: -21, r: -6, lines: [25, 17] },
];

const CARD = { x: 19, w: 62, h: 10.4, top: 18, step: 12.2 };

export function StackToList() {
  return (
    <ObjectStage>
      <Box x={14} y={78.5} w={72} h={4.5} className="obj-ground" />
      {/* Bord waar de lijst op ligt */}
      <Box x={12} y={5} w={76} h={75} r={5} className="obj-clay" />
      <Box x={19} y={10.2} w={3.4} h={3.4} r="50%" className="obj-ink" />
      <Box x={25} y={11.1} w={18} h={1.6} className="obj-line-dark" />
      <Box x={66} y={10.2} w={15} h={3.4} r={1.7} className="obj-well" />

      {cards.map((c, i) => (
        <Box
          key={i}
          x={CARD.x}
          y={CARD.top + i * CARD.step}
          w={CARD.w}
          h={CARD.h}
          r={3}
          className="obj-clay obj-sort"
          style={{ "--dx": `${c.dx}cqw`, "--dy": `${c.dy}cqw`, "--r": `${c.r}deg`, "--delay": `${i * 0.12}s`, zIndex: 10 - i } as React.CSSProperties}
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
            style={{ "--delay": `${i * 0.12}s` } as React.CSSProperties}
          >
            <CheckGlyph color={i === 0 ? "#111414" : "#fff"} />
          </Box>
        </Box>
      ))}
    </ObjectStage>
  );
}
