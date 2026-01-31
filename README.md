# 📑 Draggable Slides - React Flow Canvas

A modern React application that demonstrates **draggable slides** using [React Flow](https://reactflow.dev/). This project showcases the power of React Flow for building interactive, node-based UIs where slides can be freely positioned anywhere on the canvas.

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React Flow](https://img.shields.io/badge/React%20Flow-12-FF6B6B?style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?style=for-the-badge&logo=vite&logoColor=white)

---

## ✨ Features

- **Draggable Slides**: Each slide is implemented as a React Flow node that can be dragged and positioned freely
- **Selection System**: Click any slide to select it with distinct visual styling
- **Pan & Zoom**: Navigate the canvas using mouse wheel to zoom and drag to pan
- **Grid Snapping**: Slides snap to a grid for precise alignment
- **MiniMap**: Quick overview navigation of all slides
- **Responsive Design**: Works seamlessly on different screen sizes
- **Modern UI**: Dark theme with smooth animations and gradient accents

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (version 18 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/Minematics_React_Project.git
   cd Minematics_React_Project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   
   The application will be available at `http://localhost:5173`

---

## 📖 Usage

### Interactions

| Action | How To |
|--------|--------|
| **Select a slide** | Click on any slide |
| **Move a slide** | Click and drag the slide |
| **Pan the canvas** | Click and drag on the background |
| **Zoom** | Use mouse scroll wheel |
| **Zoom controls** | Use the control buttons (bottom-left) |
| **Navigate quickly** | Use the MiniMap (bottom-right) |

### Canvas Controls

- **Zoom In/Out**: Lower-left corner buttons
- **Fit View**: Reset view to show all slides
- **MiniMap**: Bottom-right corner for quick navigation

---

## 🏗️ Project Structure

```
Minematics_React_Project/
├── src/
│   ├── components/
│   │   └── SlideNode.tsx       # Custom slide node component
│   ├── data/
│   │   └── initialSlides.ts    # Initial slides data
│   ├── types/
│   │   └── slideTypes.ts       # TypeScript type definitions
│   ├── App.tsx                 # Main application component
│   ├── App.css                 # Application styles
│   ├── main.tsx                # Application entry point
│   └── index.css               # Global styles
├── public/
│   └── vite.svg                # Favicon
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite configuration
└── README.md                   # Project documentation
```

---

## 🧩 Core Components

### SlideNode (`src/components/SlideNode.tsx`)

Custom React Flow node representing a slide with:
- Slide number badge
- Title heading
- Content text
- Visual selection state
- Connection handles

### App (`src/App.tsx`)

Main application component featuring:
- React Flow canvas setup
- Node state management
- Background, Controls, and MiniMap integration
- Instructional footer

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **React 18** | UI library |
| **TypeScript** | Type-safe development |
| **React Flow** | Interactive node-based canvas |
| **Vite** | Fast development and build tool |
| **CSS3** | Styling with custom properties |

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint for code quality |

---

## 📚 Key Concepts Demonstrated

### React Flow Basics
- Custom node types with `nodeTypes` configuration
- Node state management with `useNodesState` hook
- Canvas configuration (zoom, pan, grid snapping)

### React Patterns
- Memoization with `useMemo` for performance
- Callback optimization with `useCallback`
- TypeScript for type safety

### UI/UX Design
- Dark theme with CSS custom properties
- Smooth transitions and animations
- Visual feedback for interactions
- Responsive layout

---

## 🔗 References

- [React Flow Documentation](https://reactflow.dev/)
- [React Flow Tutorials](https://reactflow.dev/learn)
- [Slide Shows Tutorial](https://reactflow.dev/learn/tutorials/slide-shows-with-react-flow)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Minematics**

- GitHub: [@your-username](https://github.com/your-username)

---

## 🙏 Acknowledgments

- [React Flow](https://reactflow.dev/) for the excellent node-based UI library
- [Vite](https://vitejs.dev/) for the lightning-fast development experience
- The React community for continuous inspiration

---

<p align="center">
  Made with ❤️ using React Flow
</p>
