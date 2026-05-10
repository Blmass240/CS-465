/* GET Homepage */
const homelist = (req, res) => {
    res.render('index', { title: 'Home' });
};

module.exports = {
    homelist
};