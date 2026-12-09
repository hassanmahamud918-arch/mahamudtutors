/*
  Site settings. This is the only file you need to edit to turn on prices,
  online payment and a booking calendar. Nothing here is secret: Stripe
  Payment Links and booking links are designed to be public.

  prices:        price per one-hour lesson in pounds, e.g. 35. Leave as null
                 until confirmed; the site then shows "Price to be confirmed".
  paymentLinks:  Stripe Payment Link URLs (https://buy.stripe.com/...), one per
                 level. Leave as "" and the Pay button stays switched off with
                 an honest message instead of pretending to work.
  freeCallUrl:   optional booking page for the free introductory call
                 (for example a Cal.com or Calendly link). Leave as "" and the
                 "Book a free call" buttons go to the contact form instead.
*/
window.SITE_CONFIG = {
  prices: {
    gcse: null,
    alevel: null
  },
  paymentLinks: {
    gcse: "",
    alevel: ""
  },
  freeCallUrl: ""
};
