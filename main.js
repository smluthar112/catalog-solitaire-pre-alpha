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
  let res = await fetch('data/SanaiyaWentMADD-PostEditing.csv')
  // RELATIVE PATHS MATTER
  let csv = await res.text()
  state.data = nn.parse(csv)
}

function randomClass () {
  const r = nn.randomInt(state.data.length)
  state.course = r
  const obj = state.data[r]
  console.log(r, obj)
  const card = nn.get('#sanaiya')
  
  //a loop would be good here
  const cn = obj['course number'] // csv column name
  card.set('course_number', cn) // html attribute, js variable
  const ct = obj['class title']
  card.set('class_title', ct)
  const d = obj['department']
  card.set('department', d)
  const da = obj['department abbreviation']
  card.set('department_abbreviation', da)
  const q1 = obj['autumn']
  card.set('autumn', q1)
}

function clickOnYeah () {
  state.theory += 1
  nn.get('#theory_points').content(state.theory)
  state.history += 1
  nn.get('#history_points').content(state.history)
  state.practice += 1
  nn.get('#practice_points').content(state.practice)
  state.elective += 1
  nn.get('#elective_points').content(state.elective)
}

// Shuffle as an extension of randomClass()

nn.on('load', loadCourseData)

//from the csv...
//course number,class title,department,department abbreviation,autumn,winter,spring,summer,requirement,cluster1 name,cluster2 name,cluster1 emoji,cluster2 emoji,autumn suit,winter suit,spring suit,summer suit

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