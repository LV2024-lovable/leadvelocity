import React from "react";
import { Box, CheckGlyph, MailGlyph, ObjectStage } from "./clay";

/** Kleine, iconische kleiobjecten (1:1). Maten in cqw; het slot is 100 × 100. */

const Ground = ({ x = 22, y = 82, w = 56 }: { x?: number; y?: number; w?: number }) => (
  <Box x={x} y={y} w={w} h={7} className="obj-ground" />
);

export function InboxObject() {
  return (
    <ObjectStage>
      <Ground x={16} w={68} />
      {/* Mails die uit het bakje steken */}
      <Box x={26} y={20} w={42} h={30} r={4} className="obj-clay" style={{ transform: "rotate(-8deg)" }}>
        <Box x={13} y={7} w={16} h={16} r={3} className="obj-well"><MailGlyph /></Box>
      </Box>
      <Box x={34} y={26} w={42} h={30} r={4} className="obj-clay" style={{ transform: "rotate(6deg)" }}>
        <Box x={6} y={6} w={22} h={2.4} className="obj-line-dark" />
        <Box x={6} y={11} w={30} h={2} className="obj-line" />
      </Box>
      {/* Bakje */}
      <Box x={16} y={50} w={68} h={30} r={8} className="obj-clay">
        <Box x={8} y={5} w={52} h={9} r={4.5} className="obj-well" />
      </Box>
      {/* Teller */}
      <Box x={70} y={14} w={16} h={16} r="50%" className="obj-ink">
        <Box x={5.5} y={5.5} w={5} h={5} r="50%" className="obj-lime" />
      </Box>
    </ObjectStage>
  );
}

export function ClockObject() {
  return (
    <ObjectStage>
      <Ground x={20} w={60} />
      <Box x={16} y={12} w={68} h={68} r="50%" className="obj-clay" />
      <Box x={24} y={20} w={52} h={52} r="50%" className="obj-well" />
      {/* Uurknopjes */}
      <Box x={46.5} y={24} w={7} h={7} r="50%" className="obj-lime" />
      <Box x={63.5} y={42.5} w={6} h={6} r="50%" className="obj-clay-sm" />
      <Box x={47} y={60.5} w={6} h={6} r="50%" className="obj-clay-sm" />
      <Box x={30.5} y={42.5} w={6} h={6} r="50%" className="obj-clay-sm" />
      {/* Wijzers vanuit het midden */}
      <Box x={48.5} y={45} w={22} h={5} r={2.5} className="obj-clay-sm" style={{ transformOrigin: "1.5cqw 50%", transform: "rotate(-32deg)" }} />
      <Box x={49} y={46} w={2.4} h={18} r={1.2} className="obj-ink" style={{ transformOrigin: "50% 1.2cqw", transform: "rotate(150deg)" }} />
      <Box x={46} y={43.5} w={8} h={8} r="50%" className="obj-ink" />
    </ObjectStage>
  );
}

export function CheckObject() {
  return (
    <ObjectStage>
      <Ground x={20} w={60} />
      <Box x={16} y={12} w={68} h={68} r="50%" className="obj-clay" />
      <Box x={28} y={24} w={44} h={44} r="50%" className="obj-ink"><CheckGlyph stroke={2.8} /></Box>
      <Box x={70} y={16} w={9} h={9} r="50%" className="obj-lime" />
    </ObjectStage>
  );
}

export function QuoteDocumentObject() {
  return (
    <ObjectStage>
      <Ground x={20} w={60} />
      <Box x={22} y={10} w={54} h={72} r={5} className="obj-clay" style={{ transform: "rotate(-4deg)" }}>
        <Box x={8} y={9} w={20} h={3} className="obj-line-dark" />
        <Box x={8} y={18} w={36} h={2.2} className="obj-line" />
        <Box x={8} y={24} w={30} h={2.2} className="obj-line" />
        <Box x={8} y={30} w={34} h={2.2} className="obj-line" />
        <Box x={8} y={46} w={38} h={13} r={3} className="obj-well">
          <Box x={22} y={4.8} w={12} h={3.4} className="obj-line-dark" />
        </Box>
      </Box>
      <Box x={62} y={60} w={18} h={18} r="50%" className="obj-lime"><CheckGlyph color="#111414" /></Box>
    </ObjectStage>
  );
}

export function ChatObject() {
  return (
    <ObjectStage>
      <Ground x={18} w={64} />
      {/* Vraag */}
      <Box x={20} y={66} w={10} h={10} r={2} className="obj-clay" style={{ transform: "rotate(45deg)" }} />
      <Box x={12} y={18} w={66} h={52} r={14} className="obj-clay">
        <Box x={14} y={21} w={9} h={9} r="50%" className="obj-well" />
        <Box x={28.5} y={21} w={9} h={9} r="50%" className="obj-well" />
        <Box x={43} y={21} w={9} h={9} r="50%" className="obj-ink" />
      </Box>
      {/* Antwoord */}
      <Box x={56} y={60} w={30} h={20} r={10} className="obj-ink">
        <Box x={7} y={6.5} w={9} h={2.2} r={1.1} style={{ background: "rgba(255,255,255,0.55)" }} />
        <Box x={7} y={11} w={14} h={2.2} r={1.1} style={{ background: "rgba(255,255,255,0.3)" }} />
        <Box x={22} y={5.5} w={4} h={4} r="50%" className="obj-lime" />
      </Box>
    </ObjectStage>
  );
}

export function FollowUpObject() {
  return (
    <ObjectStage>
      <Ground x={20} w={60} />
      <Box x={16} y={12} w={68} h={68} r="50%" className="obj-clay" />
      <Box x={25} y={21} w={50} h={50} r="50%" className="obj-well" />
      <Box x={35} y={31} w={30} h={30} r="50%" className="obj-clay-sm" />
      {/* Pijl over het spoor */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <path d="M50 26 A20 20 0 1 1 30 46" stroke="#111414" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M24.2 50 L30 44.2 L35.8 50" stroke="#111414" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Box x={46} y={22} w={8} h={8} r="50%" className="obj-lime" />
    </ObjectStage>
  );
}

export function BarChartObject() {
  const bars = [{ x: 22, h: 24 }, { x: 37, h: 42 }, { x: 52, h: 32 }, { x: 67, h: 52 }];
  return (
    <ObjectStage>
      <Ground x={12} y={80} w={76} />
      <Box x={12} y={70} w={76} h={12} r={6} className="obj-clay" />
      {bars.map((b) => (
        <Box key={b.x} x={b.x} y={72 - b.h} w={11} h={b.h} r={4} className="obj-clay-sm" />
      ))}
      <Box x={65.5} y={10} w={14} h={7} r={3.5} className="obj-lime" />
    </ObjectStage>
  );
}

export function CalendarObject() {
  const cells = [0, 1, 2].flatMap((row) => [0, 1, 2].map((col) => ({ row, col })));
  return (
    <ObjectStage>
      <Ground x={18} w={64} />
      <Box x={16} y={18} w={68} h={64} r={10} className="obj-clay">
        <Box x={8} y={8} w={52} h={7} r={3.5} className="obj-well" />
        {cells.map(({ row, col }) => (
          <Box
            key={`${row}-${col}`}
            x={10 + col * 18} y={21 + row * 13} w={12} h={9} r={3}
            className={row === 1 && col === 2 ? "obj-lime" : "obj-well"}
          />
        ))}
      </Box>
      {/* Ringen */}
      <Box x={31} y={12} w={6} h={13} r={3} className="obj-ink" />
      <Box x={63} y={12} w={6} h={13} r={3} className="obj-ink" />
    </ObjectStage>
  );
}
