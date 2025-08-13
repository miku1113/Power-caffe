import type Images from '../types/images';

// Define image URLs using specific Unsplash image IDs for consistent images
const imageUrls = {
  hero: {
    hero1: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=900&fit=crop',
    hero2: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1600&h=900&fit=crop',
    hero3: 'https://images.unsplash.com/photo-1581092160607-ee22731c2eaf?w=1600&h=900&fit=crop'
  },
  services: {
    electrical: 'https://images.unsplash.com/photo-1555436169-20e93ea9a7ff?w=800&h=600&fit=crop',
    mechanical: 'https://images.unsplash.com/photo-1581093458791-9cd43435b8ba?w=800&h=600&fit=crop',
    plumbing: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&h=600&fit=crop',
    fire: 'https://images.unsplash.com/photo-1629904853716-f0bc54eea481?w=800&h=600&fit=crop'
  },
  projects: {
    project1: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop',
    project2: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200&h=800&fit=crop',
    project3: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop',
    project4: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=1200&h=800&fit=crop',
    project5: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=800&fit=crop',
    project6: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1200&h=800&fit=crop'
  },
  gallery: {
    gallery1: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=1200&h=800&fit=crop',
    gallery2: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&h=800&fit=crop',
    gallery3: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&h=800&fit=crop',
    gallery4: 'https://images.unsplash.com/photo-1486328228599-85db4443971f?w=1200&h=800&fit=crop',
    gallery5: 'https://images.unsplash.com/photo-1498354178607-a79df2916198?w=1200&h=800&fit=crop',
    gallery6: 'https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?w=1200&h=800&fit=crop',
    gallery7: 'https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=1200&h=800&fit=crop',
    gallery8: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&h=800&fit=crop'
  },
  technology: {
    tech1: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop',
    tech2: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?w=800&h=600&fit=crop',
    tech3: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=800&h=600&fit=crop',
    tech4: 'https://images.unsplash.com/photo-1451187863213-d1bcbaae3fa3?w=800&h=600&fit=crop'
  }
};

// Create arrays for backward compatibility
const heroArray = [imageUrls.hero.hero1, imageUrls.hero.hero2, imageUrls.hero.hero3];
const projectsArray = [
  imageUrls.projects.project1,
  imageUrls.projects.project2,
  imageUrls.projects.project3,
  imageUrls.projects.project4,
  imageUrls.projects.project5,
  imageUrls.projects.project6
];
const galleryArray = [
  imageUrls.gallery.gallery1,
  imageUrls.gallery.gallery2,
  imageUrls.gallery.gallery3,
  imageUrls.gallery.gallery4,
  imageUrls.gallery.gallery5,
  imageUrls.gallery.gallery6,
  imageUrls.gallery.gallery7,
  imageUrls.gallery.gallery8
];
const technologyArray = [
  imageUrls.technology.tech1,
  imageUrls.technology.tech2,
  imageUrls.technology.tech3,
  imageUrls.technology.tech4
];

export const images = {
  ...imageUrls,
  heroArray,
  projectsArray,
  galleryArray,
  technologyArray
};

export default images;
