const ASSET_FILES = {
  logo: 'logo-mobywatel.png',
  fotoMarta: 'foto-marta.jpg',
  card: {
    mdowod: 'card-mdowod.png',
    prawoJazdy: 'card-prawo-jazdy.png',
    pojazdy: 'card-pojazdy.png',
    kdr: 'card-kdr.png',
    legitymacja: 'card-legitymacja.png'
  },
  clean: {
    mdowod: 'card-mdowod-bez.png',
    prawoJazdy: 'card-prawo-jazdy-bez.png',
    pojazdy: 'card-pojazdy-bez.png',
    kdr: 'card-kdr-bez.png',
    legitymacja: 'card-legitymacja-bez.png'
  },
  strip: {
    mdowod: 'strip-mdowod.png',
    prawoJazdy: 'strip-prawo-jazdy.png',
    pojazdy: 'strip-pojazdy.png',
    kdr: 'strip-kdr.png',
    legitymacja: 'strip-legitymacja.png'
  }
};

const DOCS = [
  { id: 'mdowod', title: 'mDowód', shortStatus: 'Ważny', longStatus: 'Ważny do 14.03.2031', badgeClass: 'badge-green', fbClass: 'fallback-mdowod' },
  { id: 'prawoJazdy', title: 'mPrawo jazdy', shortStatus: 'B', longStatus: 'Ważne do 02.09.2038', badgeClass: 'badge-green', fbClass: 'fallback-prawoJazdy' },
  { id: 'pojazdy', title: 'Moje pojazdy', shortStatus: 'OC 12 dni', longStatus: 'OC do 12.06.2025', badgeClass: 'badge-amber', fbClass: 'fallback-pojazdy' },
  { id: 'kdr', title: 'Karta Dużej Rodziny', shortStatus: '3+', longStatus: 'Aktywna', badgeClass: 'badge-green', fbClass: 'fallback-kdr' },
  { id: 'legitymacja', title: 'mLegitymacja studencka', shortStatus: 'Ważna', longStatus: 'Ważna do 31.03.2027', badgeClass: 'badge-green', fbClass: 'fallback-legitymacja' }
];

const resolveAssetUrl = (filename) => {
  return `./assets/${filename}`;
};

const onAssetFail = (img) => {
  const fallback = img.parentElement && img.parentElement.querySelector('[data-fallback]');
  img.remove();
  if (fallback) fallback.style.display = 'flex';
}
