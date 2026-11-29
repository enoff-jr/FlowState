import Node from './Node.jsx';
import './Canvas.css';

function Canvas({nodes, handleMouseDown, handleMouseMove, handleMouseUp}) {
    return (
        <div className="canva-background"  onMouseMove={handleMouseMove} onMouseUp={handleMouseUp}>
        {nodes.map((node) => (
            <Node 
            key={node.id}  
            node={node} 
            handleMouseDown={handleMouseDown}
            />
        ))}
        </div>
    )
}

export default Canvas;