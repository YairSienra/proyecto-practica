import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { App } from "./App.jsx";
import { metrics, result, scorers, teams } from "./test/fixtures.js";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("App", () => {
  test("loads teams and runs the simulation flow", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation((url, options) => {
      const path = String(url);
      if (path.endsWith("/teams/")) {
        return Promise.resolve(Response.json(teams));
      }
      if (path.endsWith("/simulator/run") && options?.method === "POST") {
        return Promise.resolve(Response.json(result));
      }
      if (path.endsWith("/metrics/dashboard")) {
        return Promise.resolve(Response.json(metrics));
      }
      if (path.endsWith("/metrics/team-scorers")) {
        return Promise.resolve(Response.json(scorers));
      }
      return Promise.resolve(new Response("Not found", { status: 404 }));
    });

    render(<App />);

    expect(await screen.findByText("Mexico")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Simular Mundial/i }));

    await waitFor(() => expect(screen.getByText("Resultados del Torneo")).toBeInTheDocument());
    expect(screen.getByText("Dashboard Ejecutivo")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(
      "http://127.0.0.1:8000/simulator/run",
      expect.objectContaining({ method: "POST" }),
    );
  });
});
