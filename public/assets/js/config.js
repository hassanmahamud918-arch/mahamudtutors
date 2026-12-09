/*
  Site settings. Edit this file to change prices, payment links or the
  free-call booking link. Nothing here is secret: Stripe Payment Links and
  booking links are designed to be shared publicly.

  prices:        price per one-hour lesson in pounds. Must match the price set
                 on the matching Stripe Payment Link.
  paymentLinks:  Stripe Payment Link URLs (https://buy.stripe.com/...).
                 Leave as "" to switch the Pay button off.
  freeCallUrl:   optional Cal.com or Calendly link for the free call. Leave as
                 "" and "Book a free call" opens the contact form instead.
*/
window.SITE_CONFIG = {
  prices: {
    gcse: 20,
    alevel: 20
  },
  paymentLinks: {
    gcse: "https://buy.stripe.com/28EeVc4cR3MJ4q98owdQQ00",
    alevel: "https://buy.stripe.com/3cI7sK7p30AxaOxdIQdQQ01"
  },
  freeCallUrl: ""
};
