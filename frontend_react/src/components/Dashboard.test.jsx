import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Dashboard } from "./Dashboard.jsx";
import { metrics, scorers } from "../test/fixtures.js";

describe("Dashboard", () => {
  test("renders executive metrics and team scorers", () => {
    render(<Dashboard metrics={metrics} scorers={scorers} />);

    expect(screen.getByRole("heading", { name: "Dashboard Ejecutivo" })).toBeInTheDocument();
    expect(screen.getAllByText("Jugador MEX-1")[0]).toBeInTheDocument();
    expect(screen.getByText("Goles en 104 partidos")).toBeInTheDocument();
  });
});
