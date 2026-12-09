# Ensulo: release builds

The built files of Ensulo, the 404 page of ripplesfromthewell.org. This repository holds the
release builds only: the source code is not published here.

Each release is a tag, `vX.Y.Z`. The page loads one file from it through jsDelivr, with the
integrity hash of that file, and the browser loads the rest of `dist/` from beside it:

    https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/ensulo@vX.Y.Z/dist/ensulo.js

A tag is never moved or reused, so a version always serves the same bytes.

This commit is v0.9.10:

    https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/ensulo@v0.9.10/dist/ensulo.js
    integrity sha384-ST2NJPmCxpC90osiA9P5RdD7rFftV5FGOV9vDpI325sh3Tkl8nI0/Bol6yiP/yj6

Third-party material and its licences: `THIRD-PARTY-NOTICES.txt`.
