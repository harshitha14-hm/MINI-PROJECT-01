[8:40 pm, 14/12/2026] Harshitha Maddala: Work only inside this folder (my cloned GitHub repo "mini-project"). Build the interface of a web app called "Skill Swap" using React + Vite + Tailwind CSS. Use sample data only, with no backend and no Firebase yet.

Purpose: people exchange skills. Each user saves one skill they can teach and one they want to learn, gets suggested matches, and can create and join learning groups. Target users: students and hobbyists.

Pages:
- Home: hero section, a "How it works" section with 3 steps (list your skills, get matched, learn together), Login and Register buttons.
- Registration: name, email, password, link to Login.
- Login: email, password, link to Registration.
- Dashboard with two tabs:
  1) Skills and Matches: profile card, form for "skill I can teach" and "skill I want to learn", suggested matches as cards (perfect matches first).
  2) Groups: create-group form (title, skill, description, max members, schedule), Suggested Groups, My Groups with Join / Leave / Delete buttons.
- Logout button on the dashboard, and a navbar with the logo.

Design: clean modern look, teal primary color, white background, Inter font, rounded cards with soft shadows, skill badges, consistent buttons, fully responsive for phone and desktop. Show friendly messages when there are no matches or groups.

When finished, explain every file and technology you created and tell me how to run the app locally.
[8:41 pm, 14/12/2026] Harshitha Maddala: Also: the navbar should show Login and Register for visitors and the user's name with Logout for signed-in users (use a simple sample-user toggle for now). Group cards must show title, skill, host name, schedule, and members count like "3/10", with the Join button disabled and labelled "Full" when full. Show the host's group with a Delete button and members' groups with a Leave button. Add an error message area under each form field in Login and Registration.