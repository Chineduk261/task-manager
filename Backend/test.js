
require('dotenv').config();

const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');
const crypto = require('crypto');

async function testUpload() {
    const timestamp = Math.floor(Date.now() / 1000);

    const params = {
        folder: 'task-manager',
        timestamp
    };

    const signatureString = Object.keys(params)
        .sort()
        .map(key => `${key}=${params[key]}`)
        .join('&');

    const signature = crypto
        .createHash('sha1')
        .update(signatureString + process.env.CLOUDINARY_API_SECRET)
        .digest('hex');

    const form = new FormData();

    form.append('file', fs.createReadStream('./test-image.jpg'));
    form.append('api_key', process.env.CLOUDINARY_API_KEY);
    form.append('timestamp', timestamp);
    form.append('folder', 'task-manager');
    form.append('signature', signature);

    try {
        const response = await axios.post(
            `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`,
            form,
            { headers: form.getHeaders() }
        );

        console.log('UPLOAD SUCCESSFUL');
        console.log(response.data);

    } catch (error) {
        console.log('STATUS:', error.response?.status);
        console.log('RESPONSE BODY:', error.response?.data);
        console.log('RESPONSE HEADERS:', error.response?.headers);
        console.log('CLOUDINARY ERROR:',
            error.response?.headers?.['x-cld-error']
        );
    }
}

testUpload();
