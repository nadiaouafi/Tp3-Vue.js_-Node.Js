
import http from "../http-common.js";

class ForfaitDataService {
  getAll() {
    return http.get("/forfaits");
  }

  get(id) {
    return http.get(`/forfaits/${id}`);
  }

  create(data) {
    return http.post("/forfaits", data);
  }

  update(id, data) {
    return http.put(`/forfaits/${id}`, data);
  }

  delete(id) {
    return http.delete(`/forfaits/${id}`);
  }
}

export default new ForfaitDataService();
