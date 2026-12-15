import { useState } from 'react';
import { Button } from 'react-bootstrap';

export const Exemplo = () => {
  let ids = [1, 2, 3, 4, 5, 6, 7, 8];

  const [count, setCount] = useState(0);

  const sayHello = () => {
    alert('Hello!');
  };

  const handleClick = (event) => {
    console.log('Clicou no botão');
  };

  const removerItem = (id) => {
    console.log(`Removendo o id: ${id}`);
  };

  return (
    <div>
      {ids.map((id) => {
        return (
          <Button
            className="m-2"
            variant="danger"
            onClick={(event) => removerItem(id)}
          >
            Remover Item: {id}
          </Button>
        );
      })}
    </div>
  );
};
