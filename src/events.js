import { Renderer } from "./render";


function handleEvent(){
  const opponentBoard = document.querySelector('.computer');
  opponentBoard.addEventListener('click', (e) => {
    const target = e.target;
    if(target.classList.contains('boat')) {
      Renderer.renderDestroyedBoat(target.id)
    };
  })
}

export { handleEvent }