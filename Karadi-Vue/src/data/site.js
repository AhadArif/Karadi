/*
  All page content lives here so copy, links and photos can be edited
  without touching the layout components.
*/
import logo from '../assets/logo.jpg'
import storefront1 from '../assets/storefront-1.jpg'
import storefront2 from '../assets/storefront-2.jpg'
import storefront3 from '../assets/storefront-3.png'
import foodTable from '../assets/food-table.jpg'
import interiorNight from '../assets/interior-night.png'
import interiorSign from '../assets/interior-sign.jpg'
import counterPhoto from '../assets/counter.png'
import patio from '../assets/patio.jpg'
import entrance from '../assets/entrance.png'

export { logo }

export const contact = {
  address: '259/A, 14th Main Rd, 7th Sector, HSR Layout, Bengaluru, Karnataka 560102',
  instagramHandle: '@karadi.coffee',
  instagramUrl: 'https://www.instagram.com/karadi.coffee/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=259%2FA%2C+14th+Main+Rd%2C+7th+Sector%2C+HSR+Layout%2C+Bengaluru%2C+Karnataka+560102',
  googleReviewsUrl:
    'https://www.google.com/search?sca_esv=141f67d303357234&rlz=1C1VDKB_enIN1066IN1066&sxsrf=AKL5yDheeBRHb3uQiyJ_LUvU35fUx4yQgg:1797198588407&q=karadi+coffee&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c2GORermAzS02E2q_AJVFslXR6CtqT0ZTXV_HvLGSl-mkHGNl-pB9M2y-VCocX6BUfZKUM9Q6zv9P_zbabCgdeZ5kvmp&uds=AE2AFgb4kutdvXPhFoGWZfg-j3pK-kmxAtbIaDryy0cmUyo_nWQap4xe4nAYEYhd4E9MgS3MBUUM0d0WLOcbV6c4TQgY43oWvyJ8pE7NvOBLyEQMQ3olPQE&sa=X&sqi=2&ved=2ahUKEwiNos-7rtGYAxVblOEIHcofEQgQrrQLegQIIxAA',
  googleRating: '4.3',
}

/* Order follows the page, top to bottom */
export const links = [
  { label: 'The den', to: '#den', id: 'den' },
  { label: 'Our story', to: '#story', id: 'story' },
  { label: 'Menu', to: '#menu', id: 'menu' },
  { label: 'Visit', to: '#visit', id: 'visit' },
]

/* Every section id the scroll-spy watches */
export const sectionIds = ['hero', 'den', 'story', 'gallery', 'menu', 'visit']

/* Hero photo switcher (first slide is the default) */
export const heroSlides = [
  {
    id: 'front',
    src: storefront1,
    alt: 'Karadi Coffee storefront at night, HSR Layout',
    label: 'Out front, after dark',
    position: '50% 33%',
  },
  {
    id: 'table',
    src: foodTable,
    alt: 'A table at Karadi Coffee with a pasta dish, an iced chocolate drink and spiced fries',
    label: 'On the table',
    position: '50% 55%',
  },
  {
    id: 'inside',
    src: interiorNight,
    alt: 'Guests seated at wooden tables inside Karadi Coffee under hanging plants',
    label: 'Inside the den',
    position: '50% 60%',
  },
  {
    id: 'entrance',
    src: entrance,
    alt: 'Karadi Coffee entrance glowing at night',
    label: 'The entrance',
    position: '50% 48%',
  },
  {
    id: 'day-front',
    src: storefront3,
    alt: 'Karadi Coffee storefront in daylight',
    label: 'By day',
    position: '50% 42%',
  },
  {
    id: 'counter',
    src: counterPhoto,
    alt: 'Karadi Coffee counter with baristas and hanging plants',
    label: 'At the counter',
    position: '50% 55%',
  },
  {
    id: 'sign',
    src: interiorSign,
    alt: 'Karadi Coffee interior with its illuminated sign and brick wall',
    label: 'Inside Karadi',
    position: '50% 38%',
  },
]

/* "The den" cards — captions reuse the original den copy */
export const denCards = [
  {
    src: storefront2,
    alt: 'Karadi Coffee arched storefront windows and signage lit up at night',
    title: 'Out front',
    note: 'Arched windows onto 14th Main',
    to: '#visit',
    position: '50% 42%',
    height: 'lg:h-[34rem]',
  },
  {
    src: interiorNight,
    alt: 'Inside Karadi Coffee: concrete columns, wooden tables and green chairs',
    title: 'Inside',
    note: 'Warm concrete, hanging greenery',
    to: '#gallery',
    position: '50% 60%',
    height: 'lg:h-[30rem]',
  },
  {
    src: patio,
    alt: 'The open-air patio at Karadi Coffee with wooden tables and green chairs under plants',
    title: 'The patio',
    note: 'Open-air seating among the plants',
    to: '#gallery',
    position: '50% 50%',
    height: 'lg:h-[26rem]',
  },
]

/* Bento grid tiles, in reading order */
export const gallery = [
  { src: patio, alt: 'Open-air patio seating with wooden tables and plants', position: '50% 50%' },
  { src: interiorNight, alt: 'Guests at tables inside Karadi Coffee', position: '50% 62%' },
  { src: storefront2, alt: 'Karadi Coffee signage and arched windows at night', position: '50% 42%' },
  { src: counterPhoto, alt: 'Baristas behind the counter, brick wall and hanging plants behind them', position: '50% 55%' },
  { src: foodTable, alt: 'Pasta, an iced chocolate drink and spiced fries on a wooden table', position: '50% 50%' },
  { src: interiorSign, alt: 'Karadi Coffee interior with brick wall and Kannada signage', position: '50% 40%' },
]

/* Story + menu-board imagery */
export const storyImage = {
  src: storefront1,
  alt: 'Karadi Coffee storefront in HSR Layout, Bengaluru',
  position: '50% 40%',
}

export const menuImage = {
  src: foodTable,
  alt: 'Pasta, an iced chocolate drink and spiced fries served at Karadi Coffee',
  position: '50% 55%',
}

/* Original "on the counter" notes */
export const counter = [
  { title: 'Filter Kaapi', note: 'South Indian filter coffee, brewed the traditional way' },
  { title: 'Cold Brew', note: 'Slow-steeped, served over ice' },
  { title: 'Mocha & Chocolate', note: 'Espresso meets dark chocolate' },
  { title: 'The Brownie Circles', note: 'Fresh bakes from the counter' },
]

/*
  The in-store coffee board, transcribed from the photo of the wall.
  `price: null` = that number was hidden by a plant in the photo.
  Fill it in once a clear photo is available.
*/
export const board = [
  { name: 'Espresso', price: null },
  { name: 'Long Black', price: null },
  { name: 'Piccolo', price: '210' },
  { name: 'Cappuccino', price: '250' },
  { name: 'Latte', price: '250 / 270' },
  { name: 'Mocha', price: '310 / 330' },
  { name: 'Cold Brew', price: '270' },
  { name: 'Manual Brews', price: '290 / 300' },
  { name: 'The OG Kaapi', price: '210 / 230' },
  { name: 'The KCC', price: '330' },
  { name: 'Craft Chocolate', price: '310 / 330' },
  { name: 'Matcha', price: '310 / 330' },
  { name: 'Tea', price: '210' },
]
