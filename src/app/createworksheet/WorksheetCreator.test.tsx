import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import WorksheetCreator from "./WorksheetCreator";

vi.mock("@/features/worksheets/worksheet", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/features/worksheets/worksheet")>();
  return {
    ...actual,
    worksheetUnits: actual.worksheetUnits.map((unit) => ({ ...unit, vocabulary: unit.vocabulary.slice(0, 1) })),
  };
});

vi.mock("next/image", () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <span role="img" aria-label={alt} data-src={src} />,
}));
vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href}>{children}</a>,
}));

describe("worksheet creator", () => {
  it("adds a custom word, selects activities and creates a printable worksheet", () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(<WorksheetCreator />);
    expect(screen.getByRole("button", { name: "Elegir actividades" })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Inglés", { exact: true }), { target: { value: "river" } });
    fireEvent.change(screen.getByLabelText("Español", { exact: true }), { target: { value: "río" } });
    fireEvent.click(screen.getByRole("button", { name: "Añadir palabra" }));
    fireEvent.click(screen.getByRole("button", { name: "Elegir actividades" }));
    fireEvent.click(screen.getByRole("button", { name: /Completar letras/ }));
    fireEvent.click(screen.getByRole("button", { name: /Inglés y español/ }));
    fireEvent.click(screen.getByRole("button", { name: /Ordenar letras/ }));
    expect(screen.queryByText("Marca las palabras de geografía")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Crear ficha" }));
    const paper = within(screen.getByRole("article", { name: "Ficha imprimible" }));
    expect(paper.getByText(/r_ver/)).toBeInTheDocument();
    expect(paper.getByText("río")).toBeInTheDocument();
    expect(paper.getByText(/revir/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Editar actividades" }));
    fireEvent.click(screen.getByRole("button", { name: "Editar vocabulario" }));
    expect(screen.getByRole("button", { name: "Quitar river" })).toBeInTheDocument();
  });
});
