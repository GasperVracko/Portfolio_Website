// The four objects on the desk, in the order they are shown on a phone.
import type { Component } from 'vue'
import { bubbleBody, folderBody, notebookBody, phoneBody, type Body } from './components/drawings/bodies'
import BubbleDrawing from './components/drawings/BubbleDrawing.vue'
import FolderDrawing from './components/drawings/FolderDrawing.vue'
import NotebookDrawing from './components/drawings/NotebookDrawing.vue'
import PhoneDrawing from './components/drawings/PhoneDrawing.vue'
import ContactWindow from './components/windows/ContactWindow.vue'
import ProjectsWindow from './components/windows/ProjectsWindow.vue'
import SkillsWindow from './components/windows/SkillsWindow.vue'
import WorkWindow from './components/windows/WorkWindow.vue'

export interface Thing {
  name: 'work' | 'projects' | 'skills' | 'contact'
  drawing: Component
  drawingClass?: string
  body: Body
  /** How it lies on the desk, in degrees. */
  tilt: number
  /** Its place on a wide screen. The vh part keeps the objects apart in low browser windows, the px part readable on tablets. */
  place: string
  /** What it turns into. */
  window: Component
}

export const things: Thing[] = [
  {
    name: 'work',
    drawing: PhoneDrawing,
    drawingClass: 'mx-auto max-desk:w-[88%]',
    body: phoneBody,
    tilt: -7,
    place: 'desk:top-[5%] desk:left-[8%] desk:w-[clamp(110px,13.5%,24vh)]',
    window: WorkWindow,
  },
  {
    name: 'projects',
    drawing: FolderDrawing,
    body: folderBody,
    tilt: 4,
    place: 'desk:bottom-[5%] desk:left-[15%] desk:w-[clamp(150px,20%,35.5vh)]',
    window: ProjectsWindow,
  },
  {
    name: 'skills',
    drawing: NotebookDrawing,
    body: notebookBody,
    tilt: 5,
    place: 'desk:top-[5%] desk:right-[8%] desk:w-[clamp(128px,16%,28.5vh)]',
    window: SkillsWindow,
  },
  {
    name: 'contact',
    drawing: BubbleDrawing,
    body: bubbleBody,
    tilt: -4,
    place: 'desk:right-[16%] desk:bottom-[6%] desk:w-[clamp(130px,17%,30vh)]',
    window: ContactWindow,
  },
]
