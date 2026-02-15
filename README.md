# User Management CRUD Application

A production-ready React application for managing users, built with Vite, TypeScript, and Tailwind CSS. The app features a clean, responsive UI and a configuration-driven form architecture.

## 🚀 Technologies

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Lucide React (Icons)
- **State Management**: React Hooks (Custom `useUsers` hook)
- **Form Handling**: React Hook Form
- **API**: Axios
- **Backend Mock**: JSON Server

## 🛠️ Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Backend and Frontend**
   open two terminals:
   ```bash
   npm run server
   ```
   ```bash
   npm run dev
   ```

3. **Access the Application**
   Open [http://localhost:5173](http://localhost:5173) in your browser.
   The JSON Server runs at [http://localhost:3001](http://localhost:3001).

## 🧩 Architecture & Design Decisions

### Configuration-Driven Forms
The user form is generated dynamically based on `src/config/userFormConfig.ts`. This allows adding new fields (like "Date of Birth") by simply updating the configuration file, without modifying the component logic.

### Generic Components
Core UI elements (`Button`, `Input`, `Card`, `Modal`) are built as reusable components with Tailwind CSS, ensuring UI consistency and easy maintenance.

### Abstraction Layers
- **API Layer**: `src/services/api.ts` handles all HTTP requests, keeping components clean.
- **Custom Hook**: `src/hooks/useUsers.ts` encapsulates state management and business logic for fetching, creating, updating, and deleting users.

### Folder Structure
```
src/
  components/    # UI Components
    common/      # Generic Reusable Components
  config/        # Configuration files (Form Config)
  hooks/         # Custom Hooks
  services/      # API Services
  types/         # TypeScript Interfaces
```

## 📝 How to Add a New Field

1. Open `src/config/userFormConfig.ts`.
2. Add a new object to the array:
   ```typescript
   {
     name: 'newField',
     label: 'New Field Label',
     type: 'text',
     validation: { required: 'This field is required' }
   }
   ```
3. Update `User` interface in `src/types/user.ts`.
