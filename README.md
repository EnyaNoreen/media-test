# Online Museum — Media Test

A tiny static website to check that GitHub Pages can deliver:
- a painting thumbnail,
- a larger painting JPG,
- an MP3 recording that plays in the browser.

No database, backend, build tools or JavaScript framework are required.

## 1. Add your three test files

Put your files in these exact locations and use these exact names:

```text
assets/images/test-thumbnail.jpg
assets/images/test-original.jpg
assets/audio/test-recording.mp3
```

You can use different names, but then update the corresponding `src` values in `index.html`.

**Important:** GitHub paths are case-sensitive. `Test-Recording.mp3` and `test-recording.mp3` are different names.

## 2. Create the GitHub repository

1. Create a GitHub repository named `online-museum-media-test`.
2. Set it to **Public** only if you are comfortable making these test files public.
3. Upload all the files and folders from this project.
4. Commit the changes to the `main` branch.

Do not upload your MySQL database, passwords, private files or credentials.

## 3. Enable GitHub Pages

In the repository:
1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`.
4. Save and wait for GitHub Pages to publish.

Your page should be available at:

`https://YOUR-USERNAME.github.io/online-museum-media-test/`

Replace `YOUR-USERNAME` with your GitHub username.

## 4. Test it

- The thumbnail should appear in the first image column.
- The large image should appear beside it. Click it to open the image in a new tab.
- The MP3 player should show its controls. Press Play and try moving the progress bar.
- Status messages report whether the files loaded.

If a file is missing, check its path and capitalization. Also open the file URL directly in a new browser tab.

## Notes

- GitHub Pages is public hosting. Anyone with the URL can access published files.
- Keep a separate backup of your originals, for example in OneDrive.
- This test uses ordinary browser playback, not a dedicated streaming service.
- GitHub Pages is for static files. It does not host or connect directly to your MySQL database.
- Check the licence of each recording itself. A public-domain composition does not automatically make every recording of it public domain.
- Stay within GitHub's free-plan limits. Do not enable Git LFS or paid add-ons if you want to avoid usage-based charges.
