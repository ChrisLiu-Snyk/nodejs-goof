
var express = require('express')
var typeorm = require("typeorm");

var router = express.Router()
module.exports = router

router.get('/', async (req, res, next) => {

  const mongoConnection = typeorm.getConnection('mysql')
  const repo = mongoConnection.getRepository("Users")

  // hard-coded getting account id of 1
  // as a rpelacement to getting this from the session and such
  // (just imagine that we implemented auth, etc)
  const results = await repo.find({ id: 1 })

  // Log Object's where property for debug reasons:
  console.log('The Object.where property is set to: ', {}.where)
  console.log(results)

  return res.json(results)

})

// DEMO ONLY: intentionally vulnerable to SQL Injection
// Example: /users/search?name=Liran
// Injection: /users/search?name=' OR '1'='1
router.get('/search', async (req, res, next) => {
  try {
    const mysqlConnection = typeorm.getConnection('mysql')
    const name = req.query.name || ''

    // User input is concatenated directly into the SQL string
    const query = "SELECT id, name, address, role FROM Users WHERE name = '" + name + "'"
    console.log('Running query: ', query)

    const results = await mysqlConnection.query(query)
    return res.json(results)
  } catch (err) {
    next(err)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const mongoConnection = typeorm.getConnection('mysql')
    const repo = mongoConnection.getRepository("Users")

    const user = {}
    user.name = req.body.name
    user.address = req.body.address
    user.role = req.body.role

    const savedRecord = await repo.save(user)
    console.log("Post has been saved: ", savedRecord)
    return res.sendStatus(200)

  } catch (err) {
    console.error(err)
    console.log({}.where)
    next();
  }
})