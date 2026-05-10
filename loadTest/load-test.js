const axios = require("axios");

const URL = "http://localhost:3003/api/static/properties/medium";

// change this for each test: 5 / 10 / 20 / 100
// const USERS = 5;
// const USERS = 10;
// const USERS = 20;
const USERS = 100;


async function sendRequest() {
  const start = Date.now();

  try {
    await axios.get(URL);
    const end = Date.now();

    return end - start;

  } catch (err) {
    return null;
  }
}

async function runLoadTest() {

  const promises = [];

  // simulate concurrent users
  for (let i = 0; i < USERS; i++) {
    promises.push(sendRequest());
  }

  const results = await Promise.all(promises);

  const valid = results.filter(r => r !== null);

  const avg =
    valid.reduce((a, b) => a + b, 0) / valid.length;

  const max = Math.max(...valid);

  const errors = results.length - valid.length;

  console.log("================================");
  console.log("URL:", URL);
  console.log("USERS:", USERS);
  console.log("AVG RESPONSE TIME:", avg.toFixed(2), "ms");
  console.log("MAX RESPONSE TIME:", max, "ms");
  console.log("ERRORS:", errors);
  console.log("================================");
}

runLoadTest();