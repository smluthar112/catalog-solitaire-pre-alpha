// Special thanks to Nick Briz for the template

let state = {
  data: null,
  course: 0
}

async function loadCourseData () {
  let res = await fetch('data/historic.csv')
}