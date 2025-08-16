const Wallet = require("../models/wallet.model");

exports.getWallets = async (page, limit,organizerUserName) => {
  try {
    const offset = (page - 1) * limit;
    const { count, rows } = await Wallet.findAndCountAll({
      where: {
        organizerUserName
      },
      offset: parseInt(offset),
      limit: parseInt(limit),
      //order: [['date', 'DESC'], ['time', 'DESC']]
    });

    return {
      totalItems: count,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      data: rows
    };
  } catch (error) {
    console.error('Error in finding wallets:', error);
    throw error;
  }
};

exports.addWallet = async ({ payer,organizerUserName, eventName, total }) => {
  try {
    const now = new Date();

    return await Wallet.create({
      payer,
      organizerUserName,
      eventName,
      time: now.toTimeString().split(' ')[0],
      date: now.toISOString().split('T')[0],
      total
    });
  } catch (error) {
    console.error('Error in adding wallet:', error);
    throw error;
  }
};

