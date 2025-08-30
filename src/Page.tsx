import { useState } from "react";
import { DndContext, type DragEndEvent, type DragMoveEvent } from "@dnd-kit/core";
import { calcHoverCells, clamp, isOverlapping, snapToGrid } from "./utils";
import type { Box } from "./types";
import DraggableBox from "./components/DraggableBox";
import Sidebar from "./components/Sidebar";

export default function Page() {
	const [gridSize, setGridSize] = useState(50);
	const [gridRows, setGridRows] = useState(10);
	const [gridCols, setGridCols] = useState(20);

	const gridWidth = gridCols * gridSize;
	const gridHeight = gridRows * gridSize;

	const [boxes, setBoxes] = useState<Box[]>([]);
	const [hoverCells, setHoverCells] = useState<{ row: number; col: number }[]>([]);

	const onDragMove = (event: DragMoveEvent) => {
		const id = event.active?.id as string;
		if (!id || !event.delta) return;

		setBoxes((prev) =>
			prev.map((b) => {
				if (b.id !== id) return b;
				const newX = clamp(b.position.x + event.delta.x, 0, gridWidth - b.size.w);
				const newY = clamp(b.position.y + event.delta.y, 0, gridHeight - b.size.h);

				if (!isOverlapping(newX, newY, b.size.w, b.size.h, prev, id)) {
					setHoverCells(calcHoverCells(newX, newY, b.size.w, b.size.h, gridSize));
				}
				return b;
			})
		);
	};

	const onDragEnd = (event: DragEndEvent) => {
		const id = event.active?.id as string;
		if (!id || !event.delta) return;

		setBoxes((prev) =>
			prev.map((b) => {
				if (b.id !== id) return b;
				const newX = clamp(snapToGrid(b.position.x + event.delta.x, gridSize), 0, gridWidth - b.size.w);
				const newY = clamp(snapToGrid(b.position.y + event.delta.y, gridSize), 0, gridHeight - b.size.h);

				if (!isOverlapping(newX, newY, b.size.w, b.size.h, prev, id)) {
					return { ...b, position: { x: newX, y: newY } };
				}
				return b;
			})
		);
		setHoverCells([]);
	};

	const updateBox = (id: string, pos: { x: number; y: number }, size: { w: number; h: number }) => {
		setBoxes((prev) => prev.map((b) => (b.id === id ? { ...b, position: pos, size } : b)));
	};

	return (
		<DndContext onDragMove={onDragMove} onDragEnd={onDragEnd}>
			<div className="w-screen h-screen flex">
				{/* Sidebar */}
				<Sidebar
					gridSize={gridSize}
					setGridSize={setGridSize}
					gridRows={gridRows}
					setGridRows={setGridRows}
					gridCols={gridCols}
					setGridCols={setGridCols}
					boxes={boxes}
					setBoxes={setBoxes}
				/>
				{/* Main Grid */}
				<div className="flex-1 ml-64 bg-gray-100 flex items-center justify-center">
					<div
						className="relative"
						style={{
							width: gridWidth,
							height: gridHeight,
							display: "grid",
							gridTemplateColumns: `repeat(${gridCols}, ${gridSize}px)`,
							gridTemplateRows: `repeat(${gridRows}, ${gridSize}px)`,
						}}
					>
						{Array.from({ length: gridRows * gridCols }).map((_, idx) => {
							const row = Math.floor(idx / gridCols);
							const col = idx % gridCols;
							const active = hoverCells.some((c) => c.row === row && c.col === col);
							return (
								<div
									key={idx}
									className={`border border-gray-300 ${active ? "bg-yellow-200" : "bg-transparent"}`}
									style={{ width: gridSize, height: gridSize }}
								/>
							);
						})}

						{boxes.map((box) => (
							<DraggableBox
								key={box.id}
								box={box}
								gridSize={gridSize}
								gridWidth={gridWidth}
								gridHeight={gridHeight}
								boxes={boxes}
								onUpdate={updateBox}
								onHoverChange={setHoverCells}
							/>
						))}
					</div>
				</div>
			</div>
		</DndContext>
	);
}
