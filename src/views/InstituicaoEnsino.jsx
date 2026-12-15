import { useEffect, useState } from 'react';
import { OverlayTrigger, Table, Tooltip, Button } from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';

const API_URL = 'http://localhost:5000/instituicoesensino';

const InstituicaoEnsino = () => {
  const [instituicoesEnsino, setInstituicoesEnsino] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => setInstituicoesEnsino(data))
      .catch((error) => console.log('Erro na requisição da API.', error));
  }, []);

  const ranking = [...instituicoesEnsino]
    .sort((a, b) => b.qt_mat_bas - a.qt_mat_bas)
    .slice(0, 10);

  const removerHandleClick = (id) => {
    if (!window.confirm('Deseja realmente remover esta Instituição de Ensino?')) {
      return;
    }

    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Status ${response.status}`);
        }
        setInstituicoesEnsino((anteriores) =>
          anteriores.filter((ie) => ie.id !== id)
        );
      })
      .catch((error) => {
        console.log('Erro ao remover a IE.', error);
      });
  };

  return (
    <>
      <h2 className="pt-4">Top 10 IEs com mais matrículas na Paraíba</h2>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Nome</th>
            <th>Município</th>
            <th>Matrículas (total)</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {ranking.map((instituicaoEnsino, i) => (
            <tr key={instituicaoEnsino.id}>
              <td>{i + 1}</td>
              <td>{instituicaoEnsino.no_entidade}</td>
              <td>{instituicaoEnsino.no_municipio}</td>
              <td>{instituicaoEnsino.qt_mat_bas.toLocaleString('pt-BR')}</td>
              <td>
                <OverlayTrigger
                  placement="top"
                  overlay={<Tooltip>Remover</Tooltip>}
                >
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => removerHandleClick(instituicaoEnsino.id)}
                  >
                    <FaTrash />
                  </Button>
                </OverlayTrigger>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

export default InstituicaoEnsino;
