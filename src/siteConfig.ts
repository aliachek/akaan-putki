/**
 * ═══════════════════════════════════════════════════════════════════
 * SITE CONFIG — The ONE file you swap per business
 * ═══════════════════════════════════════════════════════════════════
 * 
 * To clone this site for a new prospect:
 * 1. Copy this file
 * 2. Replace the values below with the new company's data
 * 3. Everything else (pages, components, layout) stays the same
 * 
 * ═══════════════════════════════════════════════════════════════════
 */

import type { SiteConfig } from './siteConfig.types';

const siteConfig: SiteConfig = {

    company: {
        name: 'Akaan Putki Oy',
        shortName: 'AKAAN PUTKI',
        tagline: 'Maalämpöasennus ja muut LVI-palvelut Pirkanmaalla',
        phone: '0400 337 584',
        phoneLink: '+358400337584',
        email: 'harri.alakahri@akaanputki.fi',
        address: 'Syrjätie 3, 37830 Akaa',
        logo: 'https://www.akaanputki.fi/images/1024/18914338/AkaanPutkiOy-350w-lI7FBXqGxtpYUzdfBuuynA.webp',
        founded: 1982,
        experience: '40+',
        mapUrl: 'https://maps.google.com/?q=Syrjätie+3,+37830+Akaa',
        googleRating: 4.8,
        googleReviewCount: 15,
    },

    hero: {
        headline: 'Luotettava <span class="text-primary">putkimies</span> Akaan ja koko Pirkanmaan alueella.',
        subheadline: 'Akaan Putki Oy on monipuolinen ja kokenut LVI-alan yritys. Tarjoamme ammattitaitoista palvelua yli 30 vuoden kokemuksella.',
        badge: 'Yli 40 vuoden kokemus',
        ctaPrimary: 'Pyydä tarjous',
        ctaSecondary: 'Soita heti:',
        backgroundImage: 'https://www.akaanputki.fi/images/1920/18914080/AkaanPutkiOy_AKAA_001-1920w-5zYuKoP4K_cMj3ppf95nzQ.jpg',
    },

    about: [
        'Akaan Putki Oy aloitti toimintansa vuonna 1982. Yrityksessämme työskentelee tällä hetkellä 7 ammattitaitoista työntekijää.',
        'Toimintamme perustuu korkeaan laatuun, joustavaan palveluun ja haluun tehdä työmme mahdollisimman hyvin. Toiminta-alueemme ulottuu Akaasta koko Pirkanmaan alueelle, missä palvelemme rakentajia, kuluttajia sekä teollisuusalan yrityksiä.',
        'Olipa kyseessä LVI-urakointi tai maalämpöasennus, ota meihin yhteyttä. Keskustellaan lisää työn toteutuksesta!',
    ],

    trustBadges: [
        'Ammattitaitoinen palvelu',
        'Yli 40 vuoden kokemus',
        '4.8/5 Google',
        'Luotettava kumppani',
    ],

    stats: [
        { value: '40+', label: 'Vuotta kokemusta' },
        { value: '7', label: 'LVI-ammattilaista' },
        { value: '100%', label: 'Tyytyväisyystakuu' },
        { value: '1982', label: 'Perustettu' },
    ],

    services: {
        summary: [
            {
                title: 'LVI-urakointi ja -huolto',
                description: 'Teemme sujuvasti myös vaativat erikoisasennukset. Työskentelemme niin uudisrakennuksissa kuin saneerauskohteissa asiakkaan toiveet ja tarpeet huomioiden.',
                iconName: 'Wrench',
                image: 'https://picsum.photos/seed/akaan1/800/600',
            },
            {
                title: 'Maalämpöasennus',
                description: 'Toteutamme laadukkaat lämmitysremontit kotitalouksille. Suunnitellaan, miten voimme tuoda hyötyjä kotiisi!',
                iconName: 'Flame',
                image: 'https://picsum.photos/seed/akaan2/800/600',
            },
            {
                title: 'Komposiittiputkiasennukset',
                description: 'Uponor-komposiittijärjestelmän putki on hyvä vaihtoehto kotitalon käyttövesi-, lämmitys- ja jäähdytysputkistojen sovelluksiin.',
                iconName: 'Settings',
                image: 'https://picsum.photos/seed/akaan3/800/600',
            },
        ],
        fullList: [
            'LVI-urakointi',
            'LVI-huolto',
            'Maalämpöasennus',
            'Kattilahuoneiden saneeraus',
            'Komposiittiputkiasennukset',
        ],
        pageIntro: 'Akaan Putki Oy palvelee kaikissa LVI-alan tarpeissa.',
    },

    products: [
        'Uponor-komposiittijärjestelmä',
    ],

    guarantees: [
        {
            title: 'Pitkä kokemus ja ammattitaito',
            description: 'Toimintamme perustuu korkeaan laatuun, joustavaan palveluun ja haluun tehdä työmme mahdollisimman hyvin.',
            iconName: 'Shield',
        },
        {
            title: 'Ympäristön huomioon ottaminen',
            description: 'Komposiittiasennuksissa käytämme Uponorin tuotteita. Tuotteet kehitetään pitkäikäisiksi ja niiden kierrätysasteesta pyritään saamaan mahdollisimman korkea.',
            iconName: 'CheckCircle2',
        },
        {
            title: 'Laadukkaat materiaalit',
            description: 'Valitsemme aina markkinoiden parhaat ja luotettavimmat materiaalit kaikkiin asennuksiin.',
            iconName: 'Droplets',
        },
    ],

    reviews: [
        {
            name: 'Sauli Saunamäki',
            location: 'Akaa',
            text: 'Asiantuntevaa Palvelua!',
            rating: 4,
        },
        {
            name: 'Mira Pitkänen',
            location: 'Akaa',
            text: 'Parasta ammattitaitoa !',
            rating: 5,
        },
        {
            name: 'Jarkko Patana',
            location: 'Akaa',
            text: 'Nopea ja joustava palvelu.',
            rating: 4,
        },
    ],

    references: {
        annual: [
            'Rakentajat',
            'Kuluttajat',
            'Teollisuusalan yritykset',
        ],
        other: [
            'Uudisrakennukset',
            'Saneerauskohteet',
        ],
        membership: {
            name: 'Uponor-kotitiimi',
            description: 'Kuulumme Uponor-kotitiimiin ja toteutamme laadukkaat lämmitysremontit kotitalouksille.',
        },
    },

    serviceAreas: [
        'Akaa',
        'Koko Pirkanmaa',
    ],

    pricing: {
        intro: 'Akaan Putki Oy tarjoaa kilpailukykyiset hinnat laadukkaalle työlle.',
        details: [
            'Ota yhteyttä ja pyydä meiltä tarjous kohteellesi.',
            'Toteutamme työt luotettavasti sovitussa aikataulussa.'
        ],
    },

    colors: {
        primary: '#005fb9',
        primaryDark: '#011c38',
        accent: '#f59e0b',
    },

    seo: {
        title: 'Akaan Putki Oy | Maalämpöasennus ja LVI-palvelut Pirkanmaalla',
        description: 'Akaan Putki Oy on monipuolinen ja kokenut LVI-alan yritys. Tarjoamme ammattitaitoista palvelua yli 30 vuoden kokemuksella koko Pirkanmaan alueella.',
        themeColor: '#011c38',
    },

    navigation: [
        { label: 'Etusivu', path: '/' },
        { label: 'Palvelut', path: '/palvelut' },
        { label: 'Referenssit', path: '/referenssit' },
        { label: 'Yhteystiedot', path: '/yhteystiedot' },
        { label: 'Tilauslomake', path: '/tilaus' },
    ],
};

export default siteConfig;
