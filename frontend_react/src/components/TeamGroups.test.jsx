import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { TeamGroups } from "./TeamGroups.jsx";
import { teams } from "../test/fixtures.js";

describe("TeamGroups", () => {
  test("renders teams grouped by group name", () => {
    render(<TeamGroups teams={teams} />);

    expect(screen.getByText("Grupo A")).toBeInTheDocument();
    expect(screen.getByText("Mexico")).toBeInTheDocument();
    expect(screen.getByText("Corea del Sur")).toBeInTheDocument();
  });
});
