const { Op } = require("sequelize");
const models = require('../models');

exports.index = async (req, res) => {
    let {q} = req.query;
    const searchQuery = q ? {name: {[Op.iLike]: `%${q.replace(' ', '')}%`}} : {};

    try {
        const doctors = await models.User.findAll({
            where: { ...searchQuery, isDoctor: true },
            include: [{ model: models.Doctor , as: 'doctor' }],
            attributes: { exclude: ['password'] }
        });
        
        res.status(200).json(doctors);
    } catch (e) {
        res.status(500).json(e);
    };
};

exports.show = async (req, res) => {
    try {
        const doctor = await models.User.findOne({
            where: { id: req.params.id, isDoctor: true },
            include: [{ model: models.Doctor, as: 'doctor' }],
            attributes: { exclude: ['password'] }
        });

        if (!doctor) {
            return res.status(404).json({ message: 'الطبيب غير موجود' });
        }

        return res.status(200).json(doctor);
    } catch (e) {
        return res.status(500).json(e);
    }
};
