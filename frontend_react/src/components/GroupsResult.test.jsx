import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { GroupsResult } from "./GroupsResult.jsx";
import { group } from "../test/fixtures.js";

describe("GroupsResult", () => {
  test("renders group standings with points and goal difference", () => {
    render(<GroupsResult groups={[group]} />);

    expect(screen.getByRole("heading", { name: "Fase de Grupos" })).toBeInTheDocument();
    expect(screen.getByText("+3")).toBeInTheDocument();
    expect(screen.getByText("-4")).toBeInTheDocument();
  });
});
