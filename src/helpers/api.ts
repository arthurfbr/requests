export const fetcher = async (url: string) => {
  const res = await fetch(`http://localhost:3000${url}`);

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  return res.json();
};