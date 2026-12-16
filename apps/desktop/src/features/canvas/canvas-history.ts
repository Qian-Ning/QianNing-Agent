import type { MediaCanvasDocument } from "@pi-desktop/shared";

const HISTORY_LIMIT = 50;

/** The bounded undo/redo stack behind the canvas editor. */
export class CanvasHistory {
  private past: MediaCanvasDocument[] = [];
  private future: MediaCanvasDocument[] = [];

  get canUndo(): boolean {
    return this.past.length > 0;
  }

  get canRedo(): boolean {
    return this.future.length > 0;
  }

  clear(): void {
    this.past = [];
    this.future = [];
  }

  record(document: MediaCanvasDocument): void {
    this.past.push(document);
    if (this.past.length > HISTORY_LIMIT) this.past.shift();
    this.future = [];
  }

  undo(current: MediaCanvasDocument | null): MediaCanvasDocument | null {
    if (!current) return null;
    const snapshot = this.past.pop();
    if (!snapshot) return null;
    this.future.push(current);
    return snapshot;
  }

  redo(current: MediaCanvasDocument | null): MediaCanvasDocument | null {
    if (!current) return null;
    const snapshot = this.future.pop();
    if (!snapshot) return null;
    this.past.push(current);
    return snapshot;
  }
}
