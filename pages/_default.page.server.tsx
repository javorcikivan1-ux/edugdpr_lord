import { privacyLawArticle } from '../lib/privacyLawArticle'
import { renderToString } from 'react-dom/server'
import { escapeInject, dangerouslySkipEscape } from 'vike/server'
import { AuthProvider } from '../features/AuthService'
import { TrainingProvider } from '../features/TrainingStore'
import { ToastProvider } from '../lib/ToastContext'

import App from '../index'

export function render(pageContext: any) {
  const urlPathname = pageContext?.urlPathname || '/'
  const isPrivacyLawArticle = urlPathname === `/blog/${privacyLawArticle.slug}`
  const isForbidden = pageContext?.abortStatusCode === 403
  const isNotFound = pageContext?.is404 || pageContext?.abortStatusCode === 404
  const isErrorPage = isForbidden || isNotFound || pageContext?.errorWhileRendering
  const siteUrl = 'https://www.edugdpr.sk'
  const canonicalPath = urlPathname === '/trainings-info' ? '/skolenia' : urlPathname
  const canonicalUrl = new URL(canonicalPath, siteUrl).href
  const isGoAmlArticle = urlPathname === '/blog/aml-od-1-juna-2026-goaml-kuv'
  const shareImage = isPrivacyLawArticle
    ? siteUrl + privacyLawArticle.image
    : siteUrl + (isGoAmlArticle ? '/blog/aml-od-1-juna-2026.png' : '/og-image.jpg')
  const hasArticleImage = isPrivacyLawArticle || isGoAmlArticle
  const pageMetaMap: Record<string, { title: string; description: string; ogTitle?: string }> = {
    '/': {
      title: 'GDPR služby pre firmy a živnostníkov | VOP a AML',
      description: 'Zistite, či sa vás GDPR týka. Vypracujeme GDPR dokumentáciu, obchodné podmienky (VOP) aj AML riešenia na mieru pre firmy a živnostníkov.'
    },
    '/trainings-info': {
      title: 'GDPR školenie zamestnancov | Povinné školenia GDPR | Complyo',
      description: 'Povinné GDPR školenie zamestnancov a oboznámenie podľa GDPR. Splňte informačné povinnosti a zabezpečte súlad firmy jednoducho s Complyo.',
      ogTitle: 'GDPR školenie zamestnancov | Complyo'
    },
    '/skolenia': {
      title: 'GDPR školenie zamestnancov | Povinné školenia GDPR | Complyo',
      description: 'Povinné GDPR školenie zamestnancov a oboznámenie podľa GDPR. Splňte informačné povinnosti a zabezpečte súlad firmy jednoducho s Complyo.',
      ogTitle: 'GDPR školenie zamestnancov | Complyo'
    },
    '/gdpr': {
      title: 'GDPR 2027: nový zákon a aktualizácia GDPR dokumentácie',
      description: 'Potrebujete GDPR dokumentáciu pre firmu alebo e-shop? Zistite, čo zahŕňa aktualizácia podľa zmien v GDPR, a vyžiadajte si cenovú ponuku na mieru.',
      ogTitle: 'Nový zákon o ochrane osobných údajov a GDPR dokumentácia'
    },
    '/vop': {
      title: 'VOP pre e-shop a služby | Obchodné podmienky podľa zákona 108/2024',
      description: 'Vytvoríme obchodné podmienky (VOP) pre e-shop a podnikanie podľa nového zákona 108/2024 Z. z. Zrozumiteľne, správne a bez právnych rizík.',
      ogTitle: 'Obchodné podmienky (VOP) pre e-shop | Zákon 108/2024'
    },
    '/aml': {
      title: 'AML dokumentácia a povinná registrácia do goAML',
      description: 'Kto potrebuje AML dokumentáciu a kedy sa registrovať do goAML? Prehľad pre účtovníkov, realitné kancelárie a ďalšie povinné osoby. Program vlastnej činnosti na mieru.'
    },
    '/aml_dotaznik_uctovna_kancelaria': {
      title: 'AML dotazník pre účtovnú kanceláriu | LORD\'S BENISON',
      description: 'Dôverný vstupný dotazník na prípravu AML dokumentácie účtovnej kancelárie.'
    },
    '/aml_dotaznik_realitna_kancelaria': {
      title: 'AML dotazník pre realitnú kanceláriu | LORD\'S BENISON',
      description: 'Dôverný vstupný dotazník na prípravu AML dokumentácie realitnej kancelárie.'
    },
    '/aml_cenova_ponuka': {
      title: 'Podklady na cenovú ponuku AML | LORD\'S BENISON',
      description: 'Stručný formulár na individuálne nacenenie AML dokumentácie.'
    },
    '/kontakt': {
      title: 'Kontakt | GDPR poradenstvo a dokumentácia',
      description: 'Kontaktujte nás pre GDPR poradenstvo, dokumentáciu alebo školenia. Rýchla a profesionálna pomoc pre firmy a živnostníkov.'
    },
    [`/blog/${privacyLawArticle.slug}`]: {
      title: `${privacyLawArticle.title} | LORD'S BENISON`,
      description: 'Nový GDPR zákon na Slovensku od roku 2027: zmeny v dozore nad cookies, oznamovaní zodpovednej osoby a kontrolách. Prehľad pre firmy a e-shopy.',
    },
    '/blog': {
      title: 'Blog | LORD\'S BENISON',
      description: 'Články o GDPR, VOP podľa zákona č. 108/2024 Z. z., AML a školeniach zamestnancov.'
    },
    '/blog/online-odstupenie-od-zmluvy': {
      title: 'Nová povinnosť pre e-shopy od 19.06.2026 | Blog',
      description: 'Nová online povinnosť odstúpenia od zmluvy pre e-shopy od 19.06.2026. Prakticky vysvetlené aj s dopadom na VOP.'
    },
    '/blog/novy-zakon-108-2024': {
      title: 'Nový zákon 108/2024 Z.z. pre e-shopy | Blog',
      description: 'Čo sa od 1. júla 2024 zmenilo pre e-shopy: VOP, reklamácie, zľavy, recenzie, informačné povinnosti a procesy.'
    },
    '/blog/gpsr-nove-povinnosti-pre-e-shopy': {
      title: 'GPSR: nové povinnosti pre e-shopy | Blog',
      description: 'GPSR od 13.12.2024: výrobca, identifikácia výrobku, zodpovedná osoba v EÚ a bezpečnostné informácie v online ponuke.'
    },
    '/blog/novela-zakona-108-2024-z-z': {
      title: 'Novela zákona 108/2024 Z. z. pre e-shopy | Blog',
      description: 'Od 19. júna 2026 nadobúda účinnosť novela zákona 108/2024 Z. z. Nové informačné povinnosti, úprava VOP, poučenia aj rozhrania e-shopu.'
    },
    '/blog/aml-od-1-juna-2026-goaml-kuv': {
      title: 'Novela zákona AML od 1. júna 2026: goAML a KÚV | Blog',
      description: 'Koho sa týka povinná registrácia do goAML? Prehľad novely AML od júna 2026, overovania konečných užívateľov výhod a zmien v programe vlastnej činnosti.'
    }
  }
  const meta = isErrorPage
    ? {
        title: isForbidden ? 'Prístup zakázaný | LORD\'S BENISON' : isNotFound ? 'Stránka sa nenašla | LORD\'S BENISON' : 'Chyba stránky | LORD\'S BENISON',
        description: isForbidden ? 'Požadovaná cesta nie je dostupná.' : isNotFound ? 'Požadovaná stránka sa nenašla.' : 'Pri spracovaní požiadavky nastala chyba.'
      }
    : pageMetaMap[urlPathname] || pageMetaMap['/']
  const noindex = isErrorPage || !Object.hasOwn(pageMetaMap, urlPathname) ||
    ['/aml_dotaznik_uctovna_kancelaria', '/aml_dotaznik_realitna_kancelaria', '/aml_cenova_ponuka'].includes(urlPathname)
  const article = isPrivacyLawArticle ? {
    headline: privacyLawArticle.title,
    author: privacyLawArticle.author,
    datePublished: '2026-12-08',
  } : isGoAmlArticle ? {
    headline: 'AML od 1. júna 2026: Nestačí mať smernicu. Povinné osoby sa musia registrovať do goAML a KÚV už nemožno overiť iba cez register',
    author: 'Mgr. Ivan Javorčík',
    datePublished: '2026-06-01',
  } : null
  const structuredData = article && !isErrorPage ? {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': canonicalUrl + '#article',
        mainEntityOfPage: canonicalUrl,
        headline: article.headline,
        description: meta.description,
        datePublished: article.datePublished,
        inLanguage: 'sk',
        image: shareImage,
        author: { '@type': 'Person', name: article.author.replace(/^Mgr\. /, ''), honorificPrefix: 'Mgr.' },
        publisher: { '@type': 'Organization', name: "LORD'S BENISON", url: siteUrl },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Blog', item: siteUrl + '/blog' },
          { '@type': 'ListItem', position: 2, name: article.headline, item: canonicalUrl },
        ],
      },
    ],
  } : null
  const structuredDataTag = structuredData
    ? dangerouslySkipEscape('<script type="application/ld+json">' + JSON.stringify(structuredData).replace(/</g, '\\u003c') + '</script>')
    : ''
  const html = isErrorPage ? renderToString(
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '32px', background: '#f8fafc', color: '#002b4e', fontFamily: 'Inter, system-ui, -apple-system, sans-serif', textAlign: 'center' }}>
      <main>
        <p style={{ margin: '0 0 12px', color: '#F7941D', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', fontSize: '12px' }}>
          {isForbidden ? '403' : isNotFound ? '404' : '500'}
        </p>
        <h1 style={{ margin: '0', fontSize: 'clamp(32px, 6vw, 56px)', lineHeight: 1.05, fontWeight: 900 }}>
          {isForbidden ? 'Prístup zakázaný' : isNotFound ? 'Stránka sa nenašla' : 'Nastala chyba'}
        </h1>
        <p style={{ maxWidth: '520px', margin: '20px auto 0', color: '#64748b', fontSize: '16px', lineHeight: 1.7 }}>
          {isForbidden ? 'Táto adresa nie je verejne dostupná.' : isNotFound ? 'Skontrolujte prosím adresu alebo sa vráťte na úvodnú stránku.' : 'Skúste stránku obnoviť alebo sa vráťte na úvodnú stránku.'}
        </p>
        <a href="/" style={{ display: 'inline-flex', marginTop: '28px', padding: '14px 22px', borderRadius: '14px', background: '#F7941D', color: '#ffffff', textDecoration: 'none', fontWeight: 800, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Späť na úvod
        </a>
      </main>
    </div>
  ) : renderToString(
    <AuthProvider>
      <ToastProvider>
        <TrainingProvider>
          <App initialUrlPathname={urlPathname} />
        </TrainingProvider>
      </ToastProvider>
    </AuthProvider>
  )

  return {
    documentHtml: escapeInject`<!DOCTYPE html>
<html lang="sk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${meta.title}</title>
    <meta name="description" content="${meta.description}">
    
    <meta property="og:locale" content="sk_SK">
    <meta property="og:site_name" content="LORD'S BENISON">
    <meta property="og:title" content="${meta.ogTitle || meta.title}">
    <meta property="og:description" content="${meta.description}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:type" content="${article && !isErrorPage ? 'article' : 'website'}">
    <meta property="og:image:width" content="${hasArticleImage ? '1672' : '1200'}">
    <meta property="og:image:height" content="${hasArticleImage ? '941' : '630'}">
    <meta property="og:image" content="${shareImage}">
    
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${meta.ogTitle || meta.title}">
    <meta name="twitter:description" content="${meta.description}">
    <meta name="twitter:image" content="${shareImage}">
    
    <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
    <link rel="canonical" href="${canonicalUrl}">
    ${structuredDataTag}
    <link rel="icon" type="image/png" href="/favicon.png">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">

    <script src="https://cdn.tailwindcss.com"></script>
    <style>
      /* Minimal reset to avoid FOUC before hydration */
      body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
      * { box-sizing: border-box; }
    </style>
    
    
</head>
<body>
    <div id="root">${dangerouslySkipEscape(html)}</div>
    
    <!-- Heavy JS libraries moved to end of body for better performance -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/tsparticles@2.12.0/tsparticles.bundle.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/typed.js@2.0.12"></script>
    <script>
      gsap.registerPlugin(ScrollTrigger);
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              brand: {
                blue: '#004E89',
                orange: '#F7941D',
                gold: '#FFC700',
              },
              corporate: {
                blue: '#1e40af',
                darkblue: '#1e3a8a',
                gray: '#374151',
                lightgray: '#f3f4f6',
                border: '#e5e7eb',
                success: '#059669',
                warning: '#d97706',
                error: '#dc2626'
              },
              neutral: {
                50: '#fafafa', 100: '#f5f5f5', 200: '#e5e5e5', 300: '#d4d4d4',
                400: '#a3a3a3', 500: '#737373', 600: '#525252', 700: '#404040',
                800: '#262626', 900: '#171717', 950: '#0a0a0a'
              }
            },
            fontFamily: {
              sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
              display: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
            },
            animation: {
              'fade-in': 'fade-in 0.5s ease-out',
              'slide-up': 'slide-up 0.4s ease-out',
              'slide-down': 'slide-down 0.4s ease-out',
            },
            keyframes: {
              'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
              'slide-up': { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
              'slide-down': { '0%': { transform: 'translateY(-20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } }
            }
          }
        }
      }
    </script>
</body>
</html>`
  }
}
