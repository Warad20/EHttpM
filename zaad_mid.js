Zaad.use(express.json());
const login = (req, res, next) => {
  console.log("frist middel ware");
  next();
};
Zaad.use(login);
Zaad.get("/", (req, res) => {
  res.send("hello dear user");
});
module.exports = login;
