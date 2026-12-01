// Special thanks to Nick Briz for the template
class CourseCard extends HTMLElement {

  static get observedAttributes() {
    return ['course_number', 
            'class_title', 
            'department', 
            'department_abbreviation',
            'autumn', 
            'winter', 
            'spring', 
            'summer', 
            'requirement',
            'cluster1_name', 
            'cluster2_name', 
            'cluster1_emoji', 
            'cluster2_emoji', 
            'autumn_suit', 
            'winter_suit', 
            'spring_suit', 
            'summer_suit']
  }

  constructor() {
    super()
    this.attachShadow({
      mode: 'open'
    })
  }

  connectedCallback() {
    this.render()
  }

  attributeChangedCallback() {
    this.render()
  }

  render() {
    const course_number_0 = this.getAttribute('course_number')
    const class_title_0 = this.getAttribute('class_title')
    const department_0 = this.getAttribute('department')
    const department_abbreviation_0 = this.getAttribute('department_abbreviation')
    const autumn_0 = this.getAttribute('autumn')
    const winter_0 = this.getAttribute('winter')
    const spring_0 = this.getAttribute('spring')
    const summer_0 = this.getAttribute('summer')
    const requirement_0 = this.getAttribute('requirement')
    const cluster1_name_0 = this.getAttribute('cluster1_name')
    const cluster2_name_0 = this.getAttribute('cluster2_name')
    const cluster1_emoji_0 = this.getAttribute('cluster1_emoji')
    const cluster2_emoji_0 = this.getAttribute('cluster2_emoji')
    const autumn_suit_0 = this.getAttribute('autumn_suit')
    const winter_suit_0 = this.getAttribute('winter_suit')
    const spring_suit_0 = this.getAttribute('spring_suit')
    const summer_suit_0 = this.getAttribute('summer_suit')

    this.shadowRoot.innerHTML = `
    <style>
      :host {
        /* Define all variables here */
        --frame-width: 25/880*100vw;
        --frame-height: calc(var(--frame-width) * 1.4);
        --border-width: 21px;
        --multiplier: 12;
        --final-frame-width: calc(var(--frame-width) * var(--multiplier));
        --final-frame-height: calc(var(--frame-height) * var(--multiplier));
        --course-name-height: calc(var(--final-frame-height) * 0.38);
        --course-name-width: calc(var(--final-frame-width) * 0.55);
        --corner-curve:  calc(var(--final-frame-height) * 30/525);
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
        overflow-wrap: break-word;
        /* my hero! */
        background-color: var(--off-blue);
        font-size: calc(var(--final-frame-height) * 50/525);
        display: flex;
        justify-content: center;
        align-items: center;
        place-items: center;
        min-height: 100vh;
        line-height: 0.95;
        margin: 0;
      }   

      .frame {
        /* max-width: 400px; */
        /* max-height: calc(1.4 * 400px); */
        position: relative;
        right: 7vw;
        width: var(--final-frame-width);
        height: var(--final-frame-height);
        box-shadow:  calc(var(--final-frame-height) * 20/525)
        calc(var(--final-frame-height) * 20/525)
        var(--off-black);
        border-radius: var(--corner-curve);
        background-color: var(--off-white);
      }

      .fun-border {
        position: absolute;
        border-radius: calc(var(--final-frame-height) * 10/525);
        border: var(--off-blue) solid calc(var(--final-frame-height) * 1/525);
        height: calc(var(--frame-height) * var(--multiplier));
        width: calc(var(--frame-width) * var(--multiplier));
        /* max-width: 400px; */
        /* max-height: calc(1.4 * 400px); */
        scale: 0.79 0.87;
        border-width: calc(var(--final-frame-height) * 4/525);
      }

      .text-stuff {
        cursor: help;
        line-height: 0.9;
        position: absolute;
        text-align: center;
        height: auto;
        width: calc(var(--final-frame-height) * 50/525);
        background-color: var(--off-white);
      }

      .text-stuff.department {
        top: 0px;
        margin: calc(var(--final-frame-height) * 20/525)
        calc(var(--final-frame-height) * 15/525);
        padding: calc(var(--final-frame-height) * 5/525)
        0px
        calc(var(--final-frame-height) * 5/525)
        0px;
      }

      .text-stuff.course-number {
        bottom: 0px;
        right: 0px;
        margin: calc(var(--final-frame-height) * 20/525)
        calc(var(--final-frame-height) * 15/525);
        padding: calc(var(--final-frame-height) * 5/525)
        0px
        calc(var(--final-frame-height) * 5/525)
        0px;
      }

      img {
        box-sizing: border-box;
        position: absolute;
        height: calc(var(--frame-height) * var(--multiplier));
        width: calc(var(--frame-width) * var(--multiplier));
        scale: 0.55 0.38;
        border-radius: calc(var(--final-frame-height) * 10/525);
      }

      img.placeholder-image-upper {
        bottom: calc(var(--final-frame-height) * 0.2);
      }

      img.placeholder-image-lower {
        top: calc(var(--final-frame-height) * 0.2);
        opacity: 20%;
        rotate: 180deg;
      }

      .course-name {
        box-sizing: border-box;
        padding: calc(var(--final-frame-height) * 10/525);
        position: absolute;
        height: var(--course-name-height);
        width: var(--course-name-width);
        left: calc((var(--final-frame-width) - var(--course-name-width))/2);
        top: calc((var(--final-frame-height) - var(--course-name-height))/2 +  calc(var(--final-frame-height) * 105/525));
        border-radius: calc(var(--final-frame-height) * 10/525);
        display: flex;
        text-align: center;
        justify-content: center;
        align-items: center;
        font-size: 2.75cqi; /* A new relative unit */
        overflow-wrap: break-word;
      }

      .emoji {
        cursor: help;
        position: absolute;
        font-size: calc(var(--final-frame-height) * 40/525);
        text-align: center;
        background-color: var(--off-white);
      }

      .emoji.seasons {
        right: 0px;
        height: auto;
        width: calc(var(--final-frame-height) * 50/525);
        margin: calc(var(--final-frame-height) * 20/525)
        calc(var(--final-frame-height) * 15/525);
        padding: calc(var(--final-frame-height) * 5/525) 
        0px 
        calc(var(--final-frame-height) * 5/525) 
        0px;
      }

      .emoji.seasons.fall {
        top: 0px;
      }

      .emoji.seasons.winter {
        top: calc(var(--final-frame-height) * 46/525);
      }

      .emoji.seasons.spring {
        top: calc(var(--final-frame-height) * 92/525);
      }

      .emoji.seasons.summer {
        top: calc(var(--final-frame-height) * 138/525);
      }

      .emoji.clusters {
        /* start with subclasses; work your way upward */
        color: var(--off-blue);
        line-height: 0.9;
        font-size: calc(var(--final-frame-height) * 40/525 + 0);
        height: auto;
        width: calc(var(--final-frame-height) * 50/525);
        margin: calc(var(--final-frame-height) * 20/525)
        calc(var(--final-frame-height) * 15/525);
        padding: 0px 0px 0px 0px;
      }

      .emoji.clusters.first-lower {
        left: 0px;
        bottom: 0px;
        padding: 0px 0px 0px 0px;
      }

      .emoji.clusters.second-upper {
        left: 0px;
        top: calc(var(--final-frame-height) * 235/525);
      }
      
    </style>

    <body>

      <div class="frame">
        <div class="fun-border"></div>
        <div class="text-stuff department" title="${department_abbreviation_0}">
        ${department_0}</div>
        <div class="text-stuff course-number" title="${requirement_0}">
        ${course_number_0}</div>
        <img class="placeholder-image-upper" src="https://drive.google.com/thumbnail?id=1iw-AmKWo2IERuqg_QVDrD3CQzBfUxB_T" alt="a great image">
        <img class="placeholder-image-lower" src="https://drive.google.com/thumbnail?id=1iw-AmKWo2IERuqg_QVDrD3CQzBfUxB_T" alt="a great image">
        <div class="emoji seasons fall" title="${autumn_0}">
          ${autumn_suit_0}</div>
        <div class="emoji seasons winter" title="${winter_0}">
          ${winter_suit_0}</div>
        <div class="emoji seasons spring" title="${spring_0}">
          ${spring_suit_0}</div>
        <div class="emoji seasons summer" title="${summer_0}">
          ${summer_suit_0}</div>
        <div class="emoji clusters first-lower" title="${cluster1_name_0}">
        ${cluster1_emoji_0}</div>
        <div class="emoji clusters second-upper" title="${cluster2_name_0}">
        ${cluster2_emoji_0}</div>
        <div class="course-name">
        ${class_title_0}</div>
      </div>

    </body>`

  }

}

customElements.define('course-card', CourseCard)