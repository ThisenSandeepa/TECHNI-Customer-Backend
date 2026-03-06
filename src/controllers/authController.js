exports.sendOTP = async (req, res) => {
  const { phone } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000);

  console.log(`OTP for ${phone}: ${otp}`);

  res.json({
    message: 'OTP sent',
    otp,
  });
};

exports.verifyOTP = async (req, res) => {
  res.json({
    message: 'OTP verified',
  });
};
