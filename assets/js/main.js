
// smooth active nav
document.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    const link = document.querySelector(`.nav a[href="#${sec.id}"]`);
    if(!link) return;
    if(scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight){
      document.querySelectorAll('.nav a').forEach(a => a.classList.remove('active'));
      link.classList.add('active');
    }
  });
});

function openWhatsApp(){
  const phone = '6281931781708';
  const text = encodeURIComponent('Hello CV Tlaga Pratama Persada, I would like to inquire about products.');
  window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
}

document.getElementById('waBtn')?.addEventListener('click', openWhatsApp);

document.getElementById('contactForm')?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = e.target.name.value.trim();
  const email = e.target.email.value.trim();
  const msg = e.target.message.value.trim();
  if(!name || !email || !msg){ alert('Please complete all fields.'); return; }
  const mailto = `mailto:cvtlagapratamapersada@gmail.com?subject=Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(msg + "\n\nFrom: " + name + " <" + email + ">")}`;
  window.location.href = mailto;
});

