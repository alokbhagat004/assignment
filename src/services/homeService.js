const Property = require('../models/Property');
const Project = require('../models/Project');
const Builder = require('../models/Builder');
const City = require('../models/City');
const PlatformStat = require('../models/PlatformStat');
const Banner = require('../models/Banner');
const UserRecommendation = require('../models/UserRecommendation');
const { redisClient } = require('../config/redis');

const fetchWithCache = async (key, fetcher, ttl = 300) => {
    if (!redisClient.isReady) {
        return fetcher();
    }
    try {
        const cached = await redisClient.get(key);
        if (cached) return JSON.parse(cached);
    } catch (err) {
        console.error(`Redis Get Error [${key}]: ${err.message}`);
    }
    const data = await fetcher();
    if (data) {
        try {
            await redisClient.setEx(key, ttl, JSON.stringify(data));
        } catch (err) {
            console.error(`Redis Set Error [${key}]: ${err.message}`);
        }
    }
    return data;
};

class HomeService {
    async getHomeData(userId = null) {
        const cachedData = await fetchWithCache('home_data_generic', async () => {
            const [
                featuredProjects,
                latestProjects,
                topBuilders,
                trendingCities,
                luxuryProperties,
                platformStats,
                promotionalBanners
            ] = await Promise.all([
                this.getFeaturedProjects(),
                this.getLatestProjects(),
                this.getTopBuilders(),
                this.getTrendingCities(),
                this.getLuxuryProperties(),
                this.getPlatformStats(),
                this.getPromotionalBanners()
            ]);

            return {
                featuredProjects,
                latestProjects,
                topBuilders,
                trendingCities,
                luxuryProperties,
                platformStats,
                promotionalBanners
            };
        });

        let recommendedProperties = [];
        if (userId) {
            recommendedProperties = await fetchWithCache(`recommend_${userId}`, () => this.getRecommendedProperties(userId));
        }

        return {
            ...cachedData,
            recommendedProperties
        };
    }

    async getFeaturedProjects() {
        return Project.aggregate([
            { $match: { isFeatured: true } },
            { $sort: { updatedAt: -1 } },
            { $limit: 10 },
            {
                $lookup: {
                    from: 'builders',
                    localField: 'builderId',
                    foreignField: '_id',
                    pipeline: [
                        {
                            $project: {
                                logo: 1
                            }
                        }
                    ],
                    as: 'builderDetails'
                }
            },
            { $unwind: { path: '$builderDetails', preserveNullAndEmptyArrays: true } },
            {
                $project: {
                    name: 1,
                    cityName: 1,
                    builderName: 1,
                    builderLogo: '$builderDetails.logo',
                    minPrice: 1,
                    maxPrice: 1,
                    media: { $slice: ['$media', 1] }
                }
            }
        ]);
    }

    async getLatestProjects() {
        return Project.find()
            .sort({ updatedAt: -1 })
            .limit(10)
            .select('name cityName builderName launchDate media minPrice')
            .lean();
    }

    async getTopBuilders() {
        return Builder.find()
            .sort({ rankScore: -1 })
            .limit(10)
            .select('name logo reviewScore deliveredProjects')
            .lean();
    }

    async getTrendingCities() {
        return City.find()
            .sort({ trendingScore: -1 })
            .limit(8)
            .select('name state thumbnailURL trendingScore')
            .lean();
    }

    async getLuxuryProperties() {
        return Property.find({ isLuxury: true })
            .sort({ price: -1 })
            .limit(10)
            .select('title cityName price propertyType bhk media')
            .lean();
    }

    async getRecommendedProperties(userId) {
        const rec = await UserRecommendation.findOne({ userId })
            .populate({
                path: 'recommendedProperties',
                select: 'title price cityName builderName media'
            })
            .lean();

        if (rec?.recommendedProperties?.length) {
            return rec.recommendedProperties.slice(0, 10);
        }

        return Property.find({ isLuxury: false }).sort({ createdAt: -1 }).limit(5).lean();
    }

    async getPlatformStats() {
        const stats = await PlatformStat.findOne({ _id: 'global_stats' }).lean();
        return stats || {
            totalListings: 1540300,
            citiesCovered: 124,
            registeredUsers: 8400500,
            projectsDelivered: 45000
        };
    }

    async getPromotionalBanners() {
        const now = new Date();
        return Banner.find({
            isActive: true,
            startDate: { $lte: now },
            endDate: { $gte: now }
        })
            .sort({ priority: 1 })
            .limit(5)
            .select('title imageUrl targetUrl')
            .lean();
    }
}

module.exports = new HomeService();
