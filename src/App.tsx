import { useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  type NodeTypes,
  BackgroundVariant,
} from '@xyflow/react';
import SlideNodeComponent from './components/SlideNode';
import { initialSlides } from './data/initialSlides';
import './App.css';

function App() {
  // Define node types - memoized to prevent unnecessary re-renders
  const nodeTypes: NodeTypes = useMemo(
    () => ({
      slide: SlideNodeComponent,
    }),
    []
  );

  // Initialize nodes with the initial slides data
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [nodes, , onNodesChange] = useNodesState(initialSlides as any);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">
          <span className="app__title-icon">📑</span>
          Draggable Slides
        </h1>
        <p className="app__subtitle">
          Built with React Flow • Drag, Select & Position Slides Freely
        </p>
      </header>

      <div className="app__canvas">
        <ReactFlow
          nodes={nodes}
          onNodesChange={onNodesChange}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{
            padding: 0.2,
            minZoom: 0.1,
            maxZoom: 1.5,
          }}
          minZoom={0.1}
          maxZoom={2}
          defaultEdgeOptions={{
            animated: true,
          }}
          snapToGrid
          snapGrid={[20, 20]}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1.5}
            color="rgba(99, 102, 241, 0.3)"
          />
          <Controls
            className="app__controls"
            showInteractive={false}
          />
          <MiniMap
            className="app__minimap"
            nodeColor={(node) => {
              return node.selected ? '#6366f1' : '#1e1e2e';
            }}
            maskColor="rgba(0, 0, 0, 0.7)"
            pannable
            zoomable
          />
        </ReactFlow>
      </div>

      <footer className="app__footer">
        <div className="app__instructions">
          <span className="app__instruction">
            <kbd>Click</kbd> to select
          </span>
          <span className="app__instruction">
            <kbd>Drag</kbd> to move
          </span>
          <span className="app__instruction">
            <kbd>Scroll</kbd> to zoom
          </span>
          <span className="app__instruction">
            <kbd>Drag Canvas</kbd> to pan
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
