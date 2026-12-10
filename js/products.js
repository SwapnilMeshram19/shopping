/* =====================================================================
   Edit this file to change the profile and add products.
   ===================================================================== */

window.SITE = {
  name: "Ananya Deshpande",
  handle: "@ananya.deshpande",
  bio: "Everyday ethnic wear and haul picks. Every look from my reels is here.",
  avatar: "",                          // e.g. "images/avatar.jpg" — empty shows initials
  instagram: "https://instagram.com/",  // full profile URL
  youtube: "https://youtube.com/",      // full channel URL
  aiNote: "Ananya is an AI-generated creator. Outfit images are AI renders of real products."
};

/*
  One entry per product.

  code      Look number shown in the reel. Must be unique.
  title     Short product name.
  brand     Brand name.
  category  Used for the filter buttons.
  added     Date added, YYYY-MM-DD. Newest shows first.
  isNew     true shows a "New" tag.
  image     Default image, your own render of Ananya wearing it ("images/101.jpg").
            Leave "" to show a colour card instead.
  link      Default Amazon affiliate link (SiteStripe link with your tag).
  colors    Swatches. Each colour can have its own image and link;
            if left out, the product's default image/link is used.
*/
window.PRODUCTS = [
  {
    code: "101",
    title: "Printed viscose kurta, pant and dupatta set",
    brand: "GoSriKi",
    category: "Kurta sets",
    added: "2026-12-10",
    isNew: true,
    image: "",
    link: "https://amzn.in/d/0ftxzf9e",
    colors: [
      { name: "Bottle green",    hex: "#1f5a3a", image: "", link: "" },
      { name: "Chocolate brown", hex: "#4a2c1d", image: "", link: "" },
      { name: "Navy blue",       hex: "#1d2b57", image: "", link: "" },
      { name: "Peacock teal",    hex: "#16586a", image: "", link: "" },
      { name: "Wine plum",       hex: "#4f1a3a", image: "", link: "" }
    ]
  }

  /* Copy this block to add a product (keep the comma before it):
  ,{
    code: "102",
    title: "",
    brand: "",
    category: "Dresses",
    added: "2026-12-12",
    isNew: true,
    image: "images/102.jpg",
    link: "",
    colors: []
  }
  */
];
