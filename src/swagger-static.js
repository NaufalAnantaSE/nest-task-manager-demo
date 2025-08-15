const swaggerUi = require('swagger-ui-dist');
const express = require('express');
const path = require('path');

const router = express.Router();


router.use(express.static(swaggerUi.getAbsoluteFSPath()));


router.get('/favicon-32x32.png', (req, res) => {
    res.sendFile(path.join(swaggerUi.getAbsoluteFSPath(), 'favicon-32x32.png'));
});

router.get('/favicon-16x16.png', (req, res) => {
    res.sendFile(path.join(swaggerUi.getAbsoluteFSPath(), 'favicon-16x16.png'));
});

module.exports = router;
