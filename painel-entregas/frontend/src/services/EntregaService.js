import BaseService from './BaseService';

class EntregaService extends BaseService {
  constructor() {
    super('/entrega');
  }

  async listarTodas() {
    const resposta = await this.api.get(`${this.endPoint}/todas`);
    return resposta;
  }

  async alterarStatus(id, status) {
    const resposta = await this.api.patch(`${this.endPoint}/${id}/status`, null, { params: { status } });
    return resposta;
  }
}

export default EntregaService;
