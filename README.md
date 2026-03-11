Resume Parser and Job Matching

This project is a simple backend application built with Node.js and Express. It allows a user to upload a resume in PDF format and extracts important information from it.

The system reads the resume text and extracts details such as name, email, phone number, education, skills, experience, and profile links like LinkedIn or GitHub. The extraction is done using rule-based methods like regular expressions and keyword matching.

After extracting the skills from the resume, the system compares them with the skills required in job descriptions. Based on the matched skills, it calculates a matching score to show how well the resume fits a particular job.

This project does not use any AI or machine learning models. All the parsing and matching logic is implemented using simple text processing techniques.

Technologies Used

Node.js
Express.js
pdf-parse
Multer
JavaScript

How It Works

Upload a resume in PDF format.

The server extracts the text from the PDF.

Important information such as skills, education, and experience is extracted.

The extracted skills are compared with job description skills.

A matching score is calculated and returned in the response.

Running the Project

Install dependencies:

npm install

Start the server:

npm run dev

The API can then be tested using tools like Postman.

http://localhost:5000/api/resume/upload