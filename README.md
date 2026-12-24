# AIVI Intelligence homepage

Serve this directory with `python3 -m http.server 8080` and open [localhost](http://localhost:8080/). The homepage uses static HTML, CSS, JavaScript and local assets. There is no build step.

## Page structure

- The office tour supports scrolling, direct room selection, keyboard navigation and pausing. The illustrations, characters and tour are controlled by `atmosphere.js`, `cast.js`, `rooms.js` and `scene.js`.
- Recognition leads directly to the Hack My Website and Campus OS sections. The Product menu links to each section.
- About Us opens the company journey at `#india`. Scroll through the stops or select one directly.
- The footer FAQ link opens `#faqs`. Visitors can search topics, select a question, type a message or start a new thread. Replies match saved FAQs locally. The chat has no server, forwards no messages and clears on reload. Visitors can use the contact links to reach the team.
- Edit page content in `index.html`, core styles in `site.css` and `brand.css`, and the company journey and chat in `journey-chat.css` and `journey-chat.js`.

## Quick checks

Verify the four office stops, product links, About Us journey and FAQ on desktop and mobile. Try a suggested question followed by a typed question, switch topics, then check that expanding and collapsing the chat preserves the conversation.
