const userService = require('../services/user.service')
const emailService = require('../services/email.service')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.JWT_SECRET;
const UserRole = require('../enums/userRole');

const authenticateUser = async (username, password) => {
  const result = await userService.loginUser(username);


  if (!result.success) {
    return null;
  }

  const user = result.user;

  if (user.status === "pending") {
    return "User is not verified";
  }

  const hashedPassword = user.password;
  const isPasswordValid = bcrypt.compareSync(password, hashedPassword);

  if (!isPasswordValid) {
    return "Password Incorrect";
  }

  return user;
};

exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const user = await authenticateUser(username, password);
    const error = new Error();

    if (user === "Password Incorrect") {
      error.statusCode = 401;
      error.message = "Password Incorrect";
      throw error;
    } else if (user === "User is not verified") {
      error.statusCode = 403;
      error.message = "User is not verified";
      throw error;
    } else if (!user) {
      error.statusCode = 404;
      error.message = 'User not found';
      throw error;
    }

    const token = jwt.sign(
      { username: user.username, role: user.role },
      SECRET_KEY,
      { expiresIn: '1h' }
    );

    res.json({ message: 'Authentication successful', token });
  } catch (error) {
    next(error);
  }
};

exports.createUser = async (req, res, next) => {

  try {
    const { username, firstname, email, password, phonenumber, role } = req.body;
    const hasehdPassword = bcrypt.hashSync(password, 10);

    const userData = {
      username: username,
      firstname: firstname,
      email: email,
      password: hasehdPassword,
      phonenumber: phonenumber,
      role: role,
      status: role === UserRole.CORDINATOR ? "active" : "pending",
    }

    const response = await userService.createUser(userData);

    if (!response.success) {
      const error = new Error(response.error || "User creation failed");
      error.statusCode = 400;
      throw error;
    }

    switch (role) {
      case UserRole.CORDINATOR:
        return res.status(201).json({ message: 'Coordinator created successfully' });
      case UserRole.ORGANAIZER:
        return res.status(201).json({ message: 'Organizer created successfully' });
      default:
        await emailService.sendVerificationCode(email);
        return res.status(201).json({ message: 'User created successfully. Verification email sent.', user: response });
    }
  } catch (error) {
    next(error);
  }

}

exports.approveOrganizer = async (req, res) => {
  const { email } = req.body;
  try {
    await emailService.sendVerificationEmail(email);
    await userService.updateUserStatus(email);
    res.json({ message: 'email sent successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send email', details: error.message });
  }
}

exports.protectedPath = async (req, res) => {
  res.json({ message: 'You have access to the protected route!' });

}


exports.sendOtp = async (req, res, next) => {
  const { email } = req.body;
  try {
    const isVerified = await userService.verifyEmail(email);
    console.log(isVerified);

    if (!isVerified.success) {
      const error = new Error("Sign Up first");
      error.statusCode = 400;
      throw error;
    }

    await emailService.sendOtp(email);
    res.json({ message: "OTP sent successfully!" });
  } catch (error) {
    next(error);

  }
}

exports.veryfyEmail = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const isVerified = await emailService.verifyOtp(email, otp);
    if (!isVerified) {
      const error = new Error();
      error.statusCode = 400;
      error.message = "Invalid or expired OTP";
      throw error;

    }
    await userService.updateUserStatus(email);
    res.json({ message: "OTP verified! " });

  } catch (error) {
    next(error)

  }

}

exports.veryfyOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const isVerified = await emailService.verifyOtp(email, otp);
    if (!isVerified) {
      const error = new Error();
      error.statusCode = 400;
      error.message = "Invalid or expired OTP";
      throw error;
    }
    res.json({ message: "OTP verified! Proceed to reset password." });
  } catch (error) {
    next(error);
  }

}

exports.resetPassword = async (req, res) => {
  const { email, newPassword } = req.body;
  try {
    const hasehdPassword = bcrypt.hashSync(newPassword, 10);
    await userService.resetPassword(email, hasehdPassword);
    res.json({ message: "Password reset successfully!" });
  } catch (error) {
    res.status(500).json({ error: "Failed to reset password", details: error.message });
  }
}

exports.getAllUnverifiedOrganizers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    res.status(200).json(await userService.getAllUnverifiedOrganizers(page, limit));
  } catch (error) {
    res.status(500).json({ error: "Failed to get Organizrs", details: error.message });
  }
}

exports.getAllCoordinators = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    res.status(200).json(await userService.getAllCoordinators(page, limit));
  } catch (error) {
    res.status(500).json({ error: "Failed to get Coordinators", details: error.message });
  }
}

exports.getAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    res.status(200).json(await userService.getAllUsers(page, limit));
  } catch (error) {
    res.status(500).json({ error: "Failed to get Users", details: error.message });
  }
}

exports.searchUsers = async (req, res) => {
  try {
    const { username = "", page = 1, limit = 10 } = req.query;
    res.status(200).json(await userService.searchUsers(username, parseInt(page), parseInt(limit)));
  } catch (error) {
    res.status(500).json({ error: "Failed to search Users", details: error.message });
  }
}

exports.getCurrentUser = async (req, res) => {
  try {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, SECRET_KEY);
    res.json(decoded);
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};