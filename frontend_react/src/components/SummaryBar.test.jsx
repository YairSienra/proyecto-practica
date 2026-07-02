import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { SummaryBar } from "./SummaryBar.jsx";
import { metrics, result } from "../test/fixtures.js";

describe("SummaryBar", () => {
  test("calculates displayed match count from the tournament result", () => {
    render(<SummaryBar result={result} metrics={metrics} />);

    expect(screen.getByText("4")).toBeInTheDocument();
    expect(screen.getByText("8")).toBeInTheDocument();
    expect(screen.getByText("291")).toBeInTheDocument();
  });
});
