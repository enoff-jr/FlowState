import './Node.css';



function Node({ node, handleMouseDown }) {
     return (
        <div
            style={{
                transform: `translate(${node.position.x}px, ${node.position.y}px)`,
            }}
            className='node'
            onMouseDown={(e) => handleMouseDown(e, node)}>
               <h2>{node.data.label}</h2>
               <p>{node.data?.description || 'sin descripcion'}</p>
            </div>
    );
}

export default Node;