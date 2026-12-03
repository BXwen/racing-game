const down=new Set();let pressed=new Set();
window.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();if(!down.has(e.key.toLowerCase()))pressed.add(e.key.toLowerCase());down.add(e.key.toLowerCase())});window.addEventListener('keyup',e=>down.delete(e.key.toLowerCase()));
export const input={held(...keys){return keys.some(k=>down.has(k.toLowerCase()))},hit(...keys){const found=keys.some(k=>pressed.has(k.toLowerCase()));keys.forEach(k=>pressed.delete(k.toLowerCase()));return found},clear(){pressed.clear()}};
