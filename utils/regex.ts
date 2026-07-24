export const REGEX = {
  email: /^[a-zA-Z0-9._%+-]+@gmail\.com$/,

  phone: /^[6-9]\d{9}$/,

  password:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,

  name: /^[A-Za-z ]+$/,

  otp: /^\d{6}$/,

  pincode: /^[1-9][0-9]{5}$/,

  aadhaar: /^[2-9]{1}[0-9]{11}$/,

  pan: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,

  vehicleNumber: /^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/,
};
