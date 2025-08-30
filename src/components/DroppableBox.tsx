import { useDroppable } from "@dnd-kit/core";
import DraggableBox from "./DraggableBox";
import type { Box } from "../types";

type DroppableBoxProps = {
	box: Box;
	gridSize: number;
	gridWidth: number;
	gridHeight: number;
	boxes: Box[];
	onUpdate: (id: string, pos: { x: number; y: number }, size: { w: number; h: number }) => void;
	onHoverChange: (cells: { row: number; col: number }[]) => void;
};

export default function DroppableBox({
	box,
	gridSize,
	gridWidth,
	gridHeight,
	boxes,
	onUpdate,
	onHoverChange,
}: DroppableBoxProps) {
	const { isOver, setNodeRef } = useDroppable({
		id: box.id,
	});

	return (
		<div
			ref={setNodeRef}
			style={{
				position: "absolute",
				left: box.position.x,
				top: box.position.y,
				width: box.size.w,
				height: box.size.h,
			}}
			className={`transition-colors ${isOver ? "bg-blue-200/50" : "bg-transparent"}`}
		>
			<DraggableBox
				box={box}
				gridSize={gridSize}
				gridWidth={gridWidth}
				gridHeight={gridHeight}
				boxes={boxes}
				onUpdate={onUpdate}
				onHoverChange={onHoverChange}
			/>
		</div>
	);
}
