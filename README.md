# shopping

Ananya's link-in-bio shop. Followers tap the bio link, type the look number from a reel, and buy the item on Amazon.

This is a static site with no build step and no backend.

```
index.html        page structure
css/style.css     design
js/products.js    profile and products  ← the only file you normally edit
js/app.js         search, filters, colour picker, detail sheet, share
images/           your own product images (3:4 portrait works best)
```

## Add a product
Open `js/products.js` and copy a product block. Each product has:
- `code`: the look number shown in the reel
- `link`: your Amazon affiliate link
- `image`: your own image

You can also give each colour its own `image` and `link`. Choosing that swatch then switches both.

## Link straight to a look
- `https://<your-subdomain>/#101`
- `https://<your-subdomain>/?look=101`

Either link scrolls to Look 101 and opens its detail sheet.

## Preview in Codespaces
```
python3 -m http.server 8000
```
Then open the forwarded port 8000.

## Publish on GitHub Pages with your subdomain
1. Go to Settings → Pages → Source: Deploy from a branch → `main` / root.
2. Under Custom domain, enter `ssoft.<your-domain>`. GitHub creates a `CNAME` file for you.
3. At your DNS provider, add a CNAME record: name `ssoft`, value `swapnilmeshram19.github.io`.
4. Once DNS has propagated, tick "Enforce HTTPS".

## Amazon Associates notes
- Use SiteStripe links that carry your tag.
- Don't copy product images from Amazon. Use your own renders.
- Prices are intentionally not shown, because Amazon prices change and must not be displayed stale.
