# My bookshelf

A small, private book catalog that runs in the browser. Check whether you already own a book before you buy it, online or in a shop, and add new ones by title or barcode. It installs to the home screen, works offline, and has no server, account or build step.

## What it does

- **Check a book.** Tap the yellow search button and type or paste a title. You can paste a whole shop listing: prices, links and words like "preloved paperback" are ignored. Small typing slips and missing accents are fine. So are different spellings of an author: J.G. Farrell, JG Farrell and James Gordon Farrell count as one person.
- **Look it up online.** If a title isn't yours, look it up, then add it to your wanted list with the author and year filled in. Results you already own are marked.
- **Scan a barcode.** Use the barcode button inside the search box.
- **Add a book.** An ISBN fills in the title, author, year and call numbers, and picks the shelf where that author's other books are.
- **Keep a wanted list.** When you buy one, open it and choose **I bought it**.
- **Pick something to read.** On the Books screen, tap **Pick a book** and the app chooses one you own. Narrow it to fiction, nonfiction or one shelf. Tap **I've read it** and that book won't be picked again.
- **Keep a reading log.** Tap **Start reading** and **I finished it** on a book's page. **Reading log** on the Books screen lists what you finished, by year.
- **Manage shelves.** Add, rename, reorder and delete them.
- **Move between devices.** Use a backup file, or turn on sync.
- **See a different shelf each time.** The Books screen shows a random shelf of 5 to 9 books when you open it.
- **Dark by default.** Switch to light, or match your device, in Settings.

## Put it online

1. Create a **public** GitHub repository and upload every file in this folder.
2. Go to **Settings > Pages**, choose the **main** branch, and save.
3. Open the web address GitHub gives you, then choose **Install app** or **Add to Home Screen**.
4. In the app, tap the arrows at the top right of the Books screen to open **Settings**, then choose **Load backup** and pick your backup file (`my books.json`).

Don't upload your backup file. Anyone can read a public repository.

## Check a book while shopping online

- **Any device:** copy the title, open the app, tap the search button and paste.
- **Android:** once the app is installed, share a listing from the shop's app or your browser and choose **Bookshelf**. If you installed an earlier version and it isn't in the share list, remove the app from your home screen and install it again. Save a backup first.
  The app searches for the title the shop sends. If it only sends a link, the app reads the title, author or ISBN from the link when they're in it. Facebook posts and shortened links usually have none, so you'll see **That's only a link**; copy the title instead.
- **Computer:** open **Settings** in the app and drag **Do I own this?** to your bookmarks bar. On a shop page, select the book's title and click it. If you select nothing, it uses the page's title.

"You own it" means the title matches one of yours and nothing in the listing suggests another book. When it's less certain, the app asks "Is it this one?" and shows the author so you can decide. A translation or a retitled edition can be missed unless you fill in **Also known as** on the book.

## Shelves

Open the **Shelves** tab.

| To do this | Do this |
|---|---|
| Add a shelf | Tap **Add a shelf**. You can also pick **Add a new shelf** from the shelf list while adding a book. |
| Rename one | Tap the shelf's name and change the short name. Its books move with it. |
| Move a shelf in the list | Tap the shelf's name and change **Comes after**. |
| Reorder its books | Tap the shelf's name, then **Reorder books**. You can also open a book and tap **Reorder shelf**. |
| Show how full it is | Fill in **Books it holds**. |
| Delete one | Move its books first, then tap the shelf's name and **Delete**. |

**Short name** is the code shown beside each book, such as `4B` or `Case 7`. **Group** is the heading it sits under, such as `Cases`.

To move a book, open it, tap **Edit or move**, and choose another shelf.

## Reading log

- Tap **Start reading** when you begin and **I finished it** when you're done. Both use today's date.
- To log a book you read earlier, fix a date, or stop reading without finishing, open the book and tap **Reading dates**.
- Rereads are logged separately and each one counts.
- Books you gave away stay in the log. Deleting a book also deletes its dates.

## If a book goes missing

Search for its title. Search covers every book, including wanted ones and ones you gave away. If it isn't found, it was deleted. Open **Settings**, choose **Load backup**, and pick a backup that has it. The app lists any deleted books it finds there and asks whether to bring them back.

## Spines

The spines drawn in the app use colors and thicknesses read from photos of the real shelves. New books get an automatic color, and a thickness based on the page count when the lookup has one. To change either, open the book, tap **Edit or move**, and look under **More details**.

## Covers

Opening a book shows its cover when [Open Library](https://openlibrary.org) has one. The app looks by ISBN first, then by title and author, so a book without an ISBN may show another edition's cover. To hide a wrong one, tap **Edit or move** and change **Cover** under **More details**. Covers need a connection. If none is found, the app checks again after 30 days.

## Backup and sync

Books are stored in the browser on each device. Clearing the browser's data for this site erases them, so save a backup now and then or turn on sync.

**Sync** keeps one copy in a gist in your own GitHub account:

1. In GitHub, create a fine-grained personal access token. Under account permissions, give it **Gists: read and write** and nothing else.
2. On the first device, load your books, then paste the token in **Settings**.
3. On each other device, paste the token. Your books download by themselves.

Update the app on every device, so that all of them show new details such as reading dates.

The app syncs when it opens, when you come back to it, and shortly after each change. If the same book was edited on two devices, the later edit wins. The shelf list works the same way, but as a whole, so let one device finish syncing before you change shelves on another.

A secret gist is unlisted, not private: anyone with its link can read it. The token stays on your device. If you lose the device, delete the token in GitHub.

## Update the app

1. Unzip the new version.
2. In your GitHub repository, choose **Add file > Upload files**, drag in the new files, and commit. Files with the same name are replaced.
3. Wait a minute or two for GitHub to publish them.
4. On each device, open the app while online, leave it open for about 10 seconds, close it fully, then open it again.
5. Check the version number at the bottom of **Settings**.

Your books are not affected. If the old version stays, wait a few minutes and repeat step 4. Don't clear the site's data to force it, because that erases your books.

If you change the code yourself, also raise the number in `NAME` at the top of `sw.js`, and the version number shown in Settings in `index.html`.

## Where the details come from

The app asks [Open Library](https://openlibrary.org) first, then Google Books. Neither needs a key here. It only sends what you type when you choose **Look it up online**, press Enter on a title you don't own, or look up an ISBN. Opening a book also asks Open Library for its cover, using the ISBN or the title and author. Google Books often refuses requests without one, so treat it as a bonus. Local and older titles may not be found; the ISBN stays filled in and you type the rest.

## If something goes wrong

- **The camera doesn't open.** Allow camera access for the site, or choose **Use a photo**. The camera only works on the `https` address, not on a file opened from a folder.
- **A barcode won't scan.** Move closer, avoid glare, or type the number under it.
- **GitHub refused the token.** It may have expired. Turn sync off, then paste a new one.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app: page, styles and code |
| `sw.js` | Keeps the app available offline |
| `manifest.webmanifest`, `icon-*.png` | Name and icon for the home screen |
| `zxing.js` | Barcode reader for browsers without one built in |
| `instrument.woff2`, `oswald.woff2`, `baskerville.woff2` | Fonts |
| `LICENSES.txt` | Licenses for the barcode reader and fonts |

To run it on a computer: `python3 -m http.server` in this folder, then open `http://localhost:8000`.

## Backup format

```json
{
  "v": 1,
  "shelves": { "u": 1798000000000, "list": [{ "code": "4B", "theme": "British fiction", "group": "Level 4", "cap": 6 }] },
  "books": {
    "b128": { "title": "White noise", "author": "Don DeLillo", "year": 1985, "isbn": "0670803731", "kind": "F", "spot": "2C", "pos": 2, "status": "owned", "u": 1798000000000 }
  }
}
```

- `u` is the time of the last change, in milliseconds. Sync uses it to decide which copy is newer.
- `kind` is `F` or `NF`. `status` is `owned`, `want`, `spare` or `gone`.
- `spot` is a shelf's `code`, and `pos` is the book's place on it.
- `color` (such as `#c2402f`) and `pages` are optional and control how the spine looks.
- `cover` is `none` when you have hidden a wrong cover.
- `read` is `yes` for books you have read. `log` lists each finished read with its start (`s`) and finish (`e`) dates, and `start` is set while you are reading.
- A deleted book is kept as `{ "del": 1, "u": ... }` so the deletion reaches your other devices.
