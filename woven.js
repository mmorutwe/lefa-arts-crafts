const wovenDialog=document.getElementById('woven-dialog');
const wovenDetail=document.getElementById('woven-detail');
const wovenAll=document.getElementById('woven-all');
wovenAll.addEventListener('click',()=>{const expanded=wovenAll.getAttribute('aria-expanded')==='true';document.querySelectorAll('.woven-card').forEach((card,i)=>{card.hidden=expanded&&i>=4;});wovenAll.setAttribute('aria-expanded',String(!expanded));wovenAll.textContent=expanded?'View All Baskets →':'Show Featured Baskets';});
document.querySelector('#woven-grid').addEventListener('click',e=>{const b=e.target.closest('[data-basket]');if(!b)return;wovenDetail.replaceChildren(document.getElementById('woven-detail-'+b.dataset.basket).content.cloneNode(true));const emailButton = wovenDetail.querySelector('.woven-enquiry');
if (emailButton) {
  emailButton.textContent = 'Enquire by email';
  emailButton.dataset.channel = 'email';
  if (contactReady()) {
    const whatsappButton = emailButton.cloneNode(true);
    whatsappButton.removeAttribute('id');
    whatsappButton.textContent = 'Enquire on WhatsApp';
    whatsappButton.dataset.channel = 'whatsapp';
    emailButton.after(whatsappButton);
  }
}
wovenDialog.showModal();});
wovenDialog.querySelector('.detail-close').addEventListener('click',()=>wovenDialog.close());

wovenDetail.addEventListener('click', e => {
  const button = e.target.closest('.woven-enquiry');
  if (!button) return;

  const message = `Hello ${config.businessName}, I would like to enquire about future availability of ${button.dataset.name}.`;

  if (button.dataset.channel === 'whatsapp' && contactReady()) {
    window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  } else {
    wovenDialog.close();
    openEnquiryForm(message);
  }
});
