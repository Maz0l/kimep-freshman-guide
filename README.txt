KIMEP FRESHMAN GUIDE — FULL PROJECT
===================================

WHAT'S INCLUDED
- 5 responsive pages: Home, First Week, Study Guide, Campus Life, Contacts
- KIMEP-inspired navy / gold / white design
- Mobile navigation
- First-week interactive checklist with progress
- Mini study task planner
- Feedback form that opens an email draft (does not store submissions)
- KIMEP Mate chat widget
- Express backend endpoint for real AI replies
- API key kept on the server, never in browser JavaScript

IMPORTANT
This is an independent student project, not an official KIMEP University website.
The visual palette is KIMEP-inspired and is not claimed to be an official brand specification.
Current policies, contacts, schedules, tuition and deadlines must be checked with official KIMEP sources.
The live AI needs an API account/key and a deployed server. The project does not include a paid API key.
Never send your secret API key in a chat, screenshot, public repository or frontend file.

RUN LOCALLY (requires Node.js)
1. Extract the ZIP.
2. Open a terminal in the extracted project folder.
3. Run: npm install
4. Copy .env.example to .env.
5. Put your API key in .env on your own computer (do not share it).
6. Run: npm start
7. Open http://localhost:3000

If you do not configure the API key, the chat falls back to a local FAQ demo.
To test the server status, open http://localhost:3000/api/health.

DEPLOYMENT
Deploy the Node.js app to a hosting provider that supports persistent Node/Express servers.
Set these environment variables in the hosting dashboard:
- OPENAI_API_KEY
- OPENAI_MODEL (optional; default gpt-5.5)
- PORT (usually assigned by the host)
Do not upload .env or expose the key in client-side code.
After deployment, open the public site URL and test the chat.

AI BEHAVIOUR
KIMEP Mate answers in English or Russian. It supports general freshman questions and study skills.
It is instructed not to invent current KIMEP policies. It directs users to official KIMEP channels for verification.

PROJECT STRUCTURE
index.html
first-week.html
study.html
campus-life.html
contacts.html
css/style.css
js/site.js
js/chat.js
server/server.js
package.json
.env.example
.gitignore

BEFORE SUBMISSION
- Add your own details and screenshots.
- Test every navigation link and interactive element.
- Verify that the site works on mobile and desktop.
- Be ready to explain the code and distinguish the demo fallback from live AI.
