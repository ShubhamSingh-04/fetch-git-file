# 📂 File Content Fetcher (React + Django)

![App Screenshot](./images/image.png)

A quick full-stack project built with **React** (frontend) and **Django** (backend) to fetch and display file contents directly from given **file permalinks** (e.g., GitHub raw file links, direct download links, or other public file URLs).  
This was developed as a **rapid proof-of-concept** to demonstrate fetching and displaying remote file data with minimal setup.

---

## 🚀 Features

- **React Frontend**:
  - Simple, UI for entering file permalinks.
  - Displays fetched file content with syntax highlighting (if applicable).
  - Error handling for invalid or inaccessible links.

- **Django Backend**:
  - REST API endpoint to fetch file content from the provided permalink.
  - Server-side validation & error handling.
  - CORS enabled for frontend-backend communication.

- **Supported Sources**:
  - GitHub raw file URLs
  - Any publicly accessible file URLs (text-based)

---

## 📦 Tech Stack

### Frontend
- React (Vite)
- Axios (API calls)

### Backend
- Django
- Django REST Framework
- requests (to fetch external file content)
- django-cors-headers

