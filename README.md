# 📦 AssetFlow — Inventory Management System

AssetFlow is a full-stack inventory management platform designed to track the lifecycle of corporate hardware. It replaces manual spreadsheets with a secure, automated system featuring a real-time audit trail and role-based access control.

## 🚀 Core Functionalities

### Asset Lifecycle Management
Transitions hardware between **Available**, **Assigned**, and **Under Repair** states using custom state-machine logic.

### Audit Trail (History Log)
Automatically records every status change, capturing:
- Timestamp
- Action performed
- Administrator responsible

### Role-Based Security
JWT-based authentication with:
- **Admin**: Full CRUD access  
- **Employee**: Read-only access

### Maintenance Alerts
Visual **pulse indicators** for assets marked as *Under Repair* to highlight pending maintenance tasks.

### Search & Analytics
- Real-time filtering by name or serial number  
- Dynamic stats dashboard for inventory oversight

## 🛠️ Technical Stack

**Frontend**
- React.js
- Tailwind CSS v4.0 (CSS-first engine)

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas (NoSQL)

**State Management**
- React Hooks (`useState`, `useEffect`)

**API Client**
- Axios with interceptors for auth headers
