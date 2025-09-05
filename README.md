# Bluebird Kids Health Takehome Exercise

_Prepared by Bailey Kane, for Bluebird Kids Health._

## Overview

Thanks for checking out this exercise! I had fun putting it together, and got to try out a few new tools along the way. First, an overview on how I built it.

The prototype patient portal is built using Django with Django Rest Framework for the backend, and React, with TypeScript, Vite, TailwindCSS, and shadcn/ui components, for the frontend. Everything is run locally, with a local Django-default SQLite database storing the created data.

The data models are simple. There are **Patients** at the clinic, with first/last name, date of birth and calculated age, sex. Patients can also have **Appointments**, which have a purpose, appointment date and time, and created / updated timestamps. These are defined, serialized, and made available for retrieval and creation in Django.

> Note: When I started the project I intended to create a Caregiver entity as well, but realized this wasn't worth doing if I wasn't going to set up a user authentication and login system, so I scrapped it. References to these models were removed, but a partially-implemented routing system with React Router remains, as part of plans to create separate pages for viewing _all_ Caregivers and for viewing a _specific_ Caregiver and their linked Patients.

The app today has the basic functionality to create Patients and associated Appointments, but is clunky. A (long) list of suggested next steps are at the end of this README.

### My background, and challenges

The majority of my web development experience is with Next.js, which provides built-in tooling for API creation, app routing, page layouts, and more, and blurs the lines between client and server code. In retrospect, building this project using Next.js would been much smoother. That said, separating client and server with React and Django seemed to be more in line with the spirit of the project. I enjoy learning how to use new tools and wanted to lean into that as well.

Everything in Django was new to me, and I'm sure full of improvement opportunities. Modeling the data structures and getting a basic project setup were straightforward. The serializers and views then caused me a few headaches. Browsing the API with Django admin showed the entities were set up as expected and were queryable, but by the time I got accessing the API endpoints from the React application working I decided to focus the rest of my time elsewhere rather than clean up the messy implementation.

The client-side work was far more familiar. I've used React and TailwindCSS many times before, and got up to speed on Vite and React Router to replace the build and routing tools that I'm famiiar with from Next.js.

I used a basic React Hook Form and Zod setup for the form management, with shadcn/ui components to display them. This allowed for a clean user experience and default client-side form validation without much extra work. The implementation isn't perfect, but it sets up a solid base to build on later.

React Router was ultimately unnecessary after I decided to keep everything on one page, and this led to a few awkward design decisions for the data loading and rendering. All of the data for the page is fetched by React Router's data loader on initial load, all in one API call. When new Patients or Appointments are created, the entire page is reloaded and the single API call is made again to retrieve the fresh data. This loaded with no visible latency when I ran this locally, but isn't the most efficient strategy. I left the basic React Router implementation in, but it's not required for this version of the app.

This also meant that the typical approach I would have taken—using the `useState` hook for component state management and `useEffect` for interacting with the server API—wasn't necessary.

## Assumptions

1. User account management is not required.
1. The primary display of the project is a list of patients (and their appointments), as viewed by one caregiver. Because of this, all created patients and appointments can be queried and displayed, without any filtering.
1. Users do not need to edit or delete patients or appointments. These entities can still be edited in the Django admin interface.

## Setup

### Prerequisites

Ensure the following are installed:

- [Python 3](https://www.python.org/)
- [`pip`](https://pypi.org/project/pip/)
- [Node.js](https://nodejs.org/)
- [`npm`](https://www.npmjs.com/) (or another Node.js package manager)

Exact versions are not specified, but using the latest major version is a good idea.

### Running it

1. Install prerequisites above
1. Clone this repo into a new directory
1. Open the repo directory

#### Server setup

1. Run these commands at the project root to set up a local Python environment:
   ```
   python -m venv env
   source env/bin/activate  # On Windows, run: env\Scripts\activate
   pip install django djangorestframework django-cors-headers
   ```
1. Open the `/patient_portal_backend` directory.
1. Run `python manage.py migrate` to set up a local database.
1. Run `python manage.py runserver` to start the Django server. The default port is 8000. Open `http://localhost:8000` in a browser to confirm the server has started.
1. [Optional] If you want to use the Django admin portal, create a superuser account by running `python manage.py createsuperuser` in a separate terminal. Access the admin portal at `localhost:8000/admin`. You can also browse the API at `localhost:8000/api`.

#### Client setup

1. Open a new terminal to the project directory, and open `/patient_portal_frontend`.
1. Run `npm install` in `/patient_portal_frontend` to install frontend dependencies
1. Run `npm run dev` in `patient_portal_frontend` to run the Vite client. The default port is 5173. Open `http://localhost:5173` to confirm the client is running.
1. Use the app!

## Next steps

### User-facing features

1. Redesign the Patient and Appointment displays to use screen space effectively and provide more info up front.
1. Create a "Caregiver" user type, and a user login system that allows Caregivers to register for and log into accounts. From there, rework the APIs to return relevant Patients and Appointments depending on the logged in user.
1. Integrate with a real scheduling system to only give real availability options for scheduling appointments. Rework the date / time picker UI to match this too.
1. Add additional data elements to models / views / forms for Patients and Appointments. Things like a photo of the patient, currently-assigned primary care doctor, appointment location, and who appointments are with.
1. Create detail pages for Patients and Appointments, using the (currently vestigial) routing system.
1. Allow users to update and delete Patients and Appointments.
1. Add an "upcoming appointments" section so caregivers can see a snapshot of appointments over the next week, month, or other short-term period.

### Tech debt and refactoring

1. Add tests, everywhere.
1. Prepare the project for production builds and deployment. Configuring CORS settings, choosing and setting up a hosting provider, deploying the server and testing client access, and more.
1. Consolidate repeated code (e.g. the forms for adding Patients and Appointments).
1. Clean up client-facing error handling for forms.
1. Separate forms from the surrounding UI. For example, separate the "Add patient" form from the linked button and modal, so it can be used elsewhere.
1. Clean up filenaming. E.g. "patient_portal_backend" and "patient_portal_frontend" could more simply be "server" and "client," respectively.
1. Clean up timezone handling. It's all over the place, and different between client and server.
1. Create a better dev experience, especially around installation. Possibly create a container to run this.
