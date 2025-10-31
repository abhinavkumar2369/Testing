# S3 Document Manager

A professional web application for uploading, managing, and retrieving documents from Amazon S3 cloud storage. Features a clean, intuitive interface with drag-and-drop functionality and real-time file management.

---

## 📑 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Security](#security)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

S3 Document Manager is a full-stack web application that provides a simple and elegant interface for managing files in Amazon S3. The application features a two-panel layout with upload functionality on the left and a real-time document list on the right.

### Key Highlights

- **Zero-configuration file uploads** with drag-and-drop support
- **Real-time file management** with instant feedback
- **Secure cloud storage** using AWS S3
- **Responsive design** that works on all devices
- **Clean, professional UI** with light violet theme

---

## Features

### File Management
- ✅ **Upload Documents** - Drag & drop or browse to upload files up to 50MB
- ✅ **List Documents** - View all stored files with metadata (size, modification date)
- ✅ **Download Documents** - Direct download from S3 with one click
- ✅ **Delete Documents** - Remove files with confirmation dialog
- ✅ **Refresh List** - Manually reload the document list

### User Experience
- ✅ **Drag & Drop Interface** - Intuitive file upload experience
- ✅ **Progress Tracking** - Real-time upload progress visualization
- ✅ **Notifications** - Success/error toast messages for all actions
- ✅ **Responsive Design** - Optimized for desktop, tablet, and mobile
- ✅ **Sticky Upload Panel** - Always accessible upload area

### Technical Features
- ✅ **RESTful API** - Clean, documented API endpoints
- ✅ **File Size Validation** - Prevents oversized uploads
- ✅ **CORS Support** - Cross-origin resource sharing enabled
- ✅ **Environment Configuration** - Secure credential management
- ✅ **Error Handling** - Comprehensive error messages

---

## Technology Stack

### Backend
- **Runtime**: Node.js (v14+)
- **Framework**: Express.js v4.21.1
- **Cloud SDK**: AWS SDK v2.1691.0
- **File Upload**: Multer v1.4.5
- **Environment**: dotenv v16.4.5
- **Security**: CORS v2.8.5

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox/grid
- **Vanilla JavaScript** - No framework dependencies
- **Fetch API** - Asynchronous HTTP requests

### Cloud Infrastructure
- **Amazon S3** - Object storage
- **AWS IAM** - Access management

---

## Prerequisites

Before installing and running this application, ensure you have:

### Required Software
- **Node.js** (version 14.0.0 or higher)
- **npm** (version 6.0.0 or higher)
- **Git** (for cloning the repository)

### AWS Requirements
- Active AWS account
- S3 bucket created in your preferred region
- IAM user with programmatic access
- Access Key ID and Secret Access Key

### Required AWS S3 Permissions
Your IAM user must have the following permissions:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::your-bucket-name",
        "arn:aws:s3:::your-bucket-name/*"
      ]
    }
  ]
}
```

---

## Installation

### Step 1: Clone the Repository
```bash
git clone https://github.com/abhinavkumar2369/Testing.git
cd Testing
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages:
- express
- aws-sdk
- multer
- cors
- dotenv

### Step 3: Verify Installation
```bash
npm list --depth=0
```

Expected output should show all dependencies installed successfully.

---

## Configuration

### Environment Variables

Create or update the `.env` file in the project root with your AWS credentials:

```env
# AWS Configuration
AWS_ACCESS_KEY_ID=your_access_key_id
AWS_SECRET_ACCESS_KEY=your_secret_access_key
AWS_REGION=your_aws_region
AWS_BUCKET_NAME=your_bucket_name

# Server Configuration
PORT=3000
```

### Configuration Details

| Variable | Description | Example |
|----------|-------------|---------|
| `AWS_ACCESS_KEY_ID` | Your AWS access key ID | `AKIAIOSFODNN7EXAMPLE` |
| `AWS_SECRET_ACCESS_KEY` | Your AWS secret access key | `wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY` |
| `AWS_REGION` | AWS region where your S3 bucket is located | `us-east-1`, `ap-northeast-1` |
| `AWS_BUCKET_NAME` | Name of your S3 bucket | `my-document-storage` |
| `PORT` | Port number for the server (optional) | `3000` |

### Current Configuration
```env
AWS_REGION=ap-northeast-1
AWS_BUCKET_NAME=health-track-project
PORT=3000
```

⚠️ **Security Warning**: Never commit the `.env` file to version control. It's already listed in `.gitignore`.

---

## Usage

### Starting the Application

#### Production Mode
```bash
npm start
```

#### Development Mode (with auto-restart)
```bash
npm run dev
```

The server will start on `http://localhost:3000`

### Accessing the Application

1. Open your web browser
2. Navigate to `http://localhost:3000`
3. The application interface will load

### Uploading Files

**Method 1: Drag & Drop**
1. Locate the upload panel on the left side
2. Drag a file from your computer
3. Drop it onto the upload area
4. Watch the progress bar for upload status

**Method 2: Browse**
1. Click the "Browse Files" button
2. Select a file from the dialog
3. The upload will start automatically

### Managing Files

**Viewing Files**
- All uploaded files appear in the right panel
- Each file shows: name, size, and last modified date
- Files are listed in chronological order

**Downloading Files**
- Click the green "Download" button next to any file
- The file will download to your default downloads folder

**Deleting Files**
- Click the red "Delete" button next to any file
- Confirm the deletion in the dialog box
- The file will be permanently removed from S3

**Refreshing the List**
- Click the "Refresh" button in the top-right of the documents panel
- The list will reload with current files

### Upload Guidelines

- **Maximum file size**: 50MB
- **Supported formats**: All file types
- **File naming**: Original filenames are preserved with timestamp prefix
- **Storage location**: Files are stored in the configured S3 bucket

---

## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### 1. Health Check
Check if the API is running.

```http
GET /api/health
```

**Response**
```json
{
  "status": "OK",
  "message": "S3 Document Manager API is running"
}
```

---

#### 2. Upload File
Upload a file to S3.

```http
POST /api/upload
Content-Type: multipart/form-data
```

**Request Body**
- `file` (required): File to upload

**Success Response (200)**
```json
{
  "success": true,
  "message": "File uploaded successfully",
  "file": {
    "key": "1698739200000-document.pdf",
    "location": "https://bucket-name.s3.region.amazonaws.com/...",
    "bucket": "bucket-name"
  }
}
```

**Error Response (400/500)**
```json
{
  "error": "No file provided"
}
```

---

#### 3. List Files
Retrieve all files from S3 bucket.

```http
GET /api/files
```

**Success Response (200)**
```json
{
  "success": true,
  "count": 5,
  "files": [
    {
      "key": "1698739200000-document.pdf",
      "size": 1024000,
      "lastModified": "2025-10-31T10:30:00.000Z",
      "url": "https://presigned-url..."
    }
  ]
}
```

**Error Response (500)**
```json
{
  "error": "Failed to list files",
  "details": "Error message"
}
```

---

#### 4. Download File
Download a specific file from S3.

```http
GET /api/download/:key
```

**Parameters**
- `key` (required): File key/name in S3

**Success Response (200)**
- Content-Type: File's MIME type
- Content-Disposition: attachment
- Response: File binary data

**Error Response (500)**
```json
{
  "error": "Failed to download file",
  "details": "Error message"
}
```

---

#### 5. Delete File
Delete a specific file from S3.

```http
DELETE /api/delete/:key
```

**Parameters**
- `key` (required): File key/name in S3

**Success Response (200)**
```json
{
  "success": true,
  "message": "File deleted successfully",
  "key": "1698739200000-document.pdf"
}
```

**Error Response (500)**
```json
{
  "error": "Failed to delete file",
  "details": "Error message"
}
```

---

## Project Structure

```
/workspaces/Testing/
│
├── server.js                 # Express server & API endpoints
├── package.json              # Dependencies & scripts
├── package-lock.json         # Dependency lock file
├── .env                      # Environment variables (not in git)
├── .gitignore               # Git ignore rules
├── LICENSE                  # Project license
├── README.md                # This documentation
│
├── public/                  # Frontend static files
│   ├── index.html          # Main HTML structure
│   ├── style.css           # Stylesheet & design
│   └── app.js              # Client-side JavaScript
│
└── node_modules/            # Installed dependencies (not in git)
```

### File Descriptions

**Backend Files**
- `server.js` - Express application with S3 integration, API routes, and middleware configuration
- `package.json` - Project metadata, dependencies, and npm scripts
- `.env` - Environment variables for AWS credentials and configuration

**Frontend Files**
- `index.html` - Two-panel layout with upload area and document list
- `style.css` - Modern styling with light violet theme and responsive design
- `app.js` - File upload logic, API calls, and user interactions

**Configuration Files**
- `.gitignore` - Excludes node_modules, .env, and other files from git
- `LICENSE` - ISC license for the project

---

## Security

### Best Practices Implemented

1. **Environment Variables**
   - AWS credentials stored in `.env` file
   - Not committed to version control
   - Loaded securely using dotenv

2. **File Upload Security**
   - File size limit (50MB) to prevent abuse
   - Files stored with timestamp prefix to avoid conflicts
   - Multer memory storage for temporary handling

3. **CORS Configuration**
   - CORS middleware enabled
   - Configurable origin restrictions

4. **Signed URLs**
   - Temporary download URLs (1 hour expiration)
   - Prevents unauthorized file access

5. **Error Handling**
   - No sensitive data in error messages
   - Proper HTTP status codes
   - Detailed server-side logging

### Security Recommendations

- ✅ Rotate AWS credentials regularly
- ✅ Use IAM roles with minimum required permissions
- ✅ Enable S3 bucket versioning for backup
- ✅ Implement rate limiting for production
- ✅ Add authentication/authorization for multi-user scenarios
- ✅ Enable HTTPS in production environments
- ✅ Regular security audits with `npm audit`

### Updating Dependencies

```bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities automatically
npm audit fix

# Update dependencies
npm update
```

---

## Troubleshooting

### Common Issues & Solutions

#### 1. Files Not Uploading

**Problem**: Upload fails or hangs

**Solutions**:
- Verify AWS credentials in `.env` file
- Check S3 bucket permissions (PutObject)
- Ensure bucket name is correct
- Verify file size is under 50MB
- Check network connectivity

```bash
# Test AWS credentials
aws s3 ls s3://your-bucket-name
```

---

#### 2. Cannot Start Server

**Problem**: Server won't start or shows port error

**Solutions**:
- Check if port 3000 is already in use
- Verify Node.js is installed: `node --version`
- Check for missing dependencies: `npm install`

```bash
# Check if port is in use (Linux/Mac)
lsof -i :3000

# Kill process using port
kill -9 <PID>
```

---

#### 3. Files Not Listing

**Problem**: Document list is empty or won't load

**Solutions**:
- Verify S3 bucket name in `.env`
- Check IAM permissions (ListBucket)
- Ensure files exist in the bucket
- Check browser console for errors

---

#### 4. AWS Permission Errors

**Problem**: "Access Denied" or permission errors

**Solution**: Ensure your IAM user has these permissions:
```json
{
  "Effect": "Allow",
  "Action": [
    "s3:PutObject",
    "s3:GetObject",
    "s3:DeleteObject",
    "s3:ListBucket"
  ],
  "Resource": [
    "arn:aws:s3:::bucket-name",
    "arn:aws:s3:::bucket-name/*"
  ]
}
```

---

#### 5. Download Issues

**Problem**: Files won't download or show errors

**Solutions**:
- Check file key encoding
- Verify GetObject permission
- Check if file exists in S3
- Review browser download settings

---

### Debug Mode

Enable detailed logging:

```javascript
// In server.js, uncomment:
console.log('Request:', req.method, req.url);
console.log('AWS Config:', { region: process.env.AWS_REGION, bucket: BUCKET_NAME });
```

### Getting Help

- Check server logs in terminal
- Inspect browser console (F12)
- Review Network tab for failed requests
- Check AWS CloudWatch logs

---

## Contributing

We welcome contributions to improve the S3 Document Manager!

### How to Contribute

1. **Fork the Repository**
   ```bash
   git fork https://github.com/abhinavkumar2369/Testing.git
   ```

2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Your Changes**
   - Follow existing code style
   - Add comments for complex logic
   - Update documentation if needed

4. **Test Your Changes**
   ```bash
   npm start
   # Test all features manually
   ```

5. **Commit Your Changes**
   ```bash
   git commit -m "Add: brief description of changes"
   ```

6. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Submit a Pull Request**
   - Describe your changes clearly
   - Reference any related issues

### Contribution Guidelines

- Write clear commit messages
- Test thoroughly before submitting
- Update README for new features
- Follow existing code patterns
- Be respectful and constructive

---

## License

This project is licensed under the **ISC License**.

```
ISC License

Copyright (c) 2025

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

---

## Acknowledgments

- Built with [Express.js](https://expressjs.com/)
- Cloud storage powered by [AWS S3](https://aws.amazon.com/s3/)
- File upload handling by [Multer](https://github.com/expressjs/multer)

---

## Contact & Support

For questions, issues, or suggestions:

- **GitHub**: [@abhinavkumar2369](https://github.com/abhinavkumar2369)
- **Repository**: [Testing](https://github.com/abhinavkumar2369/Testing)
- **Issues**: [GitHub Issues](https://github.com/abhinavkumar2369/Testing/issues)

---

**Made with ❤️ for efficient document management**
