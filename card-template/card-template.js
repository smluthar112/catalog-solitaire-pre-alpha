// Special thanks to Nick Briz for the template
class InfoCard extends HTMLElement {
  
  static get observedAttributes() {
    return ['title', 'num', // from the template
            'dept', 'cluster01', 'cluster02', // my additions
            'fall', 'winter', 'spring', 'summer'] // even more 
  }

  constructor() {
    super()
    this.attachShadow({ mode: 'open'})
  }
  
  connectedCallback() {
    this.render()
  }
  
  attributeChangedCallback() {
    this.render()
  }
  
  render() {
    const title = this.getAttribute('title')
    const num = this.getAttribute('num')
    const dept = this.getAttribute('dept')
    const cluster01 = this.getAttribute('cluster01')
    const cluster02 = this.getAttribute('cluster02')
    const fall = this.getAttribute('fall')
    const winter = this.getAttribute('winter')
    const spring = this.getAttribute('spring')
    const summer = this.getAttribute('summer')
  
  
  this.shadowRoot.innerHTML = `
    <style>

      :root { /* Define all variables here */
        --frame-width: 25px;
        --border-width: 21px;
        --frame-height: 35px;
        --multiplier: 15;
        --corner-curve: 30px;
        --off-white: #f7ffef;
        --off-black: #0f0f0f;
        --off-blue: #5a99ff;
      }

      * { 
        /* Ensure padding and margin are part of width calculations */
        box-sizing: border-box;
      }

      body {
        font-family: Helvetica, monospace;
        font-weight: bold;
        overflow-wrap: break-word; /* my hero! */
        background-color: var(--off-blue);
        font-size: 50px;
        display: flex;
        justify-content: center;
        align-items: center;
        place-items: center;
        min-height: 100vh;
        line-height: 0.95;
        margin: 0;
      }

      .frame {
        position: relative;
        width: calc(var(--frame-width) * var(--multiplier));
        height: calc(var(--frame-height) * var(--multiplier));
        border: 1px solid var(--off-black);
        box-shadow: 20px 20px var(--off-black);
        border-radius: var(--corner-curve);
        background-color: var(--off-white);
      }

      .fun-border {
        position: absolute;
        border-radius: 10px;
        border: var(--off-blue) solid 1px;
        height: calc(var(--frame-height) * var(--multiplier));
        width: calc(var(--frame-width) * var(--multiplier));
        scale: 0.79 0.87;
        border-width: 4px;
      }

      .text-stuff {
        line-height: 0.9;
        position: absolute;
        text-align: center;
        height: auto;
        width: 50px;
        background-color: var(--off-white);
      }

      .text-stuff.department {
        top: 0px;
        margin: 20px 15px;
        padding: 5px 0px 5px 0px;
      }

      .text-stuff.course-number {
        bottom: 0px;
        right: 0px;
        margin: 20px 15px;
        padding: 5px 0px 5px 0px;
      }

      img {
        box-sizing: border-box;
        position: absolute;
        height: calc(var(--frame-height) * var(--multiplier));
        width: calc(var(--frame-width) * var(--multiplier));
        scale: 0.55 0.38;
        border: 0px dashed;
        border-radius: 10px;
      }

      img.placeholder-image-upper {
        bottom: 105px;
      }

      img.placeholder-image-lower {
        top: 105px;
        opacity: 20%;
      }

      .emoji {
        position: absolute;
        font-size: 40px;
        text-align: center;
        background-color: var(--off-white);
      }

      .emoji.seasons {
        right: 0px;
        height: auto;
        width: 50px;
        margin: 20px 15px;
        padding: 5px 0px 5px 0px;
      }

      .emoji.seasons.fall {
        top: 0px;
      }

      .emoji.seasons.winter {
        top: 46px;
      }

      .emoji.seasons.spring {
        top: 92px;
      }

      .emoji.seasons.summer {
        top: 138px;
      }

      .emoji.clusters { 
        /* start with subclasses; work your way upward */
        color: var(--off-blue);
        line-height: 1.1;
        font-size: 40px;
        height: auto;
        width: 50px;
        margin: 20px 15px;
        padding: 5px 0px 5px 0px;
      }

      .emoji.clusters.first-lower { 
        left: 0px;
        bottom: 0px;
        padding: 5px 0px 0px 0px;
      }

      .emoji.clusters.second-upper { 
        left: 0px;
        top: 245px;
      }

  </style>
  
  <body>

    <div class="frame">
      <div class="fun-border"></div>
      <div class="placeholder-image"></div>
      <div class="text-stuff department">${dept}</div>
      <div class="text-stuff course-number">${num}</div>
      <img class="placeholder-image-upper" 
           src="https://drive.google.com/thumbnail?id=1iw-AmKWo2IERuqg_QVDrD3CQzBfUxB_T" 
           alt="a great image">
      <img class="placeholder-image-lower" 
           src="https://drive.google.com/thumbnail?id=1iw-AmKWo2IERuqg_QVDrD3CQzBfUxB_T" 
           alt="a great image">
      <div class="emoji seasons fall">${fall}</div>
      <div class="emoji seasons winter">${winter}</div>
      <div class="emoji seasons spring">${spring}</div>
      <div class="emoji seasons summer">${summer}</div>
      <div class="emoji clusters first-lower">❄️❄️</div>
      <div class="emoji clusters second-upper">❄️❄️</div>
    </div>

  </body>`
  
  }
    
}