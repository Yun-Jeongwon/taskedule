Design a low-fidelity wireframe for an internal enterprise web service called **taSKedule**.
This service is a collaboration platform that helps employees request cross-department work, match with the right department or person, coordinate schedules, and manage project progress.


### Service concept

taSKedule integrates the following workflow into one system:

**Request → Department Matching → PM Assignment → Schedule Coordination via Comments → Accept → In Progress → Done**

### Main problem to solve

* Employees have difficulty finding the right person or department for collaboration.
* Too many repetitive messages and emails are needed before collaboration starts.
* Cross-department schedule coordination is inefficient.
* Collaboration progress is hard to track.

### Actors

1. **General Employee**

   * Create or participate in work requests
   * Check request details
   * Accept or reject assigned collaboration
   * View project progress and history

2. **PM / Team Leader**

   * Review incoming collaboration requests
   * Assign the right collaborator in their department
   * Participate in comment-based schedule coordination

3. **Admin**

   * Monitor all requests and project statuses
   * View logs and overall collaboration history

### Important UX rule

There is **no separate schedule coordination page**.
Schedule coordination should happen in two ways only:

1. The requester enters a preferred schedule when creating the request
2. Participants coordinate and finalize the schedule through comments in the request detail page

**The assigned employee can only click “Accept” after the schedule coordination is completed.**
Before schedule confirmation, the request should remain in a coordination state.

### Required screens

Create low-fidelity wireframes for the following screens:

1. **Login Page**

   * Service logo/name: taSKedule
   * Company email / employee ID input
   * Password input
   * Login button
   * SSO login button

2. **Dashboard**

   * Summary cards:

     * My requests
     * Requests waiting for my response
     * In-progress collaborations
     * Upcoming schedules
   * Recent notifications
   * Recent request list
   * Left sidebar navigation:

     * Dashboard
     * Collaboration Requests
     * Calendar
     * History
     * Admin (if applicable)

3. **Collaboration Request List**

   * Request list in card or table format
   * Filters:

     * Request type (Project / Personal task)
     * Department
     * Status
     * Tags
   * Search bar
   * “Create Request” button

4. **Create Collaboration Request**

   * Request type: Project / Personal task
   * Title
   * Description
   * Target department
   * Required role tags
   * Preferred schedule/date
   * Priority
   * Submit / Cancel buttons

5. **Request Detail Page**

   * Title
   * Requester department
   * Request type
   * Status
   * Required roles/tags
   * Preferred schedule
   * Request description
   * Recommended departments section
   * Participant section
   * Comment thread for discussion
   * Comment input box
   * Schedule coordination status badge
   * If schedule is not finalized yet, show status like “Coordinating Schedule”
   * This is the main screen where schedule discussion happens

6. **Recommended Department / Matching Screen**

   * Recommended departments based on tags
   * Recommendation reasons
   * Earliest available schedule
   * Button to send request to selected department

7. **PM Assignment Screen**

   * Incoming request summary
   * Internal candidate employees in the department
   * Show each candidate’s role, workload level, and availability
   * “Assign” button for PM

8. **Employee Response Screen**

   * Assigned request summary
   * Role
   * Preferred schedule
   * Comment thread summary or latest coordination comments
   * Show clearly whether schedule is finalized or not
   * Buttons:

     * Accept (enabled only after schedule is finalized)
     * Reject
   * Reject reason input field

9. **Project Detail / Progress Screen**

   * Project title
   * Collaboration status
   * Confirmed schedule
   * Participants list
   * Progress notes / comments
   * Mark as Done button

10. **Calendar Screen**

* Collaboration project schedules only
* Monthly and weekly view
* Clickable schedule items linked to project detail

11. **History Screen**

* Completed collaboration list
* Filters by period, role, department
* View details button

### Visual direction

* Low-fidelity grayscale wireframes
* Clean enterprise B2B SaaS style
* Desktop web layout
* Clear sidebar + content area
* Use cards, tables, badges, buttons, comment panels, and status indicators
* Make the flow between screens easy to understand
* Prioritize clarity over decoration

### Key status design

Include request/project statuses such as:

* Requested
* Matching in Progress
* Coordinating Schedule
* Ready to Accept
* Accepted
* In Progress
* Done
* Rejected

### Output request

Please generate the wireframes as connected desktop web app screens, showing a consistent design system and clear user flow.