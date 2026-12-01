// Special thanks to Nick Briz for the template

let state = {
  data: null,
  course: 0,
  theory: 0,
  history: 0,
  practice: 0,
  elective: 0
}

// import { requirement } from 'card-template/card-template.js'

async function loadCourseData () {
  let res = await fetch('SanaiyaWentMADD-PostEditing.csv')
  let csv = await res.text()
  state.data = nn.parse(csv)
}

function randomClass () {
  const r = nn.randomInt(state.data.length)
  state.course = r
  const obj = state.data[r]
  console.log(r, obj)
  const please_work = obj['class title']
  const card = nn.get('#sanaiya')
  card.set('class_title', please_work)
}

// Shuffle as an extension of randomClass()

nn.on('load', loadCourseData)
nn.get('#shuffler').on('click', randomClass)

//from the csv...
//course_number,class_title,department,department_abbreviation,autumn,winter,spring,summer,requirement,cluster1_name,cluster2_name,cluster1_emoji,cluster2_emoji,autumn_suit,winter_suit,spring_suit,summer_suit

//from the index.html...
//and all javascript variables are this plus _0 appendage
/*
 id="my_name_is_course_card"
      course_number="00000"
      class_title="Placeholder Class Title"
      department="????"
      department_abbreviation="placeholder tooltip"
      autumn="placeholder tooltip"
      winter="placeholder tooltip"
      spring="placeholder tooltip"
      summer="placeholder tooltip"
      requirement="placeholder tooltip"
      cluster1_name="placeholder tooltip"
      cluster2_name=""
      cluster1_emoji=""
      cluster2_emoji=""
      autumn_suit="."
      winter_suit="."
      spring_suit="."
      summer_suit=".">
*/