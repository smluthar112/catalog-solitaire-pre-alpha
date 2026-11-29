// Special thanks to Nick Briz for the template

let state = {
  data: null,
  course: 0
}

async function loadCourseData () {
  let res = await fetch('SanaiyaWentMADD-PostEditing.csv')
  let csv = await res.text() 
  state.data = nn.parse(csv)
}

nn.on('load', loadCourseData)