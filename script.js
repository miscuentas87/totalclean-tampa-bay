
const toggle = document.getElementById('lang-toggle');
let cur='es';
const t={
  es:{ctaWhats:'Escríbenos por WhatsApp', ctaQuote:'Pedir cotización', subtitle:'Pulido y restauración de terrazzo, mármol, madera y concreto en Polk, Tampa Bay y Orlando.', badge1:'Licencia y seguro en FL', badge2:'Familia local en Lakeland', badge3:'Garantía de satisfacción', servicesTitle:'Servicios', processTitle:'Cómo trabajamos', contactTitle:'Contáctanos', phone:'Teléfono:', area:'Área:', send:'Enviar', contactLink:'Contacto', servicesLink:'Servicios', call:'Llamar ahora'},
  en:{ctaWhats:'Chat on WhatsApp', ctaQuote:'Get a quote', subtitle:'Polishing & restoration of terrazzo, marble, wood and concrete across Polk, Tampa Bay & Orlando.', badge1:'Licensed & insured in FL', badge2:'Family-owned in Lakeland', badge3:'Satisfaction guaranteed', servicesTitle:'Services', processTitle:'Our process', contactTitle:'Contact us', phone:'Phone:', area:'Service area:', send:'Send', contactLink:'Contact', servicesLink:'Services', call:'Call now'}
};
function setLang(l){
  cur=l;
  document.querySelector('[data-i18n="subtitleEs"]').textContent=t[l].subtitle;
  document.querySelector('[data-i18n="badge1Es"]').textContent=t[l].badge1;
  document.querySelector('[data-i18n="badge2Es"]').textContent=t[l].badge2;
  document.querySelector('[data-i18n="badge3Es"]').textContent=t[l].badge3;
  document.querySelector('[data-i18n="servicesTitleEs"]').textContent=t[l].servicesTitle;
  document.querySelector('[data-i18n="processTitleEs"]').textContent=t[l].processTitle;
  document.querySelector('[data-i18n="contactTitleEs"]').textContent=t[l].contactTitle;
  document.querySelector('[data-i18n="phoneEs"]').textContent=t[l].phone;
  document.querySelector('[data-i18n="areaEs"]').textContent=t[l].area;
  document.querySelectorAll('[data-i18n="ctaWhatsEs"]').forEach(el=>el.textContent=t[l].ctaWhats);
  document.querySelector('[data-i18n="ctaQuoteEs"]').textContent=t[l].ctaQuote;
  document.querySelectorAll('[data-i18n="ctaCall"]').forEach(el=>el.textContent=t[l].call);
  document.querySelector('[data-i18n="sendEs"]').textContent=t[l].send;
  document.querySelector('[data-i18n="contactLinkEs"]').textContent=t[l].contactLink;
  document.querySelector('[data-i18n="servicesLinkEs"]').textContent=t[l].servicesLink;
  toggle.textContent=l==='es'?'EN':'ES';
}
toggle?.addEventListener('click',()=>setLang(cur==='es'?'en':'es'));
setLang('es');
