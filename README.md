# 🚀 DevDiary - Your Modern Technical Blogging Hub

Welcome to DevDiary, a sophisticated full-stack blogging ecosystem that combines the elegance of Medium with the technical depth of GeeksforGeeks. Built for developers, by developers, this platform enables seamless content creation, knowledge sharing, and community engagement.

## 🖼️ Preview

![DevDiary Landing Page](Web_Image/landing.png)

---

## 🎯 Why DevDiary?

In today's digital landscape, technical content creators face several challenges:

* Complex setup requirements for maintaining a professional blog
* Difficulty in reaching the right audience
* Limited engagement tools for building a community
* Lack of analytics and insights about content performance

## ✨ Key Features

DevDiary is a sleek, responsive blogging platform inspired by **Medium** and **GeeksforGeeks**, offering a comprehensive set of tools for content creators and readers:

* 📝 Create blogs with rich text formatting and media support  
* 🧵 Engage through threaded/nested comments for meaningful discussions  
* 📚 Organize content by categories for easy navigation  
* 🔔 Receive notifications for activity on posts and interactions  
* 🔖 Save favorite articles with bookmarking functionality  
* 👨‍👩‍👧‍👦 Follow authors and participate in social interactions  
* 👀 Track views on each blog post  
* 📃 Browse content efficiently with pagination across blogs and categories  
* 🔍 Search and filter posts with advanced querying  
* 📊 Monitor personal activity and content performance via dashboards  
* 📈 Admin panel for managing users, content, and overall platform oversight  

---

## 🛠️ Technology Stack

| Component      | Technology                        |
| -------------- | --------------------------------- |
| Frontend       | Vite + React.js                   |
| Backend        | Django + Django REST Framework    |
| Database       | MySQL                             |
| Authentication | JWT (JSON Web Tokens)             |
| API & Testing  | Swagger & Postman                 |

---

## � Quick Start Guide

### Backend Setup
```bash
# Create and activate virtual environment
python -m venv venv
.\venv\Scripts\activate  # Windows
source venv/bin/activate # Linux/Mac

# Install dependencies
cd backend
pip install -r requirements.txt

# Setup database
python manage.py migrate

# Create admin user
python manage.py createsuperuser

# Run server
python manage.py runserver
```

### Frontend Setup
```bash
# Install dependencies
cd frontend
npm install

# Run development server
npm run dev
```

Visit:
- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- Admin Panel: http://localhost:8000/admin

---

## 🤝 Contributing
Your contributions make DevDiary better! Feel free to:
* ⭐ Star this repository
* 🔄 Fork and customize it
* 🐛 Report issues and suggest features
* 📢 Share with fellow developers

---
