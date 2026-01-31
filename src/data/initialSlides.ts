import type { SlideNode } from '../types/slideTypes';
import { SLIDE_WIDTH, SLIDE_HEIGHT } from '../components/SlideNode';

const SLIDE_GAP = 80;

export const initialSlides: SlideNode[] = [
    {
        id: 'slide-1',
        type: 'slide',
        position: { x: 0, y: 0 },
        data: {
            slideNumber: 1,
            title: 'Welcome to React Flow',
            content: 'This is a demonstration of draggable slides built with React Flow. You can freely drag and position slides anywhere on the canvas.',
        },
    },
    {
        id: 'slide-2',
        type: 'slide',
        position: { x: SLIDE_WIDTH + SLIDE_GAP, y: 0 },
        data: {
            slideNumber: 2,
            title: 'Drag & Drop',
            content: 'Each slide is a React Flow node that you can drag to any position. Try moving this slide around the canvas!',
        },
    },
    {
        id: 'slide-3',
        type: 'slide',
        position: { x: (SLIDE_WIDTH + SLIDE_GAP) * 2, y: 0 },
        data: {
            slideNumber: 3,
            title: 'Select Slides',
            content: 'Click on any slide to select it. Selected slides have a distinct visual styling to indicate their active state.',
        },
    },
    {
        id: 'slide-4',
        type: 'slide',
        position: { x: 0, y: SLIDE_HEIGHT + SLIDE_GAP },
        data: {
            slideNumber: 4,
            title: 'Pan & Zoom',
            content: 'Use your mouse wheel to zoom in and out. Click and drag on the canvas background to pan around.',
        },
    },
    {
        id: 'slide-5',
        type: 'slide',
        position: { x: SLIDE_WIDTH + SLIDE_GAP, y: SLIDE_HEIGHT + SLIDE_GAP },
        data: {
            slideNumber: 5,
            title: 'Flexible Layout',
            content: 'Arrange your slides in any layout you prefer - rows, columns, grids, or free-form arrangements.',
        },
    },
    {
        id: 'slide-6',
        type: 'slide',
        position: { x: (SLIDE_WIDTH + SLIDE_GAP) * 2, y: SLIDE_HEIGHT + SLIDE_GAP },
        data: {
            slideNumber: 6,
            title: 'Thank You!',
            content: 'This project demonstrates React Flow basics, component structure, and drag-and-drop behavior. Happy coding!',
        },
    },
];
