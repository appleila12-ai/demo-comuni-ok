import assert from "node:assert/strict";
import { test } from "node:test";
import { ricercaCaregiver } from "./ricercaCaregiver.ts";

test("una caduta senza contesto lavorativo mostra l'orientamento sanitario", () => {
  const esito = ricercaCaregiver("e caduto");
  assert.equal(esito.risposta.route, "/salute");
  assert.equal(esito.mostraEmergenza, true);
});

test("l'infortunio al lavoro resta alla ricerca ordinaria, salvo pericolo esplicito", () => {
  assert.equal(ricercaCaregiver("e caduto al lavoro"), undefined);
  assert.equal(ricercaCaregiver("e caduto al lavoro e non risponde").mostraEmergenza, true);
});

test("la prevenzione delle cadute non è trattata come una caduta in corso", () => {
  assert.equal(ricercaCaregiver("prevenire le cadute"), undefined);
});

test("una parola ambigua fa una domanda, un bisogno di sostegno esplicito dà un contatto", () => {
  assert.equal(ricercaCaregiver("sono stanca").domanda.id, "fatica");
  assert.equal(ricercaCaregiver("non riesco piu a seguirlo").risposta.route, "/territorio?bisogno=parlare");
});

test("la mobilità distingue gli spostamenti in casa da quelli fuori", () => {
  assert.deepEqual(ricercaCaregiver("spostarla").domanda.opzioni.map(({ route }) => route), [
    "/territorio?bisogno=cure-domicilio",
    "/territorio?bisogno=trasporto-sociale",
  ]);
  assert.equal(ricercaCaregiver("permessi 104 per mia mamma"), undefined);
});
