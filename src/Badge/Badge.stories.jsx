import React from "react";
import { Badge } from "./Badge";

const COLORS = ["neutral", "danger", "brand", "success", "warning", "information"];
const VARIANTS = ["solid", "outline"];

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    color: { control: "select", options: COLORS },
    variant: { control: "select", options: VARIANTS },
    children: { control: "text" },
  },
  args: {
    children: "Badge",
    color: "neutral",
    variant: "solid",
  },
};

export default meta;

export const Playground = {};

export const AllColors = {
  name: "All Colors — Solid",
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "8px",
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      {COLORS.map((c) => (
        <Badge key={c} color={c} variant="solid">
          {c}
        </Badge>
      ))}
    </div>
  ),
};

export const AllOutline = {
  name: "All Colors — Outline",
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "8px",
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      {COLORS.map((c) => (
        <Badge key={c} color={c} variant="outline">
          {c}
        </Badge>
      ))}
    </div>
  ),
};

export const AllCombinations = {
  name: "All Combinations",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {VARIANTS.map((variant) => (
        <div
          key={variant}
          style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}
        >
          {COLORS.map((color) => (
            <Badge key={color} color={color} variant={variant}>
              {color}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};
