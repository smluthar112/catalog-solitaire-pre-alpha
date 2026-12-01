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
  // +1 or -1 to go forward or back
  const r = nn.randomInt(state.data.length)
  state.course = r
  const obj = state.data[r]
  console.log(r, obj)


  //a loop would be good here
  const card = nn.get('#sanaiya')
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
  const q1_emoji = obj['autumn suit']
  card.set('autumn_suit', q1_emoji)

  const q2 = obj['winter']
  card.set('winter', q2)
  const q2_emoji = obj['winter suit']
  card.set('winter_suit', q2_emoji)

  const q3 = obj['spring']
  card.set('spring', q3)
  const q3_emoji = obj['spring suit']
  card.set('spring_suit', q3_emoji)

  const q4 = obj['summer']
  card.set('summer', q4)
  const q4_emoji = obj['summer suit']
  card.set('summer_suit', q4_emoji)

  const c1 = obj['cluster1 name']
  card.set('cluster1_name', c1)
  const c1_emoji = obj['cluster1 emoji']
  card.set('cluster1_emoji', c1_emoji)

  const req = obj['requirement']
  card.set('requirement', req)
}

function clickOnYeah () {
  // get an attribute from html, then do an if-then
  which = nn.get('#sanaiya').getAttribute('requirement')

  if (which === "Theory OR Elective") {
    state.theory += 1
    nn.get('#theory_points').content(state.theory)
  }

  if (which === "History OR Elective") {
    state.history += 1
    nn.get('#history_points').content(state.history)
  }

  if (which === "Practice OR Elective") {
    state.practice += 1
    nn.get('#practice_points').content(state.practice)
  }

  if (which === "Elective") {
    state.elective += 1
    nn.get('#elective_points').content(state.elective)
  }

  randomClass()
}

function clickOnNoOrMaybe (){
  randomClass()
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