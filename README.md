# Solitaire 2.0

# Releases

The latest version can be downloaded for desktop [here](https://github.com/sifzerda/nx-solitaire/releases/tag/v1.2)

## Table of Contents

- [Description](#description)
- [Badges](#badges)
- [Visuals](#visuals)
- [Installation](#installation)
- [Tech](#tech)
- [Support](#support)
- [Contributing](#contributing)
- [Authors and Acknowledgment](#authors-and-acknowledgment)
- [License](#license)
- [Project Status](#project-status)
- [Tests](#tests)
- [Tasks](#tasks)

## Description

This is a rebuild and refactor of my first fullstack minesweeper game into a serverless Next.js app, using a zustand store. The database of users was removed and styling was enhanced. I created a first attempt with react-dnd, and then optimized by removing dnd and switching to a DOM-based Pointer Event system.

## Badges

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT) 

![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E) ![GitHub](https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white) ![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white) ![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white) ![ESLint](https://img.shields.io/badge/ESLint-4B3263?style=for-the-badge&logo=eslint&logoColor=white) ![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB) ![Zustand](https://img.shields.io/badge/Zustand-000000?style=for-the-badge&logo=react) ![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white) ![Next JS](https://img.shields.io/badge/Next-black.svg?style=for-the-badge&logo=next.js&logoColor=white) ![Rust](https://img.shields.io/badge/rust-%23000000.svg?style=for-the-badge&logo=rust&logoColor=white) ![Tauri](https://img.shields.io/badge/tauri-%2324C8DB.svg?style=for-the-badge&logo=tauri&logoColor=%23FFFFFF) ![Kotlin](https://img.shields.io/badge/kotlin-%237F52FF.svg?style=for-the-badge&logo=kotlin&logoColor=white)

## Visuals

This app has been deployed to Vercel. Visit the site: [Solitaire Next.js](https://nx-solitaire.vercel.app/)

![pic1](https://github.com/user-attachments/assets/952b1607-ce61-4d80-8d27-2fe27363115a)
![pic2](https://github.com/user-attachments/assets/3f3b9608-ea93-4a2e-aff1-ff7d98ccce18)

## Installation

Play through app site, no installation required. Download exe on site through download link. Otherwise clone into local machine and open on IDE:

```bash
# clone the repo
git clone https://github.com/sifzerda/nx-solitaire.git

# move into directory
cd nx-solitaire

# install dependencies
npm install

# run server
npm run start
```

```bash
# make your folder a zip

$files = Get-ChildItem -Force | Where-Object {
    $_.Name -notin @(
        "node_modules",
        ".git",
        "dist",
        "release",
        "build",
        "coverage",
        ".vite",
        ".env",
        ".env.local"
    )
}

Compress-Archive -Path $files.FullName -DestinationPath "$HOME\Downloads\myReactApp.zip" -Force

# for Next

$files = Get-ChildItem -Force | Where-Object {
    $_.Name -notin @(
        "node_modules",
        ".git",
        ".next",
        ".turbo",
        ".vercel",
        "dist",
        "release",
        "build",
        "out",
        "coverage",
        ".vite"
    ) -and $_.Name -notlike ".env*"
}

Compress-Archive -Path $files.FullName -DestinationPath "$HOME\Downloads\myNextApp.zip" -Force

# this will put the zip in your Downloads folder
# assuming the pathname is correct

## bundle application

$destination = ".\public\Solitaire.exe"
$backup = Join-Path $env:TEMP "Solitaire-$([guid]::NewGuid()).exe"

if (Test-Path $destination) {
    Move-Item $destination $backup
}

try {
    npm run tauri -- --no-bundle

    if ($LASTEXITCODE -ne 0) {
        throw "Tauri build failed."
    }

    Copy-Item ".\src-tauri\target\release\app.exe" $destination -Force

    if (Test-Path $backup) {
        Remove-Item $backup
    }

    Write-Host "Solitaire.exe successfully rebuilt." -ForegroundColor Green
}
catch {
    if (Test-Path $backup) {
        Move-Item $backup $destination -Force
    }

    throw
}

## rename and move .exe into public folder for downloads
Copy-Item ".\src-tauri\target\release\app.exe" ".\public\Solitaire.exe" -Force

## test .exe
Start-Process ".\public\Solitaire.exe"
```

## Tech

- Next.js App Router
- custom dnd
- State management: Zustand, Immer
- useMemo
- fireworks.js react package [here](https://www.npmjs.com/package/@fireworks-js/react?activeTab=code)
- Vercel
- Rust
- Tauri
- Jest 

## Support

For support, users can contact me through my portfolio contact form: [here](https://next-portfolio-sifzerdas-projects.vercel.app/contact)

## Contributing

Any contributions you make are greatly appreciated.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement". 
1.	Fork the Project
2.	Create your Feature Branch (git checkout -b feature/NewFeature)
3.	Commit your Changes (git commit -m 'Add some NewFeature')
4.	Push to the Branch (git push origin feature/NewFeature)
5.	Open a Pull Request

## Authors and acknowledgment

The author acknowledges and credits those who have contributed to this project, including:

- [fireworks-js](https://github.com/crashmax-dev/fireworks-js)

## License

Distributed under the MIT License. See LICENSE.txt for more information.

## Project status

This project is complete. 

## Tests

3 tests in Jest:

- Page: renders page and checks buttons work
- Playthrough: runs game and checks pre-arranged win possible
- Solitaire: runs through game operations

## Tasks:

- [x] restart/redraw game
- [x] win screen, move count, time taken.
- [x] restyle stockpile reset btn
- [x] fix up GUI for pointer event system
- [x] undo move, hint
- [x] when a column is empty, is collapses - make sure they don't
- [x] currently can dnd out anywhere in tableau column, needs fix
- [x] add rust and tauri
- [x] optimize winscreen

## Card rendering performance

The game route is statically rendered with three image preload hints (the face atlas, card back and board texture). The first deal is revealed together once those assets have loaded and decoded. All 52 faces share the same atlas, including stock cards, tableau flips, foundations and drag previews; New Game does not reload artwork. If startup artwork fails, Retry reloads only unsuccessful assets.

The original WebP card artwork remains in `public/cards`. The generated high-density artwork uses 288 × 418 face tiles. To regenerate the atlas and its manifest after replacing source artwork, install ImageMagick 7 and run:

```bash
node scripts/build-card-atlas.mjs
```

Keep the generated manifest and assets together in commits. The generator uses WebP quality 90 for the runtime copies; original card files are not altered. If deploying new artwork to caches with long lifetimes, update both atlas/back filenames and the CSS back URL together.

Verification:

```bash
npm ci
npm test -- --runInBand
npm run build
```

For a real Windows/Tauri performance check, rebuild the app with `npm run tauri`. The previously committed `public/Solitaire.exe` is an unchanged distribution download, not a rebuilt executable.
