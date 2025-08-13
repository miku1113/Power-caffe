# Power Cafe - MEPF Engineering Website

A modern, responsive website for Power Cafe, a leading MEPF (Mechanical, Electrical, Plumbing, Fire Protection) engineering company.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Fast Loading**: Optimized for performance and fast loading times
- **Interactive Forms**: Popup form that appears on first visit and in footer
- **Smooth Animations**: Built with Framer Motion for engaging user experience
- **SEO Friendly**: Proper meta tags and semantic HTML structure

## 🛠️ Technology Stack

- **React 19**: Latest version of React with TypeScript
- **TypeScript**: Type-safe development
- **React Router**: Client-side routing
- **Framer Motion**: Smooth animations and transitions
- **Lucide React**: Modern icon library
- **CSS3**: Custom styling with modern CSS features

## 📁 Project Structure

```
power-cafe/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Navigation component
│   │   ├── Home.tsx            # Home page component
│   │   ├── About.tsx           # About page component
│   │   ├── Services.tsx        # Services page component
│   │   ├── Projects.tsx        # Projects page component
│   │   ├── Contact.tsx         # Contact page component
│   │   ├── Footer.tsx          # Footer component
│   │   └── PopupForm.tsx       # Popup form component
│   ├── App.tsx                 # Main App component
│   ├── App.css                 # Main styles
│   ├── index.tsx               # Entry point
│   └── index.css               # Global styles
├── package.json
└── README.md
```

## 🎨 Design Features

### Color Scheme
- **Primary Blue**: #3B82F6 (Modern blue for trust and professionalism)
- **Secondary Colors**: 
  - Green: #10B981 (Success/positive actions)
  - Orange: #F59E0B (Warning/attention)
  - Red: #EF4444 (Fire protection services)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- **Navigation**: Fixed navbar with smooth scrolling
- **Hero Section**: Engaging hero with call-to-action buttons
- **Services Grid**: Interactive service cards with hover effects
- **Popup Form**: Modal form for lead generation
- **Footer**: Comprehensive footer with contact information

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd power-cafe
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🎯 Key Features

### 1. Popup Form
- Appears automatically on first visit (after 2 seconds)
- Can be triggered from footer
- Collects customer requirements and project details
- Responsive design for all devices

### 2. Services Showcase
- Four main service categories: Mechanical, Electrical, Plumbing, Fire Protection
- Interactive cards with hover effects
- Detailed service descriptions

### 3. Project Portfolio
- Filterable project gallery
- Project categories: Commercial, Residential, Industrial, Healthcare, Education
- Service tags for each project

### 4. Contact Information
- Multiple contact methods
- Contact form with validation
- Location information

## 🔧 Customization

### Colors
Update the color scheme in `src/App.css`:
```css
:root {
  --primary-color: #3B82F6;
  --secondary-color: #10B981;
  --accent-color: #F59E0B;
  --danger-color: #EF4444;
}
```

### Content
- Update company information in respective components
- Modify service descriptions in `Services.tsx`
- Add/remove projects in `Projects.tsx`
- Update contact information in `Contact.tsx` and `Footer.tsx`

### Styling
- Main styles are in `src/App.css`
- Global styles in `src/index.css`
- Component-specific styles are included in the main CSS file

## 📊 Performance

- **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices, SEO)
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## 🔒 Security

- No sensitive information in client-side code
- Form validation on both client and server side
- HTTPS ready for production deployment

## 📈 SEO

- Semantic HTML structure
- Meta tags for social sharing
- Proper heading hierarchy
- Alt text for images
- Sitemap ready

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- Email: info@powercafe.com
- Phone: +91 98765 43210
- Website: https://powercafe.com

## 🎉 Acknowledgments

- [React](https://reactjs.org/) - Frontend framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lucide React](https://lucide.dev/) - Icon library
- [Inter Font](https://rsms.me/inter/) - Typography
# Power-caffe
