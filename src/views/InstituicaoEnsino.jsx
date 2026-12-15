import { useEffect, useState } from 'react';
import { Button, OverlayTrigger, Table, Tooltip } from 'react-bootstrap';
import { FaEdit, FaPlus, FaTrash } from 'react-icons/fa';
import InstituicaoEnsinoModal from '../components/InstituicaoEnsinoModal';

const API_URL = 'http://localhost:5000/instituicoesensino';

const InstituicaoEnsino = () => {
  const [instituicoesEnsino, setInstituicoesEnsino] = useState([]);
  const [modalAberto, setModalAberto] = useState(false);
  const [ieEditando, setIeEditando] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => setInstituicoesEnsino(data))
      .catch((error) => console.log('Erro na requisição da API.', error));
  }, []);

  const ranking = [...instituicoesEnsino]
    .sort((a, b) => b.qt_mat_bas - a.qt_mat_bas)
    .slice(0, 10);

  const handleClickAdicionarIE = () => {
    setIeEditando(null);
    setModalAberto(true);
  };

  const handleClickEditarIE = (instituicaoEnsino) => {
    setIeEditando(instituicaoEnsino);
    setModalAberto(true);
  };

  const fecharModal = () => setModalAberto(false);

  const salvarHandle = (dados) => {
    const editando = ieEditando !== null;
    const url = editando ? `${API_URL}/${ieEditando.id}` : API_URL;
    const corpo = { ...ieEditando, ...dados, id: dados.co_entidade };

    fetch(url, {
      method: editando ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Status ${response.status}`);
        }
        return response.json();
      })
      .then((salva) => {
        setInstituicoesEnsino((anteriores) =>
          editando
            ? anteriores.map((ie) => (ie.id === salva.id ? salva : ie))
            : [...anteriores, salva]
        );
        fecharModal();
      })
      .catch((error) => {
        console.log('Erro ao salvar a IE.', error);
        window.alert('Não foi possível salvar. Confira se o código já existe.');
      });
  };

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
      .catch((error) => console.log('Erro ao remover a IE.', error));
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center pt-4 pb-2">
        <h2 className="m-0">Top 10 IEs com mais matrículas na Paraíba</h2>
        <OverlayTrigger placement="top" overlay={<Tooltip>Adicionar</Tooltip>}>
          <Button onClick={handleClickAdicionarIE}>
            <FaPlus />
          </Button>
        </OverlayTrigger>
      </div>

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
              <td className="d-flex gap-2">
                <OverlayTrigger
                  placement="top"
                  overlay={<Tooltip>Editar</Tooltip>}
                >
                  <Button
                    variant="warning"
                    size="sm"
                    onClick={() => handleClickEditarIE(instituicaoEnsino)}
                  >
                    <FaEdit />
                  </Button>
                </OverlayTrigger>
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

      {modalAberto && (
        <InstituicaoEnsinoModal
          instituicaoEnsino={ieEditando}
          onHide={fecharModal}
          onSalvar={salvarHandle}
        />
      )}
    </>
  );
};

export default InstituicaoEnsino;
