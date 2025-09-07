import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Home from "../page";

it("renders heading", () => {
  render(<Home />);
  expect(screen.getByRole("heading")).toBeTruthy();
});
