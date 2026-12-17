# Contact App — Formik + Yup + JSON Server

This version of the Contact App Project is built using React, Context API, JSON Server, Yup and Formik.

## Introduction

Built this project for Frontend BootCamp in order to learn form validation through Yup and Formik.

## Features

- Add Contact
- Edit Contact
- Delete Contact
- Search Contact
- Form Validation
- Modal for Success or Error Messages

## Technologies Used

| Technology  | Usage                             |
| ----------- | --------------------------------- |
| React       | Building the user interface       |
| Vite        | Development server and build tool |
| Context API | Managing shared application state |
| Formik      | Form management and handling      |
| Yup         | Form Validation                   |
| JSON Server | Simulating a REST API             |

## Installation

```bash
npm install
```

If needed, the command above will also install the newly added Formik and Yup dependencies and update the package-lock.json file.

## Running the Project

First Terminal:

```bash
npm run dev
```

Second Terminal:

```bash
npm run server
```

## Project Checks

```bash
npm run build
npm run lint
```

## Project Structure

- `src/validation/contactSchema.js`: Validation Rules with Yup.
- `src/components/FormField.jsx`: Reusable component for rendering form fields and their validation errors with Formik.
- `src/components/Contacts.jsx`: Form for adding and editing contacts using Formik.
- `src/context/ContactsContext.jsx`: Managing contacts, communicating with JSON Server, displaying a confirmation modal, and handling delete operations.

## Validation

Formik manages form values, field touched states, and form submission. Yup defines the validation rules. After successful validation, a confirmation modal is displayed, and the server request is sent only after user confirmation.
