#!/bin/bash

# Create directories if they don't exist
mkdir -p src/assets/images/{hero,services,projects}

# Download hero images
curl "https://images.unsplash.com/photo-1541888946425-d81bb19240f5" -o src/assets/images/hero/hero-1.jpg
curl "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab" -o src/assets/images/hero/hero-2.jpg
curl "https://images.unsplash.com/photo-1504307651254-35680f356dfd" -o src/assets/images/hero/hero-3.jpg

# Download service images
curl "https://images.unsplash.com/photo-1581092583537-20d51b4b4f1b" -o src/assets/images/services/mechanical-engineering.jpg
curl "https://images.unsplash.com/photo-1558494949-ef010cbdcc31" -o src/assets/images/services/electrical-engineering.jpg
curl "https://images.unsplash.com/photo-1571809839227-b2ac3d261257" -o src/assets/images/services/plumbing-engineering.jpg
curl "https://images.unsplash.com/photo-1575503802870-45de6a6217c8" -o src/assets/images/services/fire-protection.jpg

# Download project images
curl "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab" -o src/assets/images/projects/project-1.jpg
curl "https://images.unsplash.com/photo-1559757148-5c350d0d3c56" -o src/assets/images/projects/project-2.jpg
curl "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00" -o src/assets/images/projects/project-3.jpg
curl "https://images.unsplash.com/photo-1581092583537-20d51b4b4f1b" -o src/assets/images/projects/project-4.jpg
