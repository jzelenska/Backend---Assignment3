const express = require('express');
const route = express.Router();
const pageController = require('../controller/pageController');


route.get('/', pageController.HomePage );
route.post('/Add', pageController.savePost);
route.get('/Edit/:postid', pageController.EditPage);
route.post('/EditPost/:postid', pageController.EditPost);
route.post('/DeletePost/:postid', pageController.deletePost);
route.post('/Back', pageController.Back);

route.post('/Comment/:postid', pageController.saveComment);

module.exports = route