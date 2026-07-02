import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { MatchCard } from "./MatchCard.jsx";
import { match } from "../test/fixtures.js";

describe("MatchCard", () => {
  test("marks the winning team and shows both scores", () => {
    const { container } = render(<MatchCard match={match} />);

    expect(screen.getByText("Mexico")).toBeInTheDocument();
    expect(screen.getByText("Marruecos")).toBeInTheDocument();
    expect(container.querySelector(".winner")).toHaveTextContent("Mexico");
  });
});
