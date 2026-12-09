# Ensulo: release builds

The built files of Ensulo, the 404 page of ripplesfromthewell.org. This repository holds the
release builds only: the source code is not published here.

Each release is a tag, `vX.Y.Z`. The page loads one file from it through jsDelivr, with the
integrity hash of that file, and the browser loads the rest of `dist/` from beside it:

    https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/ensulo@vX.Y.Z/dist/ensulo.js

A tag is never moved or reused, so a version always serves the same bytes.

This commit is v0.9.9:

    https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/ensulo@v0.9.9/dist/ensulo.js
    integrity sha384-/gZsSM2OrZl8GU0J+XetPz7OhXwtHtK6mmb8djJECj6AayQE6J/7OZumQu8BL4Cj

Third-party material and its licences: `THIRD-PARTY-NOTICES.txt`.
