# Title

   React Developer Intern Assignment

## Objective

   The goal is to build a single-page React application that demonstrates proficiency in:

   - State Management: Using `useState` for complex UI logic.
   - Side Effects: Utilizing `useEffect` for data persistence (LocalStorage) and timers.
   - Form Handling: Managing controlled components and validation.
   - Dynamic UI: Implementing real-time filtering, progress tracking, and search highlighting.
   - Component Modularity:Structuring the app into reusable, clean components.

## Tech Stack

    - Node.js: Version 18.x 
    - Package Manager: npm 
    - Framework: React 
    - Styling: CSS 
    - Icons: React-icons
    - Browser Storage: LocalStorage API for data persistence 
    - Platform: Visual Studio  

## Completion Instructions
   
   # Step 0: Project Initialization 
      
      1.Created the Project: Run `npm create vite@latest react-developer`.
      2. Setup Folder Structure:Create folder for `components`to keep code modular.

   # Step 1:  Task 1 -Enhanced Todo App

       - Logic: Used an array of objects to store tasks: `[{ id, text, completed, priority }]`.4

       **Implementation:**
          - Create a `TaskApp` component for adding tasks.
          - Create a `TaskItem` that maps through the array.
          - Used `localStorage.setItem` inside a `useEffect` that triggers whenever the task list changes.
          - Implemented a `filter` state (`'all'`, `'active'`, `'completed'`) to determine which tasks to render.

   # Step 2: Task 2 - Form Handling & Validation

       - Logic: Maintained a single object state for the form data to keep it clean.

      **Implementation:**
         - Used an `errors` state object to track inline validation messages.
         - Toggle button visibility by changing the input `type` attribute between `'password'` and `'text'`.
         - On submit, validate fields using Regex (for email) and `.trim()` (for required fields).
         
   # Step 3: Task 3 - Dynamic Multi-Input Progress Bar

       - Logic: The "Main Bar" represents the average or sum of all sub-inputs.

     **Implementation:**
         - Created an array of input values.
         - Use `.map()` to render individual inputs and "sub-bars."
         - Calculated the width percentage dynamically via inline styles: `style={{ width:` ${value}% `}}`.
     - Changes the classes based on value: `value < 40 ? 'bg-red-500' : 'bg-green-500'`.            
    
   # Step $: Task 5 - Live Search with Highlighting

       
     **Implementation:**
         - Filters the names list using `.filter()` and `.toLowerCase()`.
         - By using the Map to filter the names list. 
         - Display the `.length` of the filtered array as the result count.
         - Greater than > 0 gives two result based on the conditions.

## Project Structure

A clean directory structure for the project is:

src/
├── components/
│   ├── Todo/
│   │   ├── TodoApp.jsx
│   │   ├── TodoItem.jsx
│   │   └── FilterControls.jsx
│   ├── Forms/
│   │   └── UserForm.jsx
|   |   |__ UserForm.css
|
│   ├── Progress/
│   │   └── MultiProgressBar.jsx
│   | 
│   │ 
│   └── Search/
│       └── SearchList.jsx
|       └── SearchList.jsx
├── App.jsx
└── main.jsx

## Link :

    Github Link -> https://github.com/kavyanimmaturi/my-assignment.git

## How I started the project in Visual Studio: 

     ``npm start``


## Deployment Apps:
    
    Github - For publishing the project 
    Vercel - Used to publish the project 

-------------------   Thank You ---------------------
