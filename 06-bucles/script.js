for (let count = 0; count <= 50; count++) {
  console.log("count ", count);
}

const users = ["Miguel", "Alberto", "Maria", "Lucia"];

for (let count = 0; count <= users.length - 1; count++) {
  console.log("Users: ", users[count]);
}

for (const user of users) {
  console.log("user", user);
}

const userInfo = {
  name: "Martin",
  lastname: "Albertini",
  age: 45,
  status: "single",
};

//recorrer un json
for (const el in userInfo) {
  console.log("el", el);
  console.log(el, userInfo[el]);
}

for (const prop of Object.keys(userInfo)) {
  console.log(prop);
}
