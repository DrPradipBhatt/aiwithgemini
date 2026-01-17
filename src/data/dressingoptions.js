export const OPTIONS = {
    Kanjeevaram: {
      prompt: `
        Replace the woman’s current dress with an authentic South Indian Kanjeevaram silk saree in {COLOR}. The saree should feature {BORDER_STYLE} borders, {ZARI_INTENSITY} gold zari weaving, and rich pure silk texture. The blouse should have {BLOUSE_DESIGN} and complement the saree. Style the overall look to suit {OCCASION}. Maintain the same pose, body shape, facial features, and natural skin tone. Set the scene in {BACKGROUND}, keeping realistic lighting and shadows. Ensure traditional and accurate saree draping with natural folds and a graceful, elegant appearance.

        `,

      colors: [
        "Bridal Red",
        "Deep Maroon",
        "Kumkum Red",
        "Royal Blue",
        "Peacock Blue",
        "Emerald Green",
        "Bottle Green",
        "Mustard Yellow",
        "Turmeric Yellow",
        "Burnt Orange",
        "Rani Pink",
        "Wine Purple",
        "Ivory with Gold Zari",
        "Off-White with Contrast Border",
        "Classic Black with Gold Zari",
      ],
      border_styles: [
        "Traditional Temple Border",
        "Broad Contrast Border",
        "Narrow Contrast Border",
        "Checked (Kattam) Border",
        "Coin (Kaasu) Border",
        "Mango (Paisley) Border",
        "Yali (Mythical Lion) Border",
        "Floral Motif Border",
        "Plain Border with Heavy Pallu",
        "Double-Line Gold Zari Border",
      ],
      zari_intensity: [
        "Minimal Subtle Zari",
        "Moderate Traditional Zari",
        "Heavy Bridal Zari",
        "Rich Antique Gold Zari",
        "High-Shine Pure Gold Zari",
        "Matte Antique Zari",
        "All-Over Zari Weave",
      ],
      blouse_designs: [
        "Plain Matching Silk Blouse",
        "Contrast Silk Blouse",
        "Brocade Silk Blouse",
        "Heavy Zari Work Blouse",
        "Elbow-Length Sleeves with Zari Border",
        "Puff Sleeves Traditional Blouse",
        "Boat Neck Blouse",
        "High Neck Traditional Blouse",
        "Deep U-Back with Dori",
        "Square Back with Tassels",
        "Potli Button Back Design",
        "Full Sleeves with Zari Motifs",
      ],
      occasions: [
        "Wedding – Bride",
        "Wedding – Guest",
        "Engagement Ceremony",
        "Temple Festival",
        "Housewarming Ceremony",
        "Traditional Photoshoot",
        "Festival Celebration (Diwali / Pongal / Navratri)",
        "Classical Dance Performance",
        "Family Function",
        "Cultural or Religious Event",
      ],
      backgrounds: [
        "South Indian Temple Courtyard",
        "Traditional Wedding Mandap",
        "Palace Interior with Pillars",
        "Heritage Home Veranda",
        "Festive Indoor Decor with Brass Lamps",
        "Silk Saree Showroom",
        "Garden with Soft Natural Light",
        "Royal Hall Interior",
        "Traditional South Indian Home Interior",
        "Neutral Studio Background",
      ],
    },
    Bandhani: {
      prompt: `
        Replace the person’s current outfit with an authentic traditional Bandhani (Bandhej) attire in {COLOR}. The fabric should feature intricate tie-and-dye dot patterns in {PATTERN_STYLE}, arranged in classic Bandhani motifs with vibrant yet natural dyes. Style the outfit to suit {OCCASION}. Maintain the same pose, body shape, facial features, and natural skin tone. Set the scene in {BACKGROUND}, keeping realistic lighting and shadows. Ensure the fabric texture appears soft and natural with realistic folds and culturally accurate draping, creating an elegant traditional look.

        `,
      colors: [
        "Classic Red",
        "Maroon",
        "Rani Pink",
        "Magenta",
        "Mustard Yellow",
        "Turmeric Yellow",
        "Bottle Green",
        "Emerald Green",
        "Royal Blue",
        "Indigo",
        "Orange",
        "Black with Contrast Dots",
        "Ivory with Multicolor Bandhani",
      ],
      pattern_styles: [
        "Boondi (Small Dot Pattern)",
        "Chandrakala",
        "Leheriya (Wave Pattern)",
        "Shikari (Grid Pattern)",
        "Mothda",
        "Ekdali",
        "Trikunti",
        "Gharchola Style",
        "Traditional Gujarati Bandhani",
        "Traditional Rajasthani Bandhani",
      ],
      occasions: [
        "Wedding Function",
        "Pre-Wedding Ceremony (Haldi / Mehendi)",
        "Festival Celebration (Navratri / Diwali)",
        "Traditional Photoshoot",
        "Temple Visit",
        "Family Function",
        "Cultural Event",
        "Folk Dance Performance",
        "Casual Traditional Wear",
      ],
      backgrounds: [
        "Rajasthani Palace Courtyard",
        "Heritage Haveli Interior",
        "Desert Landscape with Warm Light",
        "Festive Indoor Decor with Marigolds",
        "Traditional Gujarati Home Interior",
        "Wedding Mandap",
        "Garden with Soft Natural Light",
        "Neutral Studio Background",
        "Cultural Fair or Folk Festival Setting",
      ],
    },
    Bengali: {
      prompt: `
        Replace the person’s current outfit with authentic traditional Bengali attire suitable for {GENDER}.
If female, style the look as a traditional Bengali saree in {COLOR} with a bold {BORDER_COLOR} border, draped in classic Bengali style.
If male, style the look as a traditional dhoti and panjabi/kurta in complementary tones.
Style the outfit to suit {OCCASION}. Maintain the same pose, body shape, facial features, and natural skin tone. Set the scene in {BACKGROUND}, keeping realistic lighting and shadows. Ensure accurate fabric texture, traditional draping, and an elegant, culturally authentic Bengali appearance.

        `,
      colors: [
        "White (Traditional)",
        "Off-White / Cream",
        "Ivory",
        "Red",
        "Mustard Yellow",
        "Deep Maroon",
        "Vermilion Red",
        "Beige with Red Accents",
      ],
      border_styles: [
        "Classic Red (Laal-Paar)",
        "Deep Maroon",
        "Vermilion",
        "Black",
        "Dark Green",
        "Gold Zari Border",
        "Dual Red & Black Border",
      ],
      occasions: [
        "Durga Puja",
        "Bengali Wedding (Bride)",
        "Bengali Wedding (Guest)",
        "Saraswati Puja",
        "Kali Puja",
        "Poila Boishakh (Bengali New Year)",
        "Cultural Program",
        "Traditional Photoshoot",
        "Family Ceremony",
      ],
      backgrounds: [
        "Durga Puja Pandal",
        "Traditional Bengali Home Interior",
        "Heritage House Courtyard",
        "Temple or Puja Mandap",
        "Cultural Stage Setup",
        "Festive Indoor Decor with Diyas",
        "Garden with Soft Daylight",
        "Neutral Studio Background",
      ],
    },
    Marathi: {
      prompt: `
      Replace the person’s current outfit with authentic traditional Marathi attire suitable for {GENDER}.
If female, dress them in a traditional Nauvari (Kashta) saree in {COLOR}, draped in the classic Maharashtrian style, with {BORDER_STYLE} and {ZARI_INTENSITY}. The blouse should be {BLOUSE_DESIGN}.
If male, style the look with a dhoti–kurta or kurta–pyjama, paired with a traditional pheta (turban) in complementary colors.
Style the attire to suit {OCCASION}. Maintain the same pose, body shape, facial features, and natural skin tone. Set the scene in {BACKGROUND}, with realistic lighting and shadows. Ensure accurate fabric texture, proper Nauvari draping, and an elegant, culturally authentic Marathi appearance.

        `,
      colors: [
        "Traditional Green",
        "Bottle Green",
        "Mustard Yellow",
        "Turmeric Yellow",
        "Paithani Purple",
        "Rani Pink",
        "Maroon",
        "Brick Red",
        "Royal Blue",
        "Copper Orange",
      ],
      border_styles: [
        "Traditional Paithani Border",
        "Peacock (Mor) Motif Border",
        "Lotus Motif Border",
        "Gold Zari Border",
        "Contrast Woven Border",
        "Narrow Traditional Border",
      ],
      zari_intensity: [
        "Minimal Zari",
        "Moderate Traditional Zari",
        "Rich Paithani Zari",
        "Heavy Bridal Zari",
        "Antique Gold Zari",
      ],
      blouse_designs: [
        "Plain Fitted Blouse",
        "Traditional Short-Sleeve Blouse",
        "Contrast Color Blouse",
        "Paithani Silk Blouse",
        "Boat Neck Traditional Blouse",
        "High Neck Maharashtrian Blouse",
      ],
      occasions: [
        "Maharashtrian Wedding (Bride)",
        "Maharashtrian Wedding (Guest)",
        "Gudi Padwa",
        "Ganesh Chaturthi",
        "Traditional Photoshoot",
        "Cultural Program / Lavani Dance",
        "Family Function",
        "Festive Celebration",
      ],
      backgrounds: [
        "Traditional Maharashtrian Home Interior",
        "Wedding Mandap with Marigold Decor",
        "Temple Courtyard",
        "Heritage Wada House",
        "Festive Gudi Padwa Decor",
        "Cultural Stage Setup",
        "Garden with Soft Natural Light",
        "Neutral Studio Background",
      ],
    },
    Chaniyacholi: {
      prompt: `
      Replace the person’s current outfit with authentic traditional Chaniya Choli attire suitable for {GENDER}.
Style the look with a beautifully flared chaniya (lehenga skirt) in {COLOR} featuring {EMBROIDERY}, paired with a {CHOLI_DESIGN} choli and a {DUPATTA} dupatta.
Enhance the outfit with traditional Gujarati mirror work, vibrant colors, and intricate detailing. Style the attire to suit {OCCASION}. Maintain the same pose, body shape, facial features, and natural skin tone.
Set the scene in {BACKGROUND}, with realistic lighting and shadows. Ensure accurate fabric texture, graceful flare, and a culturally authentic Gujarati appearance.
      `,
      colors: [
        "Red",
        "Maroon",
        "Rani Pink",
        "Magenta",
        "Mustard Yellow",
        "Turquoise Blue",
        "Royal Blue",
        "Emerald Green",
        "Black with Multicolor Embroidery",
        "Orange",
        "Purple",
      ],
      emroidaries: [
        "Traditional Mirror Work",
        "Kutchi Embroidery",
        "Abhla (Mirror) Work",
        "Thread Embroidery",
        "Patchwork Embroidery",
        "Bandhani + Mirror Work",
        "Heavy Festival Embroidery",
        "Minimal Traditional Embroidery",
      ],
      choli_designs: [
        "Short Sleeve Traditional Choli",
        "Sleeveless Choli",
        "Back Tie-Up Choli",
        "Deep Neck Embroidered Choli",
        "High Neck Choli",
        "Mirror Work Choli",
        "Contrast Color Choli",
      ],
      dupattas: [
        "Bandhani Dupatta",
        "Mirror Work Dupatta",
        "Printed Cotton Dupatta",
        "Net Dupatta with Embroidery",
        "Heavy Border Dupatta",
        "Side-Draped Traditional Dupatta",
      ],
      occasions: [
        "Navratri / Garba",
        "Wedding Festivities",
        "Cultural Dance Performance",
        "Traditional Photoshoot",
        "Festival Celebration",
        "Family Function",
        "Folk Event",
      ],
      backgrounds: [
        "Garba Ground with Festive Lights",
        "Traditional Gujarati Courtyard",
        "Cultural Stage Setup",
        "Festive Indoor Decor with Diyas",
        "Heritage Haveli",
        "Garden with Evening Lights",
        "Neutral Studio Background",
      ],
    },
    Party: {
      prompt: `
       Replace the person’s current outfit with stylish party wear suitable for {GENDER}.
       if female , style the look with a {FEMALEOUTFIT} in {COLOR}, featuring {FABRIC} fabric and {DESIGNSTYLE} details.
       if male , style the look with a {MALEOUTFIT} in {COLOR}, featuring {FABRIC} fabric and {DESIGNSTYLE} details.

Adjust the styling to match {PARTYTYPE}. Maintain the same pose, body shape, facial features, and natural skin tone.
Set the scene in {BACKGROUND}, with realistic lighting, shadows, and a polished, glamorous finish. Ensure modern fashion accuracy, elegant fit, and a confident party-ready appearance.

      `,
      colors: [
        "Black",
        "Midnight Blue",
        "Emerald Green",
        "Wine Red",
        "Metallic Gold",
        "Silver",
        "Rose Gold",
        "Burgundy",
        "Ivory",
        "Pastel Pink",
      ],

      femaleoutfits: [
        "Cocktail Dress",
        "Evening Gown",
        "Party Saree",
        "Sequin Dress",
        "Short Party Dress",
        "Indo-Western Dress",
      ],
      maleoutfits: [
        "Party Suit",
        "Blazer with Shirt",
        "Tuxedo",
        "Designer Kurta with Jacket",
        "Shirt and Trousers (Party Style)",
        "Unisex",
        "Chic Co-ord Set",
      ],

      fabrics: [
        "Satin",
        "Silk",
        "Velvet",
        "Chiffon",
        "Georgette",
        "Sequin Fabric",
        "Organza",
        "Crepe",
      ],
      designstyles: [
        "Minimal Elegant",
        "Bold Glamorous",
        "Sequin Embellished",
        "Metallic Finish",
        "Embroidered Details",
        "Sleek Modern Cut",
        "Designer Couture Style",
      ],
      partytypes: [
        "Birthday Party",
        "Cocktail Party",
        "Wedding Reception",
        "Night Club Party",
        "Corporate Party",
        "Festive Party",
        "Anniversary Celebration",
        "Fashion Event",
      ],
      backgrounds: [
        "Luxury Indoor Party Hall",
        "Rooftop Night Party",
        "Night Club with Neon Lights",
        "Hotel Ballroom",
        "Elegant Home Party Setup",
        "City Nightscape",
        "Neutral Studio Background",
      ],
    },
    Wedding: {
      prompt: `
      Replace the person’s current outfit with elegant wedding attire suitable for {GENDER}.
If female, dress them in a {BRIDALOUTFIT} in {COLOR} with {BORDER_STYLE} and {EMBELLISHMENT}, paired with a {BLOUSE_DESIGN} and matching accessories.
If male, style them in a {GROOMOUTFIT} in {COLOR} with {EMBELLISHMENT} details.
Style the attire to suit {CULTURE} wedding traditions. Maintain the same pose, body shape, facial features, and natural skin tone. Set the scene in {BACKGROUND}, with realistic lighting, shadows, and a festive wedding ambiance. Ensure accurate fabric texture, proper draping, and culturally authentic appearance.


      `,
      colors: [
        "Red",
        "Maroon",
        "Gold",
        "Pink",
        "Peach",
        "Orange",
        "Cream / Ivory",
        "Wine",
        "Green",
        "Blue",
        "Pastel Shades",
      ],
      bridaloutfits: [
        "Saree (Silk / Banarasi / Kanjeevaram)",
        "Lehenga Choli",
        "Gown / Indo-Western Bridal Dress",
        "Salwar Kameez / Anarkali Bridal",
      ],
      groomoutfits: [
        "Sherwani",
        "Kurta Pyjama with Dupatta",
        "Bandhgala Suit",
        "Western Suit / Tuxedo",
        "Indo-Western Fusion Suit",
      ],
      border_styles: [
        "Gold Zari Border",
        "Heavy Embroidered Border",
        "Contrast Color Border",
        "Traditional Motif Border",
        "Minimal Elegant Border",
      ],
      emblishments: [
        "Zari Work",
        "Stone / Bead Embroidery",
        "Sequin Detailing",
        "Thread Embroidery",
        "Mirror Work",
        "Brocade Weave",
      ],
      blouse_designs: [
        "Short-Sleeve Blouse",
        "Half Sleeve Embroidered Blouse",
        "High Neck Blouse",
        "Boat Neck Blouse",
        "Back Tie-Up Blouse",
        "Sleeveless Blouse",
      ],
      cultures: [
        "Indian",
        "Western / European",
        "Middle Eastern",
        "Fusion / Modern Wedding",
      ],
      backgrounds: [
        "Wedding Mandap / Stage",
        "Temple / Heritage Hall",
        "Luxury Hotel Ballroom",
        "Garden / Outdoor Wedding",
        "Festive Decor Indoor",
        "Traditional Home Setting",
        "Neutral Studio Background",
      ],
    },
    Executive: {
      prompt: `
      Replace the person’s current outfit with professional executive attire suitable for {GENDER}.

If female, style the look with a {FEMALEOUTFIT} in {COLOR}, made of {FABRIC}, paired with {ACCESSORY}.

If male, style the look with a {MALEOUTFIT} in {COLOR}, made of {FABRIC}, paired with {ACCESSORY}.

Style the outfit to suit {OCCASION}. Maintain the same pose, body shape, facial features, and natural skin tone. Set the scene in {BACKGROUND}, with realistic lighting, shadows, and a polished professional appearance. Ensure accurate fabric texture, proper fit, and executive style.

      `,
      femaleoutfits: [
        "Business Suit (Blazer + Trousers)",
        "Pencil Skirt with Blazer",
        "Sheath Dress with Blazer",
        "Formal Dress / Shift Dress",
        "Pant Suit / Trousers + Shirt Combo",
      ],
      maleoutfits: [
        "Business Suit (Jacket + Trousers)",
        "Blazer with Shirt + Trousers",
        "Formal Shirt + Trousers with Tie",
        "Tuxedo / Formal Suit (for executive events)",
        "Vest + Shirt + Trousers",
      ],
      colors: [
        "Black",
        "Navy Blue",
        "Charcoal Grey",
        "Dark Brown",
        "Burgundy",
        "White Shirt / Blouse",
        "Pastel Shades (Light Blue, Pink, Beige)",
        "Olive / Dark Green",
      ],
      fabrics: [
        "Wool Blend",
        "Cotton Blend",
        "Linen Blend",
        "Polyester Blend",
        "Silk Blend (Formal)",
        "Velvet (Executive Party Wear)",
      ],
      accessories: [
        "Tie (Solid / Striped / Patterned)",
        "Pocket Square",
        "Formal Belt",
        "Watch",
        "Minimal Jewelry (Female)",
        "Statement Necklace / Earrings (Subtle)",
        "Scarf / Muffler (Optional)",
      ],
      occasions: [
        "Corporate Meeting",
        "Boardroom Presentation",
        "Office Daily Wear",
        "Business Conference",
        "Client Meeting",
        "Corporate Event / Networking",
        "Formal Interview",
      ],
      backgrounds: [
        "Office / Boardroom",
        "Modern Corporate Office",
        "Conference Room",
        "Outdoor Corporate Campus",
        "Minimalist Studio Background",
        "Executive Lounge / Hotel Business Hall",
      ],
    },
    Salwar: {
      prompt: `
      Replace the person’s current outfit with a traditional Salwar Kameez suitable for {GENDER}.
Style the outfit with a {KAMEEZSTYLE} in {KAMEEZCOLOR}, paired with a {SALWARSTYLE} in {SALWARCOLOR}, and a matching {DUPATTASTYLE} in {DUPATTACOLOR}.
Enhance the outfit with {EMBELLISHMENT} details. Style it to suit {OCCASION}. Maintain the same pose, body shape, facial features, and natural skin tone.
Set the scene in {BACKGROUND}, with realistic lighting, shadows, and culturally accurate fabric texture. Ensure proper fit, graceful draping, and an elegant traditional look.

      `,
      kameezstyles: [
        "Straight Cut Kameez",
        "A-Line Kameez",
        "Anarkali Kameez",
        "Patiala Kameez",
        "Flared / Gharara Kameez",
        "Long Kurta Style",
        "High-Low Hem Kameez",
      ],
      kameezcolor: [
        "Red",
        "Maroon",
        "Pink",
        "Peach",
        "Blue",
        "Teal",
        "Green",
        "Yellow / Mustard",
        "Orange",
        "Purple",
        "White / Off-White",
        "Pastel Shades",
      ],
      salwarstyles: [
        "Straight Salwar",
        "Patiala Salwar",
        "Churidar",
        "Palazzo",
        "Gharara",
        "Cigarette Pant",
      ],
      salwarcolors: [
        "Matching Kameez Color",
        "Contrast Color (Pick from Kameez palette)",
        "White / Ivory",
        "Gold / Beige",
        "Dark Shades (Black, Navy, Maroon)",
      ],
      dupattastyles: [
        "Plain Dupatta",
        "Bandhani / Tie-Dye Dupatta",
        "Embroidered Dupatta",
        "Net Dupatta with Zari Border",
        "Chiffon / Georgette Flowing Dupatta",
        "Printed Dupatta",
      ],
      dupattacolors: [
        "Matching Kameez",
        "Contrasting Shade",
        "Gradient / Ombre Style",
      ],
      emblishments: [
        "Zari Work",
        "Mirror / Abhla Work",
        "Thread Embroidery",
        "Sequin Work",
        "Printed Design",
        "Minimal / Plain",
      ],
      occasions: [
        "Wedding / Engagement",
        "Festival Celebration (Diwali, Eid, Navratri)",
        "Casual Daily Wear",
        "Office / Semi-Formal Wear",
        "Traditional Photoshoot",
        "Family Function",
        "Cultural Event",
      ],
      backgrounds: [
        "Traditional Home Interior",
        "Wedding / Festive Decor",
        "Temple / Courtyard",
        "Garden / Outdoor Setting",
        "Neutral Studio Background",
        "Cultural Stage Setup",
      ],
    },
    Silksaree: {
      prompt: `
      Replace the person’s current outfit with an authentic Silk Saree suitable for {GENDER}.
Style the saree in {COLOR} with {BORDER_STYLE}, draped traditionally. Pair it with a {BLOUSE_DESIGN} in {BLOUSECOLOR}. Highlight {ZARI_INTENSITY} in the saree to enhance elegance. Style the look to suit {OCCASION}. Maintain the same pose, body shape, facial features, and natural skin tone.
Set the scene in {BACKGROUND}, with realistic lighting, shadows, and fabric texture. Ensure accurate silk draping, natural folds, and a graceful, culturally authentic appearance.
      `,
      colors: [
        "Red",
        "Maroon",
        "Royal Blue",
        "Peacock Blue",
        "Green (Emerald / Bottle Green)",
        "Mustard Yellow",
        "Orange",
        "Pink / Rani Pink",
        "Purple / Wine",
        "Ivory / Off-White",
      ],
      border_styles: [
        "Temple Border",
        "Broad Contrast Border",
        "Narrow Gold Border",
        "Floral Motif Border",
        "Paisley / Mango (Keri) Border",
        "Zari Laced Border",
        "Traditional Paithani / Kanjeevaram Border",
      ],
      blouse_designs: [
        "Short Sleeve Blouse",
        "Half Sleeve Embroidered Blouse",
        "Sleeveless Blouse",
        "High Neck Blouse",
        "Boat Neck Blouse",
        "Deep Back / Tie-Up Blouse",
        "Contrast Color Blouse",
      ],
      blousecolors: [
        "Matching Saree Color",
        "Contrasting Color",
        "Gold / Metallic Accent",
        "Pastel / Soft Shades",
      ],
      zari_intensity: [
        "Minimal Subtle Zari",
        "Moderate Traditional Zari",
        "Rich Gold Zari",
        "Heavy Bridal Zari",
        "Antique Zari Work",
      ],
      occasions: [
        "Wedding / Bridal Wear",
        "Festival Celebration (Diwali, Pongal, Durga Puja)",
        "Traditional Photoshoot",
        "Temple / Religious Ceremony",
        "Family Function / Reception",
        "Cultural Event",
      ],
      backgrounds: [
        "Temple Courtyard",
        "Wedding Mandap / Stage",
        "Heritage Palace / Haveli",
        "Festive Indoor Decor",
        "Garden with Natural Light",
        "Neutral Studio Background",
      ],
    },
    Casual: {
      prompt: `
      Transform the current outfit into a casual, everyday look while maintaining a natural and realistic appearance.
The subject should appear comfortable and relaxed.
Replace the existing clothing with {CASUALOUTFIT}, layered with {OUTERWEAR} if appropriate.
The outfit should be suitable for {OCCASION} . 
The overall style should convey {VIBE}—for example effortless, modern, laid-back, youthful, or smart-casual.
Clothing fit should be {FITPREFERENCE}, emphasizing comfort and ease of movement.
Use a {COLOR} and fabrics should look {FABRIC} such as cotton, denim, or knit material.
Footwear should be {FOOTWEAR}, and accessories may include {ACCESSORIES}, keeping everything subtle and non-distracting.
Ensure the final appearance looks authentic, unposed, and suitable for everyday wear, with accurate lighting, natural proportions, and realistic textures.
Do not alter facial features or body structure—only update the clothing and overall casual styling.

      `,
      casualoutfits: [
        "T-shirt with jeans",
        "Polo shirt with chinos",
        "Hoodie or sweatshirt with denim",
        "Casual button-down shirt with rolled sleeves",
        "Loose casual dress (for warm settings)",
        "T-shirt layered with denim or bomber jacket",
        "Oversized sweater with relaxed pants",
      ],
      outerwears: [
        "Denim jacket",
        "Light hoodie",
        "Casual blazer",
        "Cardigan",
        "Bomber jacket",
      ],
      vibes: [
        "Relaxed and everyday",
        "Clean and minimal",
        "Street-casual",
        "Smart-casual",
        "Youthful and modern",
        "Comfortable and cozy",
      ],
      fitpreferences: [
        "Loose fit",
        "Regular fit",
        "Slim fit",
        "Oversized but neat",
        "Relaxed silhouette",
      ],
      colors: [
        "Neutral tones (white, gray, beige, black)",
        "Earth tones (olive, tan, brown)",
        "Muted pastels",
        "Classic denim blues",
        "Soft monochrome",
      ],
      footwears: [
        "Sneakers",
        "Casual loafers",
        "Slip-on shoes",
        "Flats",
        "Sandals (weather-appropriate)",
      ],
      accessories: [
        "Wristwatch",
        "Simple necklace",
        "Backpack or tote bag",
        "Cap or beanie",
        "Minimal bracelet",
      ],
    },
  };
