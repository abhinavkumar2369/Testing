const express = require('express');
const multer = require('multer');
const AWS = require('aws-sdk');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Configure AWS S3
const s3 = new AWS.S3({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    region: process.env.AWS_REGION
});

const BUCKET_NAME = process.env.AWS_BUCKET_NAME;

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({ 
    storage: storage,
    limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

// Routes

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'S3 Document Manager API is running' });
});

// Upload file to S3
app.post('/api/upload', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file provided' });
        }

        const params = {
            Bucket: BUCKET_NAME,
            Key: `${Date.now()}-${req.file.originalname}`,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        };

        const result = await s3.upload(params).promise();
        
        res.json({
            success: true,
            message: 'File uploaded successfully',
            file: {
                key: result.Key,
                location: result.Location,
                bucket: result.Bucket
            }
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Failed to upload file', details: error.message });
    }
});

// List all files in S3 bucket
app.get('/api/files', async (req, res) => {
    try {
        const params = {
            Bucket: BUCKET_NAME
        };

        const data = await s3.listObjectsV2(params).promise();
        
        const files = data.Contents.map(file => ({
            key: file.Key,
            size: file.Size,
            lastModified: file.LastModified,
            url: s3.getSignedUrl('getObject', {
                Bucket: BUCKET_NAME,
                Key: file.Key,
                Expires: 3600 // URL expires in 1 hour
            })
        }));

        res.json({
            success: true,
            count: files.length,
            files: files
        });
    } catch (error) {
        console.error('List files error:', error);
        res.status(500).json({ error: 'Failed to list files', details: error.message });
    }
});

// Download/Get file from S3
app.get('/api/download/:key(*)', async (req, res) => {
    try {
        const key = req.params.key;

        const params = {
            Bucket: BUCKET_NAME,
            Key: key
        };

        // Get the file from S3
        const data = await s3.getObject(params).promise();
        
        // Set appropriate headers
        res.setHeader('Content-Type', data.ContentType);
        res.setHeader('Content-Disposition', `attachment; filename="${path.basename(key)}"`);
        res.send(data.Body);
    } catch (error) {
        console.error('Download error:', error);
        res.status(500).json({ error: 'Failed to download file', details: error.message });
    }
});

// Delete file from S3
app.delete('/api/delete/:key(*)', async (req, res) => {
    try {
        const key = req.params.key;

        const params = {
            Bucket: BUCKET_NAME,
            Key: key
        };

        await s3.deleteObject(params).promise();
        
        res.json({
            success: true,
            message: 'File deleted successfully',
            key: key
        });
    } catch (error) {
        console.error('Delete error:', error);
        res.status(500).json({ error: 'Failed to delete file', details: error.message });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`AWS Region: ${process.env.AWS_REGION}`);
    console.log(`AWS Bucket: ${process.env.AWS_BUCKET_NAME}`);
});
