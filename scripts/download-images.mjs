import fs from 'node:fs'
import path from 'node:path'
import https from 'node:https'

const root = process.cwd()

/** @type {{ file: string, url: string, credit: string, page: string, alt: string }[]} */
const images = [
  {
    file: 'public/images/hero/hero-main.jpg',
    url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2400&q=80',
    credit: 'Josh Berendes / Unsplash',
    page: 'https://unsplash.com/photos/black-porsche-911-on-road-xFZmHYhTN5g',
    alt: 'Carro esportivo preto premium em ambiente de alto contraste',
  },
  {
    file: 'public/images/about/studio-work.jpg',
    url: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80',
    credit: 'Ambitious Studio* - Rick Barrett / Unsplash',
    page: 'https://unsplash.com/photos/person-holding-black-and-gray-power-tool-nPgdK129b6c',
    alt: 'Profissional realizando detalhamento automotivo',
  },
  {
    file: 'public/images/cta/impact.jpg',
    url: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2400&q=80',
    credit: 'Johny Goerend / Unsplash',
    page: 'https://unsplash.com/photos/black-audi-r8-parked-near-green-tree-during-daytime-COkviX0iTzE',
    alt: 'Veículo esportivo preto em composição monumental',
  },
  {
    file: 'public/images/services/vitrificacao.jpg',
    url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=80',
    credit: 'Kenny Eliason / Unsplash',
    page: 'https://unsplash.com/photos/white-mercedes-benz-vehicle-on-road-during-daytime-n7dy-w1Bf5M',
    alt: 'Pintura automotiva com reflexos sofisticados',
  },
  {
    file: 'public/images/services/polimento.jpg',
    url: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80',
    credit: 'Ambitious Studio* - Rick Barrett / Unsplash',
    page: 'https://unsplash.com/photos/person-holding-black-and-gray-power-tool-nPgdK129b6c',
    alt: 'Polimento técnico em superfície automotiva',
  },
  {
    file: 'public/images/services/higienizacao.jpg',
    url: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=80',
    credit: 'why kei / Unsplash',
    page: 'https://unsplash.com/photos/person-driving-car-WqZry0EoHj4',
    alt: 'Interior sofisticado de veículo premium',
  },
  {
    file: 'public/images/services/ppf.jpg',
    url: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1600&q=80',
    credit: 'Evgeny Tchebotarev / Unsplash',
    page: 'https://unsplash.com/photos/black-car-parked-near-building-during-daytime-PTwVMdli3e0',
    alt: 'Carroceria esportiva preparada para proteção',
  },
  {
    file: 'public/images/services/detalhamento.jpg',
    url: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1600&q=80',
    credit: 'Lance Asper / Unsplash',
    page: 'https://unsplash.com/photos/gray-car-on-road-N9Pf2AmFpSY',
    alt: 'Detalhamento de veículo em estúdio urbano',
  },
  {
    file: 'public/images/services/vidros.jpg',
    url: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1600&q=80',
    credit: 'Dhiva Krishna / Unsplash',
    page: 'https://unsplash.com/photos/black-sports-coupe-on-road-3OR-XEu1WgY',
    alt: 'Vidros e faróis de veículo esportivo',
  },
  {
    file: 'public/images/portfolio/01.jpg',
    url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80',
    credit: 'Josh Berendes / Unsplash',
    page: 'https://unsplash.com/photos/xFZmHYhTN5g',
    alt: 'Perfil de carro esportivo preto',
  },
  {
    file: 'public/images/portfolio/02.jpg',
    url: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=80',
    credit: 'Brandon Atchison / Unsplash',
    page: 'https://unsplash.com/photos/G4f7Yi4aVa4',
    alt: 'Veículo premium preto com pintura brilhante',
  },
  {
    file: 'public/images/portfolio/03.jpg',
    url: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80',
    credit: 'Johny Goerend / Unsplash',
    page: 'https://unsplash.com/photos/COkviX0iTzE',
    alt: 'Frente de supercarro preto',
  },
  {
    file: 'public/images/portfolio/04.jpg',
    url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1400&q=80',
    credit: 'Campbell / Unsplash',
    page: 'https://unsplash.com/photos/3ZUsNJhi0IY',
    alt: 'Detalhe de carroceria esportiva',
  },
  {
    file: 'public/images/portfolio/05.jpg',
    url: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1400&q=80',
    credit: 'Dhiva Krishna / Unsplash',
    page: 'https://unsplash.com/photos/3OR-XEu1WgY',
    alt: 'Reflexos em carroceria preta',
  },
  {
    file: 'public/images/portfolio/06.jpg',
    url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=80',
    credit: 'Kenny Eliason / Unsplash',
    page: 'https://unsplash.com/photos/n7dy-w1Bf5M',
    alt: 'Acabamento premium de pintura',
  },
  {
    file: 'public/images/portfolio/07.jpg',
    url: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1400&q=80',
    credit: 'Dhiva Krishna / Unsplash',
    page: 'https://unsplash.com/photos/XbxQbYzq4xw',
    alt: 'Roda e lateral de veículo de luxo',
  },
  {
    file: 'public/images/portfolio/08.jpg',
    url: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1600&q=80',
    credit: 'Lance Asper / Unsplash',
    page: 'https://unsplash.com/photos/N9Pf2AmFpSY',
    alt: 'Composição editorial automotiva',
  },
  {
    file: 'public/images/og-share.jpg',
    url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&h=630&q=80',
    credit: 'Josh Berendes / Unsplash',
    page: 'https://unsplash.com/photos/xFZmHYhTN5g',
    alt: 'Imagem de compartilhamento Vértice',
  },
]

function download(url, dest) {
  return new Promise((resolve, reject) => {
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    const file = fs.createWriteStream(dest)
    https
      .get(url, { headers: { 'User-Agent': 'VerticeDemo/1.0' } }, (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          file.close()
          fs.unlinkSync(dest)
          download(res.headers.location, dest).then(resolve).catch(reject)
          return
        }
        if (res.statusCode !== 200) {
          reject(new Error(`HTTP ${res.statusCode} for ${url}`))
          return
        }
        res.pipe(file)
        file.on('finish', () => file.close(() => resolve(dest)))
      })
      .on('error', reject)
  })
}

const attribution = [
  '# Atribuição de imagens',
  '',
  'Todas as fotografias abaixo são provenientes do Unsplash e estão disponíveis sob a [Unsplash License](https://unsplash.com/license), permitindo uso comercial e demonstrativo.',
  '',
  'Estas imagens são utilizadas como **galeria ilustrativa / demonstrativa** e não representam trabalhos executados pela empresa fictícia Vértice Auto Detailing.',
  '',
]

for (const image of images) {
  const dest = path.join(root, image.file)
  process.stdout.write(`Downloading ${image.file}... `)
  await download(image.url, dest)
  const size = fs.statSync(dest).size
  console.log(`${(size / 1024).toFixed(0)} KB`)
  attribution.push(`- \`${image.file}\` — ${image.credit} — ${image.page}`)
}

fs.writeFileSync(path.join(root, 'public/images/ATTRIBUTION.md'), `${attribution.join('\n')}\n`)
console.log('Done.')
