import React from "react";
import { Box, CheckGlyph, ObjectStage } from "./clay";

/** Voorbeeldplan (6:5): een document met drie stappen; de eerste is afgevinkt. */
const steps = [
  { state: "done", lines: [24, 16] },
  { state: "active", lines: [28, 12] },
  { state: "open", lines: [20, 18] },
] as const;

export function PlanDocument() {
  return (
    <ObjectStage>
      <Box x={20} y={77} w={60} h={4.5} className="obj-ground" />
      {/* Onderliggend blad voor diepte */}
      <Box x={25} y={8} w={54} h={70} r={4} className="obj-clay" style={{ transform: "rotate(4deg)" }} />
      <Box x={21} y={6} w={56} h={72} r={4} className="obj-clay" />
      {/* Kop */}
      <Box x={28} y={13} w={26} h={2.4} className="obj-line-dark" />
      <Box x={28} y={18} w={36} h={1.6} className="obj-line" />
      <Box x={28} y={21.5} w={22} h={1.6} className="obj-line" />
      {/* Verbindingslijn tussen de stappen */}
      <Box x={32.6} y={36} w={1.8} h={30} className="obj-well" r={1} />
      {steps.map((s, i) => {
        const y = 30 + i * 16;
        return (
          <div key={i} className="contents">
            {s.state === "done" && (
              <Box x={29} y={y} w={9} h={9} r="50%" className="obj-lime"><CheckGlyph color="#111414" /></Box>
            )}
            {s.state === "active" && (
              <Box x={29} y={y} w={9} h={9} r="50%" className="obj-clay-sm">
                <Box x={2.7} y={2.7} w={3.6} h={3.6} r="50%" className="obj-ink" />
              </Box>
            )}
            {s.state === "open" && <Box x={29} y={y} w={9} h={9} r="50%" className="obj-well" />}
            <Box x={42} y={y + 2.2} w={s.lines[0]} h={1.9} className="obj-line-dark" />
            <Box x={42} y={y + 5.4} w={s.lines[1]} h={1.5} className="obj-line" />
          </div>
        );
      })}
      {/* Zwevend statuslabel */}
      <Box x={60} y={3} w={22} h={7} r={3.5} className="obj-clay-sm">
        <Box x={2.4} y={2.3} w={2.4} h={2.4} r="50%" className="obj-ink" />
        <Box x={6.6} y={2.8} w={12} h={1.4} className="obj-line-dark" />
      </Box>
    </ObjectStage>
  );
}
