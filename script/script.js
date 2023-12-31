const mobileToggle = document.getElementById('mobileToggle');
    mobileToggle && mobileToggle.addEventListener('click', ()=>{
      const nav = document.querySelector('nav ul');
      if(!nav) return;
      if(nav.style.display === 'flex') nav.style.display = 'none';
      else nav.style.display = 'flex';
    });

    // Simple form handler (demo only — replace with your own backend)
    document.getElementById('contactForm').addEventListener('submit', (e)=>{
      e.preventDefault();
      const fm = e.target;
      const name = fm.name.value.trim();
      const email = fm.email.value.trim();
      const msg = fm.message.value.trim();
      if(!name || !email || !msg){
        alert('Iltimos barcha maydonlarni to' + "ldiring.");
        return;
      }
      // demo feedback
      alert('Xabaringiz qabul qilindi — rahmat, ' + name + '!');
      fm.reset();
    });