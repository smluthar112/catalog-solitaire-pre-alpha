// Special thanks to Nick Briz for the template
class InfoCard extends HTMLElement {
  
  static get observedAttributes() {
    return ['title', 'num', // from the template
            'dept', 'cluster01', 'cluster02', // my additions
            'fall', 'winter', 'spring'] // even more 
  }
}