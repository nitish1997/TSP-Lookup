const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const port = 3000;

// IMPORTANT: It is recommended to store API keys in environment variables
// for better security, rather than hardcoding them in the source file.
const API_KEY = 'e598cf5a976b27a814c9c2c107e3c0bf';
const NUMVERIFY_API_URL = 'https://apilayer.net/api/validate';

// Serve static files from the current directory
app.use(express.static(__dirname));
// Parse JSON bodies
app.use(express.json());

app.post('/api/lookup', async (req, res) => {
    const { number } = req.body;

    if (!number || !/^\d{10}$/.test(number)) {
        return res.status(400).json({
            error: { info: 'Invalid number. Please provide a 10-digit mobile number.' }
        });
    }

    try {
        const params = {
            access_key: API_KEY,
            number: number,
            country_code: 'IN', // Assuming Indian numbers
            format: 1
        };

        const response = await axios.get(NUMVERIFY_API_URL, { params });
        
        // The NumVerify API response is nested under 'data' for axios
        res.json(response.data);

    } catch (error) {
        console.error('API call failed:', error.message);
        res.status(500).json({
            error: { info: 'Failed to connect to the validation service. Please try again later.' }
        });
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
