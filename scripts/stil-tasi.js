// Statik satır içi stilleri (style={{ ... }}) CSS sınıflarına taşıyan codemod.
// Gerekli: npm i -D @babel/parser  (projeye eklenmedi; tek seferlik dönüşüm için kullanıldı, Aralık 2026)
// Kullanım: node stil-tasi.js <repo-kökü>
// - Yalnızca DOM öğeleri (küçük harfle başlayan etiketler) ve next/link <Link>.
// - Değeri sabit olan özellikler sınıfa taşınır; değişkene bağlı olanlar style'da kalır.
// - Nesnede ...spread varsa ya da öğede {...props} varsa dokunulmaz.
// - Üretilen kurallar .c.c.c.c (4 kez tekrar) seçicisiyle yazılır: satır içi stilin
//   eski önceliğine en yakın davranış (yalnızca !important kurallar onu geçer, eskiden de öyleydi).
const fs = require('fs')
const path = require('path')
const crypto = require('crypto')
const parser = require('@babel/parser')

const KOK = path.resolve(process.argv[2])

const BIRIMSIZ = new Set(['animationIterationCount', 'aspectRatio', 'borderImageOutset', 'borderImageSlice', 'borderImageWidth', 'boxFlex', 'boxFlexGroup', 'boxOrdinalGroup', 'columnCount', 'columns', 'flex', 'flexGrow', 'flexPositive', 'flexShrink', 'flexNegative', 'flexOrder', 'gridArea', 'gridRow', 'gridRowEnd', 'gridRowSpan', 'gridRowStart', 'gridColumn', 'gridColumnEnd', 'gridColumnSpan', 'gridColumnStart', 'fontWeight', 'lineClamp', 'lineHeight', 'opacity', 'order', 'orphans', 'scale', 'tabSize', 'widows', 'zIndex', 'zoom', 'fillOpacity', 'floodOpacity', 'stopOpacity', 'strokeDasharray', 'strokeDashoffset', 'strokeMiterlimit', 'strokeOpacity', 'strokeWidth', 'WebkitLineClamp'])

const kebab = (k) => k.startsWith('--') ? k
  : k.replace(/^(Webkit|Moz|ms|O)(?=[A-Z])/, (m) => '-' + m.toLowerCase()).replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())

function sabitDeger(n) {
  if (!n) return undefined
  if (n.type === 'StringLiteral') return n.value
  if (n.type === 'NumericLiteral') return n.value
  if (n.type === 'TemplateLiteral' && n.expressions.length === 0) return n.quasis[0].value.cooked
  if (n.type === 'UnaryExpression' && n.operator === '-' && n.argument.type === 'NumericLiteral') return -n.argument.value
  return undefined
}

function anahtar(p) {
  if (p.computed) return undefined
  if (p.key.type === 'Identifier') return p.key.name
  if (p.key.type === 'StringLiteral') return p.key.value
  return undefined
}

function bildirim(k, v) {
  if (typeof v === 'number') {
    if (BIRIMSIZ.has(k) || k.startsWith('--')) return `${kebab(k)}: ${v}`
    return `${kebab(k)}: ${v === 0 ? 0 : v + 'px'}`
  }
  return `${kebab(k)}: ${v}`
}

const KURALLAR = new Map() // sınıf → bildirimler
let toplamTasinan = 0, toplamOzellik = 0, dosyaSayisi = 0

function gez(n, f) {
  if (!n || typeof n.type !== 'string') return
  f(n)
  for (const k of Object.keys(n)) {
    if (k === 'loc' || k === 'start' || k === 'end') continue
    const v = n[k]
    if (Array.isArray(v)) v.forEach((c) => c && typeof c.type === 'string' && gez(c, f))
    else if (v && typeof v.type === 'string') gez(v, f)
  }
}

function isle(dosya) {
  const kaynak = fs.readFileSync(dosya, 'utf8')
  let ast
  try { ast = parser.parse(kaynak, { sourceType: 'module', plugins: ['jsx'] }) }
  catch (e) { console.error('ATLANDI (parse):', dosya, e.message); return }
  const duzenlemeler = []
  const dosyaKurallari = new Map()
  const goreli = path.relative(KOK, dosya).replace(/\.js$/, '')
  const cssYol = path.join(KOK, 'styles/si', goreli + '.module.css')
  let importYol = path.relative(path.dirname(dosya), cssYol).split(path.sep).join('/')
  if (!importYol.startsWith('.')) importYol = './' + importYol
  const nextLink = /import\s+Link\s+from\s+['"]next\/link['"]/.test(kaynak)
  gez(ast.program, (n) => {
    if (n.type !== 'JSXOpeningElement') return
    const ad = n.name.type === 'JSXIdentifier' ? n.name.name : null
    if (!ad || !(/^[a-z]/.test(ad) || (ad === 'Link' && nextLink))) return
    if (n.attributes.some((a) => a.type === 'JSXSpreadAttribute')) return
    const stil = n.attributes.find((a) => a.type === 'JSXAttribute' && a.name.name === 'style')
    if (!stil || !stil.value || stil.value.type !== 'JSXExpressionContainer') return
    const obj = stil.value.expression
    if (obj.type !== 'ObjectExpression') return
    if (obj.properties.some((p) => p.type !== 'ObjectProperty')) return
    const sabit = [], kalan = []
    for (const p of obj.properties) {
      const k = anahtar(p)
      const v = sabitDeger(p.value)
      if (k === undefined) return // hesaplanan anahtar: dokunma
      // Sitedeki bazı CSS kuralları satır içi stil metnini [style*="..."] ile hedefliyor
      // (globals.css mobil grid kuralı, AracSayfa, ana sayfa ve Hakkımda'daki mobil kurallar).
      // Bu özellikler style'da kalmalı ki o seçiciler eşleşmeye devam etsin.
      const SECICI_BAGIMLI = k === 'gridTemplateColumns' || k === 'position' || k === 'top' || (k === 'display' && v === 'grid')
      if (v === undefined || SECICI_BAGIMLI || (typeof v === 'string' && v.includes('!important'))) kalan.push(p)
      else sabit.push([k, v])
    }
    // Dinamik bir kısa yazım (ör. border) style'da kalıyorsa, onun alt özelliği olan sabitler
    // (ör. borderTop) da style'da kalmalı; yoksa satır içi kısa yazım sınıftaki alt özelliği ezer.
    const dinamikAdlar = kalan.map(anahtar)
    for (let i = sabit.length - 1; i >= 0; i--) {
      const [k] = sabit[i]
      if (dinamikAdlar.some((d) => k !== d && k.startsWith(d))) {
        kalan.push(obj.properties.find((p) => anahtar(p) === k)); sabit.splice(i, 1)
      }
    }
    kalan.sort((a, b) => a.start - b.start)
    if (!sabit.length) return
    // Aynı özellik hem sabit hem dinamikse (olmamalı) dokunma
    const kalanAd = new Set(kalan.map(anahtar))
    if (sabit.some(([k]) => kalanAd.has(k))) return
    const govde = sabit.map(([k, v]) => bildirim(k, v)).join('; ')
    const sinif = 's' + crypto.createHash('sha1').update(govde).digest('base64url').replace(/[-_]/g, 'x').slice(0, 6)
    KURALLAR.set(sinif, govde); dosyaKurallari.set(sinif, govde)
    const ref = `__si.${sinif}`
    toplamTasinan++; toplamOzellik += sabit.length

    const cls = n.attributes.find((a) => a.type === 'JSXAttribute' && a.name.name === 'className')
    // style özelliği: kalan varsa yalnızca kalanlar, yoksa tamamen kaldır
    if (kalan.length) {
      const yeni = '{ ' + kalan.map((p) => kaynak.slice(p.start, p.end)).join(', ') + ' }'
      duzenlemeler.push([obj.start, obj.end, yeni])
    } else {
      // önceki boşlukla birlikte sil
      let bas = stil.start
      while (bas > 0 && /\s/.test(kaynak[bas - 1])) bas--
      duzenlemeler.push([bas, stil.end, ''])
    }
    if (!cls) {
      duzenlemeler.push([n.name.end, n.name.end, ` className={${ref}}`])
    } else if (cls.value && cls.value.type === 'StringLiteral') {
      duzenlemeler.push([cls.value.start, cls.value.end, '{`' + cls.value.value.replace(/[`$\\]/g, '\\$&') + ' ${' + ref + '}`}'])
    } else if (cls.value && cls.value.type === 'JSXExpressionContainer') {
      const ifade = kaynak.slice(cls.value.expression.start, cls.value.expression.end)
      duzenlemeler.push([cls.value.start, cls.value.end, '{`${(' + ifade + ') || \'\'} ${' + ref + '}`}'])
    } else return
  })
  if (!duzenlemeler.length) return
  duzenlemeler.sort((a, b) => b[0] - a[0])
  let cikti = kaynak
  for (const [bas, son, metin] of duzenlemeler) cikti = cikti.slice(0, bas) + metin + cikti.slice(son)
  // CSS Module importu: ilk satırdaki 'use ...' yönergesinden sonra, yoksa en başa
  const imp = `import __si from '${importYol}'\n`
  cikti = imp + cikti
  fs.mkdirSync(path.dirname(cssYol), { recursive: true })
  fs.writeFileSync(cssYol, `/* OTOMATİK ÜRETİLDİ (lh/stil-tasi.js): ${goreli}.js içindeki sabit satır içi stiller.
   Seçiciler 4 kez tekrar edilir ki eski satır içi stilin önceliği korunsun. */\n` +
    [...dosyaKurallari].map(([c, g]) => `.${c}.${c}.${c}.${c}{${g}}`).join('\n') + '\n')
  // Doğrulama: yeni kaynak hâlâ ayrıştırılabilmeli
  parser.parse(cikti, { sourceType: 'module', plugins: ['jsx'] })
  fs.writeFileSync(dosya, cikti)
  dosyaSayisi++
}

function dosyalar(dizin) {
  const out = []
  for (const g of fs.readdirSync(dizin, { withFileTypes: true })) {
    const p = path.join(dizin, g.name)
    if (g.isDirectory()) { if (g.name !== 'api') out.push(...dosyalar(p)) }
    else if (g.name.endsWith('.js')) out.push(p)
  }
  return out
}

for (const d of ['pages', 'components']) dosyalar(path.join(KOK, d)).forEach(isle)

console.log(JSON.stringify({ dosya: dosyaSayisi, oge: toplamTasinan, ozellik: toplamOzellik, sinif: KURALLAR.size }))
