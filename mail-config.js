// Set true ONLY after all five addresses have passed real incoming/outgoing tests.
const HOBAA_DOMAIN_MAIL_READY = false;
if (HOBAA_DOMAIN_MAIL_READY) {
  document.querySelectorAll('[data-new-mail]').forEach(link => {
    link.href = link.getAttribute('href').replace('destek@mbluegame.com.tr',link.dataset.newMail);
  });
  document.querySelectorAll('[data-mail-pending]').forEach(el => {el.hidden = true;});
}
