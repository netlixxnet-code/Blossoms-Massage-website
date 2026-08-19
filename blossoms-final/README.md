# Blossoms Massage Spa — Clean Deploy

This zip is verified flat: `index.html`, `vercel.json`, `blog/`, and `images/`
all sit directly at the top level. Unzip it and confirm you see exactly that
before doing anything else.

## Why the last push broke

The GitHub web "Upload files" drag-and-drop silently dropped the `blog/` and
`images/` subfolders — only the top-level files made it in. This is a known
quirk of browser-based folder uploads. **This time, use git commands instead**
(steps below) — `git add -A` reliably includes every file and folder,
no exceptions, no silent drops.

## Step-by-step: fresh GitHub repo + Vercel

### 1. Create a new, empty GitHub repo
Go to github.com → **New repository** → name it (e.g. `Blossoms-Massage-website`)
→ **do not** initialize with a README, .gitignore, or license — leave it
completely empty. This avoids any merge conflicts with what you're about to push.

### 2. Push using git (not the web uploader)
Open a terminal, navigate into the unzipped folder, then:

```bash
cd path/to/blossoms-final
git init
git add -A
git commit -m "Initial clean deploy — full site with video-ready hero"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git branch -M main
git push -u origin main
```

Replace the URL with your actual new repo's URL (shown on the empty repo's
page after step 1).

### 3. Verify on GitHub itself before touching Vercel
Refresh your repo's page on github.com. You should see, directly in the file
list: `index.html`, `vercel.json`, `blog` (folder icon), `images` (folder
icon), and all the landing pages. If `blog` and `images` aren't there as
folders, stop and tell me — don't proceed to Vercel yet.

### 4. Connect Vercel to the new repo
In Vercel: **Add New → Project** → select this new repo → confirm:
- Framework Preset: **Other**
- Build Command: *(blank)*
- Output Directory: `.`
- Install Command: *(blank)*

Click **Deploy**.

### 5. Test the live site
- Homepage loads with all images
- Click a service card's "Learn more" link (e.g. Swedish Massage) — should
  load, not 404
- Click "Blog" in the footer, then click into one article
- Click an "Areas We Serve" chip (Kilimani, Westlands, Lavington)

## About the hero video/photo rotator

The hero background is now a **rotator**, not a single fixed photo. Right now
it only has one slide (the candlelit photo), so nothing looks different yet —
but the code is ready to cycle between multiple photos and videos
automatically (crossfading every 8 seconds) the moment more slides are added.

**To add a video:** send the video file(s) and I'll drop them in — videos
autoplay muted and loop, matching how Instagram/hero videos typically behave
on websites (no sound, no controls, just ambient motion).
