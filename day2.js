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
