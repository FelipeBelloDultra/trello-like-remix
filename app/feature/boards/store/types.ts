import type { SelectedBoadModel } from "../models/selected-board-model";

export type BoardStore = {
  selectedBoard?: SelectedBoadModel;
};

export type BoardActions = {
  setSelectedBoard(board: SelectedBoadModel): void;
  clearSelectedBoard(): void;
};

export type BoardSlice = BoardActions & BoardStore;
