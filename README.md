# Project 5: Full-Stack Serverless Contact Book Application

## Project Overview

Developed a full-stack serverless Contact Book application using AWS services. The application allows users to create, view, update and delete contacts through a web-based interface.

## Architecture

**Amazon CloudFront → Amazon S3 (Frontend) → Amazon API Gateway → AWS Lambda (Backend) → Amazon DynamoDB (Database)**

## Technologies Used

- **Frontend:** HTML, CSS, JavaScript
- **Static Website Hosting:** Amazon S3
- **Content Delivery Network:** Amazon CloudFront
- **API Management:** Amazon API Gateway (REST API)
- **Backend:** AWS Lambda, Node.js
- **Database:** Amazon DynamoDB
- **Development Tools:** Visual Studio Code, Git, npm

## Features Implemented

- Add new contacts with name, email and phone number.
- Retrieve and display saved contacts.
- Edit existing contact details.
- Delete contacts.
- Connect frontend operations to backend APIs.
- Store contact information in Amazon DynamoDB.
- Deliver the frontend through Amazon CloudFront.

## Project Structure

```text
serverless-contact-book/
├── backend/
│   ├── createContact.js
│   ├── getContacts.js
│   ├── updateContact.js
│   ├── deleteContact.js
│   ├── dynamoClient.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── index.html
│   └── script2.js
│
├── .gitignore
└── README.md
```

## Implementation

1. Created the Contact Book frontend using HTML, CSS and JavaScript.
2. Created an Amazon DynamoDB table named `Contacts`.
3. Developed four separate AWS Lambda functions for Create, Read, Update and Delete operations.
4. Configured Lambda execution roles with DynamoDB permissions.
5. Created an API Gateway REST API and integrated it with the Lambda functions.
6. Configured API methods, Lambda Proxy Integration and CORS.
7. Hosted the frontend files using Amazon S3 static website hosting.
8. Created an Amazon CloudFront distribution for frontend delivery.
9. Connected the frontend to the API Gateway endpoint.
10. Tested all CRUD operations using API requests and the web interface.

## Testing and Results

Successfully tested the following operations:

- **Create:** Added new contacts.
- **Read:** Retrieved and displayed contacts.
- **Update:** Modified existing contact details.
- **Delete:** Removed contacts.

Verified the application through the CloudFront-hosted frontend and API Gateway requests.

## Project Documentation

For detailed implementation steps, AWS configuration, screenshots, and CRUD testing evidence, refer to the project documentation:

[View Project 5 Documentation (PDF)](https://github.com/gowthamidakkili07-debug/serverless-contact-book/blob/main/Project%20Documentation-CloudFront%2BS3(Frontend)%2BAPI%2BLambda(Backend)%2BDynamo.pdf)

## Learning Outcomes

- Understanding serverless application architecture.
- Working with AWS Lambda and API Gateway.
- Integrating Node.js backend functions with DynamoDB.
- Hosting static websites using Amazon S3.
- Distributing web applications using Amazon CloudFront.
- Implementing CRUD operations using AWS services.
