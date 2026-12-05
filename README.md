# Nilesh & Ashwini – A Royal Wedding Celebration

A bilingual (Hindi + English) Indian Royal Wedding Invitation website crafted with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

- **Groom:** Nilesh Rambhau Ji Sambare
- **Bride:** Ashwini Prabhakarao Ji Vanjari
- **Wedding Date:** 11 February 2027 (`11:03 AM`, `Asia/Kolkata`)
- **Venue:** Deendayal Hall, Nagar Palika School No. 02, Pusla Road, Shendurjana Ghat

---

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

---

## Customizing Wedding Details & Media

All personal details, venue links, WhatsApp RSVP settings, and media paths are centralized in:

- `src/data/weddingConfig.js`
- `src/data/weddingEvents.js`

### 1. WhatsApp RSVP Number
Open `src/data/weddingConfig.js` and set `whatsapp.hostNumber` to the host's WhatsApp number including country code (digits only, without `+` or spaces):
```js
whatsapp: {
  hostNumber: '91XXXXXXXXXX',
}
```
Until configured, the RSVP form displays a configuration notice and prevents broken submissions.

### 2. Couple, Event & Background Photos
Replace the temporary placeholder artworks with real photography inside:
- `public/images/couple/` (update filenames in `src/data/weddingConfig.js`)
- `public/images/events/` (update paths in `src/data/weddingEvents.js`)
- `public/images/backgrounds/`

### 3. Event Dates, Timings & Venue Address
- Update `weddingEvents` in `src/data/weddingEvents.js` for Haldi, Wedding Ceremony, and Reception Ceremony details.
- Update `venue.address`, `venue.coordinates`, and `venue.googleMapsUrl` in `src/data/weddingConfig.js` as needed.

### 4. Background Music
The floating music player uses the configured YouTube song (`https://youtu.be/2VmgpHToThI`) defined under `backgroundMusic` in `src/data/weddingConfig.js`.

---

## Deploying

Because this project is a static React + Vite application with zero backend dependencies, you can deploy the `dist/` output from `npm run build` directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**.
