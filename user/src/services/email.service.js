const transporter = require('../config/email')
const crypto = require("crypto");
const otpStore = new Map();

exports.sendVerificationEmail = async (email) => {
    try {
        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: email,
            subject: "Verification  Successful",
            html: `
                <div style="max-width: 600px; margin: auto; padding: 20px; 
                            font-family: Arial, sans-serif; color: #011F1D; 
                            border: 1px solid #045C58; border-radius: 10px; 
                            background: #B5E0DE; text-align: center;">
                    
                    <h2 style="color: #ff6600;">Welcome to Our Platform! 🎉</h2>
                    
                    <p style="font-size: 16px;">
                        Thank you for signing up! Now You can access to the system by enter usrename and password
                     </p>
                 
                    <p style="margin-top: 20px; font-size: 14px; color: #777;">
                        If you didn't create this account, you can ignore this email.
                    </p>
    
                    <footer style="margin-top: 30px; font-size: 12px; color: #999;">
                        &copy; 2025 Your Company. All rights reserved.
                    </footer>
                </div>
            `
        });
    } catch (error) {
        console.error("Error sending email:", error);
    }
};


exports.sendOtp = async (email) => {
    try {
        const otp = crypto.randomInt(100000, 999999).toString();
        otpStore.set(email, { otp, expiresAt: Date.now() + 5 * 60 * 1000 });
        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: email,
            subject: "Password Reset OTP",
            text: `Your OTP for password reset is: ${otp}. It will expire in 5 minutes.`,
        });

    } catch (error) {
        console.error("Error sending email:", error);
    }
}


exports.sendVerificationCode = async (email) => {
    try {
        const otp = crypto.randomInt(100000, 999999).toString();
        otpStore.set(email, { otp, expiresAt: Date.now() + 5 * 60 * 1000 });
        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: email,
            subject: "Verify OTP",
            html: `
                <div style="max-width: 600px; margin: auto; padding: 20px; 
                            font-family: Arial, sans-serif; color: #011F1D; 
                            border: 1px solid #045C58; border-radius: 10px; 
                            background: #B5E0DE; text-align: center;">
                    
                    <h2 style="color: #ff6600;">Welcome to Our Platform! 🎉</h2>
                    
                    <p style="font-size: 16px;">
                        Thank you for signing up! Please verify your email address by verify OTP
                    </p>
    
                    <p  
                        style="display: inline-block; margin-top: 20px; padding: 12px 24px; 
                               font-size: 18px; color: #fff; background: #39ADA8; 
                               text-decoration: none; border-radius: 6px; font-weight: bold;">
                               ${otp}
                    </p>
    
                    <p style="margin-top: 20px; font-size: 14px; color: #777;">
                        If you didn't create this account, you can ignore this email.
                    </p>
    
                    <footer style="margin-top: 30px; font-size: 12px; color: #999;">
                        &copy; 2025 AuraSync. All rights reserved.
                    </footer>
                </div>
            `
        });
    } catch (error) {
        console.error("Error sending email:", error);
    }
}

exports.verifyOtp = async (email, otp) => {
    const storedOtp = otpStore.get(email);
    return storedOtp && storedOtp.otp === otp && storedOtp.expiresAt > Date.now();
}

