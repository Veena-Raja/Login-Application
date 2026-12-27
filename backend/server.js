require("dotenv").config();

const cors=require("cors");
const express= require("express");
const bcrypt=require("bcryptjs");

const app=express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://login-application-mocha.vercel.app"
    ]
}));

app.use(express.json());


const users=[];

app.post("/signup",async(req,res) => {
    try{
        const{name,email,password}=req.body;

        if(!name|| !email || !password) {
            return res.status(400).json({
                message:"Please fill all fields"
            });
        }

        const existingUser=users.find(
            user => user.email===email
        );

        if(existingUser) {
            return res.status(400).json({
                message:"Email already registered, Please login."

            }
        )

    }

    //Hash the password
    const hashedPassword = await bcrypt.hash(password,10);
    
    
    //Store user in memory
    users.push({
        name,
        email,
        password:hashedPassword
    })

    return res.status(201).json({
        message: "Registration successful. Please login."
    })
} catch(error) {
    console.error("Signup error:",error);

    return res.status(500).json({
        message:"Something went wrong during signup"

    })
}

})


app.post("/login",async(req,res) => {
      try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please enter email and password"
            });
        }



        // Find registered user
        const user = users.find(
            user => user.email === email
        );

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Compare entered password with hashed password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        return res.status(200).json({
            message: "Login successful",
            name: user.name
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Something went wrong during login"
        });
    }
});

app.get("/",(req,res) => {
    res.send("Welcome to Home page");
})


const PORT=process.env.PORT||5000;

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});