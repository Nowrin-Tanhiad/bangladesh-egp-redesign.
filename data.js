// Fictional notices use a stable demo calendar so the same workflows remain testable.
export const demoDate = '2027-01-05';
const record = (id, category, status, office, title, date, scope) => ({id, category, status, office, title, date, scope});
export const offices = {
  education: ['District Education Office, Rajshahi', 'জেলা শিক্ষা অফিস, রাজশাহী'],
  engineering: ['Local Government Engineering Department, Bogura', 'স্থানীয় সরকার প্রকৌশল অধিদপ্তর, বগুড়া'],
  health: ['Civil Surgeon’s Office, Khulna', 'সিভিল সার্জনের কার্যালয়, খুলনা'],
  water: ['Department of Public Health Engineering, Rangpur', 'জনস্বাস্থ্য প্রকৌশল অধিদপ্তর, রংপুর'],
  sirajganj: ['District Engineering Office, Sirajganj', 'জেলা প্রকৌশল কার্যালয়, সিরাজগঞ্জ'],
};
export const categories = {
  goods: ['Goods', 'পণ্য'], works: ['Works', 'নির্মাণকাজ'], services: ['Services', 'সেবা'],
};
export const tenders = [
  record('260137', 'goods', 'closed', 'sirajganj', ['Replacement irrigation pump', 'প্রতিস্থাপনের সেচপাম্প'], '2026-12-23T14:00:00+06:00', ['Supply, install and test a replacement low-lift irrigation pump for a canal station along the Jamuna.', 'যমুনার পাশের খাল স্টেশনে একটি নতুন কম-উত্তোলন সেচপাম্প সরবরাহ, স্থাপন ও পরীক্ষা করুন।']),
  record('270037', 'goods', 'open', 'sirajganj', ['Irrigation pump maintenance kits', 'সেচপাম্প রক্ষণাবেক্ষণ কিট'], '2027-01-08T14:00:00+06:00', ['Supply replacement seals and maintenance kits for low-lift irrigation pumps along the Jamuna.', 'যমুনার পাশের কম-উত্তোলন সেচপাম্পের জন্য খুচরা সিল ও রক্ষণাবেক্ষণ কিট সরবরাহ করুন।']),
  record('270041', 'goods', 'open', 'education', ['Computers for a government school', 'সরকারি বিদ্যালয়ের জন্য কম্পিউটার'], '2027-01-12T14:00:00+06:00', ['Supply and install 30 desktop computers for a school lab in Rajshahi. Include setup, testing and a three-year warranty.', 'রাজশাহীর একটি বিদ্যালয়ের ল্যাবের জন্য ৩০টি ডেস্কটপ কম্পিউটার সরবরাহ ও স্থাপন করুন। সেটআপ, পরীক্ষা ও তিন বছরের ওয়ারেন্টি অন্তর্ভুক্ত করুন।']),
  record('270052', 'works', 'open', 'engineering', ['Repairs to a district market access road', 'জেলা বাজারের প্রবেশ সড়ক মেরামত'], '2027-01-15T12:00:00+06:00', ['Repair drainage and resurface 600 metres of access road.', '৬০০ মিটার প্রবেশ সড়কের পৃষ্ঠ ও নালা মেরামত করুন।']),
  record('270063', 'goods', 'open', 'health', ['Diagnostic equipment for community clinics', 'কমিউনিটি ক্লিনিকের জন্য রোগনির্ণয় সরঞ্জাম'], '2027-01-20T11:30:00+06:00', ['Supply diagnostic kits and train clinic staff in their use.', 'রোগনির্ণয় কিট সরবরাহ করুন ও ক্লিনিক কর্মীদের ব্যবহার শেখান।']),
  record('270074', 'services', 'open', 'water', ['Water quality testing services', 'পানির গুণমান পরীক্ষার সেবা'], '2027-01-24T15:00:00+06:00', ['Collect and test 120 water samples across Rangpur.', 'রংপুর থেকে ১২০টি পানির নমুনা সংগ্রহ ও পরীক্ষা করুন।']),
  record('270085', 'goods', 'open', 'education', ['Library furniture for secondary schools', 'মাধ্যমিক বিদ্যালয়ের গ্রন্থাগারের আসবাব'], '2027-02-03T13:00:00+06:00', ['Deliver reading tables, chairs and shelving to three schools.', 'তিনটি বিদ্যালয়ে পাঠের টেবিল, চেয়ার ও তাক সরবরাহ করুন।']),
  record('260098', 'works', 'closed', 'engineering', ['Footbridge rehabilitation in Bogura', 'বগুড়ায় পদচারী সেতু সংস্কার'], '2026-12-22T14:00:00+06:00', ['Replace damaged decking and handrails on a pedestrian bridge.', 'পদচারী সেতুর ক্ষতিগ্রস্ত পাটাতন ও হাতল পরিবর্তন করুন।']),
  record('260102', 'services', 'closed', 'health', ['Medical equipment maintenance', 'চিকিৎসা সরঞ্জাম রক্ষণাবেক্ষণ'], '2026-12-28T12:00:00+06:00', ['Provide preventive maintenance for clinic equipment.', 'ক্লিনিকের সরঞ্জামের প্রতিরোধমূলক রক্ষণাবেক্ষণ করুন।']),
  record('260119', 'goods', 'closed', 'water', ['Hand pump spare parts', 'হাতপাম্পের খুচরা যন্ত্রাংশ'], '2026-12-30T11:00:00+06:00', ['Supply seals, handles and other hand pump spares.', 'সিল, হাতল ও অন্যান্য হাতপাম্পের খুচরা যন্ত্রাংশ সরবরাহ করুন।']),
];
export const awards = [
  {id:'260137', supplier:['Jamuna Engineering Supply', 'যমুনা ইঞ্জিনিয়ারিং সাপ্লাই'], amount:640000, date:'2027-01-04'},
  {id:'260098', supplier:['Karatoya Civil Works', 'করতোয়া সিভিল ওয়ার্কস'], amount:1280000, date:'2027-01-03'},
  {id:'260102', supplier:['Sundarban Technical Services', 'সুন্দরবন টেকনিক্যাল সার্ভিসেস'], amount:485000, date:'2027-01-04'},
  {id:'260119', supplier:['Teesta Equipment Supply', 'তিস্তা ইকুইপমেন্ট সাপ্লাই'], amount:260000, date:'2027-01-05'},
];
export const seedBids = {
  '270074': {amount:'380000', delivery:'30', note:'', attachment:true, status:'draft'},
  '260098': {amount:'1320000', delivery:'60', note:'', attachment:true, status:'submitted'},
};
export const official = {
  portal: 'https://www.eprocure.gov.bd/Index.jsp',
  contact: 'https://www.eprocure.gov.bd/contactUs.jsp',
  registration: 'https://www.eprocure.gov.bd/RegistrationSteps.jsp',
  documents: 'https://www.eprocure.gov.bd/MandRegDoc.jsp',
  terms: 'https://www.eprocure.gov.bd/TermsNConditions.jsp',
  privacy: 'https://www.eprocure.gov.bd/PrivacyPolicy.jsp',
  password: 'https://www.eprocure.gov.bd/ForgotPassword.jsp',
  faq: 'https://www.eprocure.gov.bd/FAQ.jsp',
  manual: 'https://www.eprocure.gov.bd/help/manuals/usermanuals/e-GP%20System%20User%20Manual%20-%20Tenderer%20-%20Consultant.pdf',
};
