import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Knockout } from "./Knockout.jsx";
import { result } from "../test/fixtures.js";

describe("Knockout", () => {
  test("renders each knockout phase name", () => {
    render(<Knockout result={result} />);

    expect(screen.getByRole("heading", { name: /Ronda de 32/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Octavos de Final/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Final" })).toBeInTheDocument();
  });
});
