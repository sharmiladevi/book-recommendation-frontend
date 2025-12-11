# Deployment Guide - Frontend

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm start
```

## Docker Deployment

### Build Image
```bash
docker build -t book-recommendation-frontend:latest .
```

### Run Container
```bash
docker run -d -p 80:80 --name frontend book-recommendation-frontend:latest
```

## AWS EC2 Deployment

### Prerequisites
- EC2 instance (t3.medium recommended)
- Docker installed on EC2
- Security group allowing port 80

### Steps

1. SSH into EC2:
```bash
ssh -i your-key.pem ubuntu@your-ec2-ip
```

2. Clone repository:
```bash
git clone https://github.com/yourusername/book-recommendation-frontend.git
cd book-recommendation-frontend
```

3. Create production environment file:
```bash
nano .env.production
```

Add:
```
REACT_APP_API_URL=http://your-ec2-ip:8000
REACT_APP_ENV=production
```

4. Build and run with Docker:
```bash
docker build -t book-frontend .
docker run -d -p 80:80 --name frontend --restart unless-stopped book-frontend
```

5. Verify deployment:
```bash
curl http://localhost
```

## Updating Deployment

```bash
cd ~/book-recommendation-frontend
git pull origin main
docker stop frontend
docker rm frontend
docker build -t book-frontend .
docker run -d -p 80:80 --name frontend --restart unless-stopped book-frontend
```

## Troubleshooting

### Check container logs:
```bash
docker logs frontend
```

### Check if container is running:
```bash
docker ps
```

### Access container shell:
```bash
docker exec -it frontend sh
```

## Nginx Configuration

The included `nginx.conf` handles:
- React Router (SPA routing)
- Static asset caching
- Gzip compression
- Security headers

## Performance Tips

1. Enable gzip compression (already in nginx.conf)
2. Use CDN for static assets (future enhancement)
3. Implement code splitting with React.lazy()
4. Optimize images before uploading

