import { useMemo, useState } from 'react'
import { products, store } from './data/products.js'

const categories = ['Semua', 'Beras', 'Gula', 'Minyak', 'Lainnya']
const currency = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

function StoreMark() {
  return (
    <div className="store-mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M8 16.5h24l-2 16H10l-2-16Z" fill="currentColor" />
        <path d="M14 16.5v-3a6 6 0 0 1 12 0v3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M16 23h8M16 27h5" stroke="#F6F7F2" strokeWidth="1.8" strokeLinecap="round" />
        <path d="m29 7 2 2 4-4" stroke="#D7A957" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 15V4m0 0L8 8m4-4 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function ProductCard({ product, index }) {
  return (
    <article className="product-card" style={{ '--card-order': index }}>
      <div className={`product-art product-art--${product.category.toLowerCase()}`}>
        <span className="product-art__emoji" aria-hidden="true">{product.illustration}</span>
        <span className="product-art__tag">{product.category}</span>
      </div>
      <div className="product-card__content">
        <div className="product-card__name">
          <h3>{product.name}</h3>
          <p>{product.detail}</p>
        </div>
        <div className="product-price">
          <strong>{currency.format(product.price)}</strong>
          <span>/{product.unit}</span>
        </div>
      </div>
    </article>
  )
}

function App() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('Semua')
  const [shareMessage, setShareMessage] = useState('')

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('id-ID')
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'Semua' || product.category === activeCategory
      const searchableText = `${product.name} ${product.detail} ${product.category} ${product.unit}`
        .toLocaleLowerCase('id-ID')
      return matchesCategory && searchableText.includes(normalizedQuery)
    })
  }, [activeCategory, query])

  async function shareCatalog() {
    const shareData = {
      title: store.name,
      text: 'Lihat katalog harga sembako.',
      url: window.location.href,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareData.url)
        setShareMessage('Link katalog berhasil disalin.')
      } else {
        setShareMessage('Salin alamat halaman ini untuk membagikan katalog.')
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        setShareMessage('Link belum dapat dibagikan. Coba salin alamat halaman ini.')
      }
    }
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="announcement-bar">
        <span className="announcement-bar__dot" />
        Katalog harga kebutuhan harian
        <span className="announcement-bar__divider">·</span>
        Ringkas, jelas, mudah dibagikan
      </div>
      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand" href="#" aria-label={`${store.name}, beranda`}>
            <StoreMark />
            <span className="brand__text">
              <strong>{store.name}</strong>
              <small>Belanja harian lebih jelas</small>
            </span>
          </a>
          <nav className="header-nav" aria-label="Navigasi utama">
            <a href="#catalog" onClick={() => setActiveCategory('Semua')}>Semua produk</a>
            <a href="#catalog" onClick={() => setActiveCategory('Beras')}>Beras</a>
            <a href="#catalog" onClick={() => setActiveCategory('Gula')}>Gula</a>
            <a href="#catalog" onClick={() => setActiveCategory('Minyak')}>Minyak</a>
          </nav>
          <button type="button" className="share-button" onClick={shareCatalog}>
            <ShareIcon />
            <span>Bagikan katalog</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero page-width" aria-labelledby="page-title">
          <div className="hero-copy">
            <span className="hero-kicker"><span /> BELANJA HARIAN, LEBIH MUDAH</span>
            <h1 id="page-title">Harga jelas,<br /><em>belanja tenang.</em></h1>
            <p>Temukan kebutuhan pokok dan cek harga per satuan sebelum berbelanja.</p>
            <a className="hero-cta" href="#catalog">Lihat katalog <span aria-hidden="true">→</span></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <span className="hero-art__leaf hero-art__leaf--one">🥬</span>
            <span className="hero-art__leaf hero-art__leaf--two">🍅</span>
            <span className="hero-art__leaf hero-art__leaf--three">🥕</span>
            <span className="hero-art__leaf hero-art__leaf--four">🫑</span>
            <span className="hero-art__leaf hero-art__leaf--five">🌶️</span>
            <svg className="hero-art__basket" viewBox="0 0 330 210" fill="none">
              <path d="M55 92h220l-24 96H79L55 92Z" fill="#D89A47" />
              <path d="M55 92h220l-7 26H62l-7-26Z" fill="#F0BE68" />
              <path d="M74 124h181M82 153h166" stroke="#B97935" strokeWidth="9" strokeLinecap="round" />
              <path d="M104 93c5-45 26-69 61-69s56 24 61 69" stroke="#C9863B" strokeWidth="13" strokeLinecap="round" />
              <path d="M100 93c5-42 28-63 65-63s60 21 65 63" stroke="#F0BE68" strokeWidth="5" strokeLinecap="round" />
              <path d="M106 119 95 181M145 119l-5 67M185 119l5 67M224 119l13 62" stroke="#E8AE5B" strokeWidth="5" />
            </svg>
          </div>
        </section>

        <section className="catalog-section page-width" id="catalog" aria-labelledby="catalog-heading">
          <div className="catalog-status-row">
            <div className="demo-notice" role="note">
              <span className="demo-notice__spark" aria-hidden="true">✳</span>
              <p><strong>Preview.</strong> Harga contoh, belum dikonfirmasi.</p>
            </div>
            <div className="updated-inline">
              <span>Update harga</span>
              <strong>{store.updatedAt}</strong>
            </div>
          </div>

          <div className="catalog-controls">
            <div className="catalog-toolbar">
              <label className="search-box">
                <SearchIcon />
                <span className="sr-only">Cari barang</span>
                <input
                  type="search"
                  placeholder="Cari beras, minyak, gula..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                {query && (
                  <button className="clear-search" type="button" onClick={() => setQuery('')} aria-label="Hapus pencarian">
                    ×
                  </button>
                )}
              </label>
              <span className="catalog-total">{filteredProducts.length} barang</span>
            </div>

            <nav className="category-nav" aria-label="Filter kategori">
              <div className="category-list">
                {categories.map((category) => (
                  <button
                    type="button"
                    key={category}
                    className={`category-button${activeCategory === category ? ' is-active' : ''}`}
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                    {category === 'Semua' && <span>{products.length}</span>}
                  </button>
                ))}
              </div>
            </nav>
          </div>

          <div className="catalog-heading">
            <div>
              <span className="section-kicker">PILIHAN HARIAN</span>
              <h2 id="catalog-heading">Semua produk</h2>
            </div>
            <span className="price-unit-label">Harga per satuan</span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid" aria-live="polite">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <div className="empty-state" aria-live="polite">
              <span className="empty-state__icon"><SearchIcon /></span>
              <h3>Barang tidak ditemukan</h3>
              <p>Coba kata kunci lain atau pilih kategori berbeda.</p>
              <button type="button" onClick={() => { setQuery(''); setActiveCategory('Semua') }}>
                Tampilkan semua barang
              </button>
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-width">
          <div className="footer-brand">
            <StoreMark />
            <div>
              <strong>{store.name}</strong>
              <p>Informasi toko</p>
            </div>
          </div>
          <div className="footer-details">
            <div>
              <span>ALAMAT</span>
              <p>{store.address}</p>
            </div>
            <div>
              <span>JAM BUKA</span>
              <p>{store.openingHours}</p>
            </div>
            <div>
              <span>WHATSAPP TOKO</span>
              <p>{store.whatsapp || 'Nomor belum ditambahkan'}</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>Harga dapat berubah sewaktu-waktu.</span>
            <span>© {new Date().getFullYear()} {store.name}</span>
          </div>
        </div>
      </footer>
      {shareMessage && (
        <div className="toast" role="status">
          <span>{shareMessage}</span>
          <button type="button" aria-label="Tutup notifikasi" onClick={() => setShareMessage('')}>×</button>
        </div>
      )}
    </div>
  )
}

export default App
