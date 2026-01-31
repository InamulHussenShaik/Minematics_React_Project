Draggable Slides – React Flow Canvas

Overview
This project is a simple React application built using React Flow. It demonstrates draggable slides represented as nodes on a canvas. Users can freely move and select slides. The project focuses on React fundamentals, React Flow usage, and clean UI design.

Features
• Slides are implemented as React Flow nodes
• Slides can be dragged and positioned anywhere
• Slides are selectable and highlighted when selected
• Canvas supports pan and zoom
• MiniMap for quick navigation
• Clean and simple dark-themed UI
• Responsive layout

Getting Started

Prerequisites
• Node.js (version 18 or higher)
• npm

Installation and Run
1. Clone the repository
   git clone https://github.com/your-username/Minematics_React_Project.git
   cd Minematics_React_Project

2. Install dependencies
   npm install

3. Start the development server
   npm run dev

4. Open the application
   http://localhost:5173

How to Use
• Click a slide to select it
• Drag a slide to move it
• Drag empty canvas to pan
• Use mouse scroll to zoom
• Use control buttons for zoom and fit view
• Use MiniMap for navigation

Project Structure
Minematics_React_Project/
src/
components/SlideNode.tsx – Slide component
data/initialSlides.ts – Initial slide data
types/slideTypes.ts – Type definitions
App.tsx – Main application
App.css – Styles
main.tsx – Entry point
index.css – Global styles

Main Components

SlideNode
Represents a single slide with title and content. Shows visual highlight when selected. Implemented as a custom React Flow node.

App
Sets up the React Flow canvas, manages slide state, and includes background, controls, and MiniMap.

Technologies Used
• React 18
• TypeScript
• React Flow
• Vite
• CSS

Available Scripts
npm run dev – Start development server
npm run build – Build for production
npm run preview – Preview production build
npm run lint – Run lint checks

Concepts Covered
• React Flow node creation
• Drag and drop behavior
• Canvas pan and zoom
• React component structure
• State management using hooks
• Clean UI design

Notes
Nodes are standalone slides without connections, as per assignment requirements. The focus is on dragging, selecting, and positioning slides.

Author
Minematics

