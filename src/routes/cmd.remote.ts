import { command, query } from "$app/server";
import { addDocumentDb, delDocumentDb, getDocumentsDb } from "$lib/server/db";
import z from "zod";
import { object, number } from 'valibot';

// zod and valibot both reproduce the bug
const idZ = z.object({
  idOne: z.number(),
  idTwo: z.number()
});
const idV = object({
  idOne: number(),
  idTwo: number()
});

export const getDocuments = query(idV, async ({ idOne, idTwo }) => {
  return getDocumentsDb();
});

export const delDocument = command(idV, async ({ idOne, idTwo }) => {
  delDocumentDb();

  // these arguments are in the opposite order of the one in the frontend
  await getDocuments({ idOne, idTwo }).refresh();
})

export const addDocument = command(idV, async ({ idOne, idTwo }) => {
  addDocumentDb();

  // and so are these
  await getDocuments({ idOne, idTwo }).refresh();
})
