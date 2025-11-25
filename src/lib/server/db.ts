// some data from a db or w/e
let teams = [1, 2, 3, 4]

export const getDocumentsDb = () => teams;
export const addDocumentDb = () => (teams = [...teams, teams.length + 1]);
export const delDocumentDb = () => {
  teams.pop();
  return teams;
};
