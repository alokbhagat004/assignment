const homeService = require('../services/homeService');

const getHome = async (req, res, next) => {
    try {
        const userId = req.query.userId || req.headers['x-user-id'] || null;
        const homeData = await homeService.getHomeData(userId);
        return res.status(200).json({
            success: true,
            data: homeData,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getHome
};
