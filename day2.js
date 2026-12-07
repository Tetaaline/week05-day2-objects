// Part 1 — Single object

// 1. Profile object
const profile = {
  name: "Teta Aline",
  age: 21,
  city: "Kigali",
  skills: ["HTML", "CSS", "JavaScript"],
  social: {
    github: "https://github.com/Tetaaline",
    linkedin: "https://www.linkedin.com/in/teta-aline",
  },
  introduce() {
    return `Hi, I'm ${this.name} from ${this.city} and I know ${this.skills.join(", ")}.`
  },
}
console.log("1.", profile.introduce())

// 2. Add phone, update age, delete linkedin
profile.phone = "+250 788 000 000"
profile.age = 22
delete profile.social.linkedin
console.log("2. Updated profile:", profile)

// 3. Every key and value
console.log("3. Keys and values:")
Object.entries(profile).forEach(([key, value]) => console.log(key, "→", value))

// 4. Read a property with a variable key
const key = "city"
console.log("4. profile[key]:", profile[key])

// Part 2 — Array of objects

const cohort = [
  { id: 1, name: "Aline", scores: { html: 90, css: 85, js: 70 }, city: "Kigali" },
  { id: 2, name: "Eric", scores: { html: 70, css: 60, js: 88 }, city: "Huye" },
  { id: 3, name: "Grace", scores: { html: 95, css: 92, js: 94 }, city: "Kigali" },
  { id: 4, name: "Jean", scores: { html: 55, css: 65, js: 50 }, city: "Musanze" },
]

// 5. Average score of one student
function getAverage(student) {
  const scores = Object.values(student.scores)
  const total = scores.reduce((sum, score) => sum + score, 0)
  return Math.round(total / scores.length)
}
console.log("5. Aline's average:", getAverage(cohort[0]))

// 6. New array with an average for each student
const withAverages = cohort.map((student) => ({ ...student, average: getAverage(student) }))
console.log("6. With averages:", withAverages)
console.log("6. Original cohort has no average:", cohort[0].average)

// 7. Top student
const topStudent = withAverages.reduce((best, student) =>
  student.average > best.average ? student : best
)
console.log("7. Top student:", topStudent.name, topStudent.average)

// 8. Group students by city
const byCity = Object.groupBy(cohort, (student) => student.city)
console.log("8. Grouped by city:", byCity)

// 9. Lookup object of id → name
const nameById = Object.fromEntries(cohort.map((student) => [student.id, student.name]))
console.log("9. Lookup:", nameById)

// Part 3 — References

// 10. The reference bug
const sameStudent = cohort[0]
sameStudent.city = "Rubavu"
console.log("10. Original city changed too:", cohort[0].city)

// 11. Spread copy is only shallow
const spreadCopy = { ...cohort[0] }
spreadCopy.city = "Huye"
console.log("11. Original city kept:", cohort[0].city)
spreadCopy.scores.html = 10
console.log("11. But scores are shared, original html:", cohort[0].scores.html)

// 12. structuredClone makes a deep copy
const deepCopy = structuredClone(cohort[0])
deepCopy.scores.html = 100
console.log("12. Copy html:", deepCopy.scores.html, "| original html:", cohort[0].scores.html)

// 13. Return a new student with one score changed
function updateScore(student, subject, value) {
  return { ...student, scores: { ...student.scores, [subject]: value } }
}
const updatedStudent = updateScore(cohort[1], "css", 75)
console.log("13. Updated css:", updatedStudent.scores.css, "| original css:", cohort[1].scores.css)
