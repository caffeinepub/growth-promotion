// Form validation helpers with simple, user-friendly error messages

interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function validateCreatorForm(data: {
  name: string;
  instagramUsername: string;
  followers: string;
  category: string;
  price: string;
  whatsapp: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  // Name validation
  if (!data.name.trim()) {
    errors.name = 'Please enter your name';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  // Instagram username validation
  if (!data.instagramUsername.trim()) {
    errors.instagramUsername = 'Please enter your Instagram username';
  } else if (data.instagramUsername.trim().length < 2) {
    errors.instagramUsername = 'Username is too short';
  }

  // Followers validation
  const followersNum = parseInt(data.followers);
  if (!data.followers.trim()) {
    errors.followers = 'Please enter your follower count';
  } else if (isNaN(followersNum) || followersNum < 0) {
    errors.followers = 'Please enter a valid number';
  } else if (followersNum < 5000) {
    errors.followers = 'Minimum 5,000 followers required';
  } else if (followersNum > 500000) {
    errors.followers = 'Maximum 500,000 followers for this platform';
  }

  // Category validation
  if (!data.category.trim()) {
    errors.category = 'Please select a category';
  }

  // Price validation
  const priceNum = parseInt(data.price);
  if (!data.price.trim()) {
    errors.price = 'Please enter your price per post';
  } else if (isNaN(priceNum) || priceNum < 0) {
    errors.price = 'Please enter a valid amount';
  } else if (priceNum < 100) {
    errors.price = 'Price must be at least ₹100';
  }

  // WhatsApp validation
  if (!data.whatsapp.trim()) {
    errors.whatsapp = 'Please enter your WhatsApp number';
  } else if (data.whatsapp.trim().length < 10) {
    errors.whatsapp = 'Please enter a valid phone number';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateBrandForm(data: {
  brandName: string;
  budget: string;
  promotionType: string;
  targetAudience: string;
  contact: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  // Brand name validation
  if (!data.brandName.trim()) {
    errors.brandName = 'Please enter your brand name';
  } else if (data.brandName.trim().length < 2) {
    errors.brandName = 'Brand name must be at least 2 characters';
  }

  // Budget validation
  const budgetNum = parseInt(data.budget);
  if (!data.budget.trim()) {
    errors.budget = 'Please enter your budget';
  } else if (isNaN(budgetNum) || budgetNum < 0) {
    errors.budget = 'Please enter a valid amount';
  } else if (budgetNum < 1000) {
    errors.budget = 'Minimum budget is ₹1,000';
  }

  // Promotion type validation
  if (!data.promotionType.trim()) {
    errors.promotionType = 'Please select a promotion type';
  }

  // Target audience validation
  if (!data.targetAudience.trim()) {
    errors.targetAudience = 'Please describe your target audience';
  } else if (data.targetAudience.trim().length < 10) {
    errors.targetAudience = 'Please provide more details (at least 10 characters)';
  }

  // Contact validation
  if (!data.contact.trim()) {
    errors.contact = 'Please enter your contact information';
  } else if (data.contact.trim().length < 5) {
    errors.contact = 'Please enter valid contact information';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
