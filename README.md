Age Calculator

A simple and interactive Age Calculator web application built using HTML, CSS, and JavaScript.
Users can enter their Date of Birth (DD/MM/YYYY), and the app calculates their age in years, months, and days.
____________________________________________________________________________________________________________________

Features

Input date in Day / Month / Year format

Validates incorrect or impossible dates (e.g., 31 February, 32 January)

Prevents future date selection

Accurate calculation using JavaScript Date object

Fully centered and clean user interface

Lightweight and easy to understand
_______________________________________________________________________________________________________________________

Age-Calculator/
│
├── index.html      # Front-end structure  
├── style.css       # Stylesheet for layout and design  
├── script.js       # JavaScript logic for age calculation  
└── README.md       # Project documentation  
________________________________________________________________________________________________________________________

Technologies Used

HTML5

CSS3

JavaScript (ES6)
________________________________________________________________________________________________________________________

How to Use

Download or clone this repository.

Open the project folder.

Open index.html in any web browser
or run using a Live Server extension (VS Code recommended).
__________________________________________________________________________________________________________________________

Enter:

Day (DD)

Month (MM)

Year (YYYY)

Click the "Calculate Age" button.

The application will display your age in years, months, and days.
___________________________________________________________________________________________________________________________

How It Works

The script:

Reads the day, month, and year from user input

Creates a JavaScript Date object for the entered birth date

Compares it with the current date

Adjusts negative months or days using borrowing logic

Produces an accurate age calculation

Example Output
You are 21 years, 4 months, and 12 days old.
____________________________________________________________________________________________________________________________

Author

Joshua .M. Kalkoti
_____________________________________________________________________________________________________________________________

License

This project is open-source and free to use.