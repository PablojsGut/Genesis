import DashboardService from "../services/dashboard.service.js";

const service = new DashboardService();

export const getDashboard = async (req, res) => {
  try {
    const data = await service.getDashboard(req.user.id, req.user.local, req.user.rol);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};