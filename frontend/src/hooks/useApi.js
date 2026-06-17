const BASE = `${window.location.protocol}//${window.location.hostname}:4000/api/superheroes`;

export const api = {
  getAll: (house) => {
    const url = house ? `${BASE}?house=${house}` : BASE;
    return fetch(url).then((r) => r.json());
  },
  getOne: (id) => fetch(`${BASE}/${id}`).then((r) => r.json()),
  create: (data) =>
    fetch(BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((r) => r.json()),
  update: (id, data) =>
    fetch(`${BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((r) => r.json()),
  remove: (id) =>
    fetch(`${BASE}/${id}`, { method: "DELETE" }).then((r) => r.json()),
};
