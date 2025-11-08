// Validation utility functions will be implemented here

// utils/validation.js
export const validateBookingForm = (bookingDetails, setErrors) => {
  const newErrors = {};

  if (!bookingDetails.pickup?.trim()) {
    newErrors.pickup = "Pickup location is required";
  }

  if (!bookingDetails.dropoff?.trim()) {
    newErrors.dropoff = "Dropoff location is required";
  }

  if (!bookingDetails.date) {
    newErrors.date = "Date is required";
  } else if (new Date(bookingDetails.date) < new Date()) {
    newErrors.date = "Date cannot be in the past";
  }

  if (!bookingDetails.time) {
    newErrors.time = "Time is required";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

export const validateHotelForm = (formData, setErrors) => {
  const newErrors = {};
  
  if (!formData.checkinDate) {
    newErrors.checkinDate = "Check-in date is required";
  }
  
  if (!formData.checkoutDate) {
    newErrors.checkoutDate = "Check-out date is required";
  }
  
  if (formData.checkinDate && formData.checkoutDate && 
      new Date(formData.checkinDate) >= new Date(formData.checkoutDate)) {
    newErrors.checkoutDate = "Check-out date must be after check-in date";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
