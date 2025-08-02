import type { BoardSlice } from "./types";
import type { SelectedBoadModel } from "../models/selected-board-model";
import type { StoreSlice } from "~/lib/store/types";

function loadSelectedBoard(): SelectedBoadModel | undefined {
  return undefined;
}

export const createAuthenticationSlice: StoreSlice<BoardSlice> = (set) => ({
  selectedBoard: undefined,

  setSelectedBoard(board) {
    set((prevState) => {
      localStorage.setItem("selectedBoardId", board.id);
      prevState.board.selectedBoard = board;
    });
  },

  clearSelectedBoard() {
    set((prevState) => {
      localStorage.removeItem("selectedBoardId");
      prevState.board.selectedBoard = undefined;
    });
  },
});
