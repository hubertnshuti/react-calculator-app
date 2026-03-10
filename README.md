# React Calculator (Work in Progress)

A simple calculator built with **React** and **TailwindCSS**.  
This project is mainly for practicing **React state management**, **event handling**, and **UI layout using Tailwind**.

The calculator currently supports some basic functionality but is **still under development**.

---

## Features Implemented

- Basic calculator layout
- Number input
- Basic operations:
  - `+` Addition
  - `-` Subtraction
  - `x` Multiplication
  - `÷` Division
- `AC` button to clear the screen
- `=` button to compute results
- Built with **React Hooks (`useState`)**
- Styled using **TailwindCSS**

---

## Current Limitations

This project is **not finished yet**. Some parts are intentionally incomplete.

Current limitations include:

- Some buttons are still missing
- `+/-` and `%` buttons are visible but **not functional**
- Decimal numbers (`.`) are not implemented yet
- Some numbers are missing from the keypad
- UI spacing and structure still need improvement
- No proper error handling (for example division by zero)

---

## Technologies Used

- React
- JavaScript (ES6)
- TailwindCSS

---

## Project Structure

```
src/
 ├── App.jsx
 ├── main.jsx
 └── index.css
```

Currently most of the logic is implemented inside **App.jsx**.  
In future updates, the application may be split into smaller components.

---

## How to Run the Project

Clone the repository:

```bash
git clone https://github.com/yourusername/react-calculator.git
```

Go into the project folder:

```bash
cd react-calculator
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Then open the local URL shown in the terminal.

---

## Planned Improvements

Some planned improvements include:

- Implement remaining calculator buttons
- Add decimal (`.`) support
- Improve UI layout and responsiveness
- Refactor logic into multiple React components
- Add better styling
- Handle edge cases

---

## Learning Goal

This project was created as a **learning exercise** to better understand:

- React state handling
- Event handling in React
- UI building with TailwindCSS
- Structuring small React applications
