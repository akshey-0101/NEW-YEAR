# New Year Gift — Name & Gender Version 🎁

Visitors enter their name and choose Male or Female. The page then shows the matching greeting, message, song and video/photo set. The name and gender are processed in the visitor's browser and are not sent to a server or saved by this static website.

## Add your own videos, photos and songs

1. Put your files inside the `assets` folder.
2. Open `script.js`.
3. Edit the `CONTENT` object near the top.

Example for the male profile:

```js
male: {
  greeting: "Happy New Year, {name}!",
  message: "Your personal message goes here, {name}.",
  music: "assets/male-song.mp3",
  memories: [
    { type: "video", src: "assets/male-video.mp4", caption: "A message for you" },
    { type: "image", src: "assets/male-photo.jpg", caption: "A special memory" }
  ]
}
```

Do the same under `female` for the other experience. Supported video formats commonly include MP4 (H.264); photos can be JPG, PNG or WebP; music can be MP3. Keep filenames simple and match the paths exactly.

## Publish using GitHub Pages

1. Create a **public** repository on GitHub.
2. Upload `index.html`, `style.css`, `script.js`, `README.md` and the entire `assets` folder.
3. Open repository **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, branch `main`, folder `/(root)`, then Save.
5. Wait for the published Pages URL and share the same URL with your friends. Each visitor chooses their own name and gender.

## Important

- The name and gender are only used in the visitor's browser to select the content. This version does not collect or store submissions.
- Anyone can access files in a public GitHub repository. Do not upload private or sensitive media.
- Sound playback starts after the visitor submits the form, subject to browser rules. Browsers or power-saving settings may pause audio in background tabs.
- Include an accessible and respectful choice for visitors who do not wish to select either option if you want broader inclusivity. This starter version offers Male and Female as requested.
- Use media you own or have permission to share. GitHub has file-size limits; compress large videos before uploading.
