mkdir notes-app
cd notes-app
npm init -y
npm install express mongoose dotenv bcryptjs jsonwebtoken
npm install nodemon --save-dev

mkdir config,controllers,models,middlewares,routes,utils
New-Item server.js,app.js,.env,config/db.js

-----------------\***\*\*\*\*\***\*\*\***\*\*\*\*\***-----------------\***\*\*\*\*\***\*\*\***\*\*\*\*\***

first .env setup
then Config(db.js) setup
then Server(server.js) setup
then Express(app.js) setup

then models/userModel.js (Creating schema for register)
then controllers.authControllers.js (LOGIC FOR REGISTER) (Get user data from req.body --> Hash password --> Create user in DB --> Create token --> Response)
then routes/authRoutes.js (Routing controller when the urls contains register, call authController.js)
then link authRoutes in app.js(to whenever the url contains base url format, call authRoutes from here)
so, basically first app.js calls it looks for base url so it calls for authRoutes and then authRoutes contains register na it calls authController

[[[app.js looks for base URL → sends request to authRoutes → authRoutes matches /register → calls authController]]]

server.js starts server
↓
app.js receives request
↓
app.js checks base route "/api/v1/auth"
↓
sends request to authRoutes.js
↓
authRoutes checks "/register"
↓
calls authController.register
↓
controller creates user + token
↓
response sent back
