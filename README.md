# TaskMaster PRO

TaskMaster PRO is a feature-rich, professional-grade To-Do list application built with React. It offers a beautiful and highly interactive user interface with advanced state management and animations.

## Features

- **Task Management**: Add, edit, delete, and toggle completion status of tasks.
- **Drag & Drop**: Easily intuitively reorder your tasks using drag and drop functionality.
- **Filtering & Search**: Navigate your tasks by filtering them (All, Active, Completed) or searching for specific task contents.
- **Dark & Light Mode**: Switch between visually stunning dark and light themes.
- **Task Analytics**: View statistics on your total tasks, completed tasks, and remaining tasks at a glance.
- **Persistent Storage**: Your tasks and theme preferences are saved in your browser's local storage so you don't lose them when you refresh.
- **Smooth Animations**: Enjoy fluid transitions and interactions powered by Framer Motion.
- **Smart UI**: Context-aware UI, including conditional controls (e.g., hiding the "Clear Completed" button when there are none).

## Technologies Used

- **React**: Core library for building the UI component tree.
- **Framer Motion**: Smooth entry, exit, and list reordering animations.
- **@hello-pangea/dnd**: robust, accessible drag-and-drop functionality.
- **Lucide React**: Clean, modern icons across the application.
- **Vite** (assumed): Fast build tool and development server.

## Getting Started

Follow these steps to run the project locally on your machine:

### Prerequisites

Ensure you have Node.js and npm installed on your system.

### Installation

1. Clone or download this repository to your local machine.
2. Open your terminal and navigate to the project directory:
   ```bash
   cd To-Do
   ```
3. Install the required dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

Once the development server is running, the app will typically be available at `http://localhost:5173`. Open it in your browser and start managing your tasks!

- Click the **Sun/Moon icon** at the top right to toggle themes.
- Use the **input field** at the top to type out a new task and hit <kbd>Enter</kbd> (or the Add button) to add it.
- **Hover** over a task to see "Edit" and "Delete" options.
- The **drag handle** on the left of each task allows you to rearrange items in the list.
- Use the **search bar** to quickly find a particular task if your list gets long.
- Switch between **All / Active / Completed** tabs to filter your view.

## Project Structure

Here is a comprehensive list of the directories and files created for this project (excluding `node_modules` and hidden configuration details like `.git`):

```text
To-Do/
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── App.css
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── assets/
    │   ├── hero.png
    │   ├── react.svg
    │   └── vite.svg
    ├── components/
    │   ├── Filters.jsx
    │   ├── SearchBar.jsx
    │   ├── TodoInput.jsx
    │   ├── TodoItem.jsx
    │   └── TodoList.jsx
    └── hooks/
        └── useLocalStorage.js
```
