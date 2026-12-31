export const purchaseId = '260137';

export function publicStory({t, icon, link, action}) {
  const stageLabel = (number, text) => `<p class="film-eyebrow"><b>${number}</b> ${text}</p>`;
  const ref = () => `<span class="record-code">${t('TENDER','দরপত্র')} <strong>${purchaseId}</strong></span>`;
  const photo = (className,file,width,height) => `<img class="${className}" src="./assets/${file}" alt="" width="${width}" height="${height}" loading="lazy">`;
  return `<section id="need" class="opening" data-stage="0" tabindex="-1" aria-labelledby="opening-heading">
    <div class="river-camera" aria-hidden="true">
      <picture class="opening-back" data-plane="back">
        <source media="(max-width: 600px)" srcset="./assets/jamuna-phone.jpg">
        <img src="./assets/jamuna.jpg" alt="" width="1680" height="945" fetchpriority="high">
      </picture>
      <canvas class="river-water" data-atmosphere="river"></canvas>
    </div>
    <div class="opening-shade"></div>
    <img class="cargo-boat" src="./assets/cargo-boat.webp" alt="" width="650" height="300" aria-hidden="true">
    <div class="film-width opening-inner">
      <div class="opening-copy">
        <p class="film-eyebrow"><i></i>${t('NATIONAL E-GOVERNMENT PROCUREMENT','জাতীয় ই-গভর্নমেন্ট প্রকিউরমেন্ট')}</p>
        <h1 id="opening-heading">${t('Follow a<br><em>public purchase.</em>','সরকারি ক্রয়ের<br><em>পথ অনুসরণ করুন।</em>')}</h1>
        <p>${t('What happens when a district needs a new irrigation pump? Follow how Bangladesh uses e-GP to invite bids and award a contract.','একটি জেলায় নতুন সেচপাম্প দরকার হলে কী হয়? বাংলাদেশ কীভাবে ই-জিপির মাধ্যমে দর আহ্বান ও চুক্তি প্রদান করে দেখুন।')}</p>
        <a class="button film-primary" href="#/story" data-action="follow-story">${t('Follow the purchase','ক্রয়ের ধাপ দেখুন')} ${icon('down')}</a>
      </div>
    </div>
  </section>
  <section class="story-journey" aria-label="${t('From need to award','চাহিদা থেকে চুক্তি')}">
    <article class="story-notice" id="story" data-stage="1" tabindex="-1">
      <div class="film-width notice-layout">
        <div class="chapter-copy">
          ${stageLabel('02',t('THE TENDER','দরপত্র'))}
          <h2>${t('A need becomes<br>a public notice.','চাহিদা থেকে<br>দরপত্র বিজ্ঞপ্তি।')}</h2>
          <p>${t('The district engineering office publishes the specifications, eligibility and deadline for suppliers to bid.','জেলা প্রকৌশল কার্যালয় দরদাতাদের জন্য কারিগরি চাহিদা, যোগ্যতা ও দাখিলের শেষ সময় প্রকাশ করে।')}</p>
        </div>
        <div class="desk-shot" aria-hidden="true">
          ${photo('chapter-plate notice-plate','publication-desk.webp',1536,1024)}
          <div class="desk-paper"><div class="desk-lines"></div><span class="publication-ink">${t('PUBLISHED','প্রকাশিত')}</span></div>
        </div>
        <div class="tender-caption">
          <div>${ref()} <span>${t('Illustrative notice','উদাহরণ বিজ্ঞপ্তি')}</span></div>
          <h3>${t('Replacement irrigation pump','প্রতিস্থাপনের সেচপাম্প')}</h3>
          <p>${t('District Engineering Office, Sirajganj','জেলা প্রকৌশল কার্যালয়, সিরাজগঞ্জ')}</p>
        </div>
      </div>
    </article>
    <article class="story-supplier" id="bid-stage" data-stage="2" tabindex="-1">
      <div class="film-width workshop-layout">
        <div class="workshop-shot" aria-hidden="true">
          ${photo('chapter-plate workshop-plate','coupling-test.webp',1536,1024)}
          <div class="pump-shaft">${photo('chapter-plate','coupling-test.webp',1536,1024)}</div>
        </div>
        <div class="chapter-copy">
          ${stageLabel('03',t('THE BID','দাখিল'))}
          <h2>${t('From workshop<br>to offer.','কারখানা থেকে<br>প্রস্তাব।')}</h2>
          <p>${t('A technician tests the pump coupling. The supplier checks the specification, then submits a price and delivery plan through e-GP.','কারিগর পাম্পের কাপলিং পরীক্ষা করেন। সরবরাহকারী কারিগরি চাহিদা যাচাই করে ই-জিপির মাধ্যমে দর ও সরবরাহ পরিকল্পনা দাখিল করেন।')}</p>
          <div class="shot-reference"><span>${t('Work order','কাজের আদেশ')}</span> ${ref()}</div>
        </div>
      </div>
    </article>
    <article class="story-award" id="award-stage" data-stage="3" tabindex="-1">
      <div class="installation-shot">
        ${photo('chapter-plate installation-plate','pump-installation.jpg',1680,945)}
        <canvas data-atmosphere="pump" class="pump-stream" aria-hidden="true"></canvas>
        <div class="chapter-veil"></div>
      </div>
      <div class="film-width award-layout">
        <div class="chapter-copy">
          ${stageLabel('04',t('THE AWARD','চুক্তি প্রদান'))}
          <h2>${t('A decision<br>on the record.','সিদ্ধান্তটি<br>রেকর্ডে থাকে।')}</h2>
          <p>${t('The office evaluates bids and records the selected supplier and contract value. The district can then replace the pump and put it to work.','কার্যালয় দরগুলো মূল্যায়ন করে নির্বাচিত সরবরাহকারী ও চুক্তিমূল্য প্রকাশ করে। এরপর জেলা পাম্পটি বদলে কাজে লাগাতে পারে।')}</p>
        </div>
        <div class="paper-record award-paper">
          <div class="record-top"><span>${t('CONTRACT AWARD','চুক্তি প্রদান')}</span><span>${t('ILLUSTRATIVE RECORD','উদাহরণ রেকর্ড')}</span></div>
          ${ref()}
          <h3>${t('Jamuna Engineering Supply','যমুনা ইঞ্জিনিয়ারিং সাপ্লাই')}</h3>
          <dl><div><dt>${t('Contract value','চুক্তিমূল্য')}</dt><dd>BDT ${t('640,000','৬৪০,০০০')}</dd></div></dl>
          <span class="award-stamp" aria-hidden="true">${icon('check')} ${t('AWARDED','চুক্তিপ্রাপ্ত')}</span>
        </div>
      </div>
    </article>
  </section>
  <section id="about" class="public-intro" tabindex="-1" aria-labelledby="about-heading"><div class="film-width about-layout">
    <div><p class="film-eyebrow"><i></i>${t('ABOUT e-GP','ই-জিপি সম্পর্কে')}</p>
    <h2 id="about-heading">${t('One place for public purchasing.','সরকারি কেনাকাটার এক ঠিকানা।')}</h2></div>
    <dl class="public-services">
      <div><dt>${t('Tender opportunities','দরপত্রের সুযোগ')}</dt><dd>${t('A tender sets out what a public buyer needs and how suppliers can respond.','দরপত্রে সরকারি ক্রেতার চাহিদা ও সরবরাহকারীদের অংশগ্রহণের পদ্ধতি জানানো হয়।')} ${link('public-tenders',t('Browse sample tenders','নমুনা দরপত্র দেখুন')+icon('arrow'),'text-link')}</dd></div>
      <div><dt>${t('Contract awards','চুক্তি প্রদান')}</dt><dd>${t('An award notice records which supplier was selected and the contract value.','চুক্তি প্রদানের বিজ্ঞপ্তিতে নির্বাচিত সরবরাহকারী ও চুক্তিমূল্য জানানো হয়।')} ${link('public-contracts',t('Search sample awards','নমুনা চুক্তি খুঁজুন')+icon('arrow'),'text-link')}</dd></div>
      <div><dt>${t('Supplier registration','সরবরাহকারী নিবন্ধন')}</dt><dd>${t('Learn what tenderers and consultants should prepare.','দরদাতা ও পরামর্শকদের কী প্রস্তুত করতে হবে জানুন।')} ${link('registration',t('Read the guidance','নির্দেশিকা পড়ুন')+icon('arrow'),'text-link')}</dd></div>
      <div><dt>${t('Contact & help','যোগাযোগ ও সহায়তা')}</dt><dd>${t('Find common answers and the official help channels.','সাধারণ প্রশ্নের উত্তর ও সরকারি সহায়তার মাধ্যম খুঁজুন।')} ${link('help',t('Get help','সহায়তা নিন')+icon('arrow'),'text-link')}</dd></div>
    </dl>
    </div>
  </section>
  <section id="handoff" class="story-handoff" aria-labelledby="handoff-heading">
    <div class="handoff-waterfront" aria-hidden="true">${photo('chapter-plate','jamuna.jpg',1680,945)}<canvas data-atmosphere="handoff"></canvas></div>
    <div class="film-width handoff-layout">
      <div><p class="film-eyebrow"><i></i>${t('SUPPLIER WORKSPACE','সরবরাহকারীর কর্মক্ষেত্র')}</p>
      <h2 id="handoff-heading">${t('Find the next opportunity.','পরবর্তী সুযোগ খুঁজুন।')}</h2>
      <p>${t('Find notices and awards, save tenders and prepare your bids in the supplier workspace.','সরবরাহকারীর কর্মক্ষেত্রে দরপত্র ও চুক্তির তথ্য খুঁজুন, দরপত্র সংরক্ষণ ও প্রস্তাব তৈরি করুন।')}</p></div>
      ${action('signin',t('Sign in','সাইন ইন')+icon('arrow'),'button film-primary')}
    </div>
  </section>`;
}

