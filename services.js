import { awards, tenders, categories } from './data.js';

export const serviceGroups = [
  { title:['Find opportunities','সুযোগ খুঁজুন'], entries:[
    ['plans','calendar',['Annual Procurement Plans','বার্ষিক ক্রয় পরিকল্পনা'],['See planned purchases by office and financial year.','কার্যালয় ও অর্থবছর অনুযায়ী পরিকল্পিত ক্রয় দেখুন।']],
    ['enlistment','file',['Supplier enlistment','সরবরাহকারী তালিকাভুক্তি'],['Check eligibility and closing dates for enlistment notices.','তালিকাভুক্তির যোগ্যতা ও শেষ সময় দেখুন।']],
  ]},
  { title:['Contracts and records','চুক্তি ও রেকর্ড'], entries:[
    ['experience','file',['Project progress','কাজের অগ্রগতি'],['Look up ongoing and completed work.','চলমান ও সম্পন্ন কাজ খুঁজুন।']],
    ['contract-management','grid',['Contract management (e-CMS)','চুক্তি পরিচালনা (ই-সিএমএস)'],['Review milestones and track sample contract progress.','মাইলফলক দেখুন ও নমুনা চুক্তির অগ্রগতি অনুসরণ করুন।']],
    ['debarred','help',['Supplier restrictions','সরবরাহকারীর নিষেধাজ্ঞা'],['Check restriction status, scope and dates.','নিষেধাজ্ঞার অবস্থা, পরিধি ও তারিখ যাচাই করুন।']],
    ['reports','file',['Reports','প্রতিবেদন'],['Compare sample procurement totals and download a summary.','নমুনা ক্রয়ের মোট সংখ্যা তুলনা করুন ও সারাংশ ডাউনলোড করুন।']],
  ]},
  { title:['Updates and support','হালনাগাদ ও সহায়তা'], entries:[
    ['announcements','inbox',['Announcements','ঘোষণা'],['Read portal notices and service updates.','পোর্টালের বিজ্ঞপ্তি ও সেবার হালনাগাদ পড়ুন।']],
  ]},
];

export const milestones = [
  ['Agree on the work plan','কর্মপরিকল্পনায় সম্মত হন'],
  ['Record the site inspection','স্থল পরিদর্শন নথিভুক্ত করুন'],
  ['Review completion documents','সমাপ্তির নথি পর্যালোচনা করুন'],
];
const row = (id,title,group,subtitle,fields,note) => ({id,title,group,subtitle,fields,note});

export const modules = {
  plans: {
    filter:['Financial year','অর্থবছর'],
    groups:{current:['2026–27','২০২৬–২৭'],next:['2027–28','২০২৭–২৮']},
    rows:[
      row('APP-2701',['Irrigation maintenance programme','সেচ রক্ষণাবেক্ষণ কর্মসূচি'],'current',['District Engineering Office, Sirajganj','জেলা প্রকৌশল কার্যালয়, সিরাজগঞ্জ'],[
        [['Expected invitation','সম্ভাব্য দর আহ্বান'],['January–March 2027','জানুয়ারি–মার্চ ২০২৭']],
        [['Planned budget','পরিকল্পিত বাজেট'],['BDT 1,200,000','১,২০০,০০০ বিডিটি']],
      ],['Maintenance kits and pump servicing. The plan shows the planned purchase.','রক্ষণাবেক্ষণ কিট ও পাম্প সার্ভিসিং। এতে পরিকল্পিত ক্রয়ের বিবরণ রয়েছে।']),
      row('APP-2702',['Equipment for community clinics','কমিউনিটি ক্লিনিকের সরঞ্জাম'],'current',['Civil Surgeon’s Office, Khulna','সিভিল সার্জনের কার্যালয়, খুলনা'],[
        [['Expected invitation','সম্ভাব্য দর আহ্বান'],['April–June 2027','এপ্রিল–জুন ২০২৭']],
        [['Planned budget','পরিকল্পিত বাজেট'],['BDT 850,000','৮৫০,০০০ বিডিটি']],
      ]),
      row('APP-2801',['District market access improvements','জেলা বাজারে প্রবেশপথ উন্নয়ন'],'next',['Local Government Engineering Department, Bogura','স্থানীয় সরকার প্রকৌশল অধিদপ্তর, বগুড়া'],[
        [['Expected invitation','সম্ভাব্য দর আহ্বান'],['July–September 2027','জুলাই–সেপ্টেম্বর ২০২৭']],
        [['Planned budget','পরিকল্পিত বাজেট'],['BDT 2,400,000','২,৪০০,০০০ বিডিটি']],
      ]),
    ],
  },
  experience: {
    filter:['Work status','কাজের অবস্থা'],
    groups:{ongoing:['Ongoing','চলমান'],completed:['Completed','সম্পন্ন']},
    rows:[
      row('260137',['Replacement irrigation pump','প্রতিস্থাপনের সেচপাম্প'],'ongoing',['District Engineering Office, Sirajganj','জেলা প্রকৌশল কার্যালয়, সিরাজগঞ্জ'],[
        [['Supplier','সরবরাহকারী'],['Jamuna Engineering Supply','যমুনা ইঞ্জিনিয়ারিং সাপ্লাই']],
        [['Latest milestone','সর্বশেষ মাইলফলক'],['Installation underway','স্থাপন চলছে']],
      ]),
      row('260098',['Footbridge rehabilitation in Bogura','বগুড়ায় পদচারী সেতু সংস্কার'],'completed',['Local Government Engineering Department, Bogura','স্থানীয় সরকার প্রকৌশল অধিদপ্তর, বগুড়া'],[
        [['Supplier','সরবরাহকারী'],['Karatoya Civil Works','করতোয়া সিভিল ওয়ার্কস']],
        [['Completion record','সমাপ্তির রেকর্ড'],['Inspection recorded in the sample work file','নমুনা কাজের নথিতে পরিদর্শন লিপিবদ্ধ']],
      ]),
    ],
  },
  debarred: {
    filter:['Restriction status','নিষেধাজ্ঞার অবস্থা'],
    groups:{active:['Active','সক্রিয়'],expired:['Expired','মেয়াদ শেষ']},
    rows:[
      row('DEMO-DB-01',['Fictional supplier A','কাল্পনিক সরবরাহকারী ক'],'active',['Illustrative national restriction','দেশব্যাপী নিষেধাজ্ঞার নমুনা'],[
        [['Period','সময়সীমা'],['10 December 2026 – 10 June 2027','১০ ডিসেম্বর ২০২৬ – ১০ জুন ২০২৭']],
        [['Scope','পরিধি'],['New procurement submissions in this sample record','এই নমুনা রেকর্ডে নতুন ক্রয় দাখিল']],
      ]),
      row('DEMO-DB-02',['Fictional supplier B','কাল্পনিক সরবরাহকারী খ'],'expired',['Illustrative agency restriction','সংস্থা পর্যায়ের নিষেধাজ্ঞার নমুনা'],[
        [['Period','সময়সীমা'],['1 May 2026 – 30 November 2026','১ মে ২০২৬ – ৩০ নভেম্বর ২০২৬']],
        [['Scope','পরিধি'],['Procurements of the sample issuing entity','নমুনা প্রকাশকারী সংস্থার ক্রয়']],
      ]),
    ],
  },
  enlistment: {
    filter:['Notice status','বিজ্ঞপ্তির অবস্থা'],
    groups:{open:['Open','উন্মুক্ত'],closed:['Closed','বন্ধ']},
    rows:[
      row('EN-2701',['Mechanical equipment suppliers','যান্ত্রিক সরঞ্জামের সরবরাহকারী'],'open',['District Engineering Office, Sirajganj','জেলা প্রকৌশল কার্যালয়, সিরাজগঞ্জ'],[
        [['Closing date','শেষ তারিখ'],['22 January 2027','২২ জানুয়ারি ২০২৭']],
        [['Sample eligibility','নমুনা যোগ্যতা'],['Trade licence and equipment supply experience','ট্রেড লাইসেন্স ও সরঞ্জাম সরবরাহের অভিজ্ঞতা']],
      ]),
      row('EN-2605',['Local civil works contractors','স্থানীয় নির্মাণ ঠিকাদার'],'closed',['Local Government Engineering Department, Bogura','স্থানীয় সরকার প্রকৌশল অধিদপ্তর, বগুড়া'],[
        [['Closing date','শেষ তারিখ'],['15 December 2026','১৫ ডিসেম্বর ২০২৬']],
        [['Sample eligibility','নমুনা যোগ্যতা'],['Relevant work references and equipment list','প্রাসঙ্গিক কাজের রেফারেন্স ও সরঞ্জামের তালিকা']],
      ]),
    ],
  },
  announcements: {
    filter:['Topic','বিষয়'],
    groups:{maintenance:['Maintenance','রক্ষণাবেক্ষণ'],documents:['Documents','নথি'],guidance:['Guidance','নির্দেশনা']},
    rows:[
      row('NT-2703',['Sample maintenance window','নমুনা রক্ষণাবেক্ষণের সময়'],'maintenance',['5 January 2027','৫ জানুয়ারি ২০২৭'],[],['This example shows how a scheduled interruption would be announced.','নির্ধারিত সেবা বিরতির ঘোষণা কেমন হবে, এটি তার একটি উদাহরণ।']),
      row('NT-2702',['Sample tender document update','নমুনা দরপত্র নথি হালনাগাদ'],'documents',['4 January 2027','৪ জানুয়ারি ২০২৭'],[],['Suppliers should check the latest document version before preparing a draft.','খসড়া তৈরির আগে সরবরাহকারীরা নথির সর্বশেষ সংস্করণ যাচাই করবেন।']),
      row('NT-2701',['Check submission deadlines','দাখিলের শেষ সময় যাচাই করুন'],'guidance',['3 January 2027','৩ জানুয়ারি ২০২৭'],[],['Tender dates in this prototype are displayed in Bangladesh time.','এই প্রোটোটাইপে দরপত্রের তারিখ বাংলাদেশ সময়ে দেখানো হয়েছে।']),
    ],
  },
  'contract-management': {
    filter:['Contract status','চুক্তির অবস্থা'],
    groups:{active:['Active','সক্রিয়']},
    rows:[
      row('CT-260137',['Replacement irrigation pump','প্রতিস্থাপনের সেচপাম্প'],'active',['Sample contract · Tender 260137','নমুনা চুক্তি · দরপত্র ২৬০১৩৭'],[
        [['Award value','চুক্তিমূল্য'],['BDT 640,000','৬৪০,০০০ বিডিটি']],
        [['Contracting office','চুক্তিকারী কার্যালয়'],['District Engineering Office, Sirajganj','জেলা প্রকৌশল কার্যালয়, সিরাজগঞ্জ']],
      ]),
    ],
  },
  reports: {
    filter:['Procurement category','ক্রয়ের ধরন'],
    groups:categories,
    rows:Object.entries(categories).map(([category,title])=>{
      const notices=tenders.filter(tender=>tender.category===category);
      const awardCount=awards.filter(award=>notices.some(tender=>tender.id===award.id)).length;
      return {...row('RPT-'+category.toUpperCase(),title,category,['Sample procurement totals','নমুনা ক্রয়ের মোট সংখ্যা'],[
        [['Tender notices','দরপত্র বিজ্ঞপ্তি'],notices.length],
        [['Open tenders','উন্মুক্ত দরপত্র'],notices.filter(tender=>tender.status==='open').length],
        [['Contract awards','চুক্তি প্রদান'],awardCount],
      ])};
    }),
  },
};
