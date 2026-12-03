export const shop = {
  name: 'कृषी वस्तु भांडार',
  tagline: 'शेतकऱ्यांचा विश्वासू साथीदार',
  phone: '+91 80877 79671',
  phoneHref: 'tel:+918087779671',
  phones: [
    { label: '80877 79671', href: 'tel:+918087779671' },
    { label: '86686 21808', href: 'tel:+918668621808' },
    { label: '95796 46364', href: 'tel:+919579646364' },
  ],
  whatsappHref: 'https://wa.me/919970384934',
  address: 'मुख्य बाजारपेठ, बस स्थानकाजवळ, तालुका - ______, जिल्हा - ______, महाराष्ट्र',
  hours: 'सोमवार ते रविवार: सकाळी ८ ते रात्री ८',
  branches: [
    { label: 'शाखा ०१', mapHref: 'https://maps.app.goo.gl/DGReTXEQWXPQQPXQ7' },
    { label: 'शाखा ०२', mapHref: 'https://maps.app.goo.gl/3r5GgvzSanzTV8bx9' },
  ],
}

export type CategoryId = 'khate' | 'kitaknashak' | 'burshinashak'

export const categories: {
  id: CategoryId
  title: string
  description: string
  image: string
  alt: string
}[] = [
  {
    id: 'khate',
    title: 'खते',
    description: 'रासायनिक, सेंद्रिय व पाण्यात विरघळणारी खते - जमिनीची सुपीकता आणि भरघोस उत्पादनासाठी.',
    image: '/images/fertilizer.png',
    alt: 'शेतकऱ्याच्या हातात दाणेदार खत',
  },
  {
    id: 'kitaknashak',
    title: 'कीटकनाशके',
    description: 'मावा, तुडतुडे, अळी, फुलकिडे यांसारख्या किडींपासून पिकांचे प्रभावी संरक्षण.',
    image: '/images/insecticide.png',
    alt: 'शेतकरी पिकावर फवारणी करताना',
  },
  {
    id: 'burshinashak',
    title: 'बुरशीनाशके व तणनाशके',
    description: 'करपा, भुरी, मर रोग आणि तणांवर नियंत्रणासाठी दर्जेदार औषधे.',
    image: '/images/pesticide.png',
    alt: 'कृषी दुकानातील औषधांची मांडणी',
  },
]

export const products: {
  name: string
  category: CategoryId
  use: string
  pack: string
}[] = [
  { name: 'युरिया (४६% नत्र)', category: 'khate', use: 'सर्व पिकांच्या वाढीसाठी', pack: '४५ किलो बॅग' },
  { name: 'डी.ए.पी. (१८:४६:००)', category: 'khate', use: 'पेरणीवेळी मूळ वाढीसाठी', pack: '५० किलो बॅग' },
  { name: '१०:२६:२६ मिश्र खत', category: 'khate', use: 'कापूस, ऊस, सोयाबीन', pack: '५० किलो बॅग' },
  { name: 'सेंद्रिय गांडूळ खत', category: 'khate', use: 'जमिनीची सुपीकता वाढवण्यासाठी', pack: '२५ किलो बॅग' },
  { name: '१९:१९:१९ विद्राव्य खत', category: 'khate', use: 'ठिबक व फवारणीसाठी', pack: '१ किलो' },
  { name: 'इमिडाक्लोप्रिड १७.८% SL', category: 'kitaknashak', use: 'मावा, तुडतुडे, पांढरी माशी', pack: '१०० / २५० मिली' },
  { name: 'क्लोरपायरीफॉस २०% EC', category: 'kitaknashak', use: 'वाळवी, खोडकिडा', pack: '५०० मिली / १ लि.' },
  { name: 'इमामेक्टिन बेंझोएट ५% SG', category: 'kitaknashak', use: 'अळी नियंत्रण', pack: '१०० / २५० ग्रॅम' },
  { name: 'निंबोळी अर्क (कडुलिंब तेल)', category: 'kitaknashak', use: 'सेंद्रिय कीड नियंत्रण', pack: '५०० मिली / १ लि.' },
  { name: 'मॅन्कोझेब ७५% WP', category: 'burshinashak', use: 'करपा, पानावरील ठिपके', pack: '५०० ग्रॅम / १ किलो' },
  { name: 'कार्बेन्डाझिम ५०% WP', category: 'burshinashak', use: 'मर रोग, भुरी', pack: '२५० / ५०० ग्रॅम' },
  { name: 'ग्लायफोसेट ४१% SL', category: 'burshinashak', use: 'बांधावरील तण नियंत्रण', pack: '५०० मिली / १ लि.' },
]

export const reasons = [
  { title: '१००% अस्सल माल', text: 'नामांकित कंपन्यांची अधिकृत उत्पादने, बिलासह.' },
  { title: 'मोफत पीक सल्ला', text: 'कोणत्या पिकाला कोणते औषध, किती प्रमाणात - तज्ज्ञ मार्गदर्शन.' },
  { title: 'योग्य दर', text: 'बाजारभावापेक्षा रास्त किंमत आणि हंगामी सवलती.' },
  { title: 'माती परीक्षण मार्गदर्शन', text: 'माती परीक्षणानुसार खतांचे नियोजन करण्यास मदत.' },
]
