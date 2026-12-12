/* export const fetcher = async (url: string) => {
  const res = await fetch(`http://localhost:3000${url}`);

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  return res.json();
}; */

export const fetcher = (url: string) =>
  fetch(`http://localhost:3000${url}`).then((res) => res.json());

export const api = (url: string, options: RequestInit = {}) =>
  fetch(`http://localhost:3000${url}`, options).then((res) => res.json());