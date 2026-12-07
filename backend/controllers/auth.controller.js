import User from "../models/user.model.js";

export const signup = async (req, res) => {
  const { email, password, username } = req.body;
  try {
    const user = new User({ email, password, username });
    await user.save();
    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  // Add login logic here
  res.send("login has been called");
};

export const logout = async (req, res) => {
  res.send("logout has been called");
};
