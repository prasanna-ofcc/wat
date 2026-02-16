# DermaCare Hospital Website

A professional, modern, and responsive website for a Dermatology Hospital / Skin Care Clinic built with pure HTML, CSS, and Vanilla JavaScript (no frameworks).

## 🎨 Features

- **Responsive Design**: Works perfectly on mobile, tablet, and desktop devices
- **Modern UI/UX**: Clean medical theme with professional hospital look
- **Smooth Animations**: Scroll animations, hover effects, and transitions
- **Interactive Elements**: 
  - Sticky navigation with mobile hamburger menu
  - Testimonials slider with auto-play
  - Form validation with real-time feedback
  - Scroll-to-top button
- **Semantic HTML5**: Well-structured and accessible code
- **Pure CSS**: No external CSS frameworks (Flexbox & Grid)
- **Vanilla JavaScript**: No dependencies or external JS libraries

## 📁 Project Structure

```
Wat/
├── index.html          # Main HTML file with all sections
├── style.css           # Complete CSS styling with responsive design
├── script.js           # JavaScript for interactivity
└── images/             # Folder for doctor images
    ├── doctor1.jpg     # Add your doctor image here
    ├── doctor2.jpg     # Add your doctor image here
    └── doctor3.jpg     # Add your doctor image here
```

## 🏥 Website Sections

1. **Navigation Bar** - Sticky navbar with logo and menu links
2. **Hero Section** - Eye-catching banner with call-to-action
3. **About Section** - Introduction to the clinic with features
4. **Services Section** - 6 service cards with hover effects
   - Acne Treatment
   - Skin Allergy Treatment
   - Laser Therapy
   - Cosmetic Dermatology
   - Hair Fall Treatment
   - Skin Rejuvenation
5. **Doctors Section** - 3 doctor profile cards
6. **Testimonials Section** - Patient reviews with slider
7. **Appointment Form** - Contact form with validation
8. **Footer** - Contact details and social links

## 🎨 Color Palette

- Primary Blue: `#4A90E2`
- Dark Blue: `#2C5F8D`
- Light Blue: `#E8F4FD`
- Green: `#7ED321`
- White: `#FFFFFF`
- Light Gray: `#F5F7FA`
- Text Dark: `#333333`
- Text Light: `#666666`

## 🖼️ Adding Doctor Images

To add doctor images:

1. Prepare 3 professional doctor photos (recommended size: 400x500px)
2. Name them as:
   - `doctor1.jpg`
   - `doctor2.jpg`
   - `doctor3.jpg`
3. Place them in the `images/` folder
4. The website will automatically display them

**Important**: Make sure the images are in JPG format and properly named. You can also use PNG format by updating the file extensions in index.html.

## 🚀 How to Run

1. Open the project folder
2. Double-click `index.html` to open in your browser
3. Or use a local server:
   - VS Code: Use Live Server extension
   - Python: `python -m http.server 8000`
   - Node.js: `npx http-server`

## 📱 Responsive Breakpoints

- Desktop: > 992px
- Tablet: 768px - 992px
- Mobile: < 768px
- Small Mobile: < 480px

## ✨ JavaScript Features

- **Mobile Navigation**: Hamburger menu toggle for mobile devices
- **Smooth Scrolling**: Smooth scroll to sections when clicking nav links
- **Sticky Navbar**: Navbar becomes sticky on scroll
- **Scroll to Top**: Button appears after scrolling down
- **Testimonials Slider**: Auto-sliding testimonials with manual controls
- **Form Validation**: Real-time validation for appointment form
  - Name: Required, min 2 characters, letters only
  - Email: Required, valid email format
  - Phone: Required, min 10 digits
- **Scroll Animations**: Elements fade in as you scroll
- **Active Link Highlight**: Navigation highlights current section

## 🎯 Form Validation Rules

- **Name**: Required, minimum 2 characters, letters and spaces only
- **Email**: Required, valid email format (example@domain.com)
- **Phone**: Required, minimum 10 digits, accepts numbers, spaces, +, -, ()
- **Message**: Optional text area

## 🌐 External Resources Used

- **Google Fonts**: Poppins & Playfair Display
- **Font Awesome**: Icons (v6.4.0)
- **Unsplash Images**: Placeholder images for hero and about sections

## 📝 Customization Guide

### Update Clinic Information

1. **Clinic Name**: Search for "DermaCare" in `index.html` and replace
2. **Contact Details**: Update in the Contact/Footer sections
3. **Services**: Edit service cards in the Services section
4. **Doctor Info**: Update doctor names, specializations, and descriptions

### Change Colors

Edit the CSS variables in `style.css`:

```css
:root {
    --primary-color: #4A90E2;
    --secondary-color: #7ED321;
    --dark-blue: #2C5F8D;
    /* ... more colors ... */
}
```

## 🔧 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📄 License

This project is open-source and free to use for any purpose.

## 👨‍💻 Development

Built with:
- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)

No build process required - just open and run!

## 📞 Support

For any issues or questions, feel free to reach out or modify the code as needed.

---

**Made with ❤️ for DermaCare Hospital**
