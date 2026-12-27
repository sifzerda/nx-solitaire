import { StrictMode } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import Solitaire from "../components/Solitaire";
import store from "../store/useGameStore";
import { prepareGameAssets } from "../components/gameAssets";
import atlas from "../components/cardAtlas.json";

jest.mock("../components/gameAssets", () => ({
  ...jest.requireActual("../components/gameAssets"),
  prepareGameAssets: jest.fn(),
}));

test("initial board is withheld until ready, then dealt once even under StrictMode; flips and restarts share atlas", async () => {
  let resolve;
  const pending = new Promise(done => { resolve = done; });
  prepareGameAssets.mockReturnValue(pending);
  const init = jest.spyOn(store.getState(), "initializeGame");
  const { container } = render(<StrictMode><Solitaire /></StrictMode>);
  expect(screen.getByRole("status")).toHaveTextContent("Loading game");
  expect(container.querySelectorAll("[data-dropzone]")).toHaveLength(0);
  expect(init).not.toHaveBeenCalled();

  await act(async () => { resolve(); });
  expect(init).toHaveBeenCalledTimes(1);
  expect(container.querySelectorAll('[data-dropzone="tableau"]')).toHaveLength(7);
  expect(container.querySelectorAll(".solitaire-card-face")).toHaveLength(8);
  const hidden = store.getState().tableau[1][0];
  // Expose one face-down card without depending on a random legal move.
  const board = store.getState();
  act(() => board.initializeGame({ stock: board.stock, foundations: board.foundations, tableau: [[], [hidden], ...board.tableau.slice(2)] }));
  const column = container.querySelector('[data-column="1"]');
  fireEvent.click(column.querySelector(".solitaire-card-back").parentElement);
  expect(screen.getByRole("img", { name: hidden.id })).toBeInTheDocument();
  expect(column.querySelector(".solitaire-card-face").style.backgroundImage).toContain(atlas.atlas);

  const calls = prepareGameAssets.mock.calls.length;
  fireEvent.click(screen.getByRole("button", { name: "New Game" }));
  expect(prepareGameAssets).toHaveBeenCalledTimes(calls);
  expect(container.querySelectorAll(".solitaire-card-face")).toHaveLength(8);
  init.mockRestore();
});

test("a failed startup shows a retry control and recovers", async () => {
  prepareGameAssets.mockRejectedValueOnce(new Error("network")).mockResolvedValueOnce();
  render(<Solitaire />);
  expect(await screen.findByRole("alert")).toHaveTextContent("Could not load");
  fireEvent.click(screen.getByRole("button", { name: "Retry" }));
  expect(await screen.findByRole("button", { name: "New Game" })).toBeInTheDocument();
});
