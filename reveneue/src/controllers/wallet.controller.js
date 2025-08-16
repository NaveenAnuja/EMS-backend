const walletService = require("../services/wallet.service");


exports.getWallets = async (req, res) => {
  try {
    const organizerUserName = req.params.organizerUserName;
    const { page = 1, limit = 10 } = req.query;
    const wallets = await walletService.getWallets(page, limit,organizerUserName);
    res.status(200).json(wallets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addWallet = async (req, res) => {
  try {
    const { payer,organizerUserName, eventName, total } = req.body;

    if (!payer ||!organizerUserName || !eventName || !total) {
      return res.status(400).json({ error: "payer, eventName and total are required" });
    }

    const newWallet = await walletService.addWallet({ payer, organizerUserName,eventName, total });
    res.status(201).json(newWallet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
