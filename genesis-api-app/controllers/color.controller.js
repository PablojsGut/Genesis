import ColorService from "../services/color.service.js";
const service = new ColorService();

export const getAllColores = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getColorById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await service.getById(id);
    res.json(data);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

export const createColor = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const updateColor = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteColor = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
