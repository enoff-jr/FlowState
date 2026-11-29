import { useState } from 'react';
import { INITIAL_NODES, INITIAL_EDGES }
from './constants/initialGraph';
import Canvas from './components/Canvas.jsx'
import useNodeDrag from './hooks/useNodeDrag.js';

function App() {
    const [nodes, setNodes] = useState(INITIAL_NODES);
    const [edges, setEdges] = useState(INITIAL_EDGES);
    const {
        handleMouseDown,
        handleMouseMove,
        handleMouseUp
    } = useNodeDrag(nodes, setNodes);
    
    return(
    <main className="app-container">
        <Canvas 
           nodes={nodes} 
           handleMouseDown={handleMouseDown} handleMouseMove={handleMouseMove} handleMouseUp={handleMouseUp}
        />
    </main>
);
}

export default App;