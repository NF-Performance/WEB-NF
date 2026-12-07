export const CONTACT = {
  phone: '+34634753925',
  phoneDisplay: '634 75 39 25',
  whatsapp: 'https://wa.me/34634753925?text=Hola%2C%20he%20visto%20la%20web%20de%20NF%20Performance%20y%20me%20gustar%C3%ADa%20informaci%C3%B3n%20para%20empezar.',
  email: 'infonfperformance@gmail.com',
  instagram: 'https://www.instagram.com/performancenf/',
  address: 'Calle Mayor 31, 30833 Sangonera la Verde (Murcia)',
  hours: 'Lunes a sábado, 6:30 – 22:00',
  app: 'https://nf-performance.netlify.app',
};

export function applyContact(root = document) {
  const values = {
    phone: { href: `tel:${CONTACT.phone}`, text: CONTACT.phoneDisplay },
    whatsapp: { href: CONTACT.whatsapp, text: 'WhatsApp' },
    email: { href: `mailto:${CONTACT.email}`, text: CONTACT.email },
    instagram: { href: CONTACT.instagram, text: 'Instagram' },
    address: { text: CONTACT.address },
    hours: { text: CONTACT.hours },
    app: { href: CONTACT.app, text: 'Abrir la app' },
  };

  for (const element of root.querySelectorAll('[data-contact]')) {
    const value = values[element.dataset.contact];
    if (!value) continue;
    if (value.href) element.setAttribute('href', value.href);
    if (!element.hasAttribute('data-contact-keep-text')) element.textContent = value.text;
  }
}
