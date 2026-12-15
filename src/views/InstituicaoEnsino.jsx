import { useState } from 'react';
import { Table } from 'react-bootstrap';
import instituicoes from '../datasets/ies_pb_2025.json';

const rankingTop10 = () =>
  [...instituicoes].sort((a, b) => b.qt_mat_bas - a.qt_mat_bas).slice(0, 10);

const InstituicaoEnsino = () => {
  const [ranking] = useState(rankingTop10);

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
          </tr>
        </thead>
        <tbody>
          {ranking.map((ie, i) => (
            <tr key={ie.co_entidade}>
              <td>{i + 1}</td>
              <td>{ie.no_entidade}</td>
              <td>{ie.no_municipio}</td>
              <td>{ie.qt_mat_bas.toLocaleString('pt-BR')}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

export default InstituicaoEnsino;