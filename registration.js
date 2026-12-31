import { official } from './data.js';

const verificationCode = 'EGP27';
const samplePassword = 'Practice2027';
const accountSample = {
  email:'hasan@example.invalid', password:samplePassword, confirm:samplePassword,
  hint:'project', answer:'River pump', nationality:'bd', country:'bd', verification:verificationCode,
};
const supplierSample = {
  organization:'Padma Tech', contact:'Hasan', district:'Sirajganj',
  licence:'SAMPLE-TL-042', tax:'SAMPLE-TIN-042',
};

export function fillRegistrationSample(form) {
  const values = form.id === 'supplier-profile-form' ? supplierSample : accountSample;
  for (const [name,value] of Object.entries(values)) form.elements.namedItem(name).value = value;
}

export function registrationPage({t, wrap, external, icon, action, tenderer}) {
  const example = value => t('e.g. ','যেমন, ') + value;
  const field = (label, name, attrs = '') => `<label class="onboarding-field"><span>${label}</span><input name="${name}" placeholder="${example(accountSample[name] ?? supplierSample[name])}" required ${attrs}></label>`;
  const select = (label, name, options) => `<label class="onboarding-field"><span>${label}</span><select name="${name}" required><option value="">${example(options.find(([value])=>value===accountSample[name])[1])}</option>${options.map(([value,text])=>`<option value="${value}">${text}</option>`).join('')}</select></label>`;
  const consent = (name, url, title, label) => `<div class="consent-item">${external(url,title)}<label><input name="${name}" type="checkbox" required> <span>${label}</span></label></div>`;
  const fill = () => action('registration-sample',t('Fill sample details','নমুনা তথ্য পূরণ করুন'),'button primary');
  const workspace = t('Continue to workspace','কর্মক্ষেত্রে যান');
  return wrap(`<section class="registration-intro${tenderer?' tenderer-intro':''}"><div class="container">
    <h1>${tenderer ? t('First-time tenderer demo','প্রথমবারের দরদাতা ডেমো') : t('Supplier registration','সরবরাহকারী নিবন্ধন')}</h1>
    <p id="registration-local-note">${t('Practice with fictional details. Real registration and sign-in happen on the official e-GP portal.','কাল্পনিক তথ্য দিয়ে অনুশীলন করুন। প্রকৃত নিবন্ধন ও সাইন ইন সরকারি ই-জিপি পোর্টালে হয়।')}</p>
    ${action('signin',t('Already registered? Sign in','আগে নিবন্ধন করেছেন? সাইন ইন করুন')+icon('arrow'),'text-link registration-return')}
  </div></section>
  <div class="container working onboarding">
    <form id="registration-form" class="panel example-profile" aria-describedby="registration-local-note" method="post" novalidate>
      <div class="onboarding-form-header">
        <div>${tenderer?'':`<p class="kicker">${t('Step 1 of 2','ধাপ ১ / ২')}</p>`}
          <h2>${t('Account details','অ্যাকাউন্টের তথ্য')}</h2>
          <p class="onboarding-sample-note">${t('Try Hasan’s fictional account. Fill the fields in one click, then review the agreements.','হাসানের কাল্পনিক অ্যাকাউন্ট ব্যবহার করুন। এক ক্লিকে তথ্য পূরণ করে শর্তাবলি দেখুন।')}</p>
        </div>
        ${fill()}
      </div>
      <div class="onboarding-fields">
        ${field(t('Email ID','ইমেইল আইডি'),'email','type="email" autocomplete="off"')}
        ${field(t('Sample password','নমুনা পাসওয়ার্ড'),'password','type="password" minlength="8" autocomplete="new-password"')}
        ${field(t('Confirm sample password','নমুনা পাসওয়ার্ড নিশ্চিত করুন'),'confirm','type="password" autocomplete="new-password"')}
        ${select(t('Hint question','ইঙ্গিত প্রশ্ন'),'hint',[['project',t('What is your sample project?','আপনার নমুনা প্রকল্প কী?')],['item',t('What is your sample supply item?','আপনার নমুনা সরবরাহ পণ্য কী?')]])}
        ${field(t('Sample hint answer','নমুনা ইঙ্গিত উত্তর'),'answer','maxlength="80"')}
        ${select(t('Nationality','জাতীয়তা'),'nationality',[['bd',t('Bangladeshi','বাংলাদেশি')],['other',t('Other','অন্যান্য')]])}
        <label class="onboarding-field"><span>${t('Registration type','নিবন্ধনের ধরন')}</span><input readonly value="${t('Tenderer / Consultant','দরদাতা / পরামর্শক')}"></label>
        ${select(t('Country of business','ব্যবসার দেশ'),'country',[['bd',t('Bangladesh','বাংলাদেশ')],['other',t('Other','অন্যান্য')]])}
      </div>
      <fieldset>
        <legend>${t('Agreements','সম্মতি')}</legend>
        ${consent('terms',official.terms,t('Read official terms and conditions','সরকারি শর্তাবলি পড়ুন'),t('I accept the terms for this practice registration.','আমি এই অনুশীলন নিবন্ধনের শর্তাবলি গ্রহণ করছি।'))}
        ${consent('privacy',official.privacy,t('Read official privacy policy and disclaimer','সরকারি গোপনীয়তা নীতি ও দায়-অস্বীকার বিবৃতি পড়ুন'),t('I have reviewed the privacy policy and disclaimer.','আমি গোপনীয়তা নীতি ও দায়-অস্বীকার বিবৃতি পর্যালোচনা করেছি।'))}
      </fieldset>
      <p>${t('Use this sample verification code','এই নমুনা যাচাইকরণ কোড ব্যবহার করুন')} <code dir="ltr">${verificationCode}</code></p>
      ${field(t('Verification code','যাচাইকরণ কোড'),'verification','maxlength="5" autocomplete="off"')}
      <p class="form-error" role="alert" hidden></p>
      <div class="button-row"><button class="button primary" type="submit">${tenderer?workspace:t('Continue to supplier profile','সরবরাহকারী প্রোফাইলে যান')}${icon('arrow')}</button></div>
    </form>
    ${tenderer?'':`<form id="supplier-profile-form" class="panel example-profile" method="post" novalidate hidden>
      <div class="onboarding-form-header">
        <div><p class="kicker">${t('Step 2 of 2','ধাপ ২ / ২')}</p>
          <h2 tabindex="-1">${t('Review your supplier profile','সরবরাহকারী প্রোফাইল পর্যালোচনা করুন')}</h2>
        </div>
        ${fill()}
      </div>
      <p>${t('Complete the fictional business profile, then review the documents a supplier would prepare.','কাল্পনিক ব্যবসার প্রোফাইল পূরণ করুন এবং সরবরাহকারীর প্রস্তুত করার নথিগুলো দেখুন।')}</p>
      <div class="onboarding-fields">
        ${field(t('Organization name','প্রতিষ্ঠানের নাম'),'organization','maxlength="100"')}
        ${field(t('Authorized contact','অনুমোদিত যোগাযোগ ব্যক্তি'),'contact','maxlength="100" autocomplete="off"')}
        ${field(t('Business district','ব্যবসার জেলা'),'district','maxlength="80"')}
        ${field(t('Sample trade licence number','নমুনা ট্রেড লাইসেন্স নম্বর'),'licence','maxlength="40"')}
        ${field(t('Sample tax reference','নমুনা কর নিবন্ধন নম্বর'),'tax','maxlength="40"')}
      </div>
      <fieldset><legend>${t('Documents to prepare','প্রস্তুত করার নথি')}</legend>
        <p>${t('Business registration, trade licence, tax and VAT certificates, representative authorization and identity documents.','ব্যবসার নিবন্ধন, ট্রেড লাইসেন্স, কর ও ভ্যাট সনদ, প্রতিনিধির অনুমোদন এবং পরিচয়পত্র।')}</p>
        ${consent('documents',official.documents,t('Open the official document checklist','সরকারি নথির তালিকা খুলুন'),t('I have reviewed the document checklist.','আমি নথির তালিকা পর্যালোচনা করেছি।'))}
      </fieldset>
      <p class="form-error" role="alert" hidden></p>
      <div class="button-row">${action('registration-back',t('Back to account details','অ্যাকাউন্টের তথ্যে ফিরুন'),'button outline')}<button class="button primary" type="submit">${workspace}${icon('arrow')}</button></div>
    </form>`}
    <div class="registration-links">${external(official.registration,t('Official registration steps','সরকারি নিবন্ধনের ধাপ'))}
      ${external(official.documents,t('Official document checklist','সরকারি নথির তালিকা'))}</div>
  </div>`);
}

export function validateRegistration(form, t) {
  const fields = form.elements;
  let invalid = [...fields].find(field=>field.willValidate && !field.validity.valid);
  let message = t('Complete the required fields and check the acknowledgements.','আবশ্যিক তথ্য পূরণ করুন এবং স্বীকৃতিগুলোতে টিক দিন।');
  if (!invalid && form.id === 'registration-form') {
    if (!fields.email.value.toLowerCase().endsWith('.invalid')) {
      invalid = fields.email;
      message = t('Use a fictional email ending in .invalid.','শেষে .invalid আছে এমন কাল্পনিক ইমেইল ব্যবহার করুন।');
    } else if (fields.password.value !== samplePassword || fields.confirm.value !== fields.password.value) {
      invalid = fields.password.value !== samplePassword ? fields.password : fields.confirm;
      message = t('Use Fill sample details for the practice password, and make sure both entries match.','অনুশীলনের পাসওয়ার্ডের জন্য নমুনা তথ্য পূরণ করুন বোতামটি ব্যবহার করুন এবং দুটি পাসওয়ার্ড মিলিয়ে নিন।');
    } else if (fields.verification.value.trim().toUpperCase() !== verificationCode) {
      invalid = fields.verification;
      message = t('Enter the sample verification code shown above.','উপরে দেখানো নমুনা যাচাইকরণ কোড লিখুন।');
    }
  }
  const error = form.querySelector('.form-error');
  error.textContent = invalid ? message : '';
  error.hidden = !invalid;
  invalid?.focus();
  return !invalid;
}
