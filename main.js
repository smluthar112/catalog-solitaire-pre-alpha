// Special thanks to Nick Briz for the template

let state = {
  data: null,
  course: 0,
  theory: 0, 
  history: 0, 
  practice: 0, 
  elective: 0
}

import { requirement } from 'card-template/card-template.js'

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
  const course_num = obj['course_number']
  const card = nn.get('#my_name_is_course_card')
  card.set('course_number', 'course_num')
}

// Shuffle as an extension of randomClass()

nn.on('load', loadCourseData)
nn.get('#shuffler').on('click', randomClass)