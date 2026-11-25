export type BuyLink = {
  label: string;
  url: `https://${string}`;
  note: string;
};

// No affiliate tracking and no price scraping: the OEM number travels to the
// seller, and the price is read at the seller. Works with no API credentials.
export function buyLinks(oem: string, region: 'us' | 'eu'): BuyLink[] {
  const q = encodeURIComponent(oem);
  return region === 'eu'
    ? [
        { label: 'eBay DE', url: `https://www.ebay.de/sch/i.html?_nkw=${q}`, note: 'price and VAT at seller' },
        { label: 'eBay UK', url: `https://www.ebay.co.uk/sch/i.html?_nkw=${q}`, note: 'price and VAT at seller' },
      ]
    : [
        { label: 'eBay US', url: `https://www.ebay.com/sch/i.html?_nkw=${q}`, note: 'price at seller' },
        { label: 'Amazon US', url: `https://www.amazon.com/s?k=${q}`, note: 'price at seller' },
      ];
}
