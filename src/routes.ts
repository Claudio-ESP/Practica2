import { Router } from "express";
import { getDb } from "./mongo";
import { ObjectId } from "mongodb";

const router = Router();
const coleccion = () => getDb().collection("Libros");

router.get("/", async (req, res) => {
  try {
    const Libros = await coleccion().find().toArray();
    res.json(Libros);
  } catch (err) {
    res.status(404).json(err);
  }
});

router.get("/:id", async (req, res) => {
  const idDelParametro = req.params.id;
  if (idDelParametro.length == 24) {
    const libroEncontradoOno = await coleccion().findOne({
      _id: new ObjectId(idDelParametro),
    });
    libroEncontradoOno
      ? res.json(libroEncontradoOno)
      : res.status(404).json({ message: "Libro con dicho id no existe" });
  } else {
    res
      .status(404)
      .json({ message: "Id de diferente longitud a 24 caracteres" });
  }
});

router.post("/", async (req, res) => {
  try {
    const newTitle = req.body?.title;
    const newAuthor = req.body?.author;
    const newPages = req.body?.pages;
    if (
      newTitle &&
      newAuthor &&
      newPages &&
      typeof newTitle === "string" &&
      typeof newAuthor === "string" &&
      typeof newPages === "number"
    ) {

    const now = new Date().toISOString();
    const newBook = {
      title: newTitle,
      author: newAuthor,
      pages: newPages,
      createdAt: now,
      updatedAt: now,
    };
    
    const result = await coleccion().insertOne(newBook);
    const idMongo = result.insertedId;
    const libroCreado = await coleccion().findOne({ _id: idMongo });
    res.status(201).json(libroCreado);
  } else {
    res.status(400).json({ message: "Invalid input body" });
  }
} catch (err) {
  res.status(400).json(err);
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const updateData = {
      ...req.body,
      updatedAt: new Date().toISOString(),
    };
    const result = await coleccion().updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Libro no encontrado" });
    }
    res.json({ message: "Libro actualizado correctamente", result });
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar el libro", details: err });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const result = await coleccion().deleteOne({
      _id: new ObjectId(req.params?.id),
    });
    res.json({ result });
  } catch (err) {
    res.status(404).json(err);
  }
});


export default router;