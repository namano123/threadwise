const sources = {
  ftc: {label:'FTC fiber-label guide', url:'https://www.ftc.gov/business-guidance/resources/threading-your-way-through-labeling-requirements-under-textile-wool-acts'},
  ugafibers: {label:'UGA Extension · fiber types', url:'https://site.extension.uga.edu/textiles/textile-basics/fiber-types/'},
  ugaqualities: {label:'UGA Extension · fiber properties', url:'https://site.extension.uga.edu/textiles/textile-basics/understand-your-fibers/'},
  gwu: {label:'GW Textile Museum · natural fibers', url:'https://museum.gwu.edu/fiber'},
  unl: {label:'University of Nebraska · fiber properties', url:'https://ucanr.edu/sites/default/files/2016-03/235939.pdf'},
  eea: {label:'European Environment Agency · textiles and environment', url:'https://www.eea.europa.eu/en/analysis/publications/textiles-and-the-environment-the-role-of-design-in-europes-circular-economy-1'},
  microfibers: {label:'European Environment Agency · textile microfibers', url:'https://www.eea.europa.eu/en/analysis/publications/microplastics-from-textiles-towards-a-circular-economy-for-textiles-in-europe'},
  mmcf: {label:'Textile Exchange · manmade cellulosics', url:'https://textileexchange.org/manmade-cellulosics/'},
  hemp: {label:'Peer-reviewed review · hemp fiber processing', url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8911747/'},
  lyocell: {label:'Peer-reviewed study · lyocell fibrillation', url:'https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/j.1478-4408.2008.00138.x'}
};

const fibers = [
  {
    name:'Cotton', aliases:'cotton plant cellulose seed fiber', family:'Plant-based', teaser:'Familiar, absorbent, and used in everything from tees to denim.',
    feel:'Often soft and absorbent; many shoppers find it comfortable for tees, shirts, jeans, towels, and bedding. Hand and airflow change with yarn, knit or weave, weight, and finish.',
    wear:'Cotton fabrics can handle regular use, but some shrink, wrinkle, fade, or thin where rubbed. Lightweight or loosely built garments may develop fuzz, pilling, or holes; seams and fabric density matter.',
    impact:'Cotton is a plant fiber, but cultivation can use land, water, fertilizer, and pesticides; dyeing and finishing add further impacts. Irrigation, location, farming practice, energy, and wastewater treatment change the picture. “Natural” is not a product-level footprint.',
    label:'The fiber name indicates cotton content (and a U.S. label generally gives the percentage by weight). It does not establish organic or recycled status, farm, origin of the fiber, water use, dye chemistry, fabric structure, weight, or durability.',
    sources:['gwu','unl','eea','ftc'], keywords:'tee t-shirt denim towels bedding shrink wrinkle pilling water irrigation'
  },
  {
    name:'Linen / flax', aliases:'linen flax bast plant cellulose', family:'Plant-based', teaser:'Flax-stem fiber, often chosen for a crisp, airy look and relaxed creases.',
    feel:'Linen is made from flax stem (bast) fibers. It often feels cool, dry, and crisp at first, and may soften with wear and washing. Common in shirts, trousers, dresses, and household textiles.',
    wear:'Flax fiber is strong, but has relatively low stretch and resilience; linen wrinkles readily and repeated bending or abrasion at the same fold can weaken yarns. Fabric weight, yarn quality, and construction affect longevity.',
    impact:'Flax can be rain-fed in some growing regions, but water and input needs vary. Retting and other fiber extraction, spinning, dyeing, finishing, transport, and garment quality matter too. A linen label alone does not show cultivation or processing impacts.',
    label:'“Linen” can identify flax fiber in the composition. It does not mean a loose weave, guarantee coolness, or prove low-impact farming or finishing. Linen-look cloth may use other fibers, so check the fiber percentages.',
    sources:['gwu','eea','ftc'], keywords:'flax bast linen shirts trousers dresses cool wrinkles creases strength'
  },
  {
    name:'Wool', aliases:'wool animal protein sheep fleece cashmere mohair', family:'Animal-based', teaser:'A broad family of animal fibers used in warm knits, socks, suits, and coats.',
    feel:'Often insulating, springy, and warm; fineness and processing make a wide difference, from soft next-to-skin knits to coarse outerwear. Used in sweaters, socks, suits, blankets, and coats.',
    wear:'Wool can recover from creasing and wear, but some fabrics pill. Moisture, heat, and agitation can cause felting or shrinkage; insects can damage stored garments. Fiber grade, yarn twist, knit/weave, and finishing influence results.',
    impact:'Wool grows back after shearing and can biodegrade under suitable conditions. Land use, methane, feed, animal welfare, farm practices, scouring, dyeing, and care all count. The fiber name does not establish any of those details or the garment’s overall impact.',
    label:'A wool label gives fiber content, not softness, micron fineness, animal species or farm details in every case, mulesing or welfare practice, care tolerance, or life-cycle impact. Specialty names and recycled content have separate labeling rules in the U.S.',
    sources:['gwu','unl','eea','ftc'], keywords:'sweater knit socks suit coat warmth resilient felt shrink pill moths animal welfare'
  },
  {
    name:'Silk', aliases:'silk animal protein filament', family:'Animal-based', teaser:'A fine continuous protein filament known for smoothness and fluid drape.',
    feel:'Often smooth, light, and fluid, with a subtle luster. Used in blouses, scarves, dresses, ties, linings, and sleepwear. Feel varies by yarn, weave/knit, weight, and finish.',
    wear:'Silk filament can be strong for its weight, but fine fabrics may snag or abrade; sunlight and perspiration can weaken or discolor some silk. Seams, fabric density, dyes, and care instructions are important.',
    impact:'Silk is an animal-derived protein fiber. Rearing, feed, land, energy, dyeing, finishing, and animal-rearing choices affect impacts. Biodegradability in some conditions does not establish a garment’s overall sustainability or end-of-life route.',
    label:'The name identifies silk fiber content. It does not guarantee a particular grade, shine, strength, animal-welfare standard, dye process, or care method; check the garment’s own care label.',
    sources:['gwu','unl','eea','ftc'], keywords:'blouse scarf dress tie lining sleepwear smooth drape sunlight abrasion'
  },
  {
    name:'Polyester', aliases:'polyester pet synthetic plastic fossil recycled', family:'Synthetic', teaser:'A versatile synthetic fiber common in sportswear, fleece, linings, and blends.',
    feel:'Often light, quick-drying, and shape-retaining, but can feel smooth, crisp, or warm depending on yarn, fabric structure, and finish. Used in sportswear, fleece, shirts, dresses, linings, and blends.',
    wear:'Polyester is generally strong and abrasion-resistant, though some surfaces pill, snag, or retain oily soils. Heat can distort some constructions. Performance depends on filament or staple yarn, structure, finishes, and seams.',
    impact:'Conventional polyester uses fossil feedstock and production energy. Washing can release synthetic microfibers; recycled polyester changes feedstock but remains a synthetic polymer and does not by itself solve shedding or end-of-life limits. Dyeing and finishing also matter.',
    label:'“Polyester” does not say virgin or recycled unless separately disclosed, identify recycled feedstock or share, prove microfiber performance, or specify finish, breathability, weave/knit, or impact. Look for substantiated detail beyond the generic fiber name.',
    sources:['gwu','unl','eea','microfibers','ftc'], keywords:'sportswear fleece lining quick drying shape abrasion pilling recycled plastic fossil microfibers'
  },
  {
    name:'Nylon', aliases:'nylon polyamide synthetic', family:'Synthetic', teaser:'A strong, flexible synthetic often used where abrasion resistance or stretch is useful.',
    feel:'Often smooth, light, and flexible, though yarn and structure change the hand. Used in tights, hosiery, swimwear, activewear, backpacks, outerwear, and blends.',
    wear:'Nylon can be strong for its weight and resistant to abrasion. It can snag, pill in spun forms, or be affected by high heat and prolonged sunlight; construction and coatings may dominate how an item performs.',
    impact:'Nylon is generally made from fossil-derived chemical feedstocks and can be energy-intensive to produce. Synthetic textile washing can release microfibers. Recycled content, dyeing, finishes, durability, and whether the garment is actually reused or recycled all affect the tradeoff.',
    label:'A nylon/polyamide label identifies the generic fiber, not its exact polymer grade, recycled share, coating, UV or abrasion test results, or environmental footprint. Percentages do not tell how the fabric is assembled.',
    sources:['ugaqualities','unl','eea','microfibers','ftc'], keywords:'polyamide tights hosiery swimwear activewear backpack outerwear strong abrasion snag heat sunlight'
  },
  {
    name:'Acrylic', aliases:'acrylic synthetic polyacrylonitrile', family:'Synthetic', teaser:'A lightweight synthetic often made into wool-like knits and blankets.',
    feel:'Often light, warm, and wool-like, though it may feel less breathable or more static-prone for some wearers. Common in sweaters, hats, scarves, blankets, and blended knits.',
    wear:'Acrylic knits can pill with rubbing and may lose a neat surface over time. High heat can damage or distort some acrylic fabrics. Yarn quality, knit tightness, brushing, and finishing change how quickly this shows.',
    impact:'Acrylic is a synthetic polymer generally made from fossil-derived feedstocks; production and dyeing use energy and chemicals. Synthetic garments can release microfibers in washing, and acrylic is not a guarantee of easy recycling. Product-specific evidence is needed.',
    label:'The name identifies acrylic fiber content, not warmth per weight, pilling resistance, recycled share, shedding rate, finish, or footprint. Check construction and care instructions for the actual item.',
    sources:['ugaqualities','unl','eea','microfibers','ftc'], keywords:'sweater hat scarf blanket wool like warm lightweight pilling heat microfibers'
  },
  {
    name:'Viscose / rayon', aliases:'viscose rayon regenerated cellulose manmade cellulosic', family:'Regenerated cellulose', teaser:'Plant cellulose dissolved and re-formed into a manufactured fiber; names vary by market.',
    feel:'Often soft, absorbent, and drapey, with a cool hand. Used in dresses, blouses, linings, skirts, and blends. The finish and fabric build can make it feel quite different from one garment to another.',
    wear:'Some rayon/viscose fabrics lose strength when wet, wrinkle, shrink, or distort during rough washing. Other grades and finishes behave differently, so follow the care label and assess the garment’s construction.',
    impact:'The cellulose feedstock may come from wood or other sources. Forestry and land-use choices, chemical recovery and emissions, energy, dyeing, finishing, and wastewater controls vary across producers. Plant-derived feedstock alone is not proof of responsible sourcing or low impact.',
    label:'Viscose and rayon are related labeling names for regenerated cellulose fibers; the name does not identify the tree/feedstock, forest management, manufacturing route, solvent recovery, or fabric strength when wet. Ask for traceability or process-specific evidence.',
    sources:['mmcf','ugaqualities','unl','eea','ftc'], keywords:'rayon viscose wood pulp trees cellulose drape dress blouse lining wet strength processing'
  },
  {
    name:'Lyocell', aliases:'lyocell regenerated cellulose manmade cellulosic tencel', family:'Regenerated cellulose', teaser:'A regenerated cellulose fiber made from pulp; “TENCEL™” is a brand, not a generic fiber name.',
    feel:'Often smooth, soft, and drapey; used in shirts, dresses, trousers, denim, and bedding. The final feel depends on yarn, weave or knit, finishing, and blends.',
    wear:'Some lyocell fabrics can develop surface fibrillation (fine fuzz) from wet abrasion; specialized grades and finishes can reduce this. Structure and finishing influence strength, surface change, and care needs.',
    impact:'Lyocell is a manmade cellulosic made by dissolving cellulose pulp and forming fibers. Feedstock sourcing, solvent recovery and emissions, energy, dyeing, finishing, and garment longevity matter. Not every item called lyocell has identical inputs or process controls.',
    label:'The generic name tells you the fiber family, not the pulp source, forest standard, producer, solvent recovery, finish, or proof of an environmental claim. A trademark name alone is not a product-level impact assessment.',
    sources:['mmcf','lyocell','eea','ftc'], keywords:'tencel wood pulp pulp cellulose smooth soft drape shirt dress denim fibrillation fuzz wet abrasion'
  },
  {
    name:'Hemp', aliases:'hemp bast plant cellulose cannabis sativa', family:'Plant-based', teaser:'A bast fiber from the hemp plant, used in casual apparel, canvas, and blends.',
    feel:'Often sturdy and textured in apparel, though finer processing and blending can make softer cloth. Used in shirts, trousers, jackets, canvas, and home textiles; hand changes with fiber preparation and finishing.',
    wear:'Hemp bast fibers can be strong, but stiffness and repeated flexing can stress yarns; fabrics may crease or abrade. Processing, fiber fineness, spinning system, construction, and finishing affect comfort and service life.',
    impact:'Hemp is an agricultural plant fiber, but a crop label alone cannot prove lower water, chemical, or climate impact. Growing conditions, retting/degumming and other processing, energy, dyeing, finishing, yields, transport, and garment life vary and should be considered.',
    label:'“Hemp” identifies fiber content, not where or how it was grown, whether it used fewer inputs than a comparison crop, how it was retted or degummed, or its life-cycle footprint. Ask for product- and region-specific evidence.',
    sources:['hemp','eea','ftc'], keywords:'bast canvas shirt trousers jacket textured stiff retting degumming crop water'
  }
];

const categories = ['All fibers', 'Plant-based', 'Animal-based', 'Synthetic', 'Regenerated cellulose'];
const grid = document.querySelector('#fiber-grid');
const filterList = document.querySelector('#filter-list');
const searchInput = document.querySelector('#fiber-search');
const clearSearch = document.querySelector('#clear-search');
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
let activeCategory = 'All fibers';

function renderFilters() {
  filterList.innerHTML = categories.map((category, index) => `<button type="button" class="filter-chip" data-category="${category}" aria-pressed="${index === 0}">${category}</button>`).join('');
  filterList.addEventListener('click', event => {
    const button = event.target.closest('button[data-category]');
    if (!button) return;
    activeCategory = button.dataset.category;
    filterList.querySelectorAll('button').forEach(chip => chip.setAttribute('aria-pressed', String(chip === button)));
    updateResults();
  });
}

function sourceLinks(keys) {
  return keys.map(key => {
    const source = sources[key];
    return `<a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label}<span class="visually-hidden"> (opens in a new tab)</span></a>`;
  }).join('');
}

function renderFibers() {
  grid.innerHTML = fibers.map((fiber, index) => `
    <details class="fiber-card" data-family="${fiber.family}" data-search="${[fiber.name, fiber.aliases, fiber.family, fiber.teaser, fiber.feel, fiber.wear, fiber.impact, fiber.label, fiber.keywords].join(' ').toLowerCase()}">
      <summary aria-controls="fiber-content-${index}">
        <span class="fiber-title-row"><span class="fiber-family">${fiber.family}</span><span class="fiber-kind visually-hidden">fiber</span></span>
        <h3>${fiber.name}</h3>
        <span class="fiber-tagline">${fiber.teaser}</span>
      </summary>
      <div class="fiber-content" id="fiber-content-${index}">
        <div class="fiber-detail"><h4>Common feel &amp; uses</h4><p>${fiber.feel}</p></div>
        <div class="fiber-detail"><h4>How it may wear</h4><p>${fiber.wear}</p></div>
        <div class="fiber-detail"><h4>Sustainability tradeoffs</h4><p>${fiber.impact}</p></div>
        <div class="fiber-detail"><h4>What the label can and cannot tell you</h4><p>${fiber.label}</p></div>
        <div class="fiber-sources" aria-label="Sources">${sourceLinks(fiber.sources)}</div>
      </div>
    </details>`).join('');
  updateResults();
}

function updateResults() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = fibers.filter(fiber => {
    const matchesCategory = activeCategory === 'All fibers' || fiber.family === activeCategory;
    const haystack = [fiber.name, fiber.aliases, fiber.family, fiber.teaser, fiber.feel, fiber.wear, fiber.impact, fiber.label, fiber.keywords].join(' ').toLowerCase();
    return matchesCategory && (!query || haystack.includes(query));
  });
  grid.querySelectorAll('.fiber-card').forEach(card => { card.hidden = !visible.some(fiber => fiber.name === card.querySelector('h3').textContent); });
  resultCount.textContent = `${visible.length} ${visible.length === 1 ? 'fiber' : 'fibers'} shown · Select an entry to expand it.`;
  emptyState.hidden = visible.length !== 0;
  clearSearch.hidden = !query;
}

renderFilters();
renderFibers();
searchInput.addEventListener('input', updateResults);
clearSearch.addEventListener('click', () => { searchInput.value = ''; searchInput.focus(); updateResults(); });
