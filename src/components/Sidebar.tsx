import type { Box } from "../types";
import { isOverlapping } from "../utils";

type SidebarProps = {
	gridSize: number;
	setGridSize: (size: number) => void;
	gridRows: number;
	setGridRows: (rows: number) => void;
	gridCols: number;
	setGridCols: (cols: number) => void;
	boxes: Box[];
	setBoxes: React.Dispatch<React.SetStateAction<Box[]>>;
};

const Sidebar = ({ gridSize, setGridSize, gridRows, setGridRows, gridCols, setGridCols, boxes, setBoxes }: SidebarProps) => {
	const handleGridSizeChange = (newSize: number) => {
		setBoxes((prev) =>
			prev.map((b) => ({
				...b,
				size: {
					w: Math.round(b.size.w / gridSize) * newSize,
					h: Math.round(b.size.h / gridSize) * newSize,
				},
				position: {
					x: Math.round(b.position.x / gridSize) * newSize,
					y: Math.round(b.position.y / gridSize) * newSize,
				},
			}))
		);
		setGridSize(newSize);
	};

	const addBox = () => {
		const id = `box-${Date.now()}`;
		const defaultSize = { w: gridSize * 2, h: gridSize * 2 };
		const defaultPos = { x: 0, y: 0 };
		if (!isOverlapping(defaultPos.x, defaultPos.y, defaultSize.w, defaultSize.h, boxes, id)) {
			setBoxes((prev) => [...prev, { id, position: defaultPos, size: defaultSize }]);
		}
	};

	return (
		<div className="w-64 bg-white border-r shadow-lg p-4 flex flex-col gap-6 fixed left-0 top-0 bottom-0 text-stone-600">
			<h2 className="text-lg font-semibold">Controls</h2>
			<button onClick={addBox} className="px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
				Add Box
			</button>

			<label className="flex flex-col">
				<span>Grid Size: {gridSize}</span>
				<input type="range" min={20} max={100} value={gridSize} onChange={(e) => handleGridSizeChange(Number(e.target.value))} />
			</label>

			<label className="flex flex-col">
				<span>Rows: {gridRows}</span>
				<input type="range" min={5} max={30} value={gridRows} onChange={(e) => setGridRows(Number(e.target.value))} />
			</label>

			<label className="flex flex-col">
				<span>Cols: {gridCols}</span>
				<input type="range" min={5} max={30} value={gridCols} onChange={(e) => setGridCols(Number(e.target.value))} />
			</label>
		</div>
	);
};

export default Sidebar;
