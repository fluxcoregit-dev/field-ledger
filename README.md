# Folio

Folio turns a project made of separate files into one PDF you can hand in.

Add pictures, a Word write-up, and any PDFs. Put them in reading order — the top of the list is the first page — and download a single PDF. The files stay in your browser. Nothing is uploaded.

## What you can add

- Pictures: JPG, PNG, WEBP, GIF, BMP, TIFF, SVG
- Word documents: `.docx`
- PDFs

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

Headings, paragraphs, lists, tables, and pictures are kept and set on A4 pages. The pages will not match Microsoft Word exactly. Headers, footers, and text boxes are left out.

The document fonts are [Noto Serif](https://fonts.google.com/noto/specimen/Noto+Serif) and [Noto Sans Devanagari](https://fonts.google.com/noto/specimen/Noto+Sans+Devanagari), both under the SIL Open Font License. Copies of the license are in `public/fonts`.
