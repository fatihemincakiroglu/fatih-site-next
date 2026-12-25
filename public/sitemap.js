// XML site haritalarında adresleri tıklanabilir yapar (yalnızca tarayıcıda görüntülerken).
// Chrome XSLT'yi kaldırdığı için görünüm sitemap.css ile, linkler bu küçük betikle sağlanır.
// Arama motorları bu betiği çalıştırmaz; <loc> değerleri olduğu gibi kalır.
document.addEventListener('DOMContentLoaded', function () {
  var XHTML = 'http://www.w3.org/1999/xhtml'
  var locs = document.getElementsByTagNameNS('*', 'loc')
  for (var i = 0; i < locs.length; i++) {
    var loc = locs[i]
    var url = (loc.textContent || '').trim()
    if (!/^https:\/\//.test(url)) continue
    var a = document.createElementNS(XHTML, 'a')
    a.setAttribute('href', url)
    a.textContent = url
    loc.textContent = ''
    loc.appendChild(a)
  }
})
