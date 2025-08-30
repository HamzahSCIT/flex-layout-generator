import type { Box } from "../types";

export function snapToGrid(value: number, gridSize: number) {
	return Math.round(value / gridSize) * gridSize;
}

export function clamp(val: number, min: number, max: number) {
	return Math.min(Math.max(val, min), max);
}

export function calcHoverCells(x: number, y: number, w: number, h: number, gridSize: number): { row: number; col: number }[] {
	const startCol = Math.round(x / gridSize);
	const startRow = Math.round(y / gridSize);
	const colsSpanned = Math.ceil(w / gridSize);
	const rowsSpanned = Math.ceil(h / gridSize);

	const cells: { row: number; col: number }[] = [];
	for (let r = 0; r < rowsSpanned; r++) {
		for (let c = 0; c < colsSpanned; c++) {
			cells.push({ row: startRow + r, col: startCol + c });
		}
	}
	return cells;
}

export function isOverlapping(x: number, y: number, w: number, h: number, boxes: Box[], id: string) {
	return boxes.some((b) => {
		if (b.id === id) return false;
		return !(
			(
				x + w <= b.position.x || // left
				x >= b.position.x + b.size.w || // right
				y + h <= b.position.y || // top
				y >= b.position.y + b.size.h
			) // bottom
		);
	});
}
