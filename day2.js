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
