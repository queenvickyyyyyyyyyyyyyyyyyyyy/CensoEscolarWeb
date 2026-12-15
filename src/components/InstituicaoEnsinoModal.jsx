import { useEffect, useState } from 'react';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';

const IBGE = 'https://servicodados.ibge.gov.br/api/v1/localidades';

const buscarUfs = () =>
  fetch(`${IBGE}/estados?orderBy=nome`).then((r) => r.json());

const buscarMunicipios = (coUf) =>
  fetch(`${IBGE}/estados/${coUf}/municipios?orderBy=nome`).then((r) =>
    r.json()
  );

const formVazio = {
  no_entidade: '',
  co_entidade: '',
  no_uf: '',
  sg_uf: '',
  co_uf: '',
  no_municipio: '',
  co_municipio: '',
  nu_ano_censo: 2025,
  qt_mat_bas: 0,
};

const InstituicaoEnsinoModal = ({ onHide, onSalvar, instituicaoEnsino }) => {
  const editando = instituicaoEnsino !== null;
  const [form, setForm] = useState(instituicaoEnsino ?? formVazio);
  const [ufs, setUfs] = useState([]);
  const [municipios, setMunicipios] = useState([]);

  useEffect(() => {
    buscarUfs()
      .then(setUfs)
      .catch(() => console.log('Erro ao carregar as UFs.'));

    if (instituicaoEnsino?.co_uf) {
      buscarMunicipios(instituicaoEnsino.co_uf)
        .then(setMunicipios)
        .catch(() => console.log('Erro ao carregar os municípios.'));
    }
  }, [instituicaoEnsino]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
  };

  const handleUfChange = (event) => {
    const uf = ufs.find((u) => u.sigla === event.target.value);

    setMunicipios([]);
    setForm((anterior) => ({
      ...anterior,
      no_uf: uf?.nome ?? '',
      sg_uf: uf?.sigla ?? '',
      co_uf: uf?.id ?? '',
      no_municipio: '',
      co_municipio: '',
    }));

    if (uf) {
      buscarMunicipios(uf.id)
        .then(setMunicipios)
        .catch(() => console.log('Erro ao carregar os municípios.'));
    }
  };

  const handleMunicipioChange = (event) => {
    const municipio = municipios.find(
      (m) => String(m.id) === event.target.value
    );
    setForm((anterior) => ({
      ...anterior,
      no_municipio: municipio?.nome ?? '',
      co_municipio: municipio?.id ?? '',
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSalvar({
      ...form,
      co_entidade: Number(form.co_entidade),
      co_uf: Number(form.co_uf),
      co_municipio: Number(form.co_municipio),
      nu_ano_censo: Number(form.nu_ano_censo),
      qt_mat_bas: Number(form.qt_mat_bas),
    });
  };

  return (
    <Modal show onHide={onHide} size="lg" centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editando ? 'Editar' : 'Cadastrar'} Instituição de Ensino
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col md={9}>
              <Form.Group>
                <Form.Label>Nome</Form.Label>
                <Form.Control
                  name="no_entidade"
                  value={form.no_entidade}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>Código da entidade</Form.Label>
                <Form.Control
                  type="number"
                  name="co_entidade"
                  value={form.co_entidade}
                  onChange={handleChange}
                  disabled={editando}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>UF</Form.Label>
                <Form.Select
                  value={form.sg_uf}
                  onChange={handleUfChange}
                  required
                >
                  <option value="">Selecione a UF</option>
                  {ufs.map((uf) => (
                    <option key={uf.id} value={uf.sigla}>
                      {uf.nome}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>Sigla da UF</Form.Label>
                <Form.Control name="sg_uf" value={form.sg_uf} disabled />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>Código da UF</Form.Label>
                <Form.Control name="co_uf" value={form.co_uf} disabled />
              </Form.Group>
            </Col>

            <Col md={9}>
              <Form.Group>
                <Form.Label>Município</Form.Label>
                <Form.Select
                  value={form.co_municipio}
                  onChange={handleMunicipioChange}
                  disabled={!form.sg_uf}
                  required
                >
                  <option value="">
                    {form.sg_uf
                      ? 'Selecione o município'
                      : 'Selecione uma UF primeiro'}
                  </option>
                  {municipios.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.nome}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>Código do município</Form.Label>
                <Form.Control
                  name="co_municipio"
                  value={form.co_municipio}
                  disabled
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Ano do Censo</Form.Label>
                <Form.Control
                  type="number"
                  name="nu_ano_censo"
                  value={form.nu_ano_censo}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Matrículas (total)</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  name="qt_mat_bas"
                  value={form.qt_mat_bas}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary">
            Salvar
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default InstituicaoEnsinoModal;
