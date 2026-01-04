const { resolve } = require("node:path");
const fs = require("node:fs");
const { readFileSync, writeFileSync } = require("node:fs");
const express = require("express");
const app = express();

const port = 3000;

app.listen(port, () => {
  console.log(` app is running on port${port}`);
});

app.use(express.json());

// Q1
app.post("/user", (req, res, next) => {
  let data = JSON.parse(
    readFileSync(resolve("./users.json"), { encoding: "utf-8" })
  );
  const { email, name, age, id } = req.body;
  const emailExist = data.find((user) => {
    return user.email == email;
  });
  if (emailExist) {
    return res.status(409).json({ msg: "email already exist" });
  } else {
    data.push({ name, age, email, id });
    writeFileSync(resolve("./users.json"), JSON.stringify(data), {
      encoding: "utf-8",
    });
    return res.status(201).json({ msg: "done" });
  }
});

// Q2
app.patch("/user/:id", (req, res, next) => {
  let data = JSON.parse(
    readFileSync(resolve("./users.json"), { encoding: "utf-8" })
  );

  const { id } = req.params;
  const { age, email, name } = req.body;

  const user = data.find((user) => {
    return user.id == id;
  });
  console.log(user);

  if (!user) {
    return res.status(404).json({ msg: "user id not found" });
  } else {
    if (age) {
      user.age = age;
    }
    if (name) {
      user.name = name;
    }
    if (email) {
      const emailExist = data.find((user) => {
        return user.email == email;
      });
      if (emailExist) {
        return res.status(409).json({ msg: "email already exist" });
      }
      user.email = email;
    }
    writeFileSync(resolve("./users.json"), JSON.stringify(data), {
      encoding: "utf-8",
    });
    return res.status(200).json({ msg: "user updated successfully" });
  }
});

// Q3
app.delete("/user/:id", deleteUser);
app.delete("/user", deleteUser);
function deleteUser(req, res, next) {
  let data = JSON.parse(
    readFileSync(resolve("./users.json"), { encoding: "utf-8" })
  );
  const id = req.params.id || req.body.id;

  const userIndex = data.findIndex((user) => {
    return user.id == id;
  });
  if (userIndex == -1) {
    return res.status(404).json({ msg: "user id not found" });
  }
  data.splice(userIndex, 1);
  writeFileSync(resolve("./users.json"), JSON.stringify(data), {
    encoding: "utf-8",
  });
  return res.status(200).json({ msg: "user deleted successfully" });
}

// Q4
app.get("/user/getByName/name", (req, res, next) => {
  let data = JSON.parse(
    readFileSync(resolve("./users.json"), { encoding: "utf-8" })
  );
  const { name } = req.query;
  let user = data.find((user) => {
    return user.name == name;
  });
  if (!user) {
    return res.status(404).json({ msg: "user name not found" });
  }
  return res.status(200).json({ msg: "done", user });
});

// Q5
app.get("/user", (req, res, next) => {
  let data = JSON.parse(
    readFileSync(resolve("./users.json"), { encoding: "utf-8" })
  );
  return res.status(200).json({ msg: "done", users: data });
});

// Q6
app.get("/user/filter", (req, res, next) => {
  let data = JSON.parse(
    readFileSync(resolve("./users.json"), { encoding: "utf-8" })
  );
  const { minAge } = req.query;
  let users = data.filter((user) => {
    return user.age > minAge;
  });
  if (users.length < 1) {
    return res.status(404).json({
      msg: "no user found",
    });
  }
  return res.status(200).json({
    msg: "done",
    users,
  });
});

// Q7
app.get("/user/:id", (req, res, next) => {
  let data = JSON.parse(
    readFileSync(resolve("./users.json"), { encoding: "utf-8" })
  );
  const { id } = req.params;
  const user = data.find((user) => {
    return user.id == id;
  });
  if (!user) {
    return res.status(404).json({
      msg: "user not found",
    });
  }
  return res.status(200).json({
    msg: "done",
    user,
  });
});

app.use("{/*demo}", (req, res, next) => {
  res.status(404).json({ msg: "page not found" });
});
