
const board = document.getElementById("board");
const size = 5;

function createBoard()
{
  	for (let row = 0; row < size; row++)
	{
		for (let col = 0; col < size; col++)
		{
			const cell = document.createElement("div");
			cell.classList.add("cell");

			cell.dataset.row = row;
			cell.dataset.col = col;

			cell.addEventListener("click", () => {
				turnOn(row, col);
			});

			board.appendChild(cell);
		}
  	}
}

function turnOn(row, col)
{
  	if (row >= 0 && row < size && col >= 0 && col < size)
	{
    	board.children[row * size + col].classList.toggle("on");
  	}

	turnOnNeighboars(row, col);

  	if (checkWin())
	{
    	alert("¡Victoria!");
    	resetBoard();
  	}
}

function turnOnNeighboars(row, col)
{
	// Arriba
	if (row - 1 >= 0)
	{
		board.children[(row - 1) * size + col].classList.toggle("on");
	}

	// Abajo
	if (row + 1 < size)
	{
		board.children[(row + 1) * size + col].classList.toggle("on");
	}

	// Izquierda
	if (col - 1 >= 0)
	{
		board.children[row * size + (col - 1)].classList.toggle("on");
	}

	// Derecha
	if (col + 1 < size)
	{
		board.children[row * size + (col + 1)].classList.toggle("on");
	}
}

function checkWin()
{
	for (let i = 0; i < board.children.length; i++)
	{
		if (!board.children[i].classList.contains("on"))
		{
			return false;
		}
	}

	return true;
}

function resetBoard()
{
  	for (let i = 0; i < board.children.length; i++)
	{
    	board.children[i].classList.remove("on");
  	}
}

createBoard();
