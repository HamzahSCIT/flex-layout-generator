import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { calcHoverCells, clamp, isOverlapping, snapToGrid } from "../utils";
import type { Box } from "../types";

const DraggableBox = ({
	box,
	gridSize,
	gridWidth,
	gridHeight,
	boxes,
	onUpdate,
	onHoverChange,
}: {
	box: Box;
	gridSize: number;
	gridWidth: number;
	gridHeight: number;
	boxes: Box[];
	onUpdate: (id: string, pos: { x: number; y: number }, size: { w: number; h: number }) => void;
	onHoverChange: (cells: { row: number; col: number }[]) => void;
}) => {
	const { setNodeRef, transform, listeners, attributes } = useDraggable({
		id: box.id,
	});

	let dragX = transform ? box.position.x + transform.x : box.position.x;
	let dragY = transform ? box.position.y + transform.y : box.position.y;

	dragX = clamp(dragX, 0, gridWidth - box.size.w);
	dragY = clamp(dragY, 0, gridHeight - box.size.h);

	const onResizeMouseDown = (e: React.MouseEvent) => {
		e.preventDefault();
		const startW = box.size.w;
		const startH = box.size.h;
		const startX = e.clientX;
		const startY = e.clientY;

		const onMouseMove = (moveEvent: MouseEvent) => {
			const deltaX = moveEvent.clientX - startX;
			const deltaY = moveEvent.clientY - startY;

			const newW = snapToGrid(clamp(Math.max(gridSize, startW + deltaX), gridSize, gridWidth - box.position.x), gridSize);
			const newH = snapToGrid(clamp(Math.max(gridSize, startH + deltaY), gridSize, gridHeight - box.position.y), gridSize);

			if (!isOverlapping(box.position.x, box.position.y, newW, newH, boxes, box.id)) {
				onUpdate(box.id, box.position, { w: newW, h: newH });
				onHoverChange(calcHoverCells(dragX, dragY, newW, newH, gridSize));
			}
		};

		const onMouseUp = () => {
			onHoverChange([]);
			window.removeEventListener("mousemove", onMouseMove);
			window.removeEventListener("mouseup", onMouseUp);
		};

		window.addEventListener("mousemove", onMouseMove);
		window.addEventListener("mouseup", onMouseUp);
	};

	return (
		<div
			ref={setNodeRef}
			className="absolute rounded select-none"
			style={{
				left: dragX,
				top: dragY,
				width: box.size.w,
				height: box.size.h,
				boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
				background: "#3b82f6",
				opacity: 0.7,
				color: "white",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
			}}
		>
			<div
				{...listeners}
				{...attributes}
				className="absolute left-0 right-0 top-0 h-6 cursor-move"
				style={{
					background: "rgba(255,255,255,0.15)",
					borderTopLeftRadius: 8,
					borderTopRightRadius: 8,
				}}
				title="Drag here"
			/>
			Box
			<div
				onMouseDown={onResizeMouseDown}
				className="absolute bottom-1 right-1 w-4 h-4 cursor-se-resize"
				style={{
					background: "white",
					border: "1px solid #4b5563",
					borderRadius: 2,
				}}
				title="Resize"
			/>
		</div>
	);
};

export default DraggableBox;
