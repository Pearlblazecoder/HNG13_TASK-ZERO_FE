📋 Project Overview
This project implements a profile card component that meets specific requirements for:
Semantic HTML structure
Accessibility compliance
Responsive design
Proper testing attributes

🚀 Features
Semantic HTML: Proper use of HTML5 elements (<article>, <section>, <nav>, <figure>, etc.)
Accessibility: Full keyboard navigation, focus management, and ARIA labels
Responsive Design: Mobile-first approach with Flexbox and CSS Grid
Dynamic Content: Real-time timestamp updates
Social Links: External links with proper security attributes
Testing Ready: All required data-testid attributes included

📁 File Structure
text
profile-card/
└──images
└   └──profile_picture.jpeg
├── index.html
├── styles.css          
├── script.js           
└── README.md   

🛠 Technologies Used
HTML5: Semantic markup
CSS3: Flexbox, Grid, animations, and responsive design
Vanilla JavaScript: DOM manipulation and dynamic updates

📱 Responsive Breakpoints
Mobile: < 576px (stacked layout)
Tablet: 576px - 767px (grid layout for lists)
Desktop: ≥ 768px (side-by-side layout)

✅ Required data-testid Attributes
All elements include the specified test IDs for automated testing:
test-profile-card - Main container
test-user-name - User's name
test-user-bio - Biography paragraph
test-user-time - Current time in milliseconds
test-user-avatar - Profile image
test-user-social-links - Social links container
test-user-social-{network} - Individual social links
test-user-hobbies - Hobbies list
test-user-dislikes - Dislikes list

🚀Quick Start
Download all files to a folder
Open index.html in a browser

🔧 Customization
Edit index.html to update:
Personal information
Social links
Profile image URL

🎯 Requirements Met
All required data-testid attributes
Semantic markup (<article>, <section>, <nav>)
Keyboard navigation
Mobile, tablet, and desktop layouts
Dynamic timestamp updates

🌐Browser Support
Chrome, Firefox, Safari, Edge (modern versions)

📄 License
This project is open source and available under the MIT License.