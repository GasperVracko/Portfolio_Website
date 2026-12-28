// Where the object itself is inside its drawing, without the shadow, in the units of the drawing.
// The windows land exactly on this part.

export interface Body {
  x: number
  y: number
  width: number
  height: number
}

export const phoneBody: Body = { x: 12, y: 12, width: 214, height: 434 }
export const folderBody: Body = { x: 14, y: 22, width: 292, height: 232 }
export const notebookBody: Body = { x: 12, y: 6, width: 296, height: 394 }
export const bubbleBody: Body = { x: 12, y: 12, width: 260, height: 180 }

/** How large the branch mark is on the front of the folder. */
export const folderMarkScale = 1.05
