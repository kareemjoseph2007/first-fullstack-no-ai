import Navbar from "../components/navbar";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

describe("Navbar", () => {
    it("should render the component", () => {
        render(<Navbar />);
        expect(screen.getByText("MyBrand")).toBeInTheDocument();
    });
});