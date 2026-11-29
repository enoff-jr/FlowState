import { useState } from "react";

// sabe a quien estas dando click
function useNodeDrag(nodes, setNodes) {
  const [draggingNodeId, setDraggingNodeId] = useState(null);
  const [offset, setOffset] = useState({
    x: 0,
    y: 0
  });
  // funcion de click y movimiento inicial
  function handleMouseDown(e, node) {
    e.stopPropagation();
    setDraggingNodeId(node.id);

    setOffset({
        x: e.clientX - node.position.x,
        y: e.clientY - node.position.y
    })
  }
// MOvimiento del raton
  function handleMouseMove(e) {
    if (draggingNodeId === null) {
      return
    }
    setNodes((prevNodes) =>
    prevNodes.map((node) => {
      if (node.id === draggingNodeId) {
        const newNode = {
          ...node,
          position: {
            x: e.clientX - offset.x,
            y: e.clientY - offset.y
          }
        }
        return newNode;
      }
        return node;
    })
   );
 } 

 function handleMouseUp() {
  setDraggingNodeId(null);
 }

 return {
  handleMouseDown,
  handleMouseMove,
  handleMouseUp
 };
}

export default useNodeDrag;