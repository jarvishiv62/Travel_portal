export const SITENAME = "Innovilla";
export const SITE_DESCRIPTION = "ERP : Innovilla";
export const APP_BUILD_NUMBER = "3.10.2"; // Manually update this on new builds
export const COMPANY_NAME = "INNOVILLA PRIVATE LIMITED"; // Manually update this on new builds
export const COMPANY_ADDRESS =
  "3rd, Ajay Building, Lohamandi Crossing, Maldahiya, Varanasi"; // Manually update this on new builds
export const COMPANY_STATE = "Uttar Pradesh"; // Manually update this on new builds
export const COMPANY_GSTIN = "09AAGCI5286B1ZI"; // Manually update this on new builds
export const COMPANY_AUTHORITY = "M Pandey"; // Manually update this on new builds
export const COMPANY_EMAIL = "info@innovilla.com"; // Manually update this on new builds

// server env
export const API_PATH = "http://localhost:8000/";

// local storage prefix
const LS_PREFIX = "Innovilla";
export const LS_USERID = LS_PREFIX + "_userid";
export const LS_USERNAME = LS_PREFIX + "_username";
export const LS_USERROLE = LS_PREFIX + "_userrole";
export const LS_USERTOKEN = LS_PREFIX + "_usertoken";

export const USERDATA = () => {
  if (typeof window !== "undefined") {
    return {
      userid: localStorage.getItem(LS_USERID),
      username: localStorage.getItem(LS_USERNAME),
      usertoken: localStorage.getItem(LS_USERTOKEN),
      userrole: localStorage.getItem(LS_USERROLE),
    };
  }

  return {
    userid: null,
    username: null,
    usertoken: null,
    userrole: null,
  };
};

// social media links
export const SOCIAL_FACEBOOK = "/";
export const SOCIAL_INSTAGRAM = "/";
export const SOCIAL_TWITTER = "/";
export const SOCIAL_LINKEDIN = "/";

export const USER_ROLES = [
  { id: "admin", name: "Admin" },
  { id: "user", name: "User" },
  { id: "manager", name: "Manager" },
];

export const STATES = [
  { id: "andhra-pradesh", name: "Andhra Pradesh" },
  { id: "arunachal-pradesh", name: "Arunachal Pradesh" },
  { id: "assam", name: "Assam" },
  { id: "bihar", name: "Bihar" },
  { id: "chhattisgarh", name: "Chhattisgarh" },
  { id: "goa", name: "Goa" },
  { id: "gujarat", name: "Gujarat" },
  { id: "haryana", name: "Haryana" },
  { id: "himachal-pradesh", name: "Himachal Pradesh" },
  { id: "jharkhand", name: "Jharkhand" },
  { id: "karnataka", name: "Karnataka" },
  { id: "kerala", name: "Kerala" },
  { id: "madhya-pradesh", name: "Madhya Pradesh" },
  { id: "maharashtra", name: "Maharashtra" },
  { id: "manipur", name: "Manipur" },
  { id: "meghalaya", name: "Meghalaya" },
  { id: "mizoram", name: "Mizoram" },
  { id: "nagaland", name: "Nagaland" },
  { id: "odisha", name: "Odisha" },
  { id: "punjab", name: "Punjab" },
  { id: "rajasthan", name: "Rajasthan" },
  { id: "sikkim", name: "Sikkim" },
  { id: "tamil-nadu", name: "Tamil Nadu" },
  { id: "telangana", name: "Telangana" },
  { id: "tripura", name: "Tripura" },
  { id: "uttar-pradesh", name: "Uttar Pradesh" },
  { id: "uttarakhand", name: "Uttarakhand" },
  { id: "west-bengal", name: "West Bengal" },
];

/**
 * Converts a given amount to words in Indian numbering system
 * @param {number|string} amount the amount to convert to words
 * @returns {string} the amount in words
 * @example
 * convertAmountToWords(123456)
 * // returns "One Lakh Twenty Three Thousand Four Hundred Fifty Six Rupees Only"
 */
export const amountToWords = (amount) => {
  const ones = [
    "",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",
    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen",
  ];
  const tens = [
    "",
    "",
    "Twenty",
    "Thirty",
    "Forty",
    "Fifty",
    "Sixty",
    "Seventy",
    "Eighty",
    "Ninety",
  ];

  const numToWords = (num) => {
    let word = "";
    if (num > 19) {
      word += tens[Math.floor(num / 10)] + " " + ones[num % 10];
    } else {
      word += ones[num];
    }
    return word.trim();
  };

  const convert = (num) => {
    if (num === 0) return "Zero";
    let result = "";

    const crore = Math.floor(num / 10000000);
    if (crore > 0) {
      result += convert(crore) + " Crore ";
      num %= 10000000;
    }

    const lakh = Math.floor(num / 100000);
    if (lakh > 0) {
      result += convert(lakh) + " Lakh ";
      num %= 100000;
    }

    const thousand = Math.floor(num / 1000);
    if (thousand > 0) {
      result += convert(thousand) + " Thousand ";
      num %= 1000;
    }

    const hundred = Math.floor(num / 100);
    if (hundred > 0) {
      result += convert(hundred) + " Hundred ";
      num %= 100;
    }

    if (num > 0) {
      if (result !== "") result += "and ";
      result += numToWords(num);
    }

    return result.trim();
  };

  // Split into rupees and paise
  amount = parseFloat(amount).toFixed(2);
  const [rupees, paise] = amount.split(".");

  let words = convert(parseInt(rupees)) + " Rupees";
  if (parseInt(paise) > 0) {
    words += " and " + convert(parseInt(paise)) + " Paise";
  }
  return words + " Only";
};

export const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  const day = date.getDate(); // no leading zero
  const month = date.toLocaleString("en-US", { month: "long" });
  const year = String(date.getFullYear()); // last 2 digits

  return `${day} ${month} ${year}`;
};
