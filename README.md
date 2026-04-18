# Calculator App

A responsive calculator app built as a Frontend Mentor challenge.  
It supports basic arithmetic operations, theme switching across 3 different themes, and a clean interactive UI inspired by the provided design.

## Preview

![Design preview for the Calculator app](./preview.jpg)

## Features

- Perform basic calculations
- Append numbers and operators to the display
- Delete the last entered character
- Reset the whole calculation
- Evaluate the current expression
- 3 switchable themes
- Persistent theme selection using `localStorage`
- Responsive layout for mobile and desktop
- Interactive button active states based on the selected theme
- Dynamic display text sizing for long values

## Built With

- React
- Tailwind CSS v4
- JavaScript
- CSS Custom Properties for theming

## Themes

This project includes 3 different themes:

- Theme 1 as the default theme
- Theme 2
- Theme 3

The active theme is stored in `localStorage`, so the selected theme remains saved after refreshing the page.

## Functionality

The calculator currently supports:

- Numbers from `0` to `9`
- Decimal point `.`
- Operators:
  - Addition `+`
  - Subtraction `-`
  - Multiplication `x`
  - Division `/`
- `DEL` to remove the last character
- `RESET` to clear the display
- `=` to evaluate the expression

## Project Structure

```bash
src/
├── components/
│   └── Header.jsx
├── utils/
│   └── helper.js
├── App.jsx
└── main.jsx
```
