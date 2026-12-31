import { official } from './data.js';

export function registrationPage({t, wrap, external, icon, action}) {
  const steps = [
    [t('Choose your registration category','নিবন্ধনের ধরন বেছে নিন'),t('National tenderer or consultant is the example below. The official checklist varies by category and country.','নিচের উদাহরণটি দেশীয় দরদাতা বা পরামর্শকের জন্য। ধরন ও দেশ অনুযায়ী সরকারি তালিকা আলাদা।')],
    [t('Verify your email','ইমেইল যাচাই করুন'),t('Register on the official portal using an email you can access. That verified address becomes your login ID.','ব্যবহার করতে পারেন এমন ইমেইল দিয়ে সরকারি পোর্টালে নিবন্ধন করুন। যাচাইকৃত ইমেইলটিই আপনার লগইন আইডি হবে।')],
    [t('Prepare your documents','নথি প্রস্তুত করুন'),t('Prepare business registration or incorporation, trade licence, tax and VAT certificates, administrator authorization, ID or passport, a photo, and the fee receipt.','ব্যবসায়ের নিবন্ধন বা নিগমীকরণ সনদ, ট্রেড লাইসেন্স, কর ও ভ্যাট সনদ, প্রশাসকের অনুমোদনপত্র, পরিচয়পত্র বা পাসপোর্ট, ছবি এবং ফি জমার রসিদ প্রস্তুত করুন।')],
    [t('Review the agreements','শর্তাবলি পড়ুন'),t('During registration, the official portal asks you to accept its terms, privacy policy and disclaimer.','নিবন্ধনের সময় সরকারি পোর্টালে শর্তাবলি, গোপনীয়তা নীতি এবং দায়-অস্বীকার বিবৃতি গ্রহণ করতে হয়।')],
  ];
  return wrap(`<section class="registration-intro"><div class="container">
    <p class="kicker"><i></i> ${t('BANGLADESH NATIONAL e-GP','বাংলাদেশ জাতীয় ই-জিপি')}</p>
    <h1>${t('Supplier registration','সরবরাহকারী নিবন্ধন')}</h1>
    <p>${t('Review the official registration steps and complete both practice acknowledgements to open the workspace.','কর্মক্ষেত্রে প্রবেশ করতে সরকারি নিবন্ধনের ধাপ পর্যালোচনা করুন এবং অনুশীলনের দুটি স্বীকৃতি সম্পন্ন করুন।')}</p>
    ${action('signin',t('Already registered? Sign in as a returning tenderer','আগে নিবন্ধন করেছেন? নিবন্ধিত দরদাতা হিসেবে সাইন ইন করুন')+icon('arrow'),'text-link registration-return')}
  </div></section>
  <div class="container working access-grid">
    <section class="panel registration-guide" aria-labelledby="registration-steps"><h2 id="registration-steps">${t('Official registration process','সরকারি নিবন্ধন পদ্ধতি')}</h2>
      <ol>${steps.map(([title,body])=>`<li><h3>${title}</h3><p>${body}</p></li>`).join('')}</ol>
      <div class="registration-links">${external(official.registration,t('Official registration steps','সরকারি নিবন্ধনের ধাপ'))}
      ${external(official.documents,t('Official document checklist','সরকারি নথির তালিকা'))}</div>
    </section>
    <section class="panel example-profile" aria-labelledby="registration-review">
      <p class="kicker">${t('LOCAL PRACTICE','স্থানীয় অনুশীলন')}</p>
      <h2 id="registration-review">${t('Review a sample profile','নমুনা প্রোফাইল পর্যালোচনা')}</h2>
      <dl><div><dt>${t('Organization','প্রতিষ্ঠান')}</dt><dd>${t('Padma Tech · fictional','পদ্মা টেক · কাল্পনিক')}</dd></div><div><dt>${t('Registration type','নিবন্ধনের ধরন')}</dt><dd>${t('National tenderer','দেশীয় দরদাতা')}</dd></div><div><dt>${t('Sample email','নমুনা ইমেইল')}</dt><dd>supplier@example.invalid</dd></div></dl>
      <p id="registration-local-note">${t('This practice opens the local workspace. For account creation, credentials, identity documents, or fees, use the official portal.','এই অনুশীলনের মাধ্যমে স্থানীয় কর্মক্ষেত্র খুলবে। অ্যাকাউন্ট তৈরি, লগইন তথ্য, পরিচয়ের নথি বা ফি জমার জন্য সরকারি পোর্টাল ব্যবহার করুন।')}</p>
      <form id="registration-form" aria-describedby="registration-local-note" novalidate>
        <fieldset><legend>${t('Required practice acknowledgements','অনুশীলনের জন্য আবশ্যিক স্বীকৃতি')}</legend>
          <div class="consent-item">${external(official.terms,t('Read official terms and conditions','সরকারি শর্তাবলি পড়ুন'))}<label><input name="terms" type="checkbox" required> <span>${t('I have reviewed the terms and conditions.','আমি শর্তাবলি পর্যালোচনা করেছি।')}</span></label></div>
          <div class="consent-item">${external(official.privacy,t('Read official privacy policy and disclaimer','সরকারি গোপনীয়তা নীতি ও দায়-অস্বীকার বিবৃতি পড়ুন'))}<label><input name="privacy" type="checkbox" required> <span>${t('I have reviewed the privacy policy and disclaimer.','আমি গোপনীয়তা নীতি ও দায়-অস্বীকার বিবৃতি পর্যালোচনা করেছি।')}</span></label></div>
        </fieldset>
        <p id="registration-error" class="form-error" role="alert" hidden>${t('Check both acknowledgements to continue.','চালিয়ে যেতে দুটি স্বীকৃতিতেই টিক দিন।')}</p>
        <button class="button primary" type="submit">${t('Continue to workspace','কর্মক্ষেত্রে যান')}${icon('arrow')}</button>
      </form>
    </section>
  </div>`);
}
