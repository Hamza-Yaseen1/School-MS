# 🎓 SchoolMS — Smart School Management System

![Project Status](https://img.shields.io/badge/Status-Active_Development-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-16.1-black)
![React](https://img.shields.io/badge/React-19.0-blue)
![Firebase](https://img.shields.io/badge/Firebase-12.8-orange)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38bdf8)

**SchoolMS** is a modern, comprehensive web application designed to streamline school administration and improved communication between teachers, students, parents, and administrators. Built with the latest web technologies, it offers a secure, role-based environment for managing educational activities.

---

## ✨ Key Features

### 🔐 Robust Authentication & Security
- **Role-Based Access Control (RBAC)**: Secure login and signup flows tailored for **Admins**, **Teachers**, **Students**, and **Parents**.
- **Firebase Auth Integration**: Reliable and secure user authentication.
- **Smart Redirects**: Automatic routing to specific dashboards based on user roles.

### 👥 User Roles & Dashboards
- **👔 Admin Dashboard**: User management and system overview.
- **👩‍🏫 Teacher Dashboard**: Class management, grading, and assignments (In Progress).
- **🎓 Student Dashboard**: Access to grades, assignments, and class schedules (In Progress).
- **👨‍👩‍👧‍👦 Parent Dashboard**: Real-time updates on child's progress (In Progress).

### 🎨 Modern UI/UX
- **Responsive Design**: Fully responsive interface built with **Tailwind CSS**.
- **Interactive Elements**: Smooth transitions and intuitive components using **Lucide React** icons.
- **Real-time Feedback**: Instant notifications for user actions (success/error states).

---

## 🛠️ Technology Stack

- **Frontend**: [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Backend / Database**: [Firebase](https://firebase.google.com/) (Auth, Firestore)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn
- A Firebase project with Authentication and Firestore enabled.

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/your-username/schoolms.git
    cd schoolms
    ```

2.  **Install dependencies**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Configure Firebase**
    Create a `.env.local` file in the root directory and add your Firebase credentials:
    ```env
    NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
    NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
    NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
    ```

4.  **Run the development server**
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📂 Project Structure

```
my-app/
├── app/
│   ├── admin-dashboard/    # Admin specific pages
│   ├── Component/          # Reusable UI components (Navbar, etc.)
│   ├── lib/                # Firebase configuration
│   ├── login/              # Login page & logic
│   ├── signup/             # Signup page & logic
│   ├── student-dashboard/  # Student specific pages
│   ├── teacher-dashboard/  # Teacher specific pages
│   └── page.tsx            # Landing page
├── public/                 # Static assets
└── ...
```

---

## 🤝 Contribution

Contributions are welcome! Please follow these steps:
1.  Fork the project.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Made with ❤️ by the Hamza Team
</p>
