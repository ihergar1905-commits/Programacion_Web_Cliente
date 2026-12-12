// Se ejecuta antes de los tests
import "@testing-library/jest-dom/vitest"; // añade comprobaciones como toBeInTheDocument()
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => cleanup()); // después de cada test, borra lo pintado para empezar limpio
