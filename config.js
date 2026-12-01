module.exports = {
    database: process.env.MONGODB_URI,
    port: process.env.PORT || 5050,
    secret: process.env.JWT_SECRET
};



