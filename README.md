# MedCalc Pro

MedCalc Pro is a modern clinic-friendly web application designed to help doctors, clinics, and medical staff generate professional medicine schedules quickly and easily. It is especially useful for preparing treatment plans, dosage schedules, and printable prescription-style reports for patients.

## What this project is used for

This app is mainly used to:

- Enter patient and clinic/doctor details
- Select the treatment start date
- Choose treatment days for a schedule
- Add medicine quantities for common categories such as Cold/Fever, Gases, Acidity, and Cough
- Add a custom medicine category if needed
- Generate a printable schedule table with dosing information
- Support multiple languages and a dark/light theme

In simple terms, this project helps a clinic create a structured medicine schedule in a few clicks instead of writing it manually.

## Main features

- Patient information form
- Clinic/doctor name input
- Start date selection
- Day-by-day treatment schedule generation
- Optional Mor-Eve cycle support
- Custom medicine category input
- Multi-language interface (English, Hindi, Marathi)
- Light and dark theme toggle
- Printable result view
- Responsive layout for desktop and mobile

## Tech stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Font Awesome icons
- Vanilla JavaScript logic for schedule generation

## Project structure

- app/page.tsx: main landing page UI
- app/layout.tsx: app layout and metadata
- app/globals.css: global styling and theme variables
- public/app.js: main interactive logic for generating schedules, handling translations, theme switching, and printing
- package.json: project scripts and dependencies

## How it works

1. The user enters patient and clinic details.
2. The user selects a start date and treatment days.
3. The user chooses medicine quantities for the available categories.
4. The app generates a schedule table based on the selected information.
5. The result can be viewed and printed as a report.

## Installation

Make sure you have Node.js installed on your machine.

Run the following commands in the project folder:

```bash
npm install
```

## Run locally

Start the development server:

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Build for production

```bash
npm run build
```

## Start production build

```bash
npm run start
```

## Notes

- This is a front-end web application.
- It does not currently connect to a database or backend server.
- All schedule generation happens on the client side in the browser.
- The app is intended for quick use and printing, not for storing patient records permanently.

## Future improvement ideas

- Save schedules to PDF directly
- Add login and clinic account management
- Connect to a real backend/database
- Export schedules as CSV or JSON
- Add more medicine categories and customization options

## Author

This project is a clinic scheduling and medicine planning web app built for practical everyday use.
