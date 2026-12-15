# Folio

Folio turns a project made of separate files into one PDF you can hand in.

Add pictures, a Word write-up, and any PDFs. Put them in reading order — the top of the list is the first page — and download a single PDF. The files stay in your browser. Nothing is uploaded.

## What you can add

- Pictures: JPG, PNG, WEBP, GIF, BMP, TIFF, SVG, up to 40 MB each
- Word documents: `.docx`, up to 40 MB each
- PDFs up to 400 MB each, including files over 80 MB

A few large PDFs can be combined in one go, up to 1 GB altogether. Each PDF is copied in whole, one file at a time, in the background, so the page stays responsive. The download is about as large as the files you added. The browser still needs spare memory for a few large files at once. Close other tabs if it runs out of memory.

Older Word files (`.doc`) need to be opened and saved as Word Document (`.docx`) first. HEIC photos from an iPhone need to be exported as JPG first.

## Run it locally

```bash
npm install
npm run dev
```

Open the address printed in the terminal.

## Scripts

- `npm run dev` — start the app
- `npm run build` — production build
- `npm test` — check file rules, Word reading, page layout, and PDF order
- `npm run lint` — lint

## Word files

A Word file keeps the formatting it was saved with: fonts, colours, alignment, tables, headers, footers, and pictures. Text boxes and a few unusual decorations can still look simpler than they do in Word.

Pictures are placed on the page with [Noto Serif](https://fonts.google.com/noto/specimen/Noto+Serif) and [Noto Sans Devanagari](https://fonts.google.com/noto/specimen/Noto+Sans+Devanagari), both under the SIL Open Font License. Copies of the license are in `public/fonts`.
