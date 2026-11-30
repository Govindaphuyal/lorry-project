// const express=require("express");
// const app=express();
// const cors = require("cors");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const dotenv = require("dotenv");
// const auth=require("./middleware/auth")

// dotenv.config(); // MUST BE FIRST

// const connectDB=require("./config/Connect");
// connectDB();
// const Driver=require("./config/model/driverSchema");
// const User=require("./config/model/lorrySchema")
// const Register=require("./config/model/Register")
// const port=process.env.PORT||3000;
// // app.use(express.static("public"));
// app.use(express.static("public"));
// app.use(express.urlencoded({ extended: true }));    
// app.set("view engine","ejs");
// app.use(express.json());
// app.use(cors({
//   origin: "http://localhost:5173"
// }));
// app.get("/",async(req,res)=>{

//     res.render("adddriver");
// });
// app.post("/lorry", auth, async (req, res) => {
//   try {
//     console.log(req.body);

//     const {
//       name,
//       phone,
//       licenseNo,
//       experience,
//       status,
//       deliveries,
//     } = req.body;

//     const driver = await Driver.create({
//       name,
//       phone,
//       licenseNo,
//       experience,
//       status,
//       deliveries,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Driver created successfully",

//     });
//   } catch (error) {
//     console.error(error);

//     res.status(500).json({
//       success: false,
//       message: "Error creating driver",
//       error: error.message,
//     });
//   }
// });
// app.get("/api/driver", async(req, res) => {
//   const drivers = await Driver.find();

//   res.json({
//     message: "Driver fetched successfully",
//     data: drivers,
//   });
// });
// app.get('/customer',async(req,res)=>{
// res.render('user')
// })
// app.post('/customer',(req,res)=>{
// const { name, email, phone, from, to } = req.body; 
//  const user=User.create({
// name:name,
// email:email,
// phone:phone,
// from:from,
// to:to
//   })
//   user.save();
// })
// app.get('/api/user',async(req,res)=>{
// const users = await User.find();

//   res.json({
//     message: "Driver fetched successfully",
//     data: users,
//   });
// })
// app.post("/register", async (req, res) => {
//     try {
//         const { name, email, phone, password } = req.body;

//         // Check if email already exists
//         const existingUser = await Register.findOne({ email });

//         if (existingUser) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Email already exists"
//             });
//         }

//         // Hash password
//         const hashedPassword = await bcrypt.hash(password, 10);

//         // Create user
//         const register = await Register.create({
//             name,
//             email,
//             phone,
//             password: hashedPassword
//         });

//         // Generate JWT
//         const token = jwt.sign(
//             {
//                 id: register._id,
//                 email: register.email
//             },
//             process.env.JWT_SECRET || "secret",
//             {
//                 expiresIn: "7d"
//             }
//         );
// console.log("token",token)
//         res.status(201).json({
//             success: true,
//             message: "Registration successful",
//             token
//         });

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({
//             success: false,
//             message: "Server Error"
//         });
//     }
// });
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcrypt");

// app.post("/login", async (req, res) => {
//   try {
//     console.log(req.body);

//     const { email, password } = req.body;

//     if (!email || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "Email and Password are required",
//       });
//     }

//     const login = await Register.findOne({ email });

//     if (!login) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid Email or Password",
//       });
//     }

//     const match = await bcrypt.compare(password, login.password);

//     if (!match) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid Email or Password",
//       });
//     }

//     const token = jwt.sign(
//       {
//         id: login._id,
//         email: login.email,
//       },
//       process.env.JWT_SECRET || "secret",
//       {
//         expiresIn: "1d",
//       }
//     );

//     return res.status(200).json({
//       success: true,
//       message: "Login Successful",
//       token
     
//     });
//   } catch (err) {
//     console.log(err);

//     return res.status(500).json({
//       success: false,
//       message: "Server Error",
//     });
//   }
// });
// app.listen(port,()=>{
//     console.log(`Server is running on port ${port}`);
// });
const express = require("express");
const app = express();
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/Connect");
connectDB();

const auth = require("./middleware/auth");
const Driver = require("./config/model/driverSchema");
const User = require("./config/model/lorrySchema");
const Register = require("./config/model/Register");

const port = process.env.PORT || 5000;

// Middleware
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");

app.use(
  cors()
);

// ================= HOME =================

app.get("/", (req, res) => {
  res.render("adddriver");
});

// ================= DRIVER =================

app.post("/lorry", auth, async (req, res) => {
  try {
    const {
      name,
      phone,
      licenseNo,
      experience,
      status,
      deliveries,
    } = req.body;

    const driver = await Driver.create({
      name,
      phone,
      licenseNo,
      experience,
      status,
      deliveries,
    });

    res.status(201).json({
      success: true,
      message: "Driver created successfully",
      driver,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

app.get("/api/driver", async (req, res) => {
  try {
    const drivers = await Driver.find();

    res.json({
      success: true,
      data: drivers,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// ================= CUSTOMER =================

app.get("/customer", (req, res) => {
  res.render("user");
});

app.post("/customer", async (req, res) => {
  try {
    const { name, email, phone, from, to } = req.body;

    const user = await User.create({
      name,
      email,
      phone,
      from,
      to,
    });

    res.status(201).json({
      success: true,
      message: "Customer Added Successfully",
      user,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

app.get("/api/user", async (req, res) => {
  try {
    const users = await User.find();

    res.json({
      success: true,
      data: users,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// ================= REGISTER =================

app.post("/api/register", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingUser = await Register.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const register = await Register.create({
      name,
      email,
      phone,
      password: hashedPassword,
    });

    const token = jwt.sign(
      {
        id: register._id,
        email: register.email,
      },
      process.env.JWT_SECRET || "secret",
      {
        expiresIn: "7d",
      }
    );

    res.status(201).json({
      success: true,
      message: "Registration Successful",
      token,
      user: {
        id: register._id,
        name: register.name,
        email: register.email,
      },
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// ================= LOGIN =================

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password are required",
      });
    }

    const login = await Register.findOne({ email });

    if (!login) {
      return res.status(400).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }

    const isMatch = await bcrypt.compare(password, login.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }

    const token = jwt.sign(
      {
        id: login._id,
        email: login.email,
      },
      process.env.JWT_SECRET || "secret",
      {
        expiresIn: "1d",
      }
    );

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
     
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// ================= PROFILE (Protected Route) =================

app.get("/profile", auth, async (req, res) => {
  try {
    const user = await Register.findById(req.user.id).select("-password");

    res.json({
      success: true,
      user,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// ================= START SERVER =================

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});