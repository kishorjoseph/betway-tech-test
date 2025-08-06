
Project Overview & Implementation details:

Task - Create a login + SignUp using NextJS

Features Added

1) Developed a login page using NextJS with look and feel close as possible to the requirement given.
2) Used the provided assets
3) Login modal on click on CTA Login button
4) All the texts from API
5) Mock sign in request to:
    https://fn-uks-dev-eng-fe-mock-svc.azurewebsites.net/api/sign-in
    Request body: { “email”: string, “password”: string }

6) After a successful request, print in the console the message “Welcome, ${name}”
   The following validations are required:
   Email validation
   Password validation (min 8 characters)
   Both inputs are required
   Provide UI feedback when a validation isn’t met

7) Change the brand colour when the various tabs are clicked. For example when Sports is selected, the
    Footer CTA colour and navigation tab underline are green (#00a826). You are free to choose the
    other brand colours.  

******************************
Bonus Requirements Implemented
*********************************

1)  Sign Up modal created
2)  Unit tests for all the components and API routes
3)  Added TypeScript for TypeSafty
4)  Validation for Sign up modal.


How it looks
****************

![Application Screenshot](public/assets/BetWayHome.png "BetWay Home")
![Application Screenshot](public/assets/Login.png "BetWay Login")
![Application Screenshot](public/assets/signup.png "BetWay Sign Up")
![Application Screenshot](public/assets/validation.png "Validation")
![Application Screenshot](public/assets/validation_signup.png "Validation-signup")


Tech-Stack
************

NextJS, TypeScript, Jest, React Testing Library

**********************************************

How to Run & Test
*********************

Prerequisites Before running the application, ensure you have:

Node.js (v16 or higher recommended)

npm or yarn package manager

git clone [[repository-url](https://github.com/kishorjoseph/betway-tech-test.git)] 

Install dependencies: npm install

4.Start the React development server:

npm run dev

http://localhost:3000/

To run all the test - npm run test.