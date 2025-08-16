const User = require('../models/user.model');
const { Op } = require('sequelize');

exports.createUser = async (userData) => {
    try {
        const user = await User.findOne({
            where: {
                [Op.or]: [
                    { username: userData.username },
                    { email: userData.email }
                ]
            }
        });

        if (user) {
            throw new Error('User with this username or email already exists');
        }

        const newUser = await User.create(userData);
        return { success: true, user: newUser };
    } catch (error) {
        console.error('Error in createUser:', error);
        return { success: false, error: error.message };
    }
};

exports.loginUser = async (username) => {
    try {
        const user = await User.findOne({ where: { username } });
        if (!user) {
            throw new Error('User not found');
        }
        return { success: true, user };
    } catch (error) {
        console.error('Error in loginUser:', error);
        return { success: false, error: error.message };
    }
};

exports.verifyEmail = async (email) => {
    try {
        const user = await User.findOne({ where: { email } });
        if (!user) {
            throw new Error('Email not found');
        }
        return { success: true, user };
    } catch (error) {
        console.error('Error in verifyEmail:', error);
        return { success: false, error: error.message };
    }
};

exports.updateUserStatus = async (email) => {
    try {
        const [affectedCount] = await User.update(
            { status: "active" },
            { where: { email } }
        );

        if (affectedCount === 0) {
            throw new Error('No user found with this email');
        }

        return { success: true, affectedCount };
    } catch (error) {
        console.error('Error in updateUserStatus:', error);
        return { success: false, error: error.message };
    }
};

exports.resetPassword = async (email, password) => {
    try {
        const [affectedCount] = await User.update(
            { password },
            { where: { email } }
        );

        if (affectedCount === 0) {
            throw new Error('No user found with this email');
        }

        return { success: true, affectedCount };
    } catch (error) {
        console.error('Error in resetPassword:', error);
        return { success: false, error: error.message };
    }
};

exports.getAllUnverifiedOrganizers = async (page, limit) => {
    try {
        const offset = (page - 1) * limit;
        const { count, rows: organizers } = await User.findAndCountAll({
            where: {
                role: 'organizer',
                status: 'pending'
            },
            limit,
            offset
        });

        if (organizers.length === 0) {
            throw new Error('No unverified organizers found');
        }

        return {
            success: true,
            organizers,
            pagination: {
                total: count,
                page,
                totalPages: Math.ceil(count / limit)
            }
        };
    } catch (error) {
        console.error('Error in getAllUnverifiedOrganizers:', error);
        return { success: false, error: error.message };
    }
};

exports.getAllCoordinators = async (page, limit) => {
    try {
        const offset = (page - 1) * limit;

        const { count, rows: coordinators } = await User.findAndCountAll({
            where: {
                role: 'coordinator',
         
            },
            limit,
            offset
        });

        if (coordinators.length === 0) {
            throw new Error('No coordinators found');
        }

        return {
            success: true,
            coordinators,
            pagination: {
                total: count,
                page,
                totalPages: Math.ceil(count / limit)
            }
        };
    } catch (error) {
        console.error('Error in getAllCoordinators:', error);
        return { success: false, error: error.message };
    }
}

exports.getAllUsers= async (page, limit) => {
    try {
        const offset = (page - 1) * limit;

        const { count, rows: users } = await User.findAndCountAll({
            where: {
                role: ['attendee', 'organizer']
            },
            limit,
            offset
        });

        if (users.length === 0) {
            throw new Error('No users found');
        }    

        return {
            success: true,
            users,
            pagination: {
                total: count,
                page,
                totalPages: Math.ceil(count / limit)
            }
        };
    } catch (error) {
        console.error('Error in getAllUsers:', error);
        return { success: false, error: error.message };
    }
}

exports.searchUsers = async (username, page, limit) => {
    try {
        const offset = (page - 1) * limit;  

        const { count, rows: users } = await User.findAndCountAll({
            where: {
                username: {
                    [Op.like]: `%${username}%`
                }
            },
            limit,
            offset
        });

        if (users.length === 0) {
            throw new Error('No users found');
        }

        return {
            success: true,
            users,
            pagination: {
                total: count,
                page,
                totalPages: Math.ceil(count / limit)
            }
        };
    } catch (error) {
        console.error('Error in searchUsers:', error);
        return { success: false, error: error.message };
    }
}