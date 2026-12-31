import { quoteForm, poolReviewSection } from "./forms.js";
import { localizeImages } from "./images.js";
// Trusted HTML templates migrated from Dan’s original site; never interpolate form submissions here.
import { poolModels, poolModelFacets, comparePoolModels } from "../data/pools.js";
import galleryPhotos from "../data/gallery.json" with { type: "json" };
import { privacyPage } from "./privacy.js";
import storePhotos from "../data/store-photos.json" with { type: "json" };
import lathamPhotos from "../data/latham-photos.json" with { type: "json" };
import lathamColors from "../data/latham-colors.json" with { type: "json" };

      function waterCareProductSection() {
        const products = [
          { issue: "Cloudy water or organic load", product: "Smart Shock", image: "https://dpbvj4a9anukr.cloudfront.net/303ea2c8-8d4b-4eaa-916a-124b41d84728/ff73366c-3241-497a-ad7a-7dc8668c5ff2/24362d65c32110d487a5a879addfaae4/shock-product-feature.png", alt: "BioGuard Smart Shock product visual", url: "https://bioguard.com/pool-products/shock-to-remove-contaminants/" },
          { issue: "Green water or algae", product: "Algae Complete", image: "https://dpbvj4a9anukr.cloudfront.net/303ea2c8-8d4b-4eaa-916a-124b41d84728/ff73366c-3241-497a-ad7a-7dc8668c5ff2/d75f57a6ac902f03dff37783bda41fab/algae-product-feature.png", alt: "BioGuard algae-care product visual", url: "https://bioguard.com/pool-products/algae-killing-and-prevention/" },
          { issue: "Balance and pH", product: "BioGuard Balancers", image: "https://dpbvj4a9anukr.cloudfront.net/303ea2c8-8d4b-4eaa-916a-124b41d84728/ff73366c-3241-497a-ad7a-7dc8668c5ff2/b82f3ccfea543e5bff307bfbf4fee33d/balancer-product-feature.png", alt: "BioGuard water-balancing product visual", url: "https://bioguard.com/pool-products/water-balancers/" }
        ];
        return `<section class="section water-product-section water-product-section-plain"><div class="water-help-heading"><p class="eyebrow">Test results guide product choice</p><h2>BioGuard options for common water needs.</h2><p>These are examples, not prescriptions. Bring a sample for on-site testing before choosing a product; current availability may vary by retail location.</p><a class="text-link" href="/green-cloudy-pool-water/">Green or cloudy water: step by step <span aria-hidden="true">&#8594;</span></a></div><div class="water-product-grid">${products.map((product) => `<article class="water-product-item"><a href="${product.url}" target="_blank" rel="noreferrer"><img src="${product.image}" alt="${product.alt}" loading="lazy"></a><p class="product-issue">${product.issue}</p><h3>${product.product}</h3><a class="text-link" href="${product.url}" target="_blank" rel="noreferrer">BioGuard product details <span aria-hidden="true">&#8599;&#65038;</span></a></article>`).join("")}</div></section>`;
      }

      function waterCareVideoSection() {
        const videos = [
          { title: "Better Water Testing with ALEX", id: "V0shGymfmqc", note: "See how a professional water analysis helps guide a pool-care plan." },
          { title: "The Value of Shocking Your Pool Water", id: "spJDtNuIT-I", note: "Learn how routine shock helps oxidize swimmer and environmental contaminants." },
          { title: "Algae Complete", id: "hH6fq17Gd9Y", note: "A short introduction to BioGuard algae prevention and treatment." },
          { title: "The Importance of Balanced Water", id: "DMUAoqFBrAw", note: "Understand why balanced water supports swimmer comfort and pool surfaces." },
          { title: "5 Easy Steps to Open Your Pool", id: "4jdTtE_9Bjw", note: "Review water testing and other steps that help prepare for swim season." }
        ];
        return `<section class="section water-video-section"><div class="water-help-heading"><p class="eyebrow">Helpful tips from BioGuard</p><h2>Watch, learn, then test.</h2><p>Short videos on water testing, cloudy water, algae, balance and seasonal care.</p></div><div class="water-video-grid">${videos.map((video) => `<article class="water-video-item"><div class="water-video-frame"><a class="water-video-preview" href="https://www.youtube.com/watch?v=${video.id}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${video.title} on YouTube"><img src="https://i.ytimg.com/vi/${video.id}/hqdefault.jpg" alt="Video preview: ${video.title}" loading="lazy" onerror="this.style.display='none'"/><span class="water-video-play" aria-hidden="true">▶</span><span class="water-video-watch">Watch on YouTube &#8599;&#65038;</span></a></div><h3>${video.title}</h3><p>${video.note}</p></article>`).join("")}</div><a class="text-link" href="https://bioguard.com/pool-answers/pool-care-basics/video-library/" target="_blank" rel="noreferrer">Browse the full BioGuard video library <span aria-hidden="true">&#8599;&#65038;</span></a></section>`;
      }
    function poolCompareControls() {
      return `<div class="compare-dock" id="pool-compare-dock" hidden><p id="compare-status" aria-live="polite">Select up to three models.</p><button class="button button-dark" type="button" data-compare-pools disabled>Compare selected</button><button class="compare-clear" type="button" data-clear-comparison>Clear</button></div><dialog class="pool-compare-dialog" aria-labelledby="pool-compare-title"><div class="compare-dialog-heading"><div><p class="eyebrow">Latham fiberglass comparison</p><h2 id="pool-compare-title">Find the right fit.</h2></div><form method="dialog"><button class="compare-dialog-close" aria-label="Close comparison">Close</button></form></div><p class="table-scroll-hint" id="comparison-scroll-hint">Swipe across to compare all models, or focus the table and use the arrow keys.</p><div id="pool-comparison-table" role="region" aria-label="Pool model comparison" aria-describedby="comparison-scroll-hint" tabindex="0"></div></dialog>`;
    }

  function coverStateGallery(page, closedPhoto) {
    const coverStates = [
      { label: "Partially open", copy: "Retract the cover when it's time to swim.", image: page.image, alt: page.imageAlt },
      { label: "Fully closed", copy: "Close the pool between swims to help keep out debris and reduce evaporation.", image: closedPhoto, alt: "Coverstar automatic safety cover fully closed over a swimming pool" }
    ];
    return `<section class="cover-state-section"><div class="cover-state-heading"><div><p class="eyebrow">Coverstar automatic pool covers</p><h2>See the cover in action.</h2></div><p>At a touch, your cover moves between open-swim time and a closed pool.</p></div><div class="cover-state-grid">${coverStates.map((state) => `<figure><img src="${state.image}" alt="${state.alt}" loading="lazy"><figcaption><strong>${state.label}</strong><span>${state.copy}</span></figcaption></figure>`).join("")}</div><section class="cover-safety-note"><div><p class="eyebrow">Safety, engineered in</p><h3>Protection starts with the right system and installation.</h3></div><div><p>Coverstar options include secure key-switch or PIN-protected controls, durable heat-sealed webbing and custom-fit track systems. Ask Paradise Pools which safety features and applicable ASTM compliance are specified for your model and pool.</p><p>There is no single pounds rating that applies to every cover and installation. We will confirm the manufacturer’s model-specific load information and test scope. A test rating is not permission to walk, sit or play on the cover; keep children and pets off it and maintain required barriers and adult supervision.</p></div></section></section>`;
  }

  function coverstarOptions() {
    const cs = (path, size = "0x0") => `https://coverstarcentral.com/custom_image/asp_csc/${size}/${path}`;
    const colorNames = ["Navy", "Royal", "Light Blue", "Green", "Tan", "Aqua", "Mocha", "Grey", "Charcoal", "Black"];
    const poolFiles = ["167_1582570878", "166_1582570872", "168_1584016117", "164_1582570856", "160_1582570845", "165_1582571758", "161_1582570848", "158_1582570835", "159_1582570842", "163_1582571771"];
    const swatchFiles = ["169_1582571841", "170_1582571844", "171_1584016128", "172_1582571851", "173_1582571852", "174_1582571886", "175_1582571857", "177_1582571860", "178_1582571862", "179_1582571880"];
    const colorImages = colorNames.map((name, i) => ({ label: name, src: cs(`images/image_file/${poolFiles[i]}.jpg`, "0x0"), thumb: cs(`images/image_file/${swatchFiles[i]}.jpg`, "125x82"), alt: `${name} Coverstar fabric on a pool` }));
    const trackImages = (label, files) => files.map((file, i) => ({ label: `${label} view ${i + 1}`, src: cs(`images/image_file/${file}.jpg`), thumb: cs(`images/image_file/${file}.jpg`, "250x0"), alt: `${label} Coverstar system, view ${i + 1}` }));
    const single = (path, alt, size) => [{ label: alt, src: cs(path, size), thumb: cs(path, size), alt }];
    const groups = [
      {
        title: "Track types",
        intro: "The track is the channel that guides the cover along the sides of your pool. The right style depends on your pool's construction and deck.",
        items: [
          { title: "Under track", images: trackImages("Under track", ["191_1562692525", "192_1574103740"]), copy: "The track is mounted beneath the coping, so it is largely out of sight. Choose it for the cleanest, most finished look on pools where there is room to install it." },
          { title: "Top track", images: trackImages("Top track", ["193_1562692563", "194_1574103820", "195_1562692577"]), copy: "The track mounts on top of the deck or coping. It is a practical solution for many existing pools and keeps installation straightforward when an under-track system is not a fit." },
          { title: "Deck mount", images: trackImages("Deck mount", ["196_1562693285", "197_1562693292", "198_1562693302"]), copy: "The mechanism mounts on the deck rather than in a below-deck pit, which can suit pools where the layout or structure limits other options. We will confirm which style fits your pool." }
        ]
      },
      {
        title: "Control options",
        intro: "How you operate the cover matters every day. Coverstar offers two ways to open and close it.",
        items: [
          { title: "Leviton key switch", images: single("content/image/71_1615814427.jpg", "Leviton key switch control", "250x250"), copy: "Coverstar's standard switch. You hold the lever up or down to run the cover, and it stops the instant you let go, which is a built-in safety feature. A power indicator light lets you check for power, and the brushed aluminum locking door keeps the control secure." },
          { title: "Touch screen controller", images: single("content/image/73_1679674069.jpg", "Coverstar touch screen controller", "250x250"), copy: "A modern controller with simple setup that works on its own or pairs with up to 4 touch controllers. It adds 4 users with unique passcodes, Wi-Fi notifications when the cover is operated or left open, and current limiting. It can also be retrofitted to an existing system." }
        ]
      },
      {
        title: "Fabrics",
        intro: "The fabric is what you see and what protects the pool, so durability counts.",
        items: [
          { title: "17 oz. acrylic-coated vinyl", images: [colorImages[0]], copy: "Heavy-duty vinyl with a closed polyester weave and an acrylic coating, designed to resist UV, chemicals, mildew, tears and abrasion. Coverstar reports more than 30 years of testing." },
          { title: "Heat-sealed webbing", images: single("content/image/84_1574095549.jpg", "Heat-sealed webbing on Coverstar fabric", "400x0"), copy: "Webbing is bonded to the fabric instead of sewn, so it does not stretch or bunch the way sewn webbing can. Coverstar reports independent lab tests showing it is over twice as strong as standard sewn webbing." },
          { title: "Color choices", images: colorImages, colors: true, copy: "Choose from Navy, Royal, Light Blue, Green, Tan, Aqua, Mocha, Grey, Charcoal and Black so the cover complements your deck and landscaping. Some colors have limited availability; ask us what is offered for your system." }
        ]
      }
    ];
    return `<section class="cover-benefits cover-options" aria-labelledby="cover-options-title"><div class="cover-benefits-heading"><p class="eyebrow light">Customize your Coverstar cover</p><h2 id="cover-options-title">Choose the track, controls and fabric that suit you.</h2><p>Every pool and household is different. Paradise Pools will help you choose the right combination and confirm availability for your model. Tap an option to see photos and details.</p></div>${groups.map((group, g) => `<div class="cover-option-group" data-option-group><h3 class="cover-option-title"><span>0${g + 1}</span>${group.title}</h3><p class="cover-option-intro">${group.intro}</p><div class="option-tabs" role="tablist" aria-label="${group.title}">${group.items.map((item, i) => `<button type="button" role="tab" id="opt-tab-${g}-${i}" aria-controls="opt-panel-${g}-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-option-tab>${item.title}</button>`).join("")}</div>${group.items.map((item, i) => `<div class="option-panel" role="tabpanel" id="opt-panel-${g}-${i}" aria-labelledby="opt-tab-${g}-${i}" ${i === 0 ? "" : "hidden"}><div class="option-viewer"><img class="option-main" src="${item.images[0].src}" alt="${item.images[0].alt}" loading="lazy">${item.images.length > 1 ? `<div class="option-thumbs">${item.images.map((image, k) => `<button type="button" class="option-thumb${k === 0 ? " is-active" : ""}${item.colors ? " is-color" : ""}" data-option-thumb data-src="${image.src}" data-alt="${image.alt}" aria-label="Show ${image.label}" aria-pressed="${k === 0}"><img src="${image.thumb}" alt="" loading="lazy">${item.colors ? `<span>${image.label}</span>` : ""}</button>`).join("")}</div>` : ""}</div><div class="option-detail"><h4>${item.title}</h4><p>${item.copy}</p><a class="text-link" href="/contact/">Ask about this option</a></div></div>`).join("")}</div>`).join("")}<a class="text-link" href="https://coverstarcentral.com/standard-features-and-options" target="_blank" rel="noopener noreferrer">See all Coverstar options <span aria-hidden="true">&#8599;&#65038;</span></a></section>`;
  }

  function coverstarBenefits() {
    const benefits = [
      { title: "Open and close in seconds", copy: "Coverstar says full operation typically takes about 45–60 seconds, depending on pool size, with switch- or button-operated convenience." },
      { title: "Spend less time cleaning", copy: "When closed, the cover helps keep leaves and dirt out of the water, reducing routine debris cleanup and helping lower evaporation and chemical use." },
      { title: "Hold heat between swims", copy: "By limiting evaporative heat loss and capturing solar warmth, a cover may help extend the swimming season. Coverstar reports potential temperature gains of 7–10°F; actual results vary." },
      { title: "Options built around your pool", copy: "Coverstar offers a range of system models, fabrics, colors and options. The right configuration depends on your pool, deck and preferred controls." },
      { title: "Designed for dependable operation", copy: "Coverstar describes its mechanisms and fabrics as reliability-focused, using heavy-duty components and precision-machined parts." }
    ];
    return `<section class="cover-benefits" aria-labelledby="cover-benefits-title"><div class="cover-benefits-heading"><p class="eyebrow">Automatic cover features & benefits</p><h2 id="cover-benefits-title">A simpler routine, from day one.</h2><p>Coverstar automatic safety covers combine convenient operation with everyday pool-care benefits. Manufacturer performance figures are estimates, not guarantees; pool size, weather, installation and use affect results.</p></div><div class="cover-benefits-grid">${benefits.map((benefit, index) => `<article><span>0${index + 1}</span><h3>${benefit.title}</h3><p>${benefit.copy}</p></article>`).join("")}</div><a class="text-link" href="https://coverstarcentral.com/content/why-choose-us" target="_blank" rel="noopener noreferrer">See Coverstar’s product information <span aria-hidden="true">&#8599;&#65038;</span></a></section>`;
  }
  const repairHref = "/contact/?topic=Pool%20service%20or%20repair#contact-inquiry";
  const poolPhoto = "https://www.lathampool.com/wp-content/uploads/2024/06/Main-Astoria-vid.jpg";
  const couplePhoto = "https://www.lathampool.com/wp-content/uploads/2020/01/aruba-fiberglass-pool.jpg";
  const cleanPhoto = "https://www.lathampool.com/wp-content/uploads/2020/01/gemini-fiberglass-pool-03.jpg";
  const corinthianPhoto = "https://www.lathampool.com/wp-content/uploads/2020/01/f-162-1-15644267_XhXmthXZ_image_corinthian-14-1200px.jpg";
  const coverClosedPhoto = "https://www.coverstar.com/wp-content/uploads/2026/01/Gallery-Pics_0002_f-184-1-16880149_Auto_Cover.jpg";
export const pages = {
    home: {
      title: "Pool Construction, Service & Supply | Paradise Pools",
      description: "Paradise Pools has built over 1,500 in-ground pools in Michiana since 1963. Explore fiberglass pools, pool service, automatic covers and supplies.",
      render: homePage
    },
    "new-pools": {
      title: "Fiberglass Pool Installation & Construction | Paradise Pools",
      description: "Latham fiberglass pool installation in Elkhart, Granger and across Michiana. See how it works, how long it takes, and every model. Building pools since 1963.",
      eyebrow: "Latham fiberglass pools · Michiana since 1963",
      heading: "Your backyard,\nreimagined.",
      intro: "Paradise Pools specializes in Latham fiberglass pools. Explore different models, finishes and upgrades, then work with our local team to plan the pool around your backyard.",
      image: corinthianPhoto,
      imageAlt: "Latham Corinthian 14 fiberglass pool",
      render: fiberglassPoolPage
    },
    "pool-service": {
      title: "Pool Service in Michiana | Paradise Pools",
      description: "Pool openings, closings, liner replacement, equipment repair and inspections in Michiana. Explore Paradise Pools services and seasonal options.",
      eyebrow: "2027 openings, closings & Gold Program",
      heading: "Open with confidence.\nClose with peace of mind.",
      intro: "Professional pool service from your local Michiana team. Plan openings and closings, ask about vinyl liner replacement, or join the Gold Program for annual savings and priority service.",
      image: cleanPhoto,
      imageAlt: "Clear blue water in a swimming pool",
      render: function seasonalServicePage() {
        return `${hero(pages["pool-service"])}
          <section class="service-options" aria-label="Pool service options">
            <article class="service-option seasonal-service-option">
              <p class="eyebrow">Seasonal pool service</p>
              <h2 id="seasonal-service-title">Openings & closings</h2>
              <p>Get your pool ready for the season and prepare it for winter. Choose the service that fits your cover arrangement, then check current rates and details.</p>
              <a class="button button-dark" href="#seasonal-pricing-title">View opening & closing rates <span aria-hidden="true">&#8594;</span></a>
              <a class="text-link seasonal-details-link" href="/service/pool-opening-and-closing-contract/">Plan your pool opening or closing <span aria-hidden="true">&#8594;</span></a>
            </article>
            <article class="service-option liner-service-option" id="replacement-liners">
              <p class="eyebrow light">A major part of our service work</p>
              <h2 id="liner-replacement-title">Vinyl liner replacement</h2>
              <p>Paradise Pools replaces more than 50 vinyl liners each year. Our experienced team helps existing vinyl-liner pool owners with measuring and fitting for a replacement.</p>
              <div class="service-liner-proof"><strong>50+</strong><span>liners replaced each year</span></div>
              <a class="button button-light" href="/vinyl-liner-replacement/">About liner replacement <span aria-hidden="true">&#8594;</span></a>
            </article>
          </section>
          <section class="section seasonal-pricing" aria-labelledby="seasonal-pricing-title">
            <div class="seasonal-section-heading">
              <div><p class="eyebrow">2027 seasonal pool service</p><h2 id="seasonal-pricing-title">Openings & closings</h2></div>
              <p>Choose the service that matches your cover arrangement. Rates below are for standard seasonal service.</p>
            </div>
            <p class="table-scroll-hint" id="seasonal-table-hint">Swipe across the table to see all rates, or focus it and use the arrow keys.</p><div class="seasonal-table-wrap" role="region" aria-label="Seasonal service rates" aria-describedby="seasonal-table-hint" tabindex="0">
              <table class="seasonal-table">
                <thead><tr><th scope="col">Cover arrangement</th><th scope="col">Opening</th><th scope="col">Closing</th><th scope="col">Combined</th><th scope="col">Gold annual</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Without a cover</th><td>$225</td><td>$225</td><td>$450</td><td>$405</td></tr>
                  <tr><th scope="row">Automatic cover</th><td>$275</td><td>$225</td><td>$500</td><td>$450</td></tr>
                  <tr><th scope="row">Standard solid or mesh safety cover</th><td>$350</td><td>$370</td><td>$720</td><td>$648</td></tr>
                  <tr><th scope="row">Waterbag cover</th><td>$360</td><td>$400</td><td>$760</td><td>$684</td></tr>
                </tbody>
              </table>
            </div>
            <p class="seasonal-rate-note">Gold annual pricing includes 10% off the combined standard opening-and-closing package. Closings scheduled after October 15 may incur an additional $50 surcharge. Parts, repairs, attached spas, travel and applicable taxes may cost extra. Confirm current service details and appointment availability when scheduling.</p>
            <div class="seasonal-service-details">
              <article><h3>Pool opening</h3><p>We reassemble pool equipment, prime the pump, address minor start-up issues, install ladders and handrails, and attach applicable lights. Removable winter covers are cleaned, folded and placed in your storage area when available.</p><p>Opening service does not include chemicals. Please set the water at the center of the skimmer and have accessories ready with clear equipment access.</p></article>
              <article><h3>Pool closing</h3><p>We winterize accessible pool plumbing and equipment, add antifreeze to the skimmer line, and remove ladders and handrails when needed. Cover handling depends on your arrangement.</p><p>Please test and balance water one week before closing. Water level depends on cover type and pool features; contact our team when requirements overlap.</p></article>
            </div>
          </section>
          <section class="gold-program" aria-labelledby="gold-program-title">
            <div class="gold-program-intro"><p class="eyebrow light">Preferred seasonal care</p><h2 id="gold-program-title">The Gold Program</h2><p>One annual opening-and-closing package, plus priority when you need help through the season.</p></div>
            <div class="gold-benefits">
              <article><strong>10% seasonal savings</strong><p>Save 10% on your combined annual opening-and-closing package. The Gold annual rates are shown in the table above.</p></article>
              <article><strong>Priority scheduling</strong><p>Get preferred scheduling for your seasonal appointments and priority service when you need pool assistance.</p></article>
              <article><strong>Clear annual terms</strong><p>Annual billing is planned for early February, only under your signed authorization. Weather and safe service conditions still apply; confirm annual pricing and dates before the charge.</p></article>
            </div>
            <p class="gold-fine-print">Gold covers standard opening and closing service. Repairs, labor, parts, specialty chemicals, extensive cleaning, travel and tax are additional. Automatic-cover mechanism repairs are excluded. We explain additional work before proceeding.</p>
            <a class="button button-coral" href="/contact/">Ask about Gold or reserve seasonal service <span aria-hidden="true">&#8594;</span></a>
          </section>
          <section class="section service-pricing" aria-labelledby="service-pricing-title">
            <div class="seasonal-section-heading">
              <div><p class="eyebrow">2027 service guide</p><h2 id="service-pricing-title">Additional pool services</h2></div>
              <p>Expert guidance, troubleshooting and maintenance services to help you enjoy your pool with confidence.</p>
            </div>
            <p class="table-scroll-hint" id="service-pricing-hint">Swipe across the table to see all prices, or focus it and use the arrow keys.</p><div class="seasonal-table-wrap" role="region" aria-label="Additional pool service prices" aria-describedby="service-pricing-hint" tabindex="0">
              <table class="seasonal-table service-price-table">
                <thead><tr><th scope="col">Service</th><th scope="col">What it includes</th><th scope="col">Price</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Diagnostic service visit</th><td>Our pool professional travels to your home, evaluates the pool or equipment concern, diagnoses the problem and explains recommended next steps. Repair labor and parts are additional.</td><td>$100</td></tr>
                  <tr><th scope="row">Paradise Pools 101: new to pool ownership</th><td>A personalized introduction to your pool equipment, how it works, and how to operate and care for your pool. Includes a $100 gift certificate toward chemicals at either Paradise Pools retail location.</td><td>$149</td></tr>
                  <tr><th scope="row">Paradise Pools 101 with another paid service</th><td>The same pool ownership education and equipment walkthrough when scheduled with any other paid service. Includes a $100 gift certificate toward chemicals at either retail location.</td><td>$100</td></tr>
                  <tr><th scope="row">Autocover pit cleaning</th><td>Professional cleaning of the automatic pool cover receptacle to remove accumulated dirt and debris, helping keep the cover housing clean and clear.</td><td>$200</td></tr>
                  <tr><th scope="row">Sand change service</th><td>Replacement of the sand in your pool filter to help maintain proper filtration.</td><td>$265</td></tr>
                  <tr><th scope="row">Pool inspection</th><td>Professional inspection of your pool and equipment. Includes a $100 gift certificate toward chemicals at either Paradise Pools retail location.</td><td>$200</td></tr>
                  <tr><th scope="row">Pressure test</th><td>Pressure testing to help identify potential leaks in pool plumbing.</td><td>$275</td></tr>
                </tbody>
              </table>
            </div>
            <div class="seasonal-service-details service-pricing-details">
              <article><h3>Repair pricing</h3><p>If you approve a repair, labor is $100 for up to the first 60 minutes, then $50 for each additional hour. Replacement parts are charged separately. We explain the recommended repair and costs before proceeding.</p><p>Example: a 30-minute repair is the $100 diagnostic visit, plus $100 labor, plus a $50 replacement part, for $250 total.</p></article>
              <article><h3>If a part must be ordered</h3><p>When a part is not on the truck, we return on another scheduled date to complete the repair. On the return visit you pay only the repair labor and the cost of the part. There is no second service visit fee.</p><p>Diagnostic visits include assessment only. Other services may require additional parts, chemicals or work; please confirm scope when scheduling.</p></article>
            </div>
          </section>
          <section class="section additional-services">
            <p class="eyebrow">More ways we can help</p><h2>Support between seasons.</h2>
            ${serviceCards([
              { id: "automatic-pool-covers", title: "Automatic pool covers", copy: "Paradise Pools installs and services Coverstar automatic pool covers. Explore cover options or ask our team about your existing system.", href: "/automatic-covers/", link: "Explore pool covers" },
              { id: "equipment-repair", title: "Equipment repair", copy: 'We service <a href="/pool-pump-repair/">pumps</a>, <a href="/pool-heater-repair/">heaters</a>, <a href="/pool-filter-repair/">filters</a>, cleaners, automatic covers, salt systems and more.', href: "/equipment/", link: "Explore equipment repair" },
              { title: "Replacement liners", copy: "Paradise Pools replaces more than 50 vinyl liners a year, with experienced measuring and fitting.", href: "/contact/", link: "Ask about liner replacement" },
              { id: "pool-inspections", title: "Pool inspections", copy: "Buying or selling a home with an in-ground pool? Arrange an inspection with a qualified technician.", href: "/contact/", link: "Request an inspection" }
            ])}
          </section>
          <section class="service-callout"><div><p class="eyebrow light">Elkhart & Granger</p><h2>Reserve your<br>2027 service.</h2></div><div><p>Call the store closest to you to confirm dates, cover arrangements and service details.</p><a class="callout-phone" href="tel:${elkhart.tel}">Elkhart ${elkhart.phone}</a><a class="callout-phone" href="tel:${granger.tel}">Granger ${granger.phone}</a><a class="button button-coral" href="/contact/">Send a service inquiry <span aria-hidden="true">&#8594;</span></a></div></section>`;
      },
    },
    "automatic-covers": {
      title: "Pool Covers | Automatic, Manual & Mesh | Paradise Pools",
      description: "Explore automatic, manual and mesh pool covers in Michiana. Paradise Pools installs and services Coverstar automatic cover systems.",
      eyebrow: "Pool covers · Automatic, manual & mesh",
      heading: "Cover your pool.\nKeep more summer.",
      intro: "Automatic pool covers are our specialty. We also offer manual and mesh covers, helping Michiana pool owners choose practical protection for their pool, routine and budget.",
      image: "https://www.coverstar.com/wp-content/uploads/2026/01/Gallery-Pics_0001_f-162-161-15633444_Snyder_Pools_Auto_Cover_Charcoal.jpg",
      imageAlt: "Coverstar automatic pool cover partially open over a backyard pool",
      render: poolCoversPage
    },
    equipment: {
      title: "Pentair & Hayward Pool Equipment & Repair | Paradise Pools",
      description: "Pentair and Hayward pool equipment in Elkhart and Granger, plus troubleshooting and repair for pumps, heaters, filters, cleaners, salt systems and covers.",
      eyebrow: "Equipment · Sales, repair & know-how",
      heading: "The right parts.\nThe right people.",
      intro: "When equipment needs attention, get guidance from a team that works with pools every day. We repair many of the systems that keep your water moving, warm and clean.",
      image: poolPhoto,
      imageAlt: "Blue swimming pool with a clean, modern finish",
      render: equipmentPage
    },
    chemicals: {
      title: "Pool Chemicals in Elkhart & Granger | Paradise Pools",
      description: "Chlorine, salt, shock, filter sand and weekly pool care from BioGuard and Mineral Springs in Elkhart and Granger, matched to your pool with a free water test.",
      eyebrow: "Pool chemicals · BioGuard dealer · Elkhart & Granger",
      heading: "Water care,\nmade simpler.",
      intro: "BioGuard is more than a shelf of chemicals: its three-step approach pairs sanitizing, shock treatment and algae prevention. Paradise Pools carries BioGuard and Mineral Springs products to help Michiana pool owners care for their water.",
      image: cleanPhoto,
      imageAlt: "Bright, clean swimming pool water",
      render: waterCarePage
    },
    "water-testing": {
      title: "Free Pool Water Testing in Elkhart & Granger | Paradise Pools",
      description: "Bring a pool water sample to Paradise Pools in Elkhart or Granger for a free in-store test and a BioGuard care plan matched to your results.",
      eyebrow: "Water testing · Elkhart & Granger",
      heading: "Free pool\nwater testing.",
      intro: "Bring a sample of your pool water to our Elkhart or Granger store. We test it while you wait and tell you what your water needs.",
      image: "/assets/images/elkhart-store-chemical-aisle-1448.webp",
      imageAlt: "BioGuard pool chemicals at the Paradise Pools Elkhart store",
      primaryHref: "#water-testing-stores",
      primaryLabel: "Where to bring your sample",
      render: waterTestingPage
    },
    "about-us": {
      title: "About Paradise Pools | Serving Michiana Since 1963",
      description: "Learn about Paradise Pools, serving Michiana since 1963 with pool construction, service and supplies, now featuring Latham fiberglass pools.",
      eyebrow: "A Michiana tradition · Established 1963",
      heading: "Built on good\nneighbors.",
      intro: "Since 1963, Paradise Pools has helped families around Michiana make more of their backyards. After more than 1,500 in-ground pools, our current fiberglass focus features Latham Olympia and Apollo models.",
      image: "https://www.lathampool.com/wp-content/uploads/2020/01/majesty-fiberglass-pool-01.jpg",
      imageAlt: "Latham Olympia fiberglass pool",
      render: aboutPage
    },
    locations: {
      title: "Elkhart & Granger Pool Stores | Paradise Pools",
      description: "Visit Paradise Pools in Elkhart or Granger for free on-site water testing, BioGuard pool chemicals, pool supplies and equipment advice.",
      eyebrow: "Retail locations · Elkhart & Granger",
      heading: "Close by,\nall season long.",
      intro: "Our experienced retail teams know pools, water care and equipment. Bring in a water sample for on-site testing and get practical advice on the next step.",
      image: cleanPhoto,
      imageAlt: "Outdoor swimming pool in summer",
      render: retailStoresPage
    },
    "elkhart-store": {
      title: "Elkhart Store | Paradise Pools",
      description: "Visit Paradise Pools at 655 County Road 17, Suite 11 in Elkhart for free water testing, pool chemicals and supplies. Store hours and directions.",
      eyebrow: "Retail location · Elkhart, Indiana",
      heading: "Your Elkhart\npool store.",
      intro: "Visit our Elkhart team on County Road 17 for pool supplies, water testing and equipment advice. We're open year-round, with store hours below.",
      image: "/assets/images/elkhart-store-storefront-front-1448.webp",
      imageAlt: "Paradise Pools store on County Road 17 in Elkhart",
      render: () => retailLocationPage(elkhart)
    },
    "granger-store": {
      title: "Granger Store | Paradise Pools",
      description: "The Paradise Pools Granger store is closed for the season and plans to reopen March 30. Our Elkhart store is open year-round. Find directions and seasonal hours.",
      eyebrow: "Retail location · Granger, Indiana",
      heading: "Your Granger\npool store.",
      intro: "Our Granger store is closed for the season and plans to reopen March 30. Our Elkhart store is open year-round for pool supplies, water testing and advice.",
      image: "/assets/images/latham-corinthian-14-lawn-1000.webp",
      imageAlt: "Latham Corinthian fiberglass pool in a backyard",
      render: () => retailLocationPage(granger)
    },
    "photo-gallery": {
      title: "Pool Photo Gallery | Paradise Pools",
      description: "Browse the Paradise Pools photo gallery for pool shapes, water features, steps and backyard ideas. Explore current pool options with our Michiana team.",
      eyebrow: "Pool shapes, details & ideas",
      heading: "Pool photo\ngallery.",
      intro: "Explore pool shapes, water features and backyard details from the Paradise Pools gallery. Find ideas you like, then talk with our team about the options available for your project.",
      image: galleryPhotos[0].source,
      imageAlt: galleryPhotos[0].alt,
      primaryHref: "#gallery-photos",
      primaryLabel: "Browse the photos",
      render: photoGalleryPage
    },
    "seasonal-service": {
      title: "Pool Opening & Closing in Elkhart & Granger | Paradise Pools",
      description: "2027 pool opening and closing rates from $225 in Elkhart, Granger and across Michiana. See what each visit includes and plan your date with Paradise Pools.",
      eyebrow: "Seasonal pool service · Michiana",
      heading: "Pool openings\n& closings.",
      intro: "Prepare your pool for swimming season or winter with help from Paradise Pools. Get in touch early to discuss your pool, cover arrangement and preferred service dates.",
      image: cleanPhoto,
      imageAlt: "Clear blue water in a swimming pool",
      primaryHref: "/contact/?topic=Pool%20service%20or%20repair#contact-inquiry",
      primaryLabel: "Ask about seasonal service",
      render: seasonalInquiryPage
    },
    "water-problems": {
      title: "Green or Cloudy Pool Water? How to Fix It | Paradise Pools",
      description: "Pool turned green or cloudy? See the steps to clear it and the BioGuard products we carry, then bring a sample for a free water test in Elkhart or Granger.",
      eyebrow: "Water care · Green & cloudy water",
      heading: "Green or cloudy\npool water?",
      intro: "Color and cloudiness are clues, not a complete diagnosis. Start with a free water test at Paradise Pools, then treat what the results show with the right BioGuard product.",
      image: "/assets/images/elkhart-store-water-care-shelves-1536.webp",
      imageAlt: "BioGuard water care products on the shelves at the Paradise Pools Elkhart store",
      primaryHref: "/pool-water-testing/",
      primaryLabel: "Get a free water test",
      render: waterProblemsPage
    },
    "liner-replacement": {
      title: "Pool Liner Replacement in Elkhart & Granger | Paradise Pools",
      description: "Vinyl pool liner replacement in Elkhart, Granger and across Michiana. Paradise Pools replaces more than 50 liners a year, measured and fitted to your pool.",
      eyebrow: "Vinyl liner replacement · Michiana",
      heading: "Vinyl liner\nreplacement.",
      intro: "A new liner makes a vinyl pool look and feel new again. Paradise Pools replaces more than 50 vinyl liners a year across Michiana, each one measured and fitted to the pool.",
      image: "/assets/images/latham-vinyl-liner-pool-scene-1600.webp",
      imageAlt: "Vinyl liner swimming pool with a patterned blue liner",
      primaryHref: "/contact/?topic=Pool%20service%20or%20repair#contact-inquiry",
      primaryLabel: "Ask about a liner replacement",
      render: linerReplacementPage
    },
    "pump-repair": {
      title: "Pool Pump Repair in Elkhart & Granger | Paradise Pools",
      description: "Pool pump won't start, won't prime or losing flow? See what to check safely, what a repair visit costs and when to replace. Elkhart, Granger and Michiana.",
      eyebrow: "Pump repair & replacement · Michiana",
      heading: "Pool pump\nrepair.",
      intro: "The pump moves every gallon your pool filters and heats. When it won't start, won't prime or starts to leak, Paradise Pools can find the cause and tell you what it takes to fix it.",
      image: "/assets/images/pool-pump-store-display-628.webp",
      imageAlt: "Pool pump on display at the Paradise Pools Elkhart store",
      primaryHref: repairHref,
      primaryLabel: "Request a pump repair",
      render: () => repairPage("pump-repair")
    },
    "filter-repair": {
      title: "Pool Filter Repair & Sand Changes in Elkhart | Paradise Pools",
      description: "Pool filter pressure too high, weak flow or sand in the pool? Safe checks for sand, cartridge and DE filters, plus sand change and repair prices in Michiana.",
      eyebrow: "Filter repair, sand changes & replacement · Michiana",
      heading: "Pool filter\nrepair.",
      intro: "A filter that is clogged, leaking or worn out leaves you with weak flow and cloudy water. Paradise Pools repairs pool filters, changes filter sand and helps you choose a replacement.",
      image: "/assets/images/pool-filter-store-display-860.webp",
      imageAlt: "Sand and cartridge pool filters, cut away to show the inside, at the Paradise Pools Elkhart store",
      primaryHref: repairHref,
      primaryLabel: "Request filter service",
      render: () => repairPage("filter-repair")
    },
    "heater-repair": {
      title: "Pool Heater Repair in Elkhart & Granger | Paradise Pools",
      description: "Pool heater not heating or showing an error code? See the safe checks to make first, what a repair visit costs and when to call. Elkhart, Granger and Michiana.",
      eyebrow: "Heater repair & replacement · Michiana",
      heading: "Pool heater\nrepair.",
      intro: "A working heater stretches a Michiana pool season at both ends. If yours won't fire, keeps shutting off or shows a code, Paradise Pools can diagnose it and explain your options.",
      image: "/assets/images/pool-heater-store-display-640.webp",
      imageAlt: "Pool heater on display at the Paradise Pools Elkhart store",
      primaryHref: repairHref,
      primaryLabel: "Request a heater repair",
      render: () => repairPage("heater-repair")
    },
    "town-south-bend": {
      title: "Fiberglass Pool Installation in South Bend | Paradise Pools",
      description: "Planning a pool in South Bend? Paradise Pools installs Latham fiberglass pools. See the city's permit office, fence rule, placement rules and fees.",
      eyebrow: "Pool installation · South Bend, Indiana",
      heading: "Fiberglass pools\nin South Bend.",
      intro: "A Latham fiberglass pool for your South Bend backyard, from a local team that has built Michiana pools since 1963. Plus the city's permit, fence and placement rules in plain English.",
      image: "/assets/images/latham-corinthian-12-white-house-1200.webp",
      imageAlt: "Latham Corinthian fiberglass pool behind a house",
      primaryHref: "/contact/?topic=New%20fiberglass%20pool#contact-inquiry",
      primaryLabel: "Start your pool project",
      render: () => townPage("town-south-bend")
    },
    "town-mishawaka": {
      title: "Fiberglass Pool Installation in Mishawaka | Paradise Pools",
      description: "Planning a pool in Mishawaka? Paradise Pools installs Latham fiberglass pools. See the city's own fence rule, permit offices and the $20 zoning permit.",
      eyebrow: "Pool installation · Mishawaka, Indiana",
      heading: "Fiberglass pools\nin Mishawaka.",
      intro: "Thinking about a pool in the Princess City? Paradise Pools installs Latham fiberglass pools, and this page walks through Mishawaka's own permit steps and fence rule.",
      image: "/assets/images/latham-bermuda-red-chairs-1200.webp",
      imageAlt: "Latham Bermuda freeform fiberglass pool with a stone patio",
      primaryHref: "/contact/?topic=New%20fiberglass%20pool#contact-inquiry",
      primaryLabel: "Start your pool project",
      render: () => townPage("town-mishawaka")
    },
    "town-goshen": {
      title: "Fiberglass Pool Installation in Goshen | Paradise Pools",
      description: "Planning a pool in Goshen? Paradise Pools installs Latham fiberglass pools. See Goshen's Building Department, pool permit fee and placement rules.",
      eyebrow: "Pool installation · Goshen, Indiana",
      heading: "Fiberglass pools\nin Goshen.",
      intro: "Paradise Pools brings Latham fiberglass pools to Goshen backyards. Below: who to call at the city, what the pool permit costs and where a pool can go on your lot.",
      image: "/assets/images/latham-corinthian-14-aerial-house-1200.webp",
      imageAlt: "Latham Corinthian fiberglass pool in a fenced backyard",
      primaryHref: "/contact/?topic=New%20fiberglass%20pool#contact-inquiry",
      primaryLabel: "Start your pool project",
      render: () => townPage("town-goshen")
    },
    "town-elkhart-county": {
      title: "Pools in Bristol, Middlebury & Jimtown | Paradise Pools",
      description: "Planning a pool in Bristol, Middlebury or Jimtown? Paradise Pools installs Latham fiberglass pools. See how Elkhart County handles permits and fences.",
      eyebrow: "Pool installation · Elkhart County, Indiana",
      heading: "Pools in Bristol,\nMiddlebury & Jimtown.",
      intro: "Three Elkhart County communities, one permit office. See how a Latham fiberglass pool from Paradise Pools gets planned in Bristol, Middlebury and Jimtown.",
      image: "/assets/images/latham-bermuda-fall-house-1510.webp",
      imageAlt: "Latham Bermuda fiberglass pool with a fence in the fall",
      primaryHref: "/contact/?topic=New%20fiberglass%20pool#contact-inquiry",
      primaryLabel: "Start your pool project",
      render: () => townPage("town-elkhart-county")
    },
    "town-edwardsburg": {
      title: "Pool Installation in Edwardsburg, MI | Paradise Pools",
      description: "Planning a pool in Edwardsburg? Paradise Pools installs Latham fiberglass pools. See how Village and Ontwa Township permit and fence rules differ.",
      eyebrow: "Pool installation · Edwardsburg, Michigan",
      heading: "Fiberglass pools\nin Edwardsburg.",
      intro: "An Edwardsburg address can sit in the Village or in Ontwa Township, and the two have different pool rules. Here is how to tell which applies before you plan a Latham fiberglass pool.",
      image: "/assets/images/latham-corinthian-aerial-lawn-1400.webp",
      imageAlt: "Latham Corinthian fiberglass pool seen from above",
      primaryHref: "/contact/?topic=New%20fiberglass%20pool#contact-inquiry",
      primaryLabel: "Start your pool project",
      render: () => townPage("town-edwardsburg")
    },
    "town-niles": {
      title: "Fiberglass Pool Installation in Niles, MI | Paradise Pools",
      description: "Planning a pool in Niles or Buchanan? Paradise Pools installs Latham fiberglass pools. See the Niles fence, setback and permit rules and who to call.",
      eyebrow: "Pool installation · Niles, Michigan",
      heading: "Fiberglass pools\nin Niles.",
      intro: "Niles writes its pool rules into the city zoning ordinance: fence height, distance from the house and a separate fence permit. Buchanan, next door, does it differently. Both are covered here.",
      image: "/assets/images/latham-axiom-14-shale-gray-1500.webp",
      imageAlt: "Latham Axiom fiberglass pool with a spa and tanning ledge",
      primaryHref: "/contact/?topic=New%20fiberglass%20pool#contact-inquiry",
      primaryLabel: "Start your pool project",
      render: () => townPage("town-niles")
    },
    "privacy-policy": {
      title: "Privacy Policy | Paradise Pools",
      description: "Read how Paradise Pools handles website inquiries and pool owner feedback, the services that process information, and how to contact us about privacy.",
      render: privacyPage
    },
    "image-use": {
      title: "Image Use & Questions | Paradise Pools",
      description: "Contact Paradise Pools with a question about an image on this website. Include the page address and identify the image so our team can review it.",
      render: () => `<header class="policy-heading"><p class="eyebrow">Paradise Pools</p><h1>About our website images</h1><p class="policy-intro">Have a question or concern about an image on this website? Please get in touch with our team.</p></header>
        <div class="policy-layout"><nav class="policy-nav" aria-label="Related information"><p class="eyebrow">Get in touch</p><a href="/contact/">Contact Paradise Pools</a><a href="/about-us/">About our team</a><a href="/privacy-policy/">Privacy policy</a></nav>
          <article class="policy-content" aria-label="Image questions"><section><h2>Contact us about an image</h2><p>Email <a href="mailto:service@thinkparadisepools.com">service@thinkparadisepools.com</a> or call <a href="tel:+15742642488">(574) 264-2488</a>. Include the page address and describe which image you are asking about so we can review your concern.</p><p>You can also find our store contact information on the <a href="/locations/">retail locations page</a>.</p></section></article></div>`
    },
    contact: {
      title: "Contact Paradise Pools | Pool Quotes & Service Inquiries",
      description: "Request a pool project quote or pool service from Paradise Pools. Call our Elkhart or Granger stores, or send us a message.",
      eyebrow: "Start a conversation · We'll take it from here",
      heading: "Tell us what\nyou have in mind.",
      intro: "Planning a pool, need a repair or have a water-care question? Send a note to the team and let us know how to reach you.",
      image: poolPhoto,
      imageAlt: "Blue backyard swimming pool",
      render: contactPage
    }
  };

  const elkhart = {
    name: "Elkhart",
    route: "elkhart-store",
    path: "/elkhart-store/",
    phone: "(574) 264-2488",
    tel: "+15742642488",
    address: "655 County Road 17, Suite 11",
    city: "Elkhart, IN 46516",
    directions: "https://www.google.com/maps?ll=41.684287,-85.890114&z=16&t=m&hl=en-US&gl=US&mapclient=embed&cid=18209573714655241702",
    hours: ["Open year-round", "Mon–Fri 9am–5:30pm", "Saturday 9am–1pm", "Sunday closed"],
    // Remove after January 2, 2027.
    notice: { title: "Holiday hours", text: "Closed December 24, 25 and 26. Closing at noon on December 31. Closed January 1 and 2." }
  };
  const granger = {
    name: "Granger",
    route: "granger-store",
    path: "/granger-store/",
    phone: "(574) 277-6444",
    tel: "+15742776444",
    address: "15065 State Road 23",
    city: "Granger, IN 46530",
    directions: "https://www.google.com/maps/place/Paradise+Pools/@41.7327988,-86.1628588,17z/data=!4m13!1m7!3m6!1s0x8816d19c3b87f8d7:0x6ccdbf700d5aa7f3!2s15065+IN-23,+Granger,+IN+46530!3b1!8m2!3d41.7327948!4d-86.1606701!3m4!1s0x8816d19c1ba3f8af:0xb9c063f297fe1ea2!8m2!3d41.7327677!4d-86.1604204",
    hours: ["In season · April–July", "Mon–Fri 9am–5:30pm", "Saturday 9am–1pm", "Sunday closed", "Late season · August–October", "Tue–Fri 9am–5:30pm", "Saturday 9am–1pm", "Sunday & Monday closed", "Off season · November–March", "Closed"],
    notice: { title: "Closed for the season", text: "We plan to reopen March 30. Our Elkhart store is open year-round." }
  };

  function link(href, text, className = "text-link") {
    return `<a class="${className}" href="${href}">${text}</a>`;
  }

  function hero(page, isHome = false, location = elkhart) {
    if (isHome) {
      return `<section class="home-hero" style="--hero-image:url('${poolPhoto}')"><div class="hero-shade"></div><div class="home-hero-inner"><p class="eyebrow light">Pool construction, service & supply · Michiana</p><h1>Make room<br>for <em>summer.</em></h1><p class="hero-copy">Thoughtful pool construction and dependable local care. Paradise Pools has been part of Michiana summers since 1963.</p><div class="hero-actions"><a class="button button-coral" href="/pool-construction/">Explore new pools <span aria-hidden="true">&#8594;</span></a><a class="button button-ghost" href="/service/">Pool service</a></div><div class="hero-proof"><span class="proof-number">1,500+</span><span>in-ground pools built<br>right here in Michiana</span></div></div><div class="hero-side-note"><span>EST. 1963</span><span>Family time starts here</span></div></section>`;
    }
    return `<section class="page-hero${page === pages["pool-service"] ? " pool-service-hero" : ""}"><div class="page-hero-copy"><p class="eyebrow">${page.eyebrow}</p><h1>${page.heading.replace("\n", "<br>")}</h1><p class="hero-copy">${page.intro}</p><div class="hero-actions"><a class="button button-dark" href="${page.primaryHref || (page === pages[location.route] ? '#store-details' : '/contact/')}">${page.primaryLabel || (page === pages[location.route] ? 'Hours & directions' : "Let's talk")} <span aria-hidden="true">&#8594;</span></a><a class="phone-inline" href="tel:${location.tel}">Call ${location.name} ${location.phone}</a></div></div><div class="page-hero-image" style="--hero-image:url('${page.image}')"><span class="image-caption">${page.imageAlt}</span><span class="image-index">PARADISE POOLS · Michiana</span></div></section>`;
  }

  function colorSwatches() {
    const group = (family) => `<div class="color-family"><h3>${family}</h3><ul class="color-grid">${lathamColors.filter((color) => color.family === family).map((color) => `<li><figure><div class="color-water"><img src="${color.water}" alt="Pool water over a Latham ${family} ${color.name} finish" width="400" height="500" loading="lazy" decoding="async"><img class="color-chip" src="${color.swatch}" alt="" width="160" height="160" loading="lazy" decoding="async"></div><figcaption>${color.name}</figcaption></figure></li>`).join("")}</ul></div>`;
    return `<section class="section color-swatches" aria-labelledby="color-swatches-title"><p class="eyebrow">Latham color samples</p><h2 id="color-swatches-title">Twelve finishes.<br>Twelve looks.</h2><p class="color-swatches-intro">Each large photo shows the water over that finish. The small circle shows the finish itself. Photos are from Latham.</p>${group("Crystite Classic")}${group("Crystite Crystal")}</section>`;
  }

  function serviceCards(items) {
    return `<div class="service-grid${items.length === 4 ? ' service-grid-pairs' : ''}">${items.map((item, index) => `<article class="service-card"${item.id ? ` id="${item.id}"` : ''}><span class="card-index">0${index + 1}</span><h3>${item.title}</h3><p>${item.copy}</p>${link(item.href, item.link || "Learn more")}</article>`).join("")}</div>`;
  }

  function trustBand() {
    return `<section class="trust-band"><div><span class="trust-value">1963</span><span>Serving Michiana<br>for generations</span></div><div><span class="trust-value">1,500+</span><span>In-ground pools<br>built locally</span></div><div><span class="trust-value">2</span><span>Neighborhood stores<br>in Elkhart & Granger</span></div></section>`;
  }

  function reviewSection() {
    const elkhartReviews = "https://www.google.com/maps/search/?api=1&query=Paradise+Pools+Elkhart+Indiana";
    const grangerReviews = "https://www.google.com/maps/search/?api=1&query=Paradise+Pools+Granger+Indiana";
    return `<section class="review-section"><div class="review-copy"><p class="eyebrow">Michiana, in good company</p><h2>More than a pool.<br>A place to come together.</h2><p>For over six decades, local families have trusted Paradise Pools to help make the most of home. Read what your neighbors are saying.</p></div><div class="review-links"><a href="${elkhartReviews}" target="_blank" rel="noreferrer"><span>Elkhart customer reviews</span><b aria-hidden="true">&#8599;&#65038;</b></a><a href="${grangerReviews}" target="_blank" rel="noreferrer"><span>Granger customer reviews</span><b aria-hidden="true">&#8599;&#65038;</b></a></div></section>`;
  }

  function homePage() {
    return `<div class="home-first-screen">${hero(null, true)}${trustBand()}</div><section class="section section-intro"><div class="section-heading"><p class="eyebrow">A pool for the way you live</p><h2>Good days start<br>in the <em>backyard.</em></h2></div><div class="section-intro-copy"><p>Whether you're dreaming up a new pool or looking after the one you love, our local team brings experience, thoughtful guidance and dependable care to every season.</p>${link("/pool-construction/", "Meet your pool possibilities", "text-link arrow-link")}</div></section><section class="home-offerings"><div class="offering-main" style="--offering-image:url('${couplePhoto}')"><div class="offering-overlay"><p class="eyebrow light">Made for your kind of summer</p><h2>Room to<br><em>unwind.</em></h2>${link("/pool-construction/", "Explore new pools", "button button-light")}</div></div><div class="offering-list"><p class="eyebrow">Here for the whole pool life</p><a href="/service/"><span>01</span><strong>Pool service</strong><small>Opening, closing, repairs & more</small><b>&#8594;</b></a><a href="/automatic-covers/"><span>02</span><strong>Automatic covers</strong><small>Installation & service</small><b>&#8594;</b></a><a href="/equipment/"><span>03</span><strong>Equipment</strong><small>Repair, replacement & advice</small><b>&#8594;</b></a><a href="/pool-chemicals/"><span>04</span><strong>Water care</strong><small>BioGuard & Mineral Springs</small><b>&#8594;</b></a></div></section>${reviewSection()}<section class="home-cta"><div><p class="eyebrow light">A real person is ready to help</p><h2>Let's get your<br>pool plans <em>moving.</em></h2></div><div><p>Visit us in Elkhart or Granger, or tell us a little about what you're looking for.</p><a class="button button-coral" href="/contact/">Start a conversation <span aria-hidden="true">&#8594;</span></a></div></section>`;
  }

  function modelGallery() {
    // Match the initial browser order so hydration does not move the sections
    // below the catalog after a visitor arrives through an older anchor link.
    const cards = [...poolModels].sort((a, b) => comparePoolModels(a, b)).map((model) => {
      const facets = poolModelFacets(model);
      const depthRanges = facets.depthRanges.map(([minimum, maximum]) => `${minimum},${maximum}`).join(";");
      return `<article class="pool-model-card${model.featuredOrder ? " pool-model-card-featured" : ""}" data-model-id="${model.id}" data-featured-order="${model.featuredOrder || ""}" data-shapes="${facets.shapes.join(",")}" data-lengths="${facets.lengths.join(",")}" data-depth-ranges="${depthRanges}" data-features="${facets.features.join(",")}"><a href="${model.url}" target="_blank" rel="noreferrer">${model.featuredOrder ? `<span class="model-featured-label">Most popular</span>` : ""}<img src="${model.image}" alt="Latham ${model.name} fiberglass pool" loading="lazy"><span class="model-name">${model.name}</span></a><div class="model-details"><p><strong>Type</strong><span>${model.type}</span></p><p><strong>Sizes</strong><span>${model.sizes}</span></p><p><strong>Dimensions</strong><span>${model.dimensions}</span></p><p><strong>Features</strong><span>${model.features}</span></p></div><label class="model-compare-toggle"><input type="checkbox" value="${model.id}" aria-label="Add ${model.name} to pool comparison"><span>Add to compare</span></label><a class="text-link" href="${model.url}" target="_blank" rel="noreferrer">View Latham specifications <span aria-hidden="true">&#8599;&#65038;</span></a></article>`;
    }).join("");
    return `<div class="pool-catalog-intro"><div><p class="eyebrow">A good place to start</p><h3>Most popular pools</h3></div><p>Start with these customer favorites, then explore the full range to find a shape and size that suits your backyard.</p></div><div class="pool-catalog-toolbar" aria-label="Filter and sort pool models"><label class="pool-filter-search">Search<input type="search" data-pool-filter="search" placeholder="Model, size or feature"></label><label>Shape<select data-pool-filter="shape"><option value="">All shapes</option><option value="rectangular">Rectangular</option><option value="freeform">Freeform</option><option value="plunge">Plunge</option></select></label><label>Size<select data-pool-filter="size"><option value="">Any size</option><option value="small">Up to 25 ft</option><option value="medium">Over 25 to 35 ft</option><option value="large">Over 35 ft</option></select></label><label>Depth<select data-pool-filter="depth"><option value="">Any depth</option><option value="5">Maximum 5 ft</option><option value="6">Maximum 6 ft</option><option value="7">Maximum 7 ft</option><option value="over-7">Includes depth over 7 ft</option></select></label><label>Feature<select data-pool-filter="feature"><option value="">Any feature</option><option value="tanning-ledge">Tanning ledge</option><option value="spa">Built-in spa</option><option value="swim-up-seating">Swim-up seating</option><option value="auto-cover">Auto-cover ready</option><option value="swim-lane">Swim lane</option><option value="wading-area">Wading area</option></select></label><label>Sort by<select data-pool-filter="sort"><option value="recommended">Recommended</option><option value="name">Name A to Z</option><option value="smallest">Smallest option</option><option value="largest">Largest option</option><option value="shallowest">Shallowest maximum depth</option><option value="deepest">Deepest maximum depth</option></select></label><button class="pool-filter-reset" type="button" data-clear-pool-filters>Clear filters</button></div><div class="pool-catalog-status"><p data-pool-results aria-live="polite">Showing ${poolModels.length} models</p></div><div class="pool-model-grid">${cards}</div><p class="pool-no-results" data-pool-empty hidden>No pools match those filters. Try changing or clearing your selections.</p><p class="model-size-note">Size and depth filters match the same listed pool size within a collection. Feature availability varies by model and option; confirm your selected combination with our team. Collections without listed depths are excluded when filtering by depth. Latham dimensions and water volumes may vary by up to 3%; measurements refer to the outside edge of the pool. Confirm current specifications and backyard fit with Paradise Pools.</p>`;
  }

  function poolShapeGuide() {
    return `<section class="section pool-shape-guide" id="pool-designs-style" aria-labelledby="pool-shapes-title">
      <p class="eyebrow">Pool designs & styles</p><h2 id="pool-shapes-title">Find your shape.<br>Make it your own.</h2>
      ${serviceCards([
        { id: "rectangle", title: "Rectangular pools", copy: "Explore straight-sided Latham designs, including Olympia and Apollo. Use the catalog's Rectangular shape filter to compare models, sizes and listed features.", href: "#pool-models", link: "Browse pool models" },
        { id: "freeform", title: "Freeform pools", copy: "Prefer a curved outline? The catalog includes freeform designs such as Aruba. Choose Freeform in the shape filter to explore the available models.", href: "#pool-models", link: "Browse freeform options" },
        { id: "tanning-ledges", title: "Tanning ledges", copy: "Several models in our catalog include a tanning ledge. Use the Tanning ledge feature filter, then confirm the dimensions and options for your selected pool with our team.", href: "#pool-models", link: "Explore models with ledges" },
        { id: "spas", title: "Pools with spas", copy: "Explore built-in spa options in the Astoria collection and selected Axiom models. Check the individual model's specifications and talk with our team about the combination that fits your plans.", href: "#pool-models", link: "Explore pool and spa options" }
      ])}
    </section>`;
  }

  function fiberglassPoolPage() {
    return `${hero(pages["new-pools"])}${trustBand()}<section class="section fiberglass-intro"><div><p class="eyebrow">Our focus: Latham fiberglass</p><h2>One-piece strength.<br>Made for your backyard.</h2><p>Paradise Pools specializes in installing Latham fiberglass pools, with a range of shapes from clean-lined rectangles to relaxed freeforms. Choose a model, then personalize the look and features with our team.</p><a class="text-link" href="/photo-gallery/">Browse the pool photo gallery <span aria-hidden="true">&#8594;</span></a></div><div class="fiberglass-aside"><strong>Since 1963</strong><p>Local pool construction experience, with more than 1,500 in-ground pools built across Michiana.</p></div></section><section class="section split-section" id="installation-timeline"><div><p class="eyebrow">Fiberglass pool installation</p><h2>How long does<br>installation take?</h2></div><div class="split-note"><p>Once construction starts, installing a fiberglass pool is a 3 to 5 day process. A fiberglass pool arrives as a single finished shell, which is why it goes in faster than a pool built in place.</p><p>Concrete, pavers or other decking may not be finished at the time the pool is installed. We will walk you through the full schedule for your backyard before work begins.</p><a class="text-link" href="/contact/">Ask about installation dates <span aria-hidden="true">&#8594;</span></a></div></section><section class="section section-centered" id="installation-steps"><p class="eyebrow">From first visit to first swim</p><h2>How a fiberglass pool<br>installation works.</h2>${serviceCards([
        { title: "Choose your pool", copy: "Pick a Latham fiberglass model, size and finish with our team, then add the options that fit how you want to use it.", href: "#pool-models", link: "Browse pool models" },
        { title: "Plan your backyard", copy: "We talk through where the pool will sit, access to your yard and the features around it, so you know the plan before work starts.", href: "/contact/", link: "Start planning" },
        { title: "Install the pool", copy: "Once construction starts, putting the pool in is a 3 to 5 day process. We keep you posted on the schedule along the way.", href: "#installation-timeline", link: "See the timeline" },
        { title: "Finish the space", copy: "Decking such as concrete or pavers may follow the pool itself. Add an automatic cover, lighting or a water feature to make it yours.", href: "#tile-options", link: "Explore upgrades" }
      ])}</section><section class="section split-section" id="fiberglass-vs-vinyl"><div><p class="eyebrow">Fiberglass or vinyl liner?</p><h2>Why we install<br>fiberglass.</h2><p>Paradise Pools has built gunite, vinyl liner and fiberglass pools since 1963, and we still replace more than 50 vinyl liners a year. That experience is why our new pools today are Latham fiberglass.</p></div><div class="split-note"><h3>One finished shell</h3><p>A fiberglass pool is made in one piece and delivered ready to set, so installation takes days once construction starts.</p><h3>No liner to replace</h3><p>A vinyl liner pool needs a new liner from time to time. A fiberglass pool has no liner.</p><h3>Shapes and features built in</h3><p>Steps, benches, tanning ledges and built-in spas are part of the shell on the models that include them.</p><h3>Already own a vinyl liner pool?</h3><p>We can help with that too. Ask about liner replacement on our pool service page.</p><a class="text-link" href="/service/">Explore pool service <span aria-hidden="true">&#8594;</span></a></div></section>${poolShapeGuide()}<section class="section model-section" id="pool-models"><p class="eyebrow">Explore Latham fiberglass models</p><h2>Different shapes.<br>Same Latham craftsmanship.</h2>${modelGallery()}<p class="model-disclaimer">Model availability, dimensions and features can vary. Ask Paradise Pools about current Latham options for your site.</p></section><section class="section split-section" id="finishes"><div><p class="eyebrow">Colors & finishes</p><h2>Choose how your<br>water looks.</h2><p>The finish you pick changes the color of the water itself. Latham offers two families of Crystite finishes, and each color gives the water its own look, from pale aqua to deep blue. Stop in to see the samples and we will help you compare them.</p></div><div class="split-note"><h3>Crystite Classic</h3><p>Sapphire Blue, Coastal Bronze, Shale Grey, Ocean Blue, Night Sky and Whisper White.</p><h3>Crystite Crystal</h3><p>Latham's premium finish, made for extra sparkle and shimmer. Sapphire Blue, Coastal Bronze, Shale Grey, Ocean Blue, Night Sky and Pearl White.</p><h3>Waterline & inlaid tile</h3><p>Five Latham tile series: Monet, Night Life, Radiant, Abyss and Italian. Each tile comes as a 6x6 waterline tile and a 2x2 inlaid tile.</p><h3>Good to know</h3><p>Colors look different in print and on screens than in sunlight and water. Final selections depend on your pool model and current availability.</p></div></section>${colorSwatches()}<section class="upgrade-section" id="tile-options"><div class="upgrade-heading"><p class="eyebrow light">Personalize your pool</p><h2>Latham upgrades<br>& available options</h2><p>Build your pool around how you want to use it. Final selections depend on model, site conditions and project scope.</p></div><div class="upgrade-grid"><div><strong>LED lighting</strong><span>Set the brightness and color for a soft evening glow or a livelier night swim.</span></div><div><strong>Heaters & heat pumps</strong><span>Choose heating equipment for your comfort and season.</span></div><div><strong>Slides</strong><span>Add a playful feature where the layout allows.</span></div><div><strong>Automatic pool cleaners</strong><span>Explore cleaner options to simplify regular upkeep.</span></div><div><strong>Cascades & bubblers</strong><span>Add movement and sound with a cascading waterfall or bubblers.</span></div><div><strong>Safety ledges</strong><span>A ledge built into the pool wall gives swimmers a foothold and a place to pause.</span></div><div><strong>Textured steps & seats</strong><span>Non-slip surfaces for getting in, getting out and relaxing.</span></div><div><strong>Salt system options</strong><span>Discuss saltwater-compatible equipment and setup.</span></div><div id="color-finish"><strong>Finishes & colors</strong><span>Crystite Classic and premium Crystite Crystal finishes, each with its own water color. <a href="#finishes">See the colors</a>.</span></div><div><strong>Tile & mosaics</strong><span>Waterline and inlaid tile from the Monet, Night Life, Radiant, Abyss and Italian series. We will confirm what suits your model and finish.</span></div><div><strong>Concrete deck</strong><span>Plan the deck area around access, seating and circulation.</span></div><div><strong>Additional concrete</strong><span>Extra concrete can be discussed and is an additional cost.</span></div></div><p class="upgrade-note">Options and compatibility vary by pool model, site and equipment package. We'll review what's available for your project.</p></section><section class="section vinyl-note"><div><p class="eyebrow">Already have a vinyl liner pool?</p><h2>Liner replacement is a service.</h2><p>We replace more than 50 vinyl liners each year. Learn about liner replacement and our other pool services.</p><a class="button button-dark" href="/vinyl-liner-replacement/">About liner replacement <span aria-hidden="true">&#8594;</span></a> <a class="text-link" href="/service/">Explore pool service <span aria-hidden="true">&#8594;</span></a></div></section><section class="bottom-cta"><div><p class="eyebrow">Ready when you are</p><h2>Let's plan your Latham pool.</h2></div><a class="button button-dark" href="/contact/">Request a fiberglass pool quote <span aria-hidden="true">&#8594;</span></a></section>`;
  }

  function equipmentPage() {
    return `${hero(pages.equipment)}<section class="section split-section"><div><p class="eyebrow">Keep the water moving</p><h2>Equipment that<br>works for you.</h2><p>Pumps, filters and heaters are the behind-the-scenes essentials of a healthy pool. Paradise Pools can help you troubleshoot, repair or explore a replacement when your system needs attention.</p><a class="button button-dark" href="/contact/">Ask about equipment <span aria-hidden="true">&#8594;</span></a></div><div class="equipment-list"><h3>We repair</h3><p><a href="/pool-pump-repair/">Pumps & motors</a></p><p><a href="/pool-heater-repair/">Heaters</a></p><p><a href="/pool-filter-repair/">Filters</a></p><p>Automatic cleaners</p><p>Salt systems</p><p>Automatic pool covers</p><p>And more</p></div></section><section class="feature-strip equipment-brands" id="equipment-brands"><img src="/assets/images/elkhart-store-equipment-display-1448.webp" width="1448" height="1086" alt="Pool equipment on display at the Paradise Pools Elkhart store" loading="lazy"><div><p class="eyebrow light">Brands we sell</p><h2>Pentair and<br>Hayward.</h2><p>We primarily sell Pentair and Hayward equipment. Tell us what you have now and what it is doing, and we will help you choose a replacement that fits your pool.</p></div></section><section class="bottom-cta"><div><p class="eyebrow">Not sure what you need?</p><h2>Describe the issue. We'll help you sort it out.</h2></div><a class="button button-coral" href="/contact/">Request a repair <span aria-hidden="true">&#8594;</span></a></section>`;
  }

      function faqSection(eyebrow, title, introduction, questions) {
        return `<section class="section faq-section"><div class="faq-heading"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2><p>${introduction}</p></div><div class="faq-list">${questions.map((item) => `<details><summary>${item.question}<span aria-hidden="true">+</span></summary><div class="faq-answer"><p>${item.answer}</p>${item.image ? `<img class="faq-product-image" src="${item.image}" alt="${item.imageAlt}" loading="lazy">` : ""}${item.link ? `<a class="text-link" href="${item.link.href}">${item.link.label} <span aria-hidden="true">&#8594;</span></a>` : ""}</div></details>`).join("")}</div></section>`;
      }

      // Question-and-answer data for search engines. Answers are plain text.
      function faqSchema(questions) {
        const data = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: questions.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) };
        return `<script type="application/ld+json">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script>`;
      }

      function installationFaq() {
        const questions = [
          { question: "How long does it take to install a fiberglass pool?", answer: "Once construction starts, installing the pool is a 3 to 5 day process. Planning, choosing your model and scheduling come before that, so talk with us early about the season you have in mind." },
          { question: "How much does a fiberglass pool cost?", answer: "Pricing for a fiberglass pool begins in the mid $60,000 to $110,000 range. That is an installed base price. Options and add-ons are additional. Contact us for a quote on the model you have in mind.", link: { href: "/contact/", label: "Request a fiberglass pool quote" } },
          { question: "Will the concrete or pavers be finished when the pool is installed?", answer: "Not always. Concrete, pavers or other decking may not be completed at the time the pool is installed. We will go over the full schedule for your backyard before work begins." },
          { question: "What kind of pools does Paradise Pools install?", answer: `We install Latham fiberglass in-ground pools. Our catalog includes ${poolModels.length} Latham models, from rectangular designs such as Olympia and Apollo to freeform shapes, with options like tanning ledges and built-in spas on selected models.` },
          { question: "Can a fiberglass pool use a saltwater system?", answer: "Yes. Latham builds its fiberglass pools to handle saltwater systems. Ask us about saltwater-compatible equipment for the model you choose." },
          { question: "Does a fiberglass pool come with a warranty?", answer: "Latham backs its fiberglass pools with a limited lifetime warranty. We will go over the current warranty terms for your model before you decide." },
          { question: "What colors do fiberglass pools come in?", answer: "Latham offers Crystite Classic and Crystite Crystal finishes in colors such as Sapphire Blue, Ocean Blue, Night Sky, Coastal Bronze and Shale Grey, plus Whisper White in Classic and Pearl White in Crystal. Each one changes how the water looks.", link: { href: "#finishes", label: "See colors and finishes" } },
          { question: "Do you still build vinyl liner or gunite pools?", answer: "Our history includes gunite, vinyl liner and fiberglass pools. Today our new pool construction is focused on Latham fiberglass. If you already own a vinyl liner pool, we replace more than 50 liners a year.", link: { href: "/service/", label: "Explore pool service" } },
          { question: "Can I add an automatic cover to a new fiberglass pool?", answer: "Yes. Paradise Pools installs and services Coverstar automatic covers, and several Latham models in our catalog are listed as automatic-cover ready. We will confirm what fits your selected model.", link: { href: "/automatic-covers/", label: "Explore pool covers" } },
          { question: "Where do you install pools?", answer: "Across Michiana. We have installed pools in Granger, Elkhart, Bristol, Goshen, Mishawaka, South Bend, Edwardsburg, Niles, Middlebury, Osceola, Jimtown and Buchanan. Not sure if you are in our area? Ask us." },
          { question: "How do I get a quote for a fiberglass pool?", answer: "Send us a message through the contact page or call our Elkhart or Granger store. Tell us about your backyard and the models you like, and our team will follow up.", link: { href: "/contact/", label: "Request a fiberglass pool quote" } }
        ];
        return faqSection("Fiberglass pool installation questions", "Straight answers before you dig.", "A few things homeowners ask us first. For anything about your own backyard, our team is glad to talk it through.", questions) + faqSchema(questions);
      }

      function poolCoversFaq() {
        const questions = [
          { question: "What is the difference between an automatic, solid and mesh pool cover?", answer: "An automatic cover opens and closes at the push of a button, so it suits everyday use through the swim season. Manual solid and manual mesh safety covers are put on for the off-season. Solid blocks sunlight and debris. Mesh lets rainwater through and has a lower up-front cost." },
          { question: "Is a solid or mesh cover better for winter?", answer: "Both protect the pool through the off-season. A solid cover blocks sunlight and debris, so there is usually less cleaning in spring. A mesh cover lets rain and snowmelt drain through and costs less up front. We can help you choose based on your pool and yard." },
          { question: "Can an automatic cover lower my pool costs?", answer: "It can. Coverstar says its automatic covers can reduce water evaporation by up to 90%, pool heating costs by up to 70%, electricity costs by up to 50% and chemical use by up to 60%. These are manufacturer estimates, and results depend on your pool and how you use it." },
          { question: "What colors do Coverstar automatic covers come in?", answer: "Coverstar lists ten cover colors: Navy, Royal Blue, Light Blue, Aqua, Forest Green, Tan, Mocha, Grey, Charcoal and Black. We will confirm current availability for your pool." },
          { question: "Is a pool cover a substitute for a fence?", answer: "No. A cover adds a layer of protection when it is properly closed and secured, but it does not replace required fencing, alarms or adult supervision." }
        ];
        return faqSection("Pool cover questions", "Automatic, solid or mesh?", "A few things pool owners ask us when choosing a cover.", questions) + faqSchema(questions);
      }

      function waterTestingFaq() {
        const questions = [
          { question: "Is pool water testing free?", answer: "Yes. Bring a pool water sample to a Paradise Pools retail location and our team will test it on site at no charge, then explain the results and the next step for your pool." },
          { question: "How long does a water test take?", answer: "About five minutes in the store. You can wait while we run it and go over the results with you." },
          { question: "Do you test spa and hot tub water too?", answer: "Yes. Bring a spa water sample the same way you would a pool sample and we will test it in store." },
          { question: "What does the water test check?", answer: "Our BioGuard ALEX analysis reports chlorine, pH, total alkalinity, total hardness, stabilizer (cyanuric acid), total dissolved solids, copper, iron and phosphate, plus salt for saltwater pools. It also gives an overall water balance reading." },
          { question: "How often should I have my pool water tested?", answer: "BioGuard recommends testing when you open and close your pool, then every two weeks in season or at least once a month. Test again after heavy use, storms or a noticeable change in the water." },
          { question: "My pool is green or cloudy. Should I bring a sample?", answer: "Yes. Color and cloudiness are clues, not a complete diagnosis. Testing first lets us match the treatment to what your water actually needs.", link: { href: "/green-cloudy-pool-water/", label: "Green or cloudy water: step by step" } },
          { question: "Where can I get my pool water tested?", answer: "At our Elkhart store, 655 County Road 17, Suite 11, which is open year-round, and at our Granger store, 15065 State Road 23, during its season. Check store hours before you come.", link: { href: "/locations/", label: "See both retail locations" } }
        ];
        return faqSection("Water testing questions", "Good to know before you stop in.", "Quick answers about bringing in a sample. Call either store if you have a question we did not cover.", questions) + faqSchema(questions);
      }

      function waterCareFaq() {
        const questions = [
          { question: "Is pool water testing free?", answer: "Yes. Bring a pool water sample to a Paradise Pools retail location and our team will test it on site at no charge, then explain the results and the next step for your pool." },
          { question: "How often should I test my pool water?", answer: "BioGuard recommends testing when you open and close your pool, then every two weeks in season or at least once a month. Test again after heavy use, storms or a noticeable change in the water. Bring a sample to an Elkhart or Granger retail location for on-site testing and help interpreting the results." },
          { question: "What chemicals does a pool need every week?", answer: "In swim season, plan on a sanitizer, a maintenance shock and an algae preventive, plus a balancer when a test calls for it. Salt pools on the Mineral Springs program use Renewal weekly. The amounts depend on your pool and the product label.", link: { href: "#weekly-care", label: "See the weekly routine" } },
          { question: "How often should I shock my pool?", answer: "BioGuard recommends shocking as part of weekly care, and more often when the pool gets heavy use. Read the label for how long to wait before swimming." },
          { question: "Is a saltwater pool chlorine free?", answer: "No. A salt system makes chlorine from the salt in the water. You still need to test the water and keep it balanced." },
          { question: "What kind of salt goes in a pool?", answer: "High-purity sodium chloride made for pools. Hayward calls for salt that is more than 99% pure and Pentair for 99.8%. Both warn against rock salt and iodized salt. Check the manual for your system." },
          { question: "What should I do if my pool water turns cloudy?", answer: "Start with circulation, sanitizer and water balance, then have a sample tested. Our step-by-step guide walks through what to do next.", link: { href: "/green-cloudy-pool-water/#cloudy-pool", label: "How to clear cloudy pool water" }, image: "https://dpbvj4a9anukr.cloudfront.net/303ea2c8-8d4b-4eaa-916a-124b41d84728/ff73366c-3241-497a-ad7a-7dc8668c5ff2/24362d65c32110d487a5a879addfaae4/shock-product-feature.png", imageAlt: "BioGuard Smart Shock product visual" },
          { question: "The water looks dirty. Should I add chemicals?", answer: "Leaves, grit and visible debris need physical cleaning first: empty skimmer and pump baskets, brush surfaces, and vacuum as appropriate. If the water stays hazy after circulation and cleaning, bring in a sample so the water can be tested before selecting BioGuard treatment." },
          { question: "What if the pool is green or has algae?", answer: "Clear out debris and have a sample tested before you treat. Our step-by-step guide covers algae and the BioGuard care we carry for it.", link: { href: "/green-cloudy-pool-water/#green-pool", label: "How to clear a green pool" }, image: "https://dpbvj4a9anukr.cloudfront.net/303ea2c8-8d4b-4eaa-916a-124b41d84728/ff73366c-3241-497a-ad7a-7dc8668c5ff2/d75f57a6ac902f03dff37783bda41fab/algae-product-feature.png", imageAlt: "BioGuard algae-care product visual" },
          { question: "What if my pH or water balance is off?", answer: "Have the sample tested before adding a balancer. BioGuard offers products for adjusting pH and total alkalinity in either direction; the right one depends on the test results and the pool's sanitation system.", image: "https://dpbvj4a9anukr.cloudfront.net/303ea2c8-8d4b-4eaa-916a-124b41d84728/ff73366c-3241-497a-ad7a-7dc8668c5ff2/b82f3ccfea543e5bff307bfbf4fee33d/balancer-product-feature.png", imageAlt: "BioGuard water-balancing product visual" },
          { question: "What causes scale, staining or irritation?", answer: "These can have different causes. An on-site water analysis can look at pH, minerals and related factors before you add a corrective product." },
          { question: "Can I combine pool chemicals to clear water faster?", answer: "No. Never mix pool chemicals together or combine products in a container. Use one product at a time as directed on its label, and ask the retail team to review your test results if you're unsure what to add." },
          { question: "How should I store pool chemicals?", answer: "Keep them dry, in their original labeled containers, and locked away from children and animals. Never store or mix different products together, including two kinds of chlorine. The CDC has a full safety guide.", link: { href: "https://www.cdc.gov/healthy-swimming/toolkit/pool-chemical-safety.html", label: "CDC pool chemical safety" } },
          { question: "When should I ask for in-store help?", answer: "Bring a fresh water sample when you see a persistent color, clarity or comfort problem, or before making a major water adjustment. The Elkhart and Granger teams can test the sample on site and discuss BioGuard or Mineral Springs solutions." }
        ];
        return faqSection("Pool chemical questions", "Clear answers for clearer water.", "Water problems can have more than one cause. Test first, then match the next step to your pool and its equipment.", questions) + faqSchema(questions);
      }

      function equipmentFaq() {
        return faqSection("Pool equipment help", "Common problems, safer next steps.", "A few observations can help our technicians narrow down a repair. Don't open electrical, gas or pressurized equipment; contact us when a problem persists or a safety device trips.", [
          { question: "What brands of pool equipment do you sell?", answer: "We primarily sell Pentair and Hayward equipment. Contact us or stop by a retail location to talk through a pump, filter, heater or other replacement for your pool." },
          { question: "The pump won't start. What can I check?", answer: "Check that the timer or controller is set to run and look for a tripped breaker or GFCI. If a breaker trips again, leave it off and call for service. Don't open the motor, wiring or control panel.", link: { href: "/pool-pump-repair/", label: "Pool pump repair" } },
          { question: "The pump runs, but water flow is weak or bubbles appear. What does that mean?", answer: "A low pool water level, full skimmer basket, clogged pump basket or restricted filter can reduce flow. Turn equipment off before opening a basket or filter, and never let a pump run dry. If flow doesn't return after safe basic checks, request a service visit." },
          { question: "Why is filter pressure rising or the return flow dropping?", answer: "The filter may need cleaning or backwashing according to its type and manufacturer instructions. A blocked basket, closed valve or circulation issue can also affect flow. If pressure stays abnormal after routine maintenance, stop and have the system inspected.", link: { href: "/pool-filter-repair/", label: "Pool filter repair" } },
          { question: "The heater won't heat the pool. Should I restart it?", answer: "Confirm the pool is circulating and check the thermostat or controller setting. Error codes, repeated shutdowns, gas odor or electrical issues need a qualified technician. Don't remove heater panels or attempt gas or electrical repairs.", link: { href: "/pool-heater-repair/", label: "Pool heater repair" } },
          { question: "My salt system shows a warning or low output. What should I do?", answer: "Check the display message and make sure the system has normal circulation. Test the water independently; a control reading does not replace a water test. Cell cleaning and maintenance must follow the equipment manual. Contact us for persistent warnings or compatibility questions." },
          { question: "My automatic cover stops or moves unevenly. Can I force it?", answer: "No. Stop operating it, keep people clear of the mechanism, and check only for an obvious obstruction without reaching into the tracks. Don't bypass switches or adjust the drive system. Paradise Pools services automatic covers, including Coverstar systems." }
        ]);
      }

      function poolCoversPage() {
    return `${hero(pages["automatic-covers"])}
      <section class="section split-section">
        <div>
          <p class="eyebrow">Our specialty: automatic pool covers</p>
          <h2>More time covered.<br>More time to swim.</h2>
          <p>A pool cover helps keep out leaves and debris, limit evaporation and reduce heat loss when the pool is closed. Automatic covers make everyday use easier, and a properly closed, secured cover adds a layer of protection when the pool is unattended.</p>
          <p>Paradise Pools installs and services automatic pool covers, including Coverstar systems. A pool cover is not a substitute for required fencing, alarms or adult supervision.</p>
          <button type="button" class="button button-dark" data-scroll-to="cover-options-title">Explore track, control &amp; fabric options <span aria-hidden="true">&#8595;</span></button>
        </div>
        <div class="cover-facts">
          <div><strong>Less upkeep</strong><span>Help keep leaves and debris out between swims.</span></div>
          <div><strong>Hold heat</strong><span>Reduce heat loss and evaporation when the cover is closed.</span></div>
          <div><strong>Easy routine</strong><span>Open and close with less hands-on effort than a manual cover.</span></div>
        </div>
      </section>
      ${coverstarOptions()}${coverStateGallery(pages["automatic-covers"], coverClosedPhoto)}
      ${coverstarBenefits()}
      <section class="section section-centered">
        <p class="eyebrow">Choose the cover that fits your pool</p>
        <h2>One pool. A few good options.</h2>
        ${serviceCards([
          { title: "Automatic covers", copy: "Our specialty. Push-button convenience for regular use, plus less debris and reduced evaporation when closed. Paradise Pools installs and services Coverstar systems.", href: "/contact/", link: "Ask about automatic covers" },
          { title: "Manual solid covers", copy: "Made for the off-season. A solid safety cover blocks sunlight and keeps debris out, which means less cleaning when you open the pool in spring.", href: "/contact/", link: "Ask about solid covers" },
          { title: "Manual mesh covers", copy: "A fine mesh safety cover lets rainwater pass through while keeping leaves and debris out. A durable seasonal cover with a lower up-front cost.", href: "/contact/", link: "Ask about mesh covers" }
        ])}
        <p class="form-privacy">Cover fit, anchoring and product rating matter. A cover is not a replacement for required pool barriers or active adult supervision.</p>
      </section>
      <section class="bottom-cta"><div><p class="eyebrow">Automatic, solid or mesh</p><h2>Let's find your cover solution.</h2></div><a class="button button-dark" href="/contact/">Ask about pool covers <span aria-hidden="true">&#8594;</span></a></section>`;
  }

  // Product groups follow Dan's own list: chlorine, salt, shock, sand and weekly care.
  // BioGuard, Hayward and CDC facts were read December 30, 2026.
  const chemicalTypes = [
    ["chlorine", "Chlorine", "Sanitizes the water day to day. It comes as slow-dissolving tabs or sticks for steady feeding, granules that dissolve quickly, and liquid.", "BioGuard tabs, sticks or granules that suit your pool surface and how you feed it: floater, skimmer or chlorinator."],
    ["salt", "Pool salt", "Feeds a salt system, which turns the salt into chlorine. A saltwater pool is still a chlorine pool, so it still needs testing and balancing.", "High-purity pool salt, or the Mineral Springs line for salt pools: Beginnings to start the season and Renewal each week."],
    ["shock", "Shock", "Breaks down sweat, sunscreen and other waste that regular chlorine leaves behind. A maintenance shock keeps water clear. A stronger one helps after a problem.", "A weekly maintenance shock, or Smart Shock for cloudy water. BioGuard also makes a non-chlorine shock. Tell us if you have a vinyl liner or a salt system."],
    ["filter-sand", "Filter sand", "Traps dirt inside a sand filter. It is not a chemical, but tired sand can leave water hazy no matter what you add.", "The grade and amount listed in your filter's manual. Would you rather not do it yourself? We <a href=\"/pool-filter-repair/\">change filter sand</a> for $265."],
    ["balancers", "Balancers", "Bring pH, alkalinity and hardness into range, which is easier on swimmers, surfaces and equipment and helps your sanitizer work.", "The BioGuard balancer your test calls for. Please test before you buy one."],
    ["algae-care", "Algae care", "Helps stop algae before it shows. Sanitizer and shock alone may not prevent every type.", "A weekly preventive such as BioGuard Algae Complete. Already green? Follow our <a href=\"/green-cloudy-pool-water/#green-pool\">green pool steps</a>."]
  ];

  function waterCarePage() {
    return `${hero(pages.chemicals)}
      <section class="section split-section">
        <div>
          <p class="eyebrow">Water care you can feel good about</p>
          <h2>BioGuard is a<br>care system, not<br>just a chemical.</h2>
          <p>Consistent water care helps protect swimmers, keep water comfortable and clear, and avoid preventable wear on pool surfaces and equipment. BioGuard's three-step program starts with sanitizer, follows with shock to remove contaminants, and includes algae control and prevention.</p>
          <p>Paradise Pools carries BioGuard and Mineral Springs products. Bring a water sample to one of our retail locations for <a href="/pool-water-testing/">free on-site water testing</a> and a product plan matched to your pool.</p>
          <a class="button button-dark" href="/locations/">Visit a retail location for more help <span aria-hidden="true">&#8594;</span></a>
        </div>
        <div class="chemical-note">
          <span class="chemical-wordmark">BioGuard</span>
          <p>Test first, then choose care for your pool's actual needs. BioGuard ALEX water analysis evaluates parameters together to help avoid guesswork and unnecessary treatments.</p>
          <a href="https://bioguard.com/pool-answers/troubleshooting" target="_blank" rel="noreferrer">BioGuard water problem guide <span aria-hidden="true">&#8599;&#65038;</span></a>
          <a href="https://bioguard.com/bioguard-alex-professional-water-testing" target="_blank" rel="noreferrer">How ALEX water testing works <span aria-hidden="true">&#8599;&#65038;</span></a>
        </div>
      </section>
      <section class="section repair-signs" aria-labelledby="chemical-types-title">
        <p class="eyebrow">Pool chemicals by type</p><h2 id="chemical-types-title">What it does.<br>What to ask for.</h2>
        <ul class="repair-list">${chemicalTypes.map(([id, name, does, ask]) => `<li id="${id}"><h3>${name}</h3><p><strong>What it does</strong>${does}</p><p><strong>What to ask for</strong>${ask}</p></li>`).join("")}</ul>
        <p class="chemical-types-note">Not every product fits every pool, and stock can vary by store. Test first and follow the product label.</p>
      </section>
      <section class="feature-strip"><img src="/assets/images/elkhart-store-chemical-aisle-1448.webp" width="1448" height="1086" alt="BioGuard pool chemicals on the shelves at the Paradise Pools Elkhart store" loading="lazy"><div><p class="eyebrow light">Bring us your water questions</p><h2>Let's get the<br>water right.</h2><p>Ask about BioGuard, Mineral Springs, free on-site water testing and the right supplies for your pool. Have a spa? We carry spa chemicals and test spa water too.</p><a class="button button-light" href="/locations/">Find store hours &amp; directions <span aria-hidden="true">&#8594;</span></a></div></section>
      <section class="section section-centered">
        <p class="eyebrow">BioGuard's three-step approach</p><h2>Clear water is a routine.</h2>
        ${serviceCards([
          { title: "1 · Sanitize", copy: "A sanitizer helps control bacteria and algae and is the foundation of routine pool care. Match the sanitizer to your pool and equipment.", href: "#chlorine", link: "Chlorine options" },
          { title: "2 · Shock", copy: "Shock oxidizes organic contaminants from swimmers and the environment, and can help restore clarity. Use as part of routine care, not only after a problem appears.", href: "#shock", link: "Shock options" },
          { title: "3 · Prevent algae", copy: "Algae control is its own step; sanitizer and shock alone may not prevent every type of growth. The right treatment depends on the algae and pool.", href: "/green-cloudy-pool-water/#green-pool", link: "Green pool help" }
        ])}
      </section>
      <section class="section split-section" id="weekly-care">
        <div><p class="eyebrow">Weekly pool care</p><h2>A little each week<br>beats a big fix.</h2><p>A steady routine is easier than clearing a green pool. These steps follow BioGuard's pool care guides for the swim season. Your label and your test results set the amounts.</p><a class="button button-dark" href="/pool-water-testing/">Start with a free water test <span aria-hidden="true">&#8594;</span></a></div>
        <div class="split-note">
          <h3>Test at home</h3><p>Check your water two to three times a week when the pool is in regular use.</p>
          <h3>Keep the sanitizer steady</h3><p>Refill the feeder, floater or skimmer as the label directs, or check that your salt system is running.</p>
          <h3>Add your maintenance shock and algae care</h3><p>BioGuard recommends both as part of the weekly routine. Add them one at a time, never together.</p>
          <h3>Brush, vacuum and empty the baskets</h3><p>Do the walls and floor at least once a week. Products work better in a clean pool.</p>
          <h3>Look at the filter gauge</h3><p>Clean or backwash when it reads 8 to 10 psi above normal. <a href="/pool-filter-repair/">More on pool filters</a></p>
        </div>
      </section>`;
  }

  function waterTestingPage() {
    return `${hero(pages["water-testing"])}
      <section class="section section-centered water-testing-steps">
        <p class="eyebrow">How it works</p><h2>Three steps to<br>water you can trust.</h2>
        ${serviceCards([
          { title: "Bring a sample", copy: "Fill a clean container with pool or spa water and bring it to our Elkhart or Granger store.", href: "#water-testing-stores", link: "Find a store" },
          { title: "We test it in store", copy: "Our team runs a BioGuard ALEX water analysis, which looks at your readings together instead of one at a time. It takes about five minutes.", href: "https://bioguard.com/bioguard-alex-professional-water-testing", link: "How ALEX testing works" },
          { title: "Leave with a plan", copy: "We explain the results in plain terms and point you to the BioGuard or Mineral Springs products your water needs.", href: "/pool-chemicals/", link: "Explore water care" }
        ])}
      </section>
      <section class="section split-section">
        <div><p class="eyebrow">What a test tells you</p><h2>Stop guessing.<br>Start with a test.</h2><p>Clear water can still be out of balance, and cloudy or green water can have more than one cause. A test shows what is going on before you spend money on products.</p></div>
        <div class="split-note">
          <h3>Chlorine</h3><p>Whether there is enough sanitizer working in the water to keep it clean.</p>
          <h3>pH, alkalinity and hardness</h3><p>Balance affects swimmer comfort and how well your sanitizer works.</p>
          <h3>Stabilizer, salt and dissolved solids</h3><p>Readings that change how your sanitizer performs over the season.</p>
          <h3>Copper, iron and phosphate</h3><p>These can be behind staining, scale or stubborn water problems.</p>
          <h3>What to do next</h3><p>A product plan matched to your pool surface, sanitation system and results.</p>
        </div>
      </section>
      <section class="feature-strip water-testing-habit"><img src="/assets/images/elkhart-store-front-counter-1448.webp" width="1448" height="1086" alt="Front counter at the Paradise Pools Elkhart store" loading="lazy"><div><p class="eyebrow light">When to test</p><h2>A good habit<br>all season.</h2><p>BioGuard recommends testing when you open and close your pool, then every two weeks in season or at least once a month. Bring a sample any time the water changes color, turns cloudy, or after heavy use or a storm.</p></div></section>
      <section class="locations-grid locations-grid-plain" id="water-testing-stores" aria-label="Where to bring your water sample">${locationCard(elkhart)}${locationCard(granger)}</section>`;
  }

  function retailStoresPage() {
    return `${hero(pages.locations)}
      <section class="section retail-expertise">
        <p class="eyebrow">Experienced pool people, close to home</p>
        <h2>Bring your questions.<br>Leave with a plan.</h2>
        <p>Our Elkhart and Granger retail teams bring years of hands-on knowledge about pools, water care and equipment. Stop in for free on-site water tests: test results can point to the right BioGuard chemicals and a clear next step for your pool.</p>
        <a class="button button-dark" href="/pool-chemicals/">Explore BioGuard water care <span aria-hidden="true">&#8594;</span></a>
        <a class="text-link" href="/pool-water-testing/">How free water testing works <span aria-hidden="true">&#8594;</span></a>
      </section>
      <section class="locations-grid">${locationCard(elkhart)}${locationCard(granger)}</section>
      <section class="section visit-note"><p class="eyebrow">Two retail locations · One local team</p><h2>Pool, water and equipment<br>know-how since 1963.</h2><p>Bring a water sample when you visit. Our team can test it on site for free and help you understand what your water needs, including BioGuard and Mineral Springs options.</p>${townGuideLinks('')}</section>
      ${reviewSection()}`;
  }

  function aboutPage() {
    return `${hero(pages["about-us"])}${trustBand()}
      <section class="section split-section"><div><p class="eyebrow">Built in Michiana</p><h2>Six decades of<br>poolside know-how.</h2></div><div class="split-note"><p>Paradise Pools has built over 1,500 in-ground swimming pools in Michiana since 1963. Our history includes gunite, vinyl liner and fiberglass installations; today, we focus on Latham fiberglass pools, including Olympia and Apollo.</p><p>We take pride in listening to what each homeowner wants now and helping them think through what they'll need for the years ahead. Our team is here for construction, pool care, equipment and supplies.</p></div></section>
      <section class="section story-model-section"><p class="eyebrow">Latham fiberglass pools</p><h2>Olympia and Apollo.</h2><p class="story-model-intro">Two distinct Latham fiberglass models, chosen for the way families want to use their backyard.</p><div class="story-model-grid"><article class="story-model-card"><a href="https://www.lathampool.com/products/olympia-14/" target="_blank" rel="noreferrer"><img src="https://www.lathampool.com/wp-content/uploads/2020/01/majesty-fiberglass-pool-01.jpg" alt="Latham Olympia fiberglass pool" loading="lazy"><span class="model-name">Olympia</span></a><div class="model-details"><p><strong>Type</strong><span>Rectangular fiberglass pool</span></p><p><strong>Sizes</strong><span>Olympia 12, 14 and 16 options</span></p><p><strong>Details</strong><span>Compare the selected shell's dimensions and features in Latham's current specifications.</span></p></div><a class="text-link" href="https://www.lathampool.com/products/olympia-14/" target="_blank" rel="noreferrer">View Olympia specifications <span aria-hidden="true">&#8599;&#65038;</span></a></article><article class="story-model-card"><a href="https://www.lathampool.com/products/apollo-14/" target="_blank" rel="noreferrer"><img src="https://www.lathampool.com/wp-content/uploads/2024/11/Apollo-video.jpg" alt="Latham Apollo fiberglass pool" loading="lazy"><span class="model-name">Apollo</span></a><div class="model-details"><p><strong>Type</strong><span>Rectangular fiberglass pool</span></p><p><strong>Sizes</strong><span>Apollo 14 and 16 options</span></p><p><strong>Apollo 14</strong><span>13 ft 10 in x 32 ft; depth 3 ft 6 in to 6 ft 1 in.</span></p><p><strong>Features</strong><span>Tanning ledge, swim-up seating and automatic-cover-ready option.</span></p></div><a class="text-link" href="https://www.lathampool.com/products/apollo-14/" target="_blank" rel="noreferrer">View Apollo specifications <span aria-hidden="true">&#8599;&#65038;</span></a></article></div><p class="model-disclaimer">Pool imagery and finishes are illustrative; final dimensions, options and availability depend on the selected Latham model and site. We'll help you compare the fit for your backyard.</p></section>
      <section class="home-cta"><div><p class="eyebrow light">The right pool is personal</p><h2>Let's plan your<br>Latham pool.</h2></div><div><p>Tell us about your backyard and we'll help you explore Olympia, Apollo and the options that fit your home.</p><a class="button button-coral" href="/pool-construction/">Explore pool models <span aria-hidden="true">&#8594;</span></a></div></section>${reviewSection()}`;
  }

  function locationCard(location, detail = false) {
    return `<article class="location-card"><div class="location-card-top"><p class="eyebrow">Paradise Pools · ${location.name}</p><h2>${location.name}</h2><a class="location-phone" href="tel:${location.tel}">${location.phone}</a></div><address>${location.address}<br>${location.city}</address><a class="text-link" href="${location.directions}" target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">&#8599;&#65038;</span></a>${location.notice ? `<p class="location-notice"><strong>${location.notice.title}</strong>${location.notice.text}</p>` : ''}<div class="location-hours"><h3>Store hours</h3>${location.hours.map((hour) => `<p>${hour}</p>`).join("")}</div>${detail ? '' : `<a class="text-link location-details-link" href="${location.path}">Visit our ${location.name} store page <span aria-hidden="true">&#8594;</span></a>`}</article>`;
  }

  // Dan's own photos of the Elkhart store, sent December 12, 2026.
  function elkhartStorePhotos() {
    const photos = [
      ["storefront-side", "Front of the Paradise Pools store in Elkhart", "Our Elkhart store front"],
      ["storefront-front", "Paradise Pools store building on County Road 17 in Elkhart", "On County Road 17"],
      ["front-counter", "Front counter at the Paradise Pools Elkhart store", "The front counter"],
      ["chemical-aisle", "BioGuard pool chemicals on the shelves at the Elkhart store", "BioGuard pool chemicals"],
      ["water-care-shelves", "Water care products on display at the Elkhart store", "Water care products"],
      ["equipment-display", "Pool heater, filters and pump on display at the Elkhart store", "Heaters, filters and pumps"]
    ];
    return `<section class="section photo-gallery-section" aria-labelledby="store-photos-title"><div class="gallery-intro"><p class="eyebrow">Inside the store</p><h2 id="store-photos-title">See the Elkhart store<br>before you visit.</h2><p>Pool chemicals, water care products and equipment are on the floor, and our team is at the counter to help.</p></div><div class="photo-gallery-grid">${photos.map(([key, alt, caption]) => { const sources = storePhotos[key]; const largest = sources.at(-1); return `<figure class="photo-gallery-item"><img src="${largest.src}" alt="${alt}" width="${largest.width}" height="${largest.height}" srcset="${sources.map((source) => `${source.src} ${source.width}w`).join(", ")}" sizes="(max-width: 620px) 86vw, (max-width: 900px) 42vw, 27vw" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`; }).join("")}</div></section>`;
  }

  function retailLocationPage(location) {
    const other = location === elkhart ? granger : elkhart;
    const seasonalNote = location === elkhart
      ? "Our Elkhart store keeps the same hours all year: Monday–Friday and Saturday, closed Sunday. Check the hours alongside this note before making the trip."
      : "Visit Granger Monday–Friday or Saturday during April–July. From August–October, the store is closed on Mondays as well as Sundays. Granger is closed November–March; our Elkhart store is open year-round if you need help during the off season.";
    return `${hero(pages[location.route], false, location)}
      <section class="locations-grid store-location-detail" id="store-details" aria-label="${location.name} store hours and contact details">
        ${locationCard(location, true)}
        <div class="store-visit-copy"><p class="eyebrow">Plan your visit</p><h2>${location === elkhart ? 'Here through<br>every season.' : 'Your stop for<br>swimming season.'}</h2>
          <p>${seasonalNote}</p><p>Bring a water sample for free on-site testing, or call ahead about product availability and holiday hours.</p>
          <a class="text-link" href="mailto:service@thinkparadisepools.com">Email our service team <span aria-hidden="true">&#8594;</span></a>
          <a class="text-link" href="/contact/">Send a pool or service inquiry <span aria-hidden="true">&#8594;</span></a>
          <a class="text-link" href="${other.path}">${location === granger ? 'See Elkhart store hours' : 'See our Granger store'} <span aria-hidden="true">&#8594;</span></a>
          <a class="text-link" href="/locations/">View both retail locations <span aria-hidden="true">&#8594;</span></a>
        </div>
      </section>
      ${location === elkhart ? elkhartStorePhotos() + storeBuildSection(location) : ''}
      <section class="section store-services"><p class="eyebrow">Pool, water & equipment know-how</p><h2>How can we help?</h2>
        ${serviceCards([
          { title: 'Free water testing', copy: 'Bring a pool water sample and we will test it in store, then match BioGuard and Mineral Springs care to your results.', href: '/pool-water-testing/', link: 'How water testing works' },
          { title: 'Pool service', copy: 'Plan openings and closings, ask about liner replacement, or arrange help with an existing pool.', href: '/service/', link: 'Explore pool service' },
          { title: 'Equipment advice', copy: 'Get guidance on pool pumps, filters, heaters and other equipment that needs attention.', href: '/equipment/', link: 'Explore equipment help' }
        ])}
      </section>
      ${location === granger ? storeBuildSection(location) : ''}`;
  }

  function photoGalleryPage() {
    return `${hero(pages["photo-gallery"])}
      <section class="section photo-gallery-section latham-gallery" id="fiberglass-photos" aria-labelledby="fiberglass-photos-title">
        <div class="gallery-intro"><p class="eyebrow">What we install today</p><h2 id="fiberglass-photos-title">Latham fiberglass pools<br>in real backyards.</h2><p>Paradise Pools installs Latham fiberglass pools. These photos from Latham show a few of the models in finished backyards, by day and at night.</p></div>
        <div class="photo-gallery-grid">${[
          ["corinthian-14-lawn", "Latham Corinthian 14 fiberglass pool with a stone deck and fence", "Corinthian 14"],
          ["bermuda-night-lights", "Latham Bermuda fiberglass pool with a spa, lit at night", "Bermuda with spa, at night"],
          ["axiom-aerial-stone-deck", "Latham Axiom freeform fiberglass pool with a paver deck", "Axiom"],
          ["corinthian-16-aerial-garden", "Latham Corinthian 16 fiberglass pool seen from above", "Corinthian 16"],
          ["astoria-12-patio", "Latham Astoria fiberglass pool with a built-in spa", "Astoria with spa"],
          ["corinthian-night-fire", "Latham Corinthian fiberglass pool at night beside a fire feature", "Corinthian, at night"]
        ].map(([key, alt, caption]) => { const sources = lathamPhotos[key]; const largest = sources.at(-1); return `<figure class="photo-gallery-item"><img src="${largest.src}" alt="${alt}" width="${largest.width}" height="${largest.height}" srcset="${sources.map((source) => `${source.src} ${source.width}w`).join(", ")}" sizes="(max-width: 620px) 86vw, (max-width: 900px) 42vw, 27vw" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`; }).join("")}</div>
        <a class="text-link" href="/pool-construction/#pool-models">See every Latham model we offer <span aria-hidden="true">&#8594;</span></a>
      </section>
      <section class="section photo-gallery-section" id="gallery-photos" aria-labelledby="gallery-title">
        <div class="gallery-intro"><p class="eyebrow">A closer look</p><h2 id="gallery-title">Shapes, water features<br>& poolside details.</h2><p>Select a photo to open the full image in a new tab. The gallery includes a range of pool styles; our team can help you explore current models and available options.</p></div>
        <div class="photo-gallery-grid">${galleryPhotos.map(photo => `<a class="photo-gallery-link" href="${photo.originalPath}" target="_blank" rel="noopener" aria-label="Open full-size photo: ${photo.alt} (new tab)"><figure class="photo-gallery-item"><img class="gallery-photo" src="${photo.source}" alt="${photo.alt}" loading="lazy"><figcaption>${photo.caption}<span aria-hidden="true">&#8599;&#65038;</span></figcaption></figure></a>`).join("")}</div>
      </section>
      <section class="section gallery-next"><p class="eyebrow">Plan your pool</p><h2>Bring your ideas<br>to the conversation.</h2><p>Explore our current Latham fiberglass pool models, learn about automatic covers, or talk with Paradise Pools about your backyard.</p><div class="hero-actions"><a class="button button-dark" href="/pool-construction/">Explore Latham pool models <span aria-hidden="true">&#8594;</span></a><a class="text-link" href="/automatic-covers/">Explore automatic pool covers</a><a class="text-link" href="/contact/">Discuss your pool ideas</a></div></section>`;
  }

  function seasonalInquiryPage() {
    return `${hero(pages["seasonal-service"])}
      <section class="section seasonal-intro"><p class="eyebrow">From spring to winter</p><h2>Care for the change<br>of season.</h2><p>Pool openings prepare your pool for swimming season. Pool closings prepare it for winter, when freezing temperatures make proper care of the plumbing and equipment important. Paradise Pools offers seasonal service suited to your pool and cover arrangement.</p><p>Contact us early to discuss availability. We will review service details and scheduling with you.</p><a class="text-link" href="/service/#seasonal-pricing-title">View seasonal service details and rates <span aria-hidden="true">&#8594;</span></a></section>
      <section class="section split-section" id="seasonal-rates"><div><p class="eyebrow">2027 rates</p><h2>Opening and closing<br>rates by cover.</h2><p>Rates are for standard seasonal service and depend on your cover arrangement. The Gold Program takes 10% off when you book your opening and closing together for the year.</p><a class="button button-dark" href="/service/#seasonal-pricing-title">See the full rate table <span aria-hidden="true">&#8594;</span></a></div><div class="split-note"><h3>Without a cover</h3><p>Opening $225. Closing $225.</p><h3>Automatic cover</h3><p>Opening $275. Closing $225.</p><h3>Standard solid or mesh safety cover</h3><p>Opening $350. Closing $370.</p><h3>Waterbag cover</h3><p>Opening $360. Closing $400.</p><h3>Good to know</h3><p>Closings scheduled after October 15 may incur an additional $50 surcharge. Parts, repairs, attached spas, travel and applicable taxes may cost extra.</p></div></section>
      <section class="section section-centered seasonal-includes"><p class="eyebrow">What each visit includes</p><h2>Clear about<br>what you get.</h2>
        ${serviceCards([
          { title: "Pool opening", copy: "We reassemble pool equipment, prime the pump, address minor start-up issues, install ladders and handrails, and attach applicable lights. Opening service does not include chemicals.", href: "/service/#seasonal-pricing-title", link: "Opening details" },
          { title: "Pool closing", copy: "We winterize accessible pool plumbing and equipment, add antifreeze to the skimmer line, and remove ladders and handrails when needed.", href: "/service/#seasonal-pricing-title", link: "Closing details" },
          { title: "The Gold Program", copy: "One annual opening-and-closing package with 10% seasonal savings, plus priority scheduling when you need help through the season.", href: "/service/#seasonal-pricing-title", link: "Gold Program terms" }
        ])}
      </section>
      <section class="section seasonal-planning" aria-labelledby="seasonal-planning-title"><div><p class="eyebrow">Help us plan your visit</p><h2 id="seasonal-planning-title">Tell us about<br>your pool.</h2><p>When you send your inquiry, include these details in your message so our team can follow up.</p><ul><li>Whether you need an opening, closing or both</li><li>Your pool's street address, city, state and ZIP code</li><li>Your cover type and any equipment concerns</li><li>Your preferred timeframe and the best way to reach you</li></ul><a class="button button-dark" href="${pages['seasonal-service'].primaryHref}">Send a seasonal service inquiry <span aria-hidden="true">&#8594;</span></a><p class="seasonal-request-note">Sending an inquiry does not reserve a date. Our team will confirm availability and the details with you.</p></div><aside class="seasonal-help"><p class="eyebrow">Before opening or closing</p><h3>Questions about water care?</h3><p>Our retail team can help with water testing and pool chemical questions. Ask which preparation steps apply to your pool before the service visit.</p><a class="text-link" href="/pool-chemicals/">Explore water care and testing</a><a class="text-link" href="/elkhart-store/">Elkhart store hours and directions</a><a class="text-link" href="/granger-store/">Granger store hours and directions</a></aside></section>
      ${seasonalFaq()}
      <section class="service-callout"><div><p class="eyebrow light">Rather talk it through?</p><h2>Call your<br>local team.</h2></div><div><p>Ask about seasonal availability, your cover arrangement or an equipment concern.</p><a class="callout-phone" href="tel:${elkhart.tel}">Elkhart ${elkhart.phone}</a><a class="callout-phone" href="tel:${granger.tel}">Granger ${granger.phone}</a><a class="text-link" href="/service/">Explore all pool services <span aria-hidden="true">&#8594;</span></a></div></section>`;
  }

  function seasonalFaq() {
    const questions = [
      { question: "How much does it cost to open a pool?", answer: "Our 2027 opening rates are $225 without a cover, $275 with an automatic cover, $350 with a standard solid or mesh safety cover and $360 with a waterbag cover. Parts, repairs, attached spas, travel and applicable taxes may cost extra." },
      { question: "How much does it cost to close a pool?", answer: "Our 2027 closing rates are $225 without a cover or with an automatic cover, $370 with a standard solid or mesh safety cover and $400 with a waterbag cover. Closings scheduled after October 15 may incur an additional $50 surcharge." },
      { question: "What does a pool opening include?", answer: "We reassemble pool equipment, prime the pump, address minor start-up issues, install ladders and handrails, and attach applicable lights. Removable winter covers are cleaned, folded and placed in your storage area when available. Chemicals are not included." },
      { question: "What does a pool closing include?", answer: "We winterize accessible pool plumbing and equipment, add antifreeze to the skimmer line, and remove ladders and handrails when needed. Cover handling depends on your arrangement." },
      { question: "What should I do before my opening or closing visit?", answer: "Before an opening, set the water at the center of the skimmer and have accessories ready with clear access to the equipment. Before a closing, test and balance the water one week ahead. We can test a sample for free at either store.", link: { href: "/pool-water-testing/", label: "How free water testing works" } },
      { question: "When should I schedule my pool opening or closing?", answer: "Contact us early. Spring and fall dates fill quickly, and sending an inquiry does not reserve a date until our team confirms it with you. Closings scheduled after October 15 may incur an additional $50 surcharge." },
      { question: "What is the Gold Program?", answer: "The Gold Program is one annual opening-and-closing package. It takes 10% off the combined standard rate and gives you priority scheduling for seasonal appointments and service through the season.", link: { href: "/service/#seasonal-pricing-title", label: "See Gold Program rates and terms" } }
    ];
    return faqSection("Opening and closing questions", "Before you book.", "Rates and details for 2027. Call either store if your pool or cover arrangement is not covered here.", questions).replace('class="section faq-section"', 'class="section faq-section faq-section-plain"') + faqSchema(questions);
  }

  function waterProblemsPage() {
    return `${hero(pages["water-problems"])}
      <section class="section section-centered water-problem-steps">
        <p class="eyebrow">Start here</p><h2>Three steps before<br>you add anything.</h2>
        ${serviceCards([
          { title: "Clean out the debris", copy: "Leaves, grit and visible debris need physical cleaning first. Empty the skimmer and pump baskets, brush surfaces, and vacuum as appropriate.", href: "#green-pool", link: "Green water steps" },
          { title: "Test the water", copy: "Bring a sample to either store. We test it on site at no charge and explain the results, so you treat the real cause.", href: "/pool-water-testing/", link: "How free testing works" },
          { title: "Treat what the test shows", copy: "Product choice depends on your test results, pool surface and sanitation system. Follow the product label for your pool type.", href: "/pool-chemicals/", link: "Explore BioGuard water care" }
        ])}
      </section>
      <section class="section split-section" id="green-pool">
        <div><p class="eyebrow">Green pool fix</p><h2>How to clear<br>a green pool.</h2><p>Green water or visible growth usually points to algae. Sanitizer and shock alone may not prevent every type of growth, so algae control is its own step.</p><a class="button button-dark" href="/pool-water-testing/">Bring a sample for a free test <span aria-hidden="true">&#8594;</span></a></div>
        <div class="split-note">
          <h3>1. Remove debris</h3><p>Clear leaves and debris, empty the baskets and brush the surfaces.</p>
          <h3>2. Check sanitizer and water balance</h3><p>Have the water tested before treating, so the treatment can work.</p>
          <h3>3. Identify the algae</h3><p>The right treatment depends on the type of algae and your pool.</p>
          <h3>4. Treat with BioGuard algae care</h3><p>BioGuard Algae Complete is one product option for algae prevention and treatment. BioGuard offers products for prevention as well as problem algae.</p>
          <h3>5. Keep it from coming back</h3><p>Stay on the three-step routine: sanitize, shock and prevent algae.</p>
        </div>
      </section>
      <section class="feature-strip water-problem-store"><img src="/assets/images/elkhart-store-chemical-aisle-1448.webp" width="1448" height="1086" alt="BioGuard pool chemicals on the shelves at the Paradise Pools Elkhart store" loading="lazy"><div><p class="eyebrow light">BioGuard dealer · Elkhart &amp; Granger</p><h2>Test first.<br>Then treat.</h2><p>Our BioGuard ALEX water analysis looks at your water as a whole, which helps avoid guesswork and unnecessary treatments. We carry BioGuard and Mineral Springs products at both stores.</p><a class="button button-light" href="/locations/">Find a store <span aria-hidden="true">&#8594;</span></a></div></section>
      <section class="section split-section split-section-plain" id="cloudy-pool">
        <div><p class="eyebrow">Cloudy pool fix</p><h2>How to clear<br>cloudy pool water.</h2><p>Cloudy or hazy water can have more than one cause. Organic contaminants from swimmers and the environment are a common one.</p><a class="button button-dark" href="/pool-chemicals/">Explore BioGuard water care <span aria-hidden="true">&#8594;</span></a></div>
        <div class="split-note">
          <h3>1. Check circulation and filtration</h3><p>Make sure the pump and filter are circulating properly. A full basket or restricted filter can reduce flow.</p>
          <h3>2. Check sanitizer and water balance</h3><p>Bring a sample in so both can be tested together.</p>
          <h3>3. Shock to oxidize contaminants</h3><p>BioGuard shock helps oxidize the contaminants that contribute to cloudy water. After testing, our team may recommend a BioGuard shock such as Smart Shock.</p>
          <h3>4. Still hazy?</h3><p>If the water stays hazy after circulation and cleaning, bring in another sample before adding more product.</p>
        </div>
      </section>`;
  }

  function waterProblemsFaq() {
    const questions = [
      { question: "How do I fix a green pool?", answer: "Remove debris and test the water, then identify the type of algae before treating it. BioGuard Algae Complete is one product option for algae prevention and treatment. The right choice depends on the test results, pool surface and sanitation system." },
      { question: "What kills algae in a pool?", answer: "Algae control is its own step. Sanitizer and shock alone may not prevent every type of growth. We carry BioGuard algae care for prevention as well as problem algae, and we match it to the type of growth after a water test." },
      { question: "Why is my pool water cloudy?", answer: "Cloudy water can have more than one cause. Common ones are low sanitizer, water balance that is off, poor circulation or filtration, and organic contaminants from swimmers and the environment. A water test helps narrow it down." },
      { question: "How do I clear cloudy pool water?", answer: "Check sanitizer and water balance, and make sure the pump and filter are circulating properly. After testing, our team may recommend a BioGuard shock such as Smart Shock. Follow the product label for your pool and sanitation system." },
      { question: "Should I add chemicals before I test the water?", answer: "Test first. Leaves, grit and visible debris need physical cleaning, and color or cloudiness alone is not a complete diagnosis. Testing before treating helps avoid guesswork and unnecessary treatments." },
      { question: "How do I keep my pool from turning green again?", answer: "Stay on a routine: sanitize, shock and prevent algae. BioGuard recommends testing when you open and close your pool, then every two weeks in season or at least once a month, and again after heavy use or storms." },
      { question: "Is the water test really free?", answer: "Yes. Bring a pool or spa water sample to a Paradise Pools retail location and our team will test it on site at no charge, then explain the results and the next step.", link: { href: "/pool-water-testing/", label: "How free water testing works" } },
      { question: "Which BioGuard products do you carry for green or cloudy water?", answer: "Examples include BioGuard Smart Shock for cloudy water, Algae Complete for green water or algae, and BioGuard Balancers for pH and balance. These are examples, not prescriptions, and availability may vary by retail location.", link: { href: "/pool-chemicals/", label: "See BioGuard water care" } }
    ];
    return faqSection("Green and cloudy water questions", "What pool owners ask us most.", "Short answers for when the water changes color. For your own pool, bring a sample and we will go from there.", questions) + faqSchema(questions);
  }

  function linerReplacementPage() {
    return `${hero(pages["liner-replacement"])}
      <section class="section split-section">
        <div><p class="eyebrow">A major part of our service work</p><h2>More than 50 liners<br>replaced each year.</h2><p>Paradise Pools has been building and caring for Michiana pools since 1963. Our experienced team helps vinyl liner pool owners with measuring and fitting for a replacement.</p><a class="button button-dark" href="${pages["liner-replacement"].primaryHref}">Ask about a liner replacement <span aria-hidden="true">&#8594;</span></a></div>
        <div class="split-note">
          <h3>Measured to your pool</h3><p>A replacement liner is measured for your pool so it fits the shape you have.</p>
          <h3>Fitted by our team</h3><p>The same local team that services pools across Michiana fits the new liner.</p>
          <h3>Not only pools we built</h3><p>We replace liners in vinyl liner pools whether or not Paradise Pools built yours.</p>
          <h3>Help after the job</h3><p>Our Elkhart and Granger stores are here for free water testing and the right water care for a new liner.</p>
        </div>
      </section>
      <section class="section section-centered liner-steps">
        <p class="eyebrow">How it works</p><h2>From first call<br>to fresh liner.</h2>
        ${serviceCards([
          { title: "Tell us about your pool", copy: "Send a message or call either store. Let us know your pool's size and shape and what you are seeing with the current liner.", href: pages["liner-replacement"].primaryHref, link: "Start an inquiry" },
          { title: "We measure", copy: "Our team measures your pool for the replacement liner and goes over your options and a quote.", href: "/contact/", link: "Talk with our team" },
          { title: "We fit the new liner", copy: "We fit the new liner to your pool. Keep the water balanced afterward to help it last.", href: "/pool-water-testing/", link: "Free water testing" }
        ])}
      </section>
      <section class="feature-strip liner-any-pool"><img src="/assets/images/elkhart-store-storefront-side-1774.webp" width="1774" height="887" alt="Paradise Pools store front in Elkhart" loading="lazy"><div><p class="eyebrow light">Signs it may be time</p><h2>Is your liner<br>ready for a change?</h2><p>Fading, wrinkles, tears, a liner slipping out of its track, or water loss you cannot explain are common signs a vinyl liner is near the end of its life. Stop in or call and we will help you decide.</p></div></section>`;
  }

  function linerReplacementFaq() {
    const questions = [
      { question: "How do I know when my vinyl pool liner needs replacing?", answer: "Common signs are fading, wrinkles, tears, a liner slipping out of its track, and water loss you cannot explain. If you are not sure, contact us and we will help you decide." },
      { question: "How long does a vinyl pool liner last?", answer: "It varies with sun, water balance and how the pool is used. Many liners need replacing after about 5 to 6 years. Keeping your water balanced helps a liner last." },
      { question: "Do you replace liners in pools you did not build?", answer: "Yes. We replace liners in vinyl liner pools whether or not Paradise Pools built yours." },
      { question: "How much does a liner replacement cost?", answer: "It depends on your pool's size and shape and the liner you choose. We measure your pool first and give you a quote before any work begins.", link: { href: "/contact/", label: "Request a liner quote" } },
      { question: "How many liners does Paradise Pools replace?", answer: "More than 50 vinyl liners each year. Liner replacement is a major part of our service work." },
      { question: "Where do you replace pool liners?", answer: "Across Michiana, including Elkhart, Granger, Edwardsburg, Osceola, Mishawaka, Niles, Goshen, Bristol and South Bend. Not sure if you are in our area? Ask us." },
      { question: "Do you still build new vinyl liner pools?", answer: "No. Our new pools today are Latham fiberglass. We continue to replace liners and service existing vinyl liner pools.", link: { href: "/pool-construction/", label: "Explore fiberglass pools" } }
    ];
    return faqSection("Liner replacement questions", "Good to know before you call.", "Quick answers about replacing a vinyl liner. For anything about your own pool, our team is glad to talk it through.", questions) + faqSchema(questions);
  }

  // Repair pages. Prices match the Pool Service page. Equipment facts were read in the
  // linked manufacturer and federal sources on December 30, 2026; re-check before editing.
  const repairs = {
    "pump-repair": {
      name: "pump",
      leadEyebrow: "Pumps & motors",
      leadHeading: "No flow,<br>no clean water.",
      lead: "<p>Your filter, heater and salt system all depend on the pump. When it stops, everything after it stops too, and warm still water can turn quickly.</p><p>We repair pool pumps and motors across Michiana. If a repair no longer makes sense, we will help you choose a replacement that fits your pool.</p>",
      notes: [
        ["Safe to check yourself", "The timer or controller setting, the pool water level, and the skimmer basket. The water should sit at about the middle of the skimmer opening."],
        ["Turn the power off first", "Switch the pump off at the breaker before you open the strainer lid or empty the pump basket."],
        ["Never run it dry", "Running without water damages the shaft seal, and then the pump starts to leak."],
        ["If it ran without priming, let it cool", "Pentair warns that a pump in this state can hold pressure and scalding water. Leave the lid closed until it has cooled."]
      ],
      signsHeading: "What is your<br>pump doing?",
      signs: [
        ["It won't start", "The timer or controller is not calling for it, or a breaker or GFCI has tripped.", "Check the schedule and reset the breaker once. If it trips again, leave it off and call us."],
        ["It runs but won't prime", "Air is getting in on the suction side, the strainer pot is low on water, or a valve is closed.", "With the power off, check the water level, the lid and its gasket, and that the suction valve is open."],
        ["Flow is weak or you see bubbles", "A full basket, an air leak in the suction line, or debris caught in the impeller.", "Empty the skimmer and pump baskets. If flow stays weak, the line or impeller needs a closer look."],
        ["Water drips under the pump", "Often a worn shaft seal, especially after the pump has run dry.", "Turn it off and have it looked at before water reaches the motor."],
        ["It hums, grinds or shuts itself off", "A motor or electrical problem that should not be guessed at.", "Turn it off at the breaker and call. Don't open the motor or wiring."]
      ],
      image: ["pool-pump-equipment-pad-495", 495, 420, "Pool pump connected to a sand filter beside a house"],
      stripEyebrow: "Repair or replace?",
      stripHeading: "New motors<br>have new rules.",
      stripCopy: "Federal rules now require most replacement pool pump motors from 1.15 to 5 total horsepower, made since September 29, 2025, to be variable speed. Smaller motors, from 0.5 horsepower, follow for those made from September 28, 2027. The rule is based on when a motor was made, so a working pump can stay. It can change what a motor swap costs, so compare it with a whole new pump first.",
      priceHeading: "What a pump<br>visit costs.",
      priceExtra: ["Brands we sell: Pentair and Hayward", "These are the main equipment brands we sell. Bring us the details from your pump's label and we will talk through a match."],
      sources: [
        ["Pentair SuperFlo pump guide", "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/pumps/superflo/user-manuals/superflo-pump-manual-english.pdf"],
        ["Hayward pump help", "https://www.hayward.com/knowledge-base/pumps/"],
        ["Federal pump motor rule", "https://www.law.cornell.edu/cfr/text/10/431.485"],
        ["ENERGY STAR pool pumps", "https://www.energystar.gov/products/pool_pumps"]
      ],
      faqTitle: "Pump questions, answered.",
      faq: [
        { question: "Why won't my pool pump prime?", answer: "The usual reasons are air leaking in on the suction side, not enough water in the strainer pot, a worn lid gasket, a closed valve, or a pool level so low that the skimmer pulls air. Turn the power off before opening the pump, and let it cool if it has been running dry." },
        { question: "Should I repair or replace my pool pump?", answer: "It depends on what failed, the age of the pump and the price of the part. A basket, gasket or seal is usually a repair. If the motor has failed, compare the motor with a complete new pump. We diagnose the problem first and explain the cost before any repair." },
        { question: "Do I have to buy a variable-speed pump?", answer: "Not while your current pump works. The federal rule applies to newly made replacement motors. Since September 29, 2025, most motors made from 1.15 to 5 total horsepower must be variable speed. We can tell you which size yours is." },
        { question: "Does a variable-speed pump save energy?", answer: "It can, because it can run slower for everyday filtering. ENERGY STAR says cutting pump speed in half lets the pump use just one-eighth as much energy. What you save depends on your pool, your schedule and your electric rate." },
        { question: "How much does pool pump repair cost?", answer: "A diagnostic visit is $100. If you approve the repair, labor is $100 for up to the first 60 minutes, then $50 for each additional hour. Parts are separate.", link: { href: "/service/#service-pricing-title", label: "See the full price list" } },
        { question: "Can I swim while the pump is broken?", answer: "It is better to wait. Without the pump, water is not being filtered and sanitizer does not circulate. Once it is running again, bring us a sample for a free water test before you swim.", link: { href: "/pool-water-testing/", label: "How free water testing works" } }
      ],
      followUp: "Pump still not right?"
    },
    "filter-repair": {
      name: "filter",
      leadEyebrow: "Sand, cartridge & DE filters",
      leadHeading: "Start with<br>the gauge.",
      lead: "<p>The pressure gauge on your filter tells you more than anything else on the equipment pad. Write down the reading when the filter is freshly cleaned. That is your starting point.</p><p>When the needle climbs 8 to 10 psi above that number, most filters are ready for cleaning. If cleaning does not bring it back down, something else is going on, and we can find it.</p>",
      notes: [
        ["Sand filters", "Cleaned by backwashing, which reverses the water flow and sends the dirt out the waste line. The sand itself wears out and needs changing after some years."],
        ["Cartridge filters", "No backwashing. The pleated element comes out of the tank and is hosed clean, then replaced when it no longer comes clean."],
        ["DE filters", "A fine powder coats the grids inside and catches the smallest particles. After backwashing, fresh DE has to be added."],
        ["Not sure which you have?", "Read us the name and model from the label on the tank and we will tell you."]
      ],
      signsHeading: "What is your<br>filter telling you?",
      signs: [
        ["Pressure is high", "The filter is dirty, or algae in the pool is loading it up.", "Backwash or clean it. If the pressure stays up, stop and have it checked."],
        ["Pressure climbs back within days", "Algae, water that is out of balance, or sand that has crusted over on top.", "Bring a water sample to either store for a free test, then look at the sand."],
        ["Pressure is low and flow is weak", "The problem is usually before the filter: full baskets, an air leak or the pump.", "Empty the baskets and look for bubbles at the returns. Then check the pump."],
        ["Sand or powder in the pool", "A part inside the tank may be cracked or worn.", "Turn the system off and call us. Adding more sand or DE will not fix it."],
        ["Water runs out the waste line", "The multiport valve may not be sealing.", "Turn the pump off, check that the handle is fully on Filter, and call if it keeps running."]
      ],
      image: ["pool-filter-equipment-pad-520", 520, 420, "Sand filter with a multiport valve beside a house"],
      stripEyebrow: "Sand change service · $265",
      stripHeading: "Fresh sand,<br>better filtering.",
      stripCopy: "Hayward suggests roughly five years before the first sand change. If your sand filter needs constant backwashing or the water never quite clears, old sand may be why. We replace the sand in your filter for $265.",
      priceHeading: "What filter<br>service costs.",
      priceExtra: ["Sand change: $265", "Replacement of the sand in your pool filter, to help maintain proper filtration."],
      sources: [
        ["Hayward sand filter manual", "https://hayward.com/media/akeneo_connector/asset_files/P/r/ProSeriesTopMount_270T_64b9.pdf"],
        ["Hayward filter types", "https://ca.hayward.com/blog/post/what-are-the-differences-between-filter-types"],
        ["Hayward filter help", "https://www.hayward.com/knowledge-base/filters/"],
        ["Pentair cartridge filter guide", "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/filters/clean-and-clear-family/clean-and-clear-plus/clean-and-clear-plus-guides-manuals/clean-and-clear-plus-install-guide-english.pdf"]
      ],
      faqTitle: "Filter questions, answered.",
      faq: [
        { question: "When should I backwash my pool filter?", answer: "When the gauge reads about 8 to 10 psi higher than it did with a clean filter. Turn the pump off every time before you move the valve handle. On a sand filter, backwash until the sight glass runs clear, then rinse before going back to Filter. Your own manual comes first." },
        { question: "How often should pool filter sand be changed?", answer: "Hayward suggests roughly five years before the first change. If the filter needs constant backwashing before then, have the sand checked. Paradise Pools changes filter sand for $265.", link: { href: repairHref, label: "Ask about a sand change" } },
        { question: "Why is there sand in my pool?", answer: "Sand coming back through the returns can mean a broken part at the bottom of the filter tank or a problem in the valve. If you just changed the sand, a little can also come through if the filter was not rinsed. If it continues, turn the system off and call us." },
        { question: "Is it safe to open a pool filter?", answer: "Only with the pump off and the pressure fully released. Pentair warns that trapped air can blow the lid off with great force. Open the air relief valve and make sure the gauge reads zero first. If you are not comfortable doing that, let us handle it." },
        { question: "Can a bad filter make pool water cloudy?", answer: "Yes. Poor filtration is one common cause, along with low sanitizer and water that is out of balance. A free water test helps sort out which one you have.", link: { href: "/green-cloudy-pool-water/#cloudy-pool", label: "How to clear cloudy water" } },
        { question: "How much does pool filter repair cost?", answer: "A diagnostic visit is $100. If you approve the repair, labor is $100 for up to the first 60 minutes, then $50 for each additional hour. Parts are separate. A sand change is $265.", link: { href: "/service/#service-pricing-title", label: "See the full price list" } }
      ],
      followUp: "Pressure still off?"
    },
    "heater-repair": {
      name: "heater",
      leadEyebrow: "Pool heaters",
      leadHeading: "Often it is<br>the water flow.",
      lead: "<p>A pool heater will not run unless enough water is moving through it. That is why a dirty filter or a closed valve can look just like a broken heater.</p><p>Check the simple things below first. If the heater still won't run, we can diagnose it, explain the repair and give you the cost before we start.</p>",
      notes: [
        ["Safe to check yourself", "The pump is running, the filter is clean, the valves are open, and the heater is set higher than the water temperature now."],
        ["Leave the panels on", "Gas, burner and electrical parts are for a qualified technician."],
        ["If you smell gas", "Don't try to light anything or touch a switch. Leave the area, then call your gas supplier from somewhere else. If you can't reach them, call the fire department."],
        ["Write down the code", "The letters on the display help us know what to look for before we arrive."]
      ],
      signsHeading: "What is your<br>heater doing?",
      signs: [
        ["Nothing on the display", "No power to the heater.", "Check the breaker once. If it trips again, leave it off and call."],
        ["It is on, but the water stays cold", "The set temperature is too low, the wrong mode is on, or the heater is bypassed.", "Raise the setting above the current water temperature and check the mode."],
        ["A flow or pressure message", "Not enough water is reaching the heater.", "Clean the filter, empty the baskets and open the valves. Call if the message returns."],
        ["An ignition code, such as IF on a Hayward", "The burner did not light. It can be the gas supply or a part inside.", "Make sure the gas is turned on. Don't keep resetting it. Call for service."],
        ["Water under the heater", "It can be a leak in the heat exchanger inside.", "Turn it off and have it looked at. Winter freezing and unbalanced water can both damage the exchanger."]
      ],
      image: ["pool-heater-equipment-pad-480", 480, 390, "Pool heater on an equipment pad beside a house"],
      stripEyebrow: "Repair or replace?",
      stripHeading: "Gas or<br>heat pump?",
      stripCopy: "A gas heater burns fuel and suits a pool you want to warm up quickly now and then. A heat pump moves heat from the outside air into the water, so it gives less heat as the air cools. In Michiana, that matters most in spring and fall. Tell us when you swim and we will help you weigh the two.",
      priceHeading: "What a heater<br>visit costs.",
      priceExtra: ["Brands we sell: Pentair and Hayward", "These are the main equipment brands we sell. If your heater is past fixing, we will help you choose a replacement that fits your pool."],
      sources: [
        ["Hayward heater troubleshooting", "https://www.hayward.com/knowledge-base/how-to-troubleshoot-heater-problems/"],
        ["Hayward heater help", "https://www.hayward.com/knowledge-base/heaters/"],
        ["Hayward heat pump help", "https://www.hayward.com/knowledge-base/heat-pumps/"],
        ["Pentair MasterTemp 125 guide", "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/heaters/mastertemp-125/manual/mastertemp125-pool-and-spa-heater-installation-and-users-guide-english.pdf"],
        ["ENERGY STAR on pool heating", "https://www.energystar.gov/products/pool_pumps"]
      ],
      faqTitle: "Heater questions, answered.",
      faq: [
        { question: "Why is my pool heater not heating?", answer: "Start with water flow. The pump has to be running, the filter clean and the valves open. Then make sure the heater is set higher than the current water temperature. If it still won't heat, or a code comes back, it needs a technician." },
        { question: "What do the codes on my pool heater mean?", answer: "They vary by brand and model. On many Hayward heaters, IF is an ignition failure, LO points to a pressure switch problem and BO means bypass mode. Your manual has the full list. Tell us the code when you call." },
        { question: "Can I repair a gas pool heater myself?", answer: "No. Checking the settings, the filter and the valves is fine. Anything behind the panel involves gas, flame or wiring and needs a qualified technician. Poor work on a gas heater can create carbon monoxide." },
        { question: "What damages a pool heater?", answer: "Two common causes are water chemistry that is out of balance and water that freezes inside over winter. Regular water testing and a proper closing help protect it.", link: { href: "/service/pool-opening-and-closing-contract/", label: "Plan your pool closing" } },
        { question: "Is a gas heater or a heat pump better in Michiana?", answer: "It depends on how you swim. ENERGY STAR says gas suits pools that need occasional rapid heating. Heat pumps draw warmth from the air, so they do best in warm weather and fall off as it cools." },
        { question: "How much does pool heater repair cost?", answer: "A diagnostic visit is $100. If you approve the repair, labor is $100 for up to the first 60 minutes, then $50 for each additional hour. Parts are separate.", link: { href: "/service/#service-pricing-title", label: "See the full price list" } }
      ],
      followUp: "Heater still not heating?"
    }
  };

  function repairPage(route) {
    const repair = repairs[route];
    const [img, w, h, alt] = repair.image;
    const others = [["pump-repair", "Pumps", "/pool-pump-repair/"], ["filter-repair", "Filters", "/pool-filter-repair/"], ["heater-repair", "Heaters", "/pool-heater-repair/"], ["equipment", "All equipment", "/equipment/"]];
    const priceNotes = [
      ["Diagnostic visit: $100", `We come to your home, look at the ${repair.name}, find the problem and explain the next step.`],
      ["Repair labor: $100, then $50", "If you approve the repair, labor is $100 for up to the first 60 minutes and $50 for each additional hour. Parts are separate."],
      ["If a part has to be ordered", "We come back to finish the job. You pay the repair labor and the part, with no second visit fee."],
      repair.priceExtra
    ];
    return `${hero(pages[route])}
      <section class="section split-section">
        <div><p class="eyebrow">${repair.leadEyebrow}</p><h2>${repair.leadHeading}</h2>${repair.lead}<a class="button button-dark" href="${repairHref}">${pages[route].primaryLabel} <span aria-hidden="true">&#8594;</span></a></div>
        <div class="split-note">${repair.notes.map(([title, copy]) => `<h3>${title}</h3><p>${copy}</p>`).join("")}</div>
      </section>
      <section class="section repair-signs" aria-labelledby="repair-signs-title">
        <p class="eyebrow">Common signs</p><h2 id="repair-signs-title">${repair.signsHeading}</h2>
        <ul class="repair-list">${repair.signs.map(([sign, cause, next]) => `<li><h3>${sign}</h3><p><strong>What it can mean</strong>${cause}</p><p><strong>What to do</strong>${next}</p></li>`).join("")}</ul>
      </section>
      <section class="feature-strip repair-strip"><img src="/assets/images/${img}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy"><div><p class="eyebrow light">${repair.stripEyebrow}</p><h2>${repair.stripHeading}</h2><p>${repair.stripCopy}</p></div></section>
      <section class="section split-section split-section-plain">
        <div><p class="eyebrow">2027 repair pricing</p><h2>${repair.priceHeading}</h2><p>We explain the recommended repair and the cost before we go ahead.</p><a class="button button-dark" href="/service/#service-pricing-title">See all service prices <span aria-hidden="true">&#8594;</span></a><p class="town-guides"><strong>More repair help:</strong> ${others.filter(([other]) => other !== route).map(([, label, path]) => `<a href="${path}">${label}</a>`).join(" · ")}</p></div>
        <div class="split-note">${priceNotes.map(([title, copy]) => `<h3>${title}</h3><p>${copy}</p>`).join("")}
          <p class="town-sources"><strong>Where the equipment facts come from.</strong> Read in December 2026. Models differ, so follow the manual for yours. ${repair.sources.map(([label, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`).join(" · ")}</p>
        </div>
      </section>`;
  }

  function repairFaq(route) {
    const repair = repairs[route];
    return faqSection(`Pool ${repair.name} questions`, repair.faqTitle, "Short answers to what pool owners ask most. For your own equipment, our team is glad to help.", repair.faq) + faqSchema(repair.faq) + `<section class="faq-follow-up"><p>${repair.followUp}</p><a class="button button-coral" href="${repairHref}">Schedule a service visit <span aria-hidden="true">&#8594;</span></a></section>`;
  }

  // Town pages. Local rules come from official sources read December 15 and 16, 2026:
  // see output/reporting/seo/town-research/ (private). Re-check rules before editing.
  const townQuoteHref = "/contact/?topic=New%20fiberglass%20pool#contact-inquiry";
  const stateRuleUrl = "https://www.law.cornell.edu/regulations/indiana/675-IAC-14-4.4-38";
  const towns = {
    "town-south-bend": {
      name: "South Bend",
      sourceNote: "Read on the city's pages in December 2026. Rules change, so check with the Building Department before you build.",
      lead: "<p>Paradise Pools has installed pools in South Bend and across Michiana since 1963. Today we install Latham fiberglass pools, and once construction starts the pool itself goes in over 3 to 5 days.</p><p>The city has its own rules for where a pool can sit. Here is what South Bend asks for, with links to the city's own pages.</p>",
      leadHeading: "Planning a pool<br>in South Bend.",
      notes: [
        ["One office for the permit", "South Bend shares a Building Department with St. Joseph County, at 215 S. Martin Luther King Jr. Blvd. downtown. Phone 574-235-9554."],
        ["Every in-ground pool needs one", "The department lists any in-ground swimming pool as needing a permit. Fences and electrical work need permits too."],
        ["One online form", "The swimming pool permit form asks for a site plan or aerial view of your lot and a signed contract."],
        ["Fees follow project cost", "The 2026 schedule runs on a sliding scale with a $60 minimum. A project of $99,001 to $100,000 is listed at $545. Pool wiring and bonding is $60."]
      ],
      stripImage: ["storefront-front-1448", 1448, 1086, "Front of the Paradise Pools store in Elkhart"],
      stripEyebrow: "Fence and safety",
      stripHeading: "South Bend follows<br>the state rule.",
      stripCopy: "For a new pool, the city points to Indiana's residential pool rule. That rule asks for a fence or wall at least 4 feet high around the pool and deck, with self-closing, latching gates that can be locked. The same rule lists a power safety cover as another accepted option. Confirm what applies to your yard with the Building Department.",
      placeHeading: "Where the pool<br>can go.",
      placeIntro: "South Bend's zoning ordinance treats a pool as an accessory structure. These points come from that ordinance.",
      placeList: [
        "Not in a front yard or a corner yard.",
        "It may come within 5 feet of the rear lot line.",
        "Side setbacks depend on your zoning district.",
        "Not on a platted or recorded easement.",
        "Kept an adequate distance from overhead electrical wires."
      ],
      placeNote: "A quick way to tell which rules apply: a 3 or 4 digit house number with a South Bend mailing address is inside the city. A 5 digit house number is in the county, where the rules are different.",
      sources: [
        ["South Bend Building Department", "https://southbendin.gov/department/building"],
        ["City list of work that needs a permit", "https://southbendin.gov/wp-content/uploads/2025/10/yes-you-need-a-permit-for-that.pdf"],
        ["2026 permit fee schedule", "https://southbendin.gov/wp-content/uploads/2026/01/FeeSchedule-2026-1.pdf"],
        ["Indiana residential pool rule", stateRuleUrl]
      ],
      faqTitle: "South Bend pool questions.",
      faqIntro: "Short answers on South Bend permits, fences and timing. For your own yard, our team is glad to talk it through.",
      faq: [
        { question: "Do I need a permit for an in-ground pool in South Bend?", answer: "Yes. The St. Joseph County and City of South Bend Building Department lists any in-ground swimming pool as needing a permit. Fences and electrical work need permits as well." },
        { question: "Who issues pool permits in South Bend?", answer: "The shared St. Joseph County and City of South Bend Building Department at 215 S. Martin Luther King Jr. Blvd., Suite 100. The phone number is 574-235-9554." },
        { question: "How tall does a pool fence need to be in South Bend?", answer: "South Bend follows Indiana's residential pool rule for new pools. It asks for a fence or wall at least 4 feet high with self-closing, latching gates that can be locked. Confirm the details for your lot with the Building Department." },
        { question: "Can an automatic cover take the place of a fence in South Bend?", answer: "Indiana's rule lists a power safety cover as one accepted way to restrict access to a pool, and South Bend follows that rule for new pools. Ask the Building Department to confirm before you plan around it.", link: { href: "/automatic-covers/", label: "See automatic pool covers" } },
        { question: "How close to the property line can a pool be in South Bend?", answer: "Under the city zoning ordinance a pool cannot sit in a front or corner yard, and it may come within 5 feet of the rear lot line. Side setbacks depend on your zoning district." },
        { question: "How much is a pool permit in South Bend?", answer: "The 2026 fee schedule uses a sliding scale by project cost with a $60 minimum. A project of $99,001 to $100,000 is listed at $545, and pool wiring and bonding is $60. Check the current schedule before you budget." },
        { question: "How long does a fiberglass pool take to install in South Bend?", answer: "Putting the pool in is a 3 to 5 day process once construction starts. The permit, your model choice and scheduling come before that.", link: { href: "/pool-construction/#installation-timeline", label: "See the installation steps" } }
      ]
    },
    "town-mishawaka": {
      name: "Mishawaka",
      sourceNote: "Taken from Mishawaka's code and forms as of December 2026. Call the city to confirm before work starts.",
      lead: "<p>Mishawaka is one of the places Paradise Pools has installed pools over the years. The pools we build now are one-piece Latham fiberglass, and putting one in takes 3 to 5 days once construction begins.</p><p>Mishawaka runs its own permit offices and has its own pool fence rule. Here is how the city handles it.</p>",
      leadHeading: "Mishawaka does<br>pools its own way.",
      notes: [
        ["Two city offices, one address", "Planning and the Building Department are both at City Hall, 100 Lincolnway West. Planning is (574) 258-1625. Building is (574) 258-1607."],
        ["Start with the zoning permit", "Planning issues an Improvement Location Permit for pools. The city lists it at $20 for residential pools and fences."],
        ["Bring a drawing of your lot", "The application asks for a survey, plot plan or scaled drawing that shows your property lines and how far the pool sits from them."],
        ["A building permit may follow", "The city's form says a building permit may also be required. The cost of a building permit is based on the cost of the project."]
      ],
      stripImage: ["front-counter-1448", 1448, 1086, "Front counter at the Paradise Pools store in Elkhart"],
      stripEyebrow: "Mishawaka's own fence rule",
      stripHeading: "A fence from<br>12 inches of water.",
      stripCopy: "Mishawaka's code covers any pool holding 12 inches of water or more. It calls for a fence or wall at least 4 feet high around the property or the pool area. Gates must be self-latching, with the latch 4 feet above the ground, and the fence must keep children from passing through.",
      placeHeading: "Before you<br>plan the yard.",
      placeIntro: "A few Mishawaka details that are easy to miss.",
      placeList: [
        "The city's rule names a fence or wall. If you want an automatic cover, ask the Building Department how it fits with the fence rule.",
        "In R-1 neighborhoods, a fence can be up to 7 feet high behind the front building setback line, and up to 4 feet in front of it.",
        "The Improvement Location Permit is valid for 1 year from approval.",
        "Planning reviews where the pool sits on your lot. Ask them which setback applies in your zoning district."
      ],
      placeNote: "Mishawaka is not covered by the county building department that serves South Bend and Granger. Permits here go through the city.",
      sources: [
        ["Mishawaka code, Sec. 137-785, swimming pool safety", "https://library.municode.com/in/mishawaka/codes/code_of_ordinances?nodeId=PTIILADECO_CH137ZO_ARTVSURE"],
        ["Improvement Location Permit application", "https://mishawaka.in.gov/wp-content/uploads/2026/01/ILP-APPLICATION.pdf"],
        ["Mishawaka Building Department", "https://mishawaka.in.gov/government/departments/building/"]
      ],
      faqTitle: "Mishawaka pool questions.",
      faqIntro: "What Mishawaka homeowners usually want to know first. Call either store if yours is not here.",
      faq: [
        { question: "Do I need a permit for a pool in Mishawaka?", answer: "Yes. Mishawaka's Planning department issues an Improvement Location Permit for pools, and the city's form says a building permit may also be required from the Mishawaka Building Department." },
        { question: "Who issues pool permits in Mishawaka?", answer: "The City of Mishawaka, at 100 Lincolnway West. Planning and Community Development is (574) 258-1625 and the Building Department is (574) 258-1607." },
        { question: "What is Mishawaka's pool fence rule?", answer: "Any pool with 12 inches of water or more needs a fence or wall at least 4 feet high around the property or pool area. Gates must be self-latching with latches 4 feet above the ground." },
        { question: "Can an automatic cover take the place of a fence in Mishawaka?", answer: "Mishawaka's ordinance names a fence or wall and does not mention covers. Ask the Building Department before you plan on a cover alone.", link: { href: "/automatic-covers/", label: "See automatic pool covers" } },
        { question: "How much is the zoning permit for a pool in Mishawaka?", answer: "The city's 2026 application lists the Improvement Location Permit at $20 for residential pools and fences. A building permit, if required, is priced by project cost." },
        { question: "How much does a fiberglass pool cost in Mishawaka?", answer: "Pricing for a fiberglass pool begins in the mid $60,000 to $110,000 range. That is an installed base price. Options and add-ons are priced with your project.", link: { href: "/pool-construction/", label: "Explore fiberglass pools" } }
      ]
    },
    "town-goshen": {
      name: "Goshen",
      sourceNote: "From Goshen's published ordinance and department page, December 2026. Fees and rules can be updated, so confirm first.",
      lead: "<p>Goshen families have had Paradise Pools in their backyards before, and our year-round Elkhart store is on County Road 17. Our new pools are Latham fiberglass.</p><p>Goshen has its own Building Department and its own zoning rules for pools. Here is what the city publishes.</p>",
      leadHeading: "Backyard pools<br>in the Maple City.",
      notes: [
        ["Goshen's own Building Department", "The office is at 204 E. Jefferson St., Suite 5. Phone 574-534-1811."],
        ["Planning and Zoning next door", "Suite 4 in the same building. Phone 574-534-3600. Ask them about setbacks for your zoning district."],
        ["A set pool permit fee", "The city's 2026 fee ordinance lists a swimming pool permit at $175. Confirm the current fee with the Building Department."],
        ["Book inspections ahead", "The Building Department asks for 24 to 48 hours of lead time for inspections."]
      ],
      stripImage: ["equipment-display-1448", 1448, 1086, "Pool equipment on display at the Paradise Pools store in Elkhart"],
      stripEyebrow: "Fence and safety",
      stripHeading: "Secured to<br>the state standard.",
      stripCopy: "Goshen's zoning ordinance says all swimming pools shall be secured following applicable state regulations. Under Indiana's rule that means walls or fencing no lower than 4 feet, with gates that close and latch on their own and can be locked. A power safety cover is also on the state's list of accepted options. The Building Department can tell you which applies to your yard.",
      placeHeading: "Rear yard, yes.<br>Side yard, no.",
      placeIntro: "These points come from Article V of the Goshen Zoning Ordinance.",
      placeList: [
        "A private pool may reach into the rear yard setback.",
        "It may not reach into a side or front yard setback.",
        "The enclosure has to be kept secure at all times.",
        "Pool lighting must be arranged so it does not glare onto neighboring properties."
      ],
      placeNote: "Live outside the city limits with a Goshen address? Permits may go through Elkhart County instead. Ask the Building Department which office covers your address.",
      sources: [
        ["Goshen Building Department", "https://goshen.in.gov/government/departments/building-department/"],
        ["Goshen Zoning Ordinance, Article V", "https://goshen.in.gov/wp-content/uploads/2024/12/15005_Article-V-pp-143-198-3-25-24.pdf"],
        ["Indiana residential pool rule", stateRuleUrl]
      ],
      faqTitle: "Goshen pool questions.",
      faqIntro: "Quick facts for Goshen, straight from the city's own pages.",
      faq: [
        { question: "Who issues pool permits in Goshen?", answer: "The City of Goshen Building Department at 204 E. Jefferson St., Suite 5. The phone number is 574-534-1811. Planning and Zoning is in Suite 4 at 574-534-3600." },
        { question: "How much is a pool permit in Goshen?", answer: "The city's 2026 fee ordinance lists a swimming pool permit at $175. Fees change, so confirm the current amount with the Building Department." },
        { question: "What is the pool fence rule in Goshen?", answer: "Goshen does not set its own fence height. Its zoning ordinance says pools shall be secured following state regulations, and the state asks for a 4 foot barrier with lockable gates that close and latch on their own." },
        { question: "Can an automatic cover take the place of a fence in Goshen?", answer: "Goshen defers to state regulations, and the state includes a power safety cover among its accepted options. Check with the Building Department first.", link: { href: "/automatic-covers/", label: "See automatic pool covers" } },
        { question: "Where can a pool go on my lot in Goshen?", answer: "A private pool may reach into the rear yard setback but not a side or front yard setback. Ask Planning and Zoning for the setback numbers in your district." },
        { question: "How long is the install for a fiberglass pool in Goshen?", answer: "About 3 to 5 days for the pool itself, counted from the start of construction. Choosing a model, the city permit and scheduling happen ahead of that.", link: { href: "/pool-construction/#installation-timeline", label: "See the installation steps" } }
      ]
    },
    "town-elkhart-county": {
      name: "Bristol, Middlebury and Jimtown",
      sourceNote: "Based on county and town codes as they stood in December 2026. The county office can confirm what applies to your address.",
      lead: "<p>Bristol, Middlebury and Jimtown are all places where Paradise Pools has put in pools. We build with Latham fiberglass today.</p><p>These three communities share one thing that matters when you plan a pool: the permit comes from Elkhart County, not from a town hall.</p>",
      leadHeading: "Three towns,<br>one county office.",
      notes: [
        ["Elkhart County issues the permit", "Elkhart County Planning and Development is at 4230 Elkhart Road in Goshen. Phone (574) 971-4678."],
        ["Bristol", "The town has adopted the county's building code and development ordinance, so pool permits for Bristol go through the county."],
        ["Middlebury", "The Town Council has designated the Elkhart County Building Department to administer and enforce the building code in town."],
        ["Jimtown", "Jimtown is not an incorporated town. It is part of Baugo Township, in the northwest corner of the county, and the county handles permits."]
      ],
      stripImage: ["storefront-side-1774", 1774, 887, "Paradise Pools store front in Elkhart"],
      stripEyebrow: "Two permits, in order",
      stripHeading: "Zoning first.<br>Then building.",
      stripCopy: "The county asks for an Improvement Location Permit, which is the zoning approval, before it issues a building permit. County permit records from 2026 show in-ground pool permits in these three areas with fees from $80 to $155.",
      placeHeading: "Same office.<br>Local details.",
      placeIntro: "The office is the same. These local details are not.",
      placeList: [
        "Bristol: in the town's overlay area, a new fence needs a permit from the Bristol Town Clerk, and front yard fences are limited to 4 feet. Ask the Town Clerk if your address is in the overlay.",
        "Middlebury: the town also asks that projects follow its Standard Specifications and Development Guide, kept by Public Works.",
        "Jimtown: mailing addresses say Elkhart, but most Jimtown homes are outside the Elkhart city limits. If your lot is inside the city, the city's stricter rules apply, including a 6 foot fence.",
        "All three: county zoning sets a 5 foot side and 10 foot rear minimum for detached accessory structures. Ask the county how that applies to your pool."
      ],
      placeNote: "On fencing, the county works from the Indiana Residential Code: a barrier of 4 feet or more with lockable gates that close and latch by themselves, or a power safety cover, which the state also accepts. Check with the county office on which one suits your lot.",
      sources: [
        ["Elkhart County Planning and Development", "https://www.elkhartcountyplanninganddevelopment.com/"],
        ["Bristol Town Code, Chapter 12", "https://library.municode.com/in/bristol/codes/code_of_ordinances?nodeId=CH12LAUS"],
        ["Middlebury Town Code, 152.04", "https://codelibrary.amlegal.com/codes/middlebury/latest/middlebury_in/0-0-0-2037"],
        ["Indiana residential pool rule", stateRuleUrl]
      ],
      faqTitle: "Bristol, Middlebury and Jimtown pool questions.",
      faqIntro: "The county office is shared, so most answers fit all three communities.",
      faq: [
        { question: "Who issues pool permits in Bristol, Indiana?", answer: "Elkhart County Planning and Development. Bristol has adopted the county's building code and development ordinance. The county office is at 4230 Elkhart Road in Goshen, (574) 971-4678." },
        { question: "Who issues pool permits in Middlebury, Indiana?", answer: "Elkhart County. Middlebury's Town Council has designated the Elkhart County Building Department to administer and enforce the building code in town." },
        { question: "Is Jimtown part of the City of Elkhart?", answer: "No. Jimtown is an unincorporated community in Baugo Township. Mailing addresses say Elkhart, but permits for most Jimtown homes come from Elkhart County. If your lot is inside the Elkhart city limits, the city's rules apply." },
        { question: "What permits does Elkhart County ask for with an in-ground pool?", answer: "An Improvement Location Permit, which is the zoning approval, and then a building permit. The county approves the Improvement Location Permit first." },
        { question: "What is the pool fence rule in Elkhart County?", answer: "The county has no pool fence rule of its own and works from the Indiana Residential Code, which calls for a barrier of 4 feet or more with lockable, self-closing gates." },
        { question: "Can an automatic cover take the place of a fence?", answer: "The state code the county uses accepts a power safety cover as one option. Ask Elkhart County how it applies to you. In Bristol's overlay area, a new fence also needs a permit from the Town Clerk.", link: { href: "/automatic-covers/", label: "See automatic pool covers" } },
        { question: "What does a fiberglass pool cost in Bristol, Middlebury or Jimtown?", answer: "The town does not change the price. Fiberglass pool pricing begins in the mid $60,000 to $110,000 range as an installed base price, with options and add-ons priced for your project.", link: { href: "/pool-construction/", label: "Explore fiberglass pools" } }
      ]
    },
    "town-edwardsburg": {
      name: "Edwardsburg",
      sourceNote: "Read in the Village and Township zoning ordinances and on their websites, December 2026. Both offices can confirm what applies to your address.",
      lead: "<p>Edwardsburg is one of the Michigan communities where Paradise Pools has installed pools. Our Granger and Elkhart stores are a short drive south, and the pools we build today are one-piece Latham fiberglass.</p><p>The first thing to settle is which local government your lot is in. The Village of Edwardsburg and Ontwa Township each issue their own permits, and their pool rules are not the same.</p>",
      leadHeading: "Village or<br>township?",
      notes: [
        ["Cass County does not issue the permit", "The county says building permits are handled by the property's own township, village or city. So it is one of the two offices below."],
        ["Village of Edwardsburg", "The village is just under one square mile. Its office is at 26296 U.S. 12, open Monday to Friday, 8 to 4. Phone (269) 663-8484."],
        ["Ontwa Township", "Everything around the village, including most of the lake homes. The office is across the road at 26225 US 12, open Monday to Friday, 8 to 2. Phone 269-663-2347."],
        ["Not sure which one?", "Either office can tell you from your address. Ask before you measure the yard, because the fence and setback rules differ."]
      ],
      stripImage: ["water-care-shelves-1536", 1536, 1024, "Water care products on the shelves at the Paradise Pools store"],
      stripEyebrow: "Fence rules",
      stripHeading: "Two fence rules,<br>one zip code.",
      stripCopy: "The Village zoning ordinance asks for a fence, wall or other structure at least 5 feet high, with no more than 4 inches open underneath and a self-closing gate that latches on the pool side. Ontwa Township's ordinance asks for a permanent fence at least 4 feet high with self-closing, latching gates, unless the state building or pool code permits otherwise. Confirm the height with your office before you order a fence.",
      placeHeading: "Where the pool<br>can sit.",
      placeIntro: "Both ordinances keep a pool 10 feet back. The details around that are different.",
      placeList: [
        "Village: at least 10 feet from any property line, and not in the front yard.",
        "Village: the gate has to lead to the shallow end of the pool.",
        "Township: the pool and its filter system at least 10 feet from any side or rear lot line.",
        "Township: no part of the pool or its fence in a yard next to a street.",
        "Township lake lots: the ordinance treats the lake side as the front of the lot, so talk to the Zoning Administrator before you settle on a spot."
      ],
      placeNote: "In the township, zoning approval comes first and the building permit second. The township's pool form also says a final inspection is needed before the pool is used. In the village, the building permit form carries both a building and a zoning sign-off.",
      sources: [
        ["Village of Edwardsburg zoning", "https://villageofedwardsburg.org/zoning"],
        ["Village permits", "https://villageofedwardsburg.org/permits"],
        ["Ontwa Township ordinances", "https://www.ontwatwp.org/ordinances"],
        ["Ontwa Township forms", "https://www.ontwatwp.org/downloads"],
        ["Cass County permit directory", "https://casscountymi.org/143/Apply-For"]
      ],
      faqTitle: "Edwardsburg pool questions.",
      faqIntro: "Most answers depend on whether your lot is in the Village or in Ontwa Township, so each one says which.",
      faq: [
        { question: "Who issues pool permits in Edwardsburg, Michigan?", answer: "Inside the village limits, the Village of Edwardsburg at 26296 U.S. 12, (269) 663-8484. Outside them, Ontwa Township at 26225 US 12, 269-663-2347. Cass County does not issue building permits." },
        { question: "How do I know if my home is in the Village or in Ontwa Township?", answer: "An Edwardsburg mailing address covers both. The village itself is just under one square mile, and most lake homes are in the township. Either office can confirm from your address." },
        { question: "How tall does a pool fence need to be in Edwardsburg?", answer: "The Village zoning ordinance says at least 5 feet. Ontwa Township's ordinance says at least 4 feet unless the state building or pool code permits otherwise. Confirm with your office before you buy a fence." },
        { question: "Can an automatic cover take the place of a fence in Edwardsburg?", answer: "Do not plan on it without asking. The Village text names a fence, wall or other structure. The Township rule defers to the state codes, so ask the Building Inspector how a powered safety cover is treated.", link: { href: "/automatic-covers/", label: "See automatic pool covers" } },
        { question: "How close to the property line can a pool be in Edwardsburg?", answer: "In the village, no closer than 10 feet to any property line and not in the front yard. In the township, the pool and filter stay 10 feet from side and rear lot lines and out of any yard next to a street." },
        { question: "Can I put a pool on a lake lot near Edwardsburg?", answer: "Often, but placement needs care. Ontwa Township treats the lake side of a waterfront lot as the front, and it bars pools from yards next to a street. Talk with the township Zoning Administrator early." }
      ]
    },
    "town-niles": {
      name: "Niles",
      sourceNote: "From the Niles zoning ordinance effective August 2025, the city fee schedule revised July 2025 and Buchanan's building pages, read December 2026. Confirm with the city before you build.",
      lead: "<p>Niles and Buchanan are both on the list of places where Paradise Pools has put in pools. We build with Latham fiberglass now, a one-piece pool made in a factory and set in your yard.</p><p>Niles is specific about pools. Its zoning ordinance covers the fence, the distance from your house and the permits. Here is what it says.</p>",
      leadHeading: "What Niles asks<br>of a new pool.",
      notes: [
        ["One city office", "The Building Safety Division is at 1345 E. Main Street, in the east end of the Niles Fire Department Complex. Phone (269) 683-2374."],
        ["A building permit for the pool", "The zoning ordinance allows a pool designed to hold more than 24 inches of water only with a city building permit."],
        ["A second permit for the fence", "Niles asks for a zoning compliance permit before any fence goes up. The one-page form asks for a site plan with setbacks."],
        ["Fees follow project value", "The city's schedule, revised July 2025, lists $647 for the first $50,000 of value plus $7 per $1,000 above that. Plan review can add up to 65% of the permit cost."]
      ],
      stripImage: ["chemical-aisle-1448", 1448, 1086, "BioGuard pool chemicals at the Paradise Pools store in Elkhart"],
      stripEyebrow: "The Niles fence",
      stripHeading: "At least 4 feet.<br>No more than 6.",
      stripCopy: "An in-ground pool with 2 feet or more of water has to sit inside a fenced enclosure. The fence must be at least 4 feet and not more than 6 feet high, with a self-closing, self-latching gate that keeps the enclosure secured from the outside at all times. Fences cannot go in a road right of way or a drainage easement.",
      placeHeading: "Ten feet,<br>three ways.",
      placeIntro: "Section 313 of the Niles zoning ordinance sets three distances for a pool.",
      placeList: [
        "The pool basin at least 10 feet from any side or rear lot line.",
        "No part of the pool in a required front yard.",
        "At least 10 feet from any adjacent building, measured from the water's edge.",
        "That building distance can drop to 5 feet for buildings or structures under one story."
      ],
      placeNote: "<strong>In Buchanan?</strong> The rules are different. Buchanan has no pool fence rule of its own: its development code says a pool fence must meet the State of Michigan Building Code. Zoning approval comes before the building permit, and the city notes that mechanical and plumbing permits are issued by the State of Michigan. The Building Department is at 302 N. Redbud Trail, 269-695-0011.",
      sources: [
        ["Niles Building Safety Division", "https://nilesmi.org/departments_and_divisions/building_safety_division/"],
        ["Niles zoning", "https://www.nilesmi.org/departments_and_divisions/zoning.php"],
        ["Niles construction fees", "https://www.nilesmi.org/document_center/Assessing%20Department/Construction%20fees.pdf"],
        ["Buchanan Building Department", "https://www.cityofbuchanan.com/building"],
        ["Buchanan permit steps", "https://www.cityofbuchanan.com/building/page/building-permit-regulations-forms-applications"]
      ],
      faqTitle: "Niles and Buchanan pool questions.",
      faqIntro: "Quick answers for Niles first, then two for Buchanan.",
      faq: [
        { question: "Do I need a permit for a pool in Niles, Michigan?", answer: "Yes. A pool designed to be filled deeper than 24 inches needs a building permit from the City of Niles. The fence needs its own zoning compliance permit." },
        { question: "Where do I get a pool permit in Niles?", answer: "From the Building Safety Division at 1345 E. Main Street, in the east end of the Niles Fire Department Complex. The phone number is (269) 683-2374." },
        { question: "What are the pool fence rules in Niles?", answer: "The fence must be at least 4 feet and not more than 6 feet high, with a self-closing and self-latching gate. An in-ground pool with 2 feet or more of water has to be inside a fenced enclosure." },
        { question: "How far does a pool have to be from my house in Niles?", answer: "Ten feet from any adjacent building, measured from the water's edge. That can drop to 5 feet for buildings or structures under one story. The basin also stays 10 feet from side and rear lot lines." },
        { question: "Does an automatic cover replace the fence in Niles?", answer: "The Niles ordinance says an in-ground pool shall be within a fenced enclosure and does not mention covers. Plan on a fence, and ask the city before assuming otherwise.", link: { href: "/automatic-covers/", label: "See automatic pool covers" } },
        { question: "Who handles pool permits in Buchanan, Michigan?", answer: "The City of Buchanan Building Department at 302 N. Redbud Trail, 269-695-0011. The city's Zoning Administrator approves a pool first, then the building permit follows." },
        { question: "What is the pool fence rule in Buchanan?", answer: "Buchanan's development code does not set its own height. It says fences that enclose a pool must meet the permit requirements and standards of the State of Michigan Building Code." }
      ]
    }
  };

  function townGuideLinks(current) {
    const guides = [
      ["town-south-bend", "South Bend"], ["town-mishawaka", "Mishawaka"], ["town-goshen", "Goshen"],
      ["town-elkhart-county", "Bristol, Middlebury & Jimtown"], ["town-edwardsburg", "Edwardsburg"], ["town-niles", "Niles & Buchanan"], ["elkhart-store", "Elkhart", "#building-a-pool"], ["granger-store", "Granger", "#building-a-pool"]
    ];
    const paths = { "town-south-bend": "/pool-installation-south-bend/", "town-mishawaka": "/pool-installation-mishawaka/", "town-goshen": "/pool-installation-goshen/", "town-elkhart-county": "/pool-installation-bristol-middlebury-jimtown/", "town-edwardsburg": "/pool-installation-edwardsburg/", "town-niles": "/pool-installation-niles/", "elkhart-store": "/elkhart-store/", "granger-store": "/granger-store/" };
    return `<p class="town-guides"><strong>Local pool guides:</strong> ${guides.filter(([route]) => route !== current).map(([route, label, hash = ""]) => `<a href="${paths[route]}${hash}">${label}</a>`).join(" · ")}</p>`;
  }

  function townPage(route) {
    const town = towns[route];
    const [img, w, h, alt] = town.stripImage;
    return `${hero(pages[route])}
      <section class="section split-section">
        <div><p class="eyebrow">Latham fiberglass pools · ${town.name}</p><h2>${town.leadHeading}</h2>${town.lead}<a class="button button-dark" href="${townQuoteHref}">Start your pool project <span aria-hidden="true">&#8594;</span></a><a class="text-link" href="/pool-construction/">Explore our fiberglass pools <span aria-hidden="true">&#8594;</span></a></div>
        <div class="split-note">${town.notes.map(([title, copy]) => `<h3>${title}</h3><p>${copy}</p>`).join("")}</div>
      </section>
      <section class="feature-strip town-strip"><img src="/assets/images/elkhart-store-${img}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy"><div><p class="eyebrow light">${town.stripEyebrow}</p><h2>${town.stripHeading}</h2><p>${town.stripCopy}</p></div></section>
      <section class="section split-section split-section-plain town-rules">
        <div><p class="eyebrow">Local rules</p><h2>${town.placeHeading}</h2><p>${town.placeIntro}</p>${townGuideLinks(route)}</div>
        <div class="split-note"><ul class="town-list">${town.placeList.map((item) => `<li>${item}</li>`).join("")}</ul><p>${town.placeNote}</p>
          <p class="town-sources"><strong>Where this comes from.</strong> ${town.sourceNote} ${town.sources.map(([label, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`).join(" · ")}</p>
        </div>
      </section>`;
  }

  function townFaq(route) {
    const town = towns[route];
    return faqSection(`${town.name} pools`, town.faqTitle, town.faqIntro, town.faq) + faqSchema(town.faq);
  }

  // Pool-building notes on the two store pages. Sources: same research folder.
  function storeBuildSection(location) {
    const isElkhart = location === elkhart;
    const heading = isElkhart ? "Building a pool<br>in Elkhart?" : "Building a pool<br>in Granger?";
    const intro = isElkhart
      ? "We have installed pools in Elkhart, and our store is right here on County Road 17. The City of Elkhart has its own pool rules, and they are stricter than the state's."
      : "Granger is one of the places we have installed pools. It is not a city or town, so permits come from the county.";
    const notes = isElkhart ? [
      ["City permits", "Inside the city limits, a pool needs a building permit and a zoning permit from the City of Elkhart Permit Center at 229 S. 2nd Street. The city's packet lists $50 for the building permit, $20 or $40 for zoning by pool size, and $20 for a fence permit."],
      ["A 6 foot fence", "The city asks for a fence 6 feet high around every pool, with a self-closing and self-locking gate."],
      ["Where it can sit", "A pool may not be closer than 6 feet to an adjacent property line or under utility lines. In-ground pools need a deck at least 2 feet wide around them."],
      ["Outside the city limits", "Many Elkhart addresses are in the county, where Elkhart County issues the permit and the state's 4 foot fence rule applies. Ask which office covers your address."]
    ] : [
      ["One shared office", "The St. Joseph County and City of South Bend Building Department issues the permit. Phone 574-235-9554. A 5 digit house number means you are in the county's area."],
      ["Fence and safety", "The county follows Indiana's pool rule: a fence or wall at least 4 feet high with self-closing, latching gates that can be locked. The rule also lists a power safety cover as an accepted option. Confirm with the department."],
      ["Where it can sit", "County zoning keeps a pool out of the minimum front, side and rear yards. The rear minimum is 8 feet from the property line."],
      ["Septic, well and covenants", "The county's pool checklist asks you to show your septic system and well on the site plan. It also reminds owners that subdivision covenants can be stricter than the county."]
    ];
    const sources = isElkhart ? [
      ["City of Elkhart Permit Center", "https://www.cityofelkhartin.gov/departments/permit-center/permit-applications-instructions/"],
      ["City pool permit packet", "https://media-002-us.cdn.govstack.com/elkhartindiana-us/media/i2affbsr/residential-pools-building-permit-application-packet-updated.pdf"]
    ] : [
      ["County and South Bend Building Department", "https://southbendin.gov/department/building"],
      ["County pool permit application", "https://southbendin.gov/wp-content/uploads/2026/01/COUNTY-SWIMMING-POOL-PERMIT-APPLICATION.pdf"],
      ["Indiana residential pool rule", stateRuleUrl]
    ];
    return `<section class="section split-section store-build" id="building-a-pool">
        <div><p class="eyebrow">New pools · ${location.name}</p><h2>${heading}</h2><p>${intro}</p><a class="button button-dark" href="/pool-construction/">Explore fiberglass pools <span aria-hidden="true">&#8594;</span></a>${townGuideLinks(location.route)}</div>
        <div class="split-note">${notes.map(([title, copy]) => `<h3>${title}</h3><p>${copy}</p>`).join("")}
          <p class="town-sources"><strong>Where this comes from.</strong> Rules as published in December 2026. They can change, so confirm with the office before you build. ${sources.map(([label, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`).join(" · ")}</p>
        </div>
      </section>`;
  }

  function contactPage() {
    return `${hero(pages.contact)}<section class="contact-layout">${quoteForm()}<aside class="contact-aside"><p class="eyebrow">Rather talk it through?</p><h2>We're right here.</h2><p>Reach the store that's closest to you. For seasonal hours or product availability, a quick call is always a good idea.</p><a class="contact-number" href="tel:${elkhart.tel}"><small>ELKHART</small>${elkhart.phone}</a><a class="contact-number" href="tel:${granger.tel}"><small>GRANGER</small>${granger.phone}</a><a class="contact-email" href="mailto:service@thinkparadisepools.com">service@thinkparadisepools.com</a><p class="contact-hours-note">Serving Michiana with pool construction, service and supplies since 1963.</p></aside></section>`;
  }


// Render at build time so page content is available before JavaScript runs.
export function renderRawPage(route) {
  let content = pages[route].render();
  if (route === 'chemicals') content += waterCareProductSection() + waterCareFaq() + waterCareVideoSection();
  if (route === 'equipment') content += equipmentFaq() + '<section class="faq-follow-up"><p>Still can’t get it to work?</p><a class="button button-coral" href="/contact/">Schedule a service call today <span aria-hidden="true">&#8594;</span></a></section>';
  if (route === 'new-pools') content += installationFaq() + poolCompareControls() + poolReviewSection(poolModels);
  if (route === 'automatic-covers') content += poolCoversFaq();
  if (route === 'water-problems') content += waterProblemsFaq() + '<section class="faq-follow-up"><p>Not sure what your water needs?</p><a class="button button-coral" href="/pool-water-testing/">Get a free water test <span aria-hidden="true">&#8594;</span></a></section>';
  if (route === 'liner-replacement') content += linerReplacementFaq() + '<section class="faq-follow-up"><p>Ready for a new liner?</p><a class="button button-coral" href="/contact/?topic=Pool%20service%20or%20repair#contact-inquiry">Ask about a liner replacement <span aria-hidden="true">&#8594;</span></a></section>';
  if (route.endsWith('-repair')) content += repairFaq(route);
  if (route.startsWith('town-')) content += townFaq(route) + '<section class="faq-follow-up"><p>Thinking about a pool?</p><a class="button button-coral" href="/contact/?topic=New%20fiberglass%20pool#contact-inquiry">Start your pool project <span aria-hidden="true">&#8594;</span></a></section>';
  if (route === 'water-testing') content += waterTestingFaq() + '<section class="faq-follow-up"><p>Ready when you are.</p><a class="button button-coral" href="/locations/">Find store hours &amp; directions <span aria-hidden="true">&#8594;</span></a></section>';
  return content;
}

export function renderPage(route) {
  return localizeImages(renderRawPage(route));
}
