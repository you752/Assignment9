import User from "../../database/model/user.model.js";
import { generateHash, compareHash } from "../../common/utils/generateHash.js";
import { generateToken } from "../../common/utils/token.js";
import { encryptPhone } from "../../common/utils/encrypt.js";

// question 1

export const signup = async (userData) => {
  try {
    const { name, email, password, phone, age } = userData;
    const existEmail = await User.findOne({ email });
    if (existEmail) {
      return { message: "Email already exists" };
    }
    const hashedPassword = await generateHash(password);
    const encryptedPhone = encryptPhone(phone);
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      phone: encryptedPhone,
      age,
    });
    return {
      message: "User created successfully",
      user: newUser,
    };
  } catch (error) {
    return { message: error.message };
  }
};

// question 2

export const login = async (email, password) => {
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return { message: "Invalid email or password" };
    }
    const isPasswordValid = await compareHash(password, user.password);
    if (!isPasswordValid) {
      return { message: "Invalid email or password" };
    }
    const token = generateToken({
      userId: user._id,
    });
    return {
      message: "Login successful",
      token,
    };
  } catch (error) {
    return { message: error.message };
  }
};

// question 3

export const userUpdate = async (userId, updateData) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      return { message: "User not found" };
    }
    if (updateData.email && updateData.email !== user.email) {
      const emailExists = await User.findOne({
        email: updateData.email,
      });
      if (emailExists) {
        return {
          message: "Email already exists",
        };
      }
    }
    delete updateData.password;
    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
      runValidators: true,
    });
    return {
      message: "User updated successfully",
      user: updatedUser,
    };
  } catch (error) {
    return { message: error.message };
  }
};

// question 4

export const deleteUser = async (userId) => {
  try {
    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      return { message: "User not found" };
    }
    return {
      message: "User deleted successfully",
      user,
    };
  } catch (error) {
    return { message: error.message };
  }
};

// question 5

export const getUserByid = async (id) => {
  try {
    const user = await User.findById(id);
    if (!user) {
      return { message: "User not found" };
    }
    return {
      message: "User retrieved successfully",
      user,
    };
  } catch (error) {
    return { message: error.message };
  }
};
