# Deploy checklist

Ready to deploy as a static site. No build step, no environment variables, no secrets.

1. Create a GitHub repository (suggested name: `portfolio`) and upload everything in this folder. From a phone, GitHub's "Add file → Upload files" works.
2. In Vercel, choose Add New → Project and import that repository.
   - Framework preset: Other
   - Build command: leave empty
   - Output directory: leave as the root (`.`)
3. Deploy. `vercel.json` turns on clean URLs, so `/story` works as well as `/story.html`.
4. After it's live, open every page on a phone and check each outside link still loads.
5. Optional: add a custom domain in Vercel, then set `og:image` in `../tools/build.py` to the full image address and rebuild, so link previews show a picture.

Before going public, recheck anything labeled "Verified live" if more than a few weeks have passed, and update `CHECKED` in `../tools/build.py`.
